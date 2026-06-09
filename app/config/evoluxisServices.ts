export interface ServiceStep {
  title: string;
  text: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface EvoluxisService {
  slug: string;
  title: string;
  eyebrow: string;
  heroTitle: string;
  summary: string;
  description: string;
  idealFor: string;
  painPoints: string[];
  outcomes: string[];
  items: string[];
  documents: string[];
  steps: ServiceStep[];
  faqs: ServiceFaq[];
}

export const evoluxisServices: EvoluxisService[] = [
  {
    slug: 'legalizacao-empresarial',
    title: 'Legalização empresarial',
    eyebrow: 'Abertura, alteração e regularização',
    heroTitle: 'Legalize sua empresa com clareza do primeiro cadastro ao CNPJ regular.',
    summary: 'Abertura, alteração, regularização e encerramento de empresas com orientação clara.',
    description: 'A legalização empresarial reúne etapas cadastrais, contratuais e fiscais que precisam estar corretas para a empresa nascer, mudar ou encerrar atividades sem travar no caminho. A Evoluxis organiza esse processo, orienta os documentos necessários e acompanha cada fase para reduzir erros, retrabalho e insegurança.',
    idealFor: 'Para quem quer abrir empresa, formalizar um MEI, regularizar dados cadastrais, migrar de porte, alterar contrato social ou encerrar uma atividade com segurança.',
    painPoints: [
      'Dúvida sobre o melhor tipo de empresa para começar.',
      'MEI com dados incorretos, pendências ou necessidade de migração.',
      'CNPJ aberto, mas com cadastros municipais ou estaduais incompletos.',
      'Alterações contratuais ou cadastrais paradas por falta de orientação.',
    ],
    outcomes: [
      'Caminho claro para abertura ou regularização.',
      'Menos risco de dados incorretos em órgãos públicos.',
      'Documentos organizados para dar sequência ao processo.',
      'Acompanhamento até a conclusão ou encaminhamento adequado.',
    ],
    items: [
      'Abertura de empresas',
      'Abertura e regularização de MEI',
      'Alteração cadastral e contratual',
      'Baixa e encerramento de empresas',
      'Emissão e regularização de CNPJ',
      'Migração de MEI para ME ou LTDA',
      'Orientação para Simples Nacional',
    ],
    documents: [
      'CPF, RG ou CNH dos sócios',
      'Comprovante de endereço dos sócios',
      'Endereço comercial ou fiscal',
      'Atividade econômica pretendida',
      'Contrato social, CCMEI ou dados cadastrais existentes',
    ],
    steps: [
      { title: 'Entendimento', text: 'Avaliamos o objetivo: abrir, alterar, migrar, regularizar ou encerrar.' },
      { title: 'Análise cadastral', text: 'Conferimos dados, atividades, endereço, porte e pendências que podem impactar o processo.' },
      { title: 'Organização documental', text: 'Listamos e organizamos os documentos necessários para evitar exigências desnecessárias.' },
      { title: 'Acompanhamento', text: 'Direcionamos a execução e acompanhamos até a conclusão ou próximo órgão responsável.' },
    ],
    faqs: [
      { question: 'A Evoluxis abre MEI e empresa limitada?', answer: 'Sim. A Evoluxis orienta abertura de MEI, ME, LTDA e outras estruturas conforme a necessidade do empreendedor e as regras aplicáveis.' },
      { question: 'Vocês ajudam a migrar MEI para ME?', answer: 'Sim. A migração exige análise de faturamento, atividade, cadastro e obrigações. A Evoluxis organiza o caminho para essa transição.' },
      { question: 'Posso regularizar um CNPJ que já está aberto?', answer: 'Sim. É possível analisar dados cadastrais, pendências, inscrições, atividades e documentos para indicar o melhor ajuste.' },
      { question: 'Quanto tempo demora?', answer: 'Depende do tipo de processo, cidade, atividade e exigências dos órgãos públicos. A Evoluxis orienta o prazo estimado após a análise inicial.' },
    ],
  },
  {
    slug: 'regularizacao-fiscal',
    title: 'Regularização fiscal',
    eyebrow: 'Pendências, DAS, notas e Receita Federal',
    heroTitle: 'Regularize pendências fiscais e volte a operar com mais segurança.',
    summary: 'Análise e regularização de pendências fiscais, DAS, débitos e notas fiscais.',
    description: 'Pendências fiscais podem impedir emissão de certidões, gerar restrições, dificultar crédito e travar operações básicas da empresa. A Evoluxis ajuda a identificar o problema, organizar as informações e orientar o caminho para regularizar débitos, guias, obrigações e cadastros.',
    idealFor: 'Para empresas, MEIs e empreendedores com DAS atrasado, dificuldade para emitir nota fiscal, pendências na Receita Federal ou dúvidas sobre débitos tributários.',
    painPoints: [
      'DAS em atraso ou sem saber quais guias pagar.',
      'Pendências na Receita Federal impedindo certidões.',
      'Dificuldade para emitir nota fiscal.',
      'Débitos tributários sem plano claro de regularização.',
    ],
    outcomes: [
      'Mapeamento das pendências fiscais.',
      'Orientação sobre guias, débitos e possíveis parcelamentos.',
      'Melhor organização para emissão de certidões e notas.',
      'Direcionamento para manter obrigações em dia.',
    ],
    items: [
      'Emissão de DAS',
      'Parcelamento de DAS',
      'Regularização de pendências fiscais',
      'Regularização junto à Receita Federal',
      'Emissão de notas fiscais',
      'Negociação de débitos tributários',
      'Análise de pendências',
      'Apoio na recuperação de tributos pagos indevidamente ou a maior',
    ],
    documents: [
      'CNPJ ou CCMEI',
      'Acesso gov.br ou certificado digital, quando necessário',
      'Guias pagas e em aberto',
      'Notificações ou relatórios de pendências',
      'Dados de inscrição municipal ou estadual',
    ],
    steps: [
      { title: 'Diagnóstico', text: 'Levantamos pendências fiscais, guias, débitos e bloqueios existentes.' },
      { title: 'Priorização', text: 'Identificamos o que precisa ser resolvido primeiro para destravar a operação.' },
      { title: 'Regularização', text: 'Orientamos emissão, parcelamento, negociação ou encaminhamento necessário.' },
      { title: 'Prevenção', text: 'Indicamos cuidados básicos para reduzir novas pendências.' },
    ],
    faqs: [
      { question: 'DAS atrasado pode ser parcelado?', answer: 'Em muitos casos, sim. É preciso analisar a situação do CNPJ, valores em aberto e regras vigentes para indicar o caminho correto.' },
      { question: 'A Evoluxis emite nota fiscal para minha empresa?', answer: 'A Evoluxis orienta o cadastro, acesso e processo de emissão, conforme a regra do município, estado e atividade.' },
      { question: 'Consigo emitir certidão com pendências?', answer: 'Geralmente pendências fiscais impedem certidões negativas. Após a análise, indicamos o que precisa ser regularizado.' },
      { question: 'Vocês resolvem pendência na Receita Federal?', answer: 'A Evoluxis apoia a análise e o encaminhamento de regularizações junto à Receita Federal, conforme o tipo de pendência.' },
    ],
  },
  {
    slug: 'imposto-de-renda',
    title: 'Imposto de renda',
    eyebrow: 'Declaração, retificação e organização fiscal',
    heroTitle: 'Declare, corrija e organize seu imposto de renda com mais tranquilidade.',
    summary: 'Declaração, retificação e organização documental para pessoa física.',
    description: 'A declaração de imposto de renda exige atenção aos dados, rendimentos, bens, despesas e documentos fiscais. A Evoluxis ajuda a organizar as informações, declarar com mais segurança e corrigir inconsistências quando necessário.',
    idealFor: 'Para pessoas físicas que precisam declarar, corrigir declarações anteriores, organizar documentos fiscais ou resolver pendências com a Receita Federal.',
    painPoints: [
      'Dúvida sobre obrigatoriedade de declarar.',
      'Declaração anterior com erro ou informação incompleta.',
      'Pendência ou malha fiscal na Receita Federal.',
      'Falta de organização de informes, recibos e comprovantes.',
    ],
    outcomes: [
      'Documentos fiscais organizados.',
      'Declaração preenchida com mais segurança.',
      'Orientação para retificação quando houver inconsistências.',
      'Melhor entendimento das obrigações de pessoa física.',
    ],
    items: [
      'Declaração de IRPF',
      'Retificação de declarações',
      'Regularização junto à Receita Federal',
      'Orientação para pessoa física',
      'Organização documental fiscal',
    ],
    documents: [
      'Documento pessoal e CPF',
      'Informe de rendimentos',
      'Comprovantes de despesas dedutíveis',
      'Informações de bens, direitos e dívidas',
      'Declaração do ano anterior, quando houver',
    ],
    steps: [
      { title: 'Coleta', text: 'Listamos os documentos e dados necessários para o seu caso.' },
      { title: 'Conferência', text: 'Organizamos rendimentos, bens, despesas e informações fiscais.' },
      { title: 'Declaração ou retificação', text: 'Preparamos o envio ou a correção conforme a necessidade.' },
      { title: 'Orientação final', text: 'Explicamos próximos passos, recibos, pendências e cuidados futuros.' },
    ],
    faqs: [
      { question: 'Como sei se preciso declarar imposto de renda?', answer: 'A obrigatoriedade depende de renda, bens, atividade, ganho de capital e outras regras. A Evoluxis analisa seu caso antes de orientar.' },
      { question: 'Dá para corrigir declaração já enviada?', answer: 'Sim. Quando há erro ou informação incompleta, pode ser possível fazer uma declaração retificadora.' },
      { question: 'Vocês ajudam em pendência de malha fiscal?', answer: 'Sim. A Evoluxis ajuda a analisar a pendência, organizar documentos e orientar o encaminhamento correto.' },
      { question: 'Preciso ter todos os comprovantes?', answer: 'Quanto mais completa a documentação, melhor. A Evoluxis ajuda a listar o que é necessário para reduzir riscos.' },
    ],
  },
  {
    slug: 'cpf-cnpj',
    title: 'CPF e CNPJ',
    eyebrow: 'Consulta, análise e regularização cadastral',
    heroTitle: 'Organize CPF, CNPJ e dados cadastrais sem complicação.',
    summary: 'Consultas cadastrais, regularização de CPF e análise de dados empresariais.',
    description: 'Dados cadastrais incorretos ou pendentes podem impedir abertura de empresa, emissão de documentos, acesso a serviços e regularizações futuras. A Evoluxis ajuda na consulta, análise e orientação para regularizar CPF e CNPJ.',
    idealFor: 'Para quem está com CPF suspenso, pendente ou cancelado, ou precisa consultar, organizar e corrigir informações de CNPJ.',
    painPoints: [
      'CPF suspenso, pendente ou cancelado.',
      'CNPJ com dados divergentes.',
      'Dificuldade para emitir certidões ou acessar serviços.',
      'Cadastros desatualizados impedindo novos processos.',
    ],
    outcomes: [
      'Situação cadastral consultada e explicada.',
      'Pendências identificadas com clareza.',
      'Orientação para regularização de CPF ou CNPJ.',
      'Dados organizados para seguir com outros serviços.',
    ],
    items: [
      'Consulta de CPF',
      'Consulta de CNPJ',
      'Regularização de CPF suspenso',
      'Regularização de CPF pendente',
      'Regularização de CPF cancelado',
      'Análise cadastral',
      'Emissão de certidões',
    ],
    documents: [
      'CPF e documento de identificação',
      'Comprovante de endereço',
      'Título de eleitor, quando aplicável',
      'Número do CNPJ, quando houver',
      'Mensagens, notificações ou comprovantes de pendência',
    ],
    steps: [
      { title: 'Consulta', text: 'Verificamos a situação cadastral e os pontos de atenção.' },
      { title: 'Análise', text: 'Identificamos divergências, pendências ou dados desatualizados.' },
      { title: 'Orientação', text: 'Indicamos o caminho para regularizar CPF, CNPJ ou certidões.' },
      { title: 'Acompanhamento', text: 'Apoiamos até a conclusão ou atualização necessária.' },
    ],
    faqs: [
      { question: 'CPF suspenso impede abrir empresa?', answer: 'Pode impedir ou travar etapas importantes. O ideal é regularizar antes de iniciar processos empresariais.' },
      { question: 'Vocês consultam situação de CNPJ?', answer: 'Sim. A Evoluxis ajuda a consultar e entender dados cadastrais, pendências e possíveis próximos passos.' },
      { question: 'CPF pendente é a mesma coisa que CPF cancelado?', answer: 'Não. Cada situação tem causa e caminho de regularização diferentes. A análise inicial identifica o caso correto.' },
      { question: 'Esse serviço inclui emissão de certidões?', answer: 'Sim, quando aplicável. Também analisamos se há pendências impedindo a emissão.' },
    ],
  },
  {
    slug: 'certificado-digital',
    title: 'Certificado digital',
    eyebrow: 'e-CPF, e-CNPJ, emissão e renovação',
    heroTitle: 'Certificado digital para assinar, acessar sistemas e cumprir obrigações com segurança.',
    summary: 'Emissão e renovação de e-CPF e e-CNPJ com atendimento simples e orientado.',
    description: 'O certificado digital é essencial para acessar sistemas fiscais, assinar documentos, emitir notas e cumprir obrigações empresariais. A Evoluxis orienta a emissão ou renovação do certificado adequado para pessoa física ou empresa.',
    idealFor: 'Para empresas, MEIs, profissionais e pessoas físicas que precisam de certificado digital válido para operar com segurança.',
    painPoints: [
      'Certificado vencido ou prestes a vencer.',
      'Dúvida entre e-CPF e e-CNPJ.',
      'Dificuldade para acessar sistemas públicos ou fiscais.',
      'Necessidade de assinar documentos digitalmente.',
    ],
    outcomes: [
      'Indicação do certificado adequado.',
      'Atendimento remoto ou presencial quando disponível.',
      'Renovação orientada para evitar interrupções.',
      'Mais segurança em acessos e assinaturas digitais.',
    ],
    items: [
      'Emissão de e-CPF',
      'Emissão de e-CNPJ',
      'Renovação de certificado digital',
      'Atendimento remoto',
      'Atendimento presencial',
      'Certificado Digital In Company, quando disponível',
    ],
    documents: [
      'Documento pessoal com foto',
      'CPF do titular',
      'CNPJ da empresa, quando for e-CNPJ',
      'Contrato social ou documento empresarial',
      'E-mail e telefone para validação',
    ],
    steps: [
      { title: 'Identificação', text: 'Entendemos se você precisa de e-CPF, e-CNPJ ou renovação.' },
      { title: 'Documentação', text: 'Conferimos os documentos necessários para validação.' },
      { title: 'Emissão', text: 'Orientamos o atendimento remoto ou presencial conforme disponibilidade.' },
      { title: 'Uso seguro', text: 'Explicamos cuidados básicos para guardar e utilizar o certificado.' },
    ],
    faqs: [
      { question: 'Qual a diferença entre e-CPF e e-CNPJ?', answer: 'O e-CPF representa a pessoa física. O e-CNPJ representa a empresa e costuma ser usado para obrigações e acessos empresariais.' },
      { question: 'Posso renovar antes de vencer?', answer: 'Sim. A renovação antecipada ajuda a evitar interrupções em emissão de notas, acessos e assinaturas.' },
      { question: 'O atendimento pode ser remoto?', answer: 'Pode, quando a modalidade e a validação permitirem. A Evoluxis confirma a melhor opção no atendimento.' },
      { question: 'MEI precisa de certificado digital?', answer: 'Depende da atividade, obrigações e sistemas usados. A Evoluxis orienta conforme o caso.' },
    ],
  },
  {
    slug: 'licencas-alvaras',
    title: 'Licenças e alvarás',
    eyebrow: 'Funcionamento, inscrições e exigências',
    heroTitle: 'Licenças e alvarás para sua empresa funcionar com mais tranquilidade.',
    summary: 'Apoio em alvarás, licenças, inscrições e documentos para funcionamento.',
    description: 'Dependendo da atividade, localização e porte, a empresa pode precisar de alvarás, licenças e inscrições específicas. A Evoluxis ajuda a identificar exigências, organizar documentos e acompanhar os encaminhamentos necessários.',
    idealFor: 'Para empresas que precisam liberar funcionamento, atualizar cadastros municipais ou atender exigências específicas da atividade.',
    painPoints: [
      'Empresa aberta, mas sem licença de funcionamento.',
      'Dúvida sobre exigências da atividade.',
      'Necessidade de inscrição municipal ou estadual.',
      'Pendência com vigilância sanitária, prefeitura ou bombeiros.',
    ],
    outcomes: [
      'Exigências identificadas com clareza.',
      'Documentos organizados por órgão responsável.',
      'Acompanhamento do pedido ou encaminhamento.',
      'Mais segurança para operar no endereço informado.',
    ],
    items: [
      'Alvará Municipal',
      'Licença de Funcionamento',
      'Vigilância Sanitária',
      'AVCB',
      'Auto de Vistoria do Corpo de Bombeiros',
      'Inscrição Municipal',
      'Inscrição Estadual',
    ],
    documents: [
      'CNPJ e contrato social ou CCMEI',
      'Endereço da atividade',
      'Inscrição imobiliária, quando exigida',
      'Dados da atividade econômica',
      'Documentos técnicos específicos, quando aplicável',
    ],
    steps: [
      { title: 'Mapeamento', text: 'Identificamos quais licenças e alvarás podem ser exigidos.' },
      { title: 'Conferência', text: 'Verificamos endereço, atividade, cadastros e documentos necessários.' },
      { title: 'Solicitação', text: 'Orientamos o protocolo ou encaminhamento junto aos órgãos competentes.' },
      { title: 'Acompanhamento', text: 'Apoiamos a resposta a exigências até a conclusão possível.' },
    ],
    faqs: [
      { question: 'Toda empresa precisa de alvará?', answer: 'Depende da cidade, atividade, endereço e legislação local. A Evoluxis analisa o caso para orientar.' },
      { question: 'O que é AVCB?', answer: 'É o Auto de Vistoria do Corpo de Bombeiros. Algumas atividades e imóveis precisam desse documento para funcionamento regular.' },
      { question: 'Licença de funcionamento é igual a inscrição municipal?', answer: 'Não. São cadastros/documentos diferentes, embora possam se relacionar no processo municipal.' },
      { question: 'Vocês acompanham exigências da prefeitura?', answer: 'Sim. A Evoluxis ajuda a entender exigências e organizar respostas ou documentos necessários.' },
    ],
  },
  {
    slug: 'certidoes-empresariais',
    title: 'Certidões empresariais',
    eyebrow: 'Regularidade fiscal, trabalhista e cadastral',
    heroTitle: 'Certidões empresariais organizadas para comprovar regularidade quando sua empresa precisar.',
    summary: 'Emissão e organização de certidões federais, estaduais, municipais e trabalhistas.',
    description: 'Certidões são exigidas em contratos, bancos, processos comerciais, licitações e comprovações de regularidade. A Evoluxis auxilia na emissão, análise de impedimentos e organização das certidões necessárias.',
    idealFor: 'Para empresas que precisam comprovar regularidade fiscal, trabalhista ou cadastral em contratos, bancos, licitações ou processos internos.',
    painPoints: [
      'Certidão negativa não emite por pendência desconhecida.',
      'Empresa precisa comprovar regularidade para contrato ou banco.',
      'Dúvida sobre qual certidão apresentar.',
      'Documentos espalhados e sem controle de validade.',
    ],
    outcomes: [
      'Certidões necessárias identificadas.',
      'Pendências que impedem emissão analisadas.',
      'Documentos organizados para envio ou apresentação.',
      'Mais previsibilidade para processos comerciais.',
    ],
    items: [
      'Certidão Negativa Federal',
      'Certidão Estadual',
      'Certidão Municipal',
      'FGTS',
      'Certidão Trabalhista CNDT',
      'Análise de pendências que impedem a emissão',
    ],
    documents: [
      'CNPJ da empresa',
      'Inscrição municipal e estadual, quando houver',
      'Acesso gov.br ou certificado digital, quando necessário',
      'Relatórios de pendências existentes',
      'Finalidade da certidão solicitada',
    ],
    steps: [
      { title: 'Finalidade', text: 'Entendemos para qual processo a certidão será usada.' },
      { title: 'Consulta', text: 'Verificamos os órgãos e certidões necessárias.' },
      { title: 'Emissão ou análise', text: 'Emitimos quando possível ou identificamos o motivo do bloqueio.' },
      { title: 'Organização', text: 'Orientamos validade, guarda e próximos passos.' },
    ],
    faqs: [
      { question: 'Certidão negativa e positiva com efeito de negativa são iguais?', answer: 'Não são iguais, mas ambas podem comprovar regularidade em situações específicas. A aceitação depende da finalidade.' },
      { question: 'Por que uma certidão não emite?', answer: 'Normalmente por pendências fiscais, cadastrais, trabalhistas ou inconsistências de dados. É preciso analisar o órgão responsável.' },
      { question: 'Vocês emitem certidões municipais?', answer: 'Sim, quando o município disponibiliza o serviço e os dados necessários estão corretos.' },
      { question: 'Certidão tem validade?', answer: 'Sim. Cada certidão tem prazo próprio, por isso é importante controlar validade conforme a finalidade.' },
    ],
  },
  {
    slug: 'apoio-ao-empreendedor',
    title: 'Apoio ao empreendedor',
    eyebrow: 'Formalização, organização e primeiros passos',
    heroTitle: 'Apoio para empreendedores que querem começar certo e crescer com organização.',
    summary: 'Orientação para formalização, obrigações básicas e organização documental.',
    description: 'Começar um negócio envolve decisões, cadastros, documentos e obrigações que podem confundir quem está empreendendo. A Evoluxis ajuda a organizar os primeiros passos e direcionar o empreendedor para operar com mais segurança.',
    idealFor: 'Para quem quer começar certo, sair da informalidade ou organizar as obrigações básicas da empresa.',
    painPoints: [
      'Dúvida sobre formalizar como MEI ou empresa.',
      'Falta de organização documental no início do negócio.',
      'Não saber quais obrigações básicas cumprir.',
      'Precisar de orientação antes de falar com contador ou órgão público.',
    ],
    outcomes: [
      'Primeiros passos organizados.',
      'Direcionamento sobre formalização e documentos.',
      'Mais clareza sobre obrigações básicas.',
      'Acompanhamento em processos de legalização e regularização.',
    ],
    items: [
      'Orientação empresarial',
      'Apoio na formalização de negócios',
      'Suporte para obrigações básicas da empresa',
      'Organização documental',
      'Parcerias estratégicas com escritórios contábeis e consultorias',
      'Acompanhamento de processos de legalização e regularização',
    ],
    documents: [
      'Dados pessoais do empreendedor',
      'Ideia de atividade ou CNAE pretendido',
      'Endereço de atuação',
      'Informações de faturamento estimado',
      'Documentos empresariais já existentes, se houver',
    ],
    steps: [
      { title: 'Escuta', text: 'Entendemos o momento do empreendedor e o objetivo do negócio.' },
      { title: 'Direcionamento', text: 'Indicamos caminhos possíveis para formalização e organização.' },
      { title: 'Primeiros documentos', text: 'Listamos cadastros, certificados e documentos iniciais.' },
      { title: 'Acompanhamento', text: 'Apoiamos a execução ou encaminhamos para parceiros estratégicos quando necessário.' },
    ],
    faqs: [
      { question: 'Esse serviço substitui contador?', answer: 'Não. A Evoluxis organiza, orienta e encaminha processos. Quando necessário, trabalha em parceria com escritórios contábeis e consultorias.' },
      { question: 'Vocês ajudam quem ainda está informal?', answer: 'Sim. A Evoluxis orienta os caminhos de formalização conforme atividade, faturamento e necessidade do empreendedor.' },
      { question: 'O pacote Evoluxis Empreendedor entra aqui?', answer: 'Sim. Ele é indicado para quem quer abrir empresa, emitir certificado digital, organizar cadastro municipal, nota fiscal e primeira guia.' },
      { question: 'Posso contratar só uma orientação inicial?', answer: 'Sim. A orientação inicial ajuda a entender o caminho antes de iniciar o processo completo.' },
    ],
  },
];
