import { sendSmtpMail } from '../utils/smtp';

const DEFAULT_MAIL_TO = 'contato@evoluxis.com.br';

interface ContactBody {
  name?: unknown;
  email?: unknown;
  service?: unknown;
  message?: unknown;
  source?: unknown;
}

const asText = (value: unknown, maxLength: number) => {
  if (typeof value !== 'string') {
    return '';
  }

  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
};

const asLongText = (value: unknown, maxLength: number) => {
  if (typeof value !== 'string') {
    return '';
  }

  return value.trim().slice(0, maxLength);
};

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const nl2br = (value: string) => escapeHtml(value).replace(/\r?\n/g, '<br>');

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event);

  const name = asText(body.name, 120);
  const email = asText(body.email, 160).toLowerCase();
  const service = asText(body.service, 160);
  const message = asLongText(body.message, 2500);
  const source = asText(body.source, 120) || 'Site Evoluxis';

  if (!name || !email || !service || !message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Preencha todos os campos obrigatórios.',
    });
  }

  if (!isValidEmail(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Informe um e-mail válido.',
    });
  }

  const userAgent = getHeader(event, 'user-agent') || 'Não informado';
  const mailTo = process.env.MAIL_TO || DEFAULT_MAIL_TO;
  const subject = `Novo contato Evoluxis - ${service}`;

  const text = [
    'Nova solicitação recebida pelo site da Evoluxis.',
    '',
    `Nome: ${name}`,
    `E-mail: ${email}`,
    `Serviço desejado: ${service}`,
    '',
    'Mensagem:',
    message,
    '',
    `Origem: ${source}`,
    `Navegador: ${userAgent}`,
  ].join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1d1d1f">
      <h2 style="color:#154dfc;margin:0 0 16px">Novo contato pelo site Evoluxis</h2>
      <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
      <p><strong>E-mail:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      <p><strong>Serviço desejado:</strong> ${escapeHtml(service)}</p>
      <p><strong>Mensagem:</strong></p>
      <div style="padding:16px;background:#f6f7fb;border-radius:8px">${nl2br(message)}</div>
      <hr style="border:0;border-top:1px solid #e6e8ef;margin:24px 0">
      <p style="font-size:13px;color:#667085"><strong>Origem:</strong> ${escapeHtml(source)}</p>
      <p style="font-size:13px;color:#667085"><strong>Navegador:</strong> ${escapeHtml(userAgent)}</p>
    </div>
  `;

  try {
    await sendSmtpMail({
      to: mailTo,
      replyTo: email,
      subject,
      text,
      html,
    });

    return {
      ok: true,
      message: 'Solicitação enviada com sucesso. A Evoluxis retornará em breve.',
    };
  } catch (error: any) {
    console.error('[contact-email]', error);

    const isConfigError = error?.name === 'SMTP_CONFIG_ERROR';

    throw createError({
      statusCode: 500,
      statusMessage: isConfigError
        ? 'Envio de e-mail ainda não configurado no servidor.'
        : 'Não foi possível enviar o e-mail agora.',
    });
  }
});
