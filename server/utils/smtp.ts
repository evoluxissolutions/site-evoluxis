import net from 'node:net';
import tls from 'node:tls';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';

type SmtpSocket = net.Socket | tls.TLSSocket;

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  fromName: string;
  rejectUnauthorized: boolean;
  timeoutMs: number;
}

export interface SmtpMail {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html?: string;
}

interface SmtpResponse {
  code: number;
  lines: string[];
}

class SmtpLineReader {
  private buffer = '';
  private waiters: Array<{ resolve: (line: string) => void; reject: (error: Error) => void }> = [];

  constructor(private socket: SmtpSocket, private timeoutMs: number) {
    this.socket.on('data', this.onData);
    this.socket.on('error', this.onError);
    this.socket.on('end', this.onEnd);
    this.socket.setTimeout(this.timeoutMs);
    this.socket.on('timeout', this.onTimeout);
  }

  readLine() {
    const line = this.shiftLine();

    if (line !== null) {
      return Promise.resolve(line);
    }

    return new Promise<string>((resolve, reject) => {
      this.waiters.push({ resolve, reject });
    });
  }

  dispose() {
    this.socket.off('data', this.onData);
    this.socket.off('error', this.onError);
    this.socket.off('end', this.onEnd);
    this.socket.off('timeout', this.onTimeout);
  }

  private onData = (chunk: Buffer) => {
    this.buffer += chunk.toString('utf8');
    this.flush();
  };

  private onError = (error: Error) => {
    this.rejectAll(error);
  };

  private onEnd = () => {
    this.rejectAll(new Error('SMTP connection ended before response.'));
  };

  private onTimeout = () => {
    const error = new Error('SMTP connection timeout.');
    this.rejectAll(error);
    this.socket.destroy(error);
  };

  private shiftLine() {
    const index = this.buffer.indexOf('\n');

    if (index === -1) {
      return null;
    }

    const line = this.buffer.slice(0, index + 1).replace(/\r?\n$/, '');
    this.buffer = this.buffer.slice(index + 1);
    return line;
  }

  private flush() {
    while (this.waiters.length > 0) {
      const line = this.shiftLine();

      if (line === null) {
        return;
      }

      this.waiters.shift()?.resolve(line);
    }
  }

  private rejectAll(error: Error) {
    while (this.waiters.length > 0) {
      this.waiters.shift()?.reject(error);
    }
  }
}

const getEnv = (name: string) => (process.env[name] || '').trim();

const getConfig = (): SmtpConfig => {
  const host = getEnv('SMTP_HOST');
  const user = getEnv('SMTP_USER');
  const pass = getEnv('SMTP_PASS');
  const from = getEnv('MAIL_FROM') || user;

  if (!host || !user || !pass || !from) {
    const error = new Error('SMTP is not configured.');
    error.name = 'SMTP_CONFIG_ERROR';
    throw error;
  }

  const port = Number(getEnv('SMTP_PORT') || 587);
  const secureEnv = getEnv('SMTP_SECURE').toLowerCase();

  return {
    host,
    port,
    secure: secureEnv === 'true' || port === 465,
    user,
    pass,
    from,
    fromName: getEnv('MAIL_FROM_NAME') || 'Evoluxis Solutions',
    rejectUnauthorized: getEnv('SMTP_TLS_REJECT_UNAUTHORIZED').toLowerCase() !== 'false',
    timeoutMs: Number(getEnv('SMTP_TIMEOUT_MS') || 15000),
  };
};

const readResponse = async (reader: SmtpLineReader): Promise<SmtpResponse> => {
  const lines: string[] = [];

  while (true) {
    const line = await reader.readLine();
    lines.push(line);

    if (/^\d{3} /.test(line)) {
      return {
        code: Number(line.slice(0, 3)),
        lines,
      };
    }
  }
};

const assertResponse = (response: SmtpResponse, expectedCodes: number[]) => {
  if (!expectedCodes.includes(response.code)) {
    throw new Error(`Unexpected SMTP response: ${response.lines.join(' | ')}`);
  }
};

const sendCommand = async (
  socket: SmtpSocket,
  reader: SmtpLineReader,
  command: string,
  expectedCodes: number[],
) => {
  socket.write(`${command}\r\n`, 'utf8');
  const response = await readResponse(reader);
  assertResponse(response, expectedCodes);
  return response;
};

const connect = async (config: SmtpConfig): Promise<SmtpSocket> => {
  const socket = config.secure
    ? tls.connect({
        host: config.host,
        port: config.port,
        servername: config.host,
        rejectUnauthorized: config.rejectUnauthorized,
      })
    : net.connect({
        host: config.host,
        port: config.port,
      });

  await once(socket, config.secure ? 'secureConnect' : 'connect');
  return socket;
};

const upgradeToTls = async (socket: SmtpSocket, config: SmtpConfig): Promise<SmtpSocket> => {
  const tlsSocket = tls.connect({
    socket,
    servername: config.host,
    rejectUnauthorized: config.rejectUnauthorized,
  });

  await once(tlsSocket, 'secureConnect');
  return tlsSocket;
};

const base64 = (value: string) => Buffer.from(value, 'utf8').toString('base64');

const wrapBase64 = (value: string) => {
  const encoded = base64(value);
  return encoded.match(/.{1,76}/g)?.join('\r\n') || '';
};

const encodeHeader = (value: string) => `=?UTF-8?B?${base64(sanitizeHeader(value))}?=`;

const sanitizeHeader = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

const sanitizeAddress = (value: string) => sanitizeHeader(value).replace(/[<>]/g, '');

const formatAddress = (email: string, name?: string) => {
  const address = sanitizeAddress(email);

  if (!name) {
    return `<${address}>`;
  }

  return `${encodeHeader(name)} <${address}>`;
};

const dotStuff = (message: string) =>
  message
    .split(/\r?\n/)
    .map((line) => (line.startsWith('.') ? `.${line}` : line))
    .join('\r\n');

const buildMessage = (mail: SmtpMail, config: SmtpConfig) => {
  const boundary = `evoluxis-${randomUUID()}`;
  const subject = encodeHeader(mail.subject);
  const messageId = `<${randomUUID()}@evoluxis.com.br>`;
  const headers = [
    `From: ${formatAddress(config.from, config.fromName)}`,
    `To: ${formatAddress(mail.to)}`,
    mail.replyTo ? `Reply-To: ${formatAddress(mail.replyTo)}` : '',
    `Subject: ${subject}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: ${messageId}`,
    'MIME-Version: 1.0',
  ].filter(Boolean);

  if (!mail.html) {
    return [
      ...headers,
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      wrapBase64(mail.text),
    ].join('\r\n');
  }

  return [
    ...headers,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrapBase64(mail.text),
    `--${boundary}`,
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrapBase64(mail.html),
    `--${boundary}--`,
    '',
  ].join('\r\n');
};

export const sendSmtpMail = async (mail: SmtpMail) => {
  const config = getConfig();
  let socket = await connect(config);
  let reader = new SmtpLineReader(socket, config.timeoutMs);

  try {
    assertResponse(await readResponse(reader), [220]);

    const ehlo = await sendCommand(socket, reader, 'EHLO evoluxis.com.br', [250]);
    const supportsStartTls = ehlo.lines.some((line) => line.toUpperCase().includes('STARTTLS'));

    if (!config.secure && supportsStartTls) {
      await sendCommand(socket, reader, 'STARTTLS', [220]);
      reader.dispose();
      socket = await upgradeToTls(socket, config);
      reader = new SmtpLineReader(socket, config.timeoutMs);
      await sendCommand(socket, reader, 'EHLO evoluxis.com.br', [250]);
    }

    await sendCommand(socket, reader, 'AUTH LOGIN', [334]);
    await sendCommand(socket, reader, base64(config.user), [334]);
    await sendCommand(socket, reader, base64(config.pass), [235]);

    await sendCommand(socket, reader, `MAIL FROM:<${sanitizeAddress(config.from)}>`, [250]);
    await sendCommand(socket, reader, `RCPT TO:<${sanitizeAddress(mail.to)}>`, [250, 251]);
    await sendCommand(socket, reader, 'DATA', [354]);

    socket.write(`${dotStuff(buildMessage(mail, config))}\r\n.\r\n`, 'utf8');
    assertResponse(await readResponse(reader), [250]);

    await sendCommand(socket, reader, 'QUIT', [221]);
  } finally {
    reader.dispose();
    socket.end();
  }
};
