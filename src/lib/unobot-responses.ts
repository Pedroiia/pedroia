export const generateBotResponse = (userInput: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const input = userInput.toLowerCase().trim();
  
  // Análise contextual da entrada do usuário
  const context = analyzeUserInput(input);
  
  // Respostas específicas baseadas no contexto
  if (context.hasCompleteInfo) {
    return generateDirectResponse(context, responseType);
  }
  
  if (context.isGreeting) {
    return generateNaturalGreeting();
  }
  
  if (context.isMotivationalNeed) {
    return generateMotivationalResponse(input);
  }
  
  if (context.isSpecificConcept) {
    return generateConceptExplanation(context, responseType);
  }
  
  if (context.needsMoreInfo) {
    return generateContextualQuestion(context);
  }
  
  // Resposta padrão mais natural
  return generateNaturalResponse(input, responseType);
};

interface UserContext {
  hasCompleteInfo: boolean;
  isGreeting: boolean;
  isMotivationalNeed: boolean;
  isSpecificConcept: boolean;
  needsMoreInfo: boolean;
  subject?: string;
  purpose?: string;
  level?: string;
  concept?: string;
  requestType?: 'resumo' | 'explicacao' | 'quiz' | 'exemplo';
}

const analyzeUserInput = (input: string): UserContext => {
  const context: UserContext = {
    hasCompleteInfo: false,
    isGreeting: false,
    isMotivationalNeed: false,
    isSpecificConcept: false,
    needsMoreInfo: true
  };

  // Detectar saudações
  if (input.match(/\b(oi|olá|ola|bom dia|boa tarde|boa noite|hey|e aí)\b/)) {
    context.isGreeting = true;
    context.needsMoreInfo = false;
    return context;
  }

  // Detectar necessidades motivacionais
  if (input.match(/\b(cansado|cansada|desanimado|desanimada|difícil|não consigo|não entendo|complicado|chato)\b/)) {
    context.isMotivationalNeed = true;
    context.needsMoreInfo = false;
    return context;
  }

  // Detectar informações completas (matéria + contexto + nível)
  const subjects = ['história', 'matemática', 'português', 'ciências', 'geografia', 'física', 'química', 'biologia', 'inglês'];
  const purposes = ['prova', 'trabalho', 'teste', 'avaliação', 'vestibular', 'enem'];
  const levels = ['nível 1', 'nível 2', 'nível 3', 'nível 4', 'nível 5', 'básico', 'intermediário', 'avançado'];

  const foundSubject = subjects.find(subject => input.includes(subject));
  const foundPurpose = purposes.find(purpose => input.includes(purpose));
  const foundLevel = levels.find(level => input.includes(level));

  if (foundSubject && (foundPurpose || foundLevel)) {
    context.hasCompleteInfo = true;
    context.needsMoreInfo = false;
    context.subject = foundSubject;
    context.purpose = foundPurpose;
    context.level = foundLevel;
  }

  // Detectar conceitos específicos
  if (input.match(/\b(feudalismo|fotossíntese|equação|revolução|átomo|célula|verbo|substantivo)\b/) || 
      input.includes('não entendi') || input.includes('explica')) {
    context.isSpecificConcept = true;
    context.needsMoreInfo = false;
    
    // Extrair o conceito
    const conceptMatch = input.match(/(?:não entendi|explica|o que é|como funciona)\s+(.+?)(?:\s|$)/);
    if (conceptMatch) {
      context.concept = conceptMatch[1];
    }
  }

  // Detectar tipo de solicitação
  if (input.includes('resumo') || input.includes('resumir')) {
    context.requestType = 'resumo';
  } else if (input.includes('quiz') || input.includes('pergunta')) {
    context.requestType = 'quiz';
  } else if (input.includes('exemplo')) {
    context.requestType = 'exemplo';
  } else if (input.includes('explicar') || input.includes('explica')) {
    context.requestType = 'explicacao';
  }

  return context;
};

const generateDirectResponse = (context: UserContext, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const { subject, purpose, level } = context;
  
  const responses = {
    curto: `Beleza! Vou preparar um resumo de ${subject} ${level ? `no ${level}` : ''} ${purpose ? `focado em ${purpose}` : ''}. 

📝 Resumo direto e objetivo vindo aí!

Quer que eu foque em algum tópico específico ou pode ser geral?`,

    medio: `Perfeito! ${subject?.charAt(0).toUpperCase()}${subject?.slice(1)} ${purpose ? `para ${purpose}` : ''} ${level ? `- ${level}` : ''} 📚

Vou organizar o conteúdo em tópicos claros e objetivos para você.

**Formato do resumo:**
• Pontos principais organizados
• Conceitos-chave destacados  
• Conexões importantes

Prefere que eu comece por algum período/tema específico ou faço um resumo geral?`,

    detalhado: `Ótimo! Vou preparar um resumo completo de ${subject} ${level ? `no ${level}` : ''} ${purpose ? `direcionado para ${purpose}` : ''} 🎯

**Meu plano para você:**
📖 **Conteúdo estruturado** - Temas organizados logicamente
💡 **Explicações claras** - Conceitos destrinchados  
🔗 **Conexões importantes** - Como os temas se relacionam
📝 **Dicas de ${purpose || 'estudo'}** - Estratégias específicas

Quer que eu inclua mapas mentais, cronologias ou prefere texto corrido? E tem algum período/tema que você quer que eu dê mais atenção?`
  };

  return responses[responseType];
};

const generateNaturalGreeting = (): string => {
  const greetings = [
    `E aí! 👋 Sou o Unobot da Escola Unas Sales!

Vim aqui pra te ajudar a estudar de um jeito mais tranquilo e eficiente. 

O que você tá estudando hoje? Ou tem alguma matéria que tá te dando dor de cabeça? 😅`,

    `Opa! Que bom te ver por aqui! 🎓

Eu sou seu parceiro de estudos - o Unobot! Posso te ajudar com resumos, explicações, quizzes... o que você precisar!

Qual matéria vamos desbravar hoje?`,

    `Olá! 🌟 Unobot aqui, pronto para estudar junto com você!

Pode mandar sua dúvida, que matéria você quer revisar, ou se só quer bater um papo sobre estudos mesmo!

No que posso te ajudar hoje?`
  ];

  return greetings[Math.floor(Math.random() * greetings.length)];
};

const generateMotivationalResponse = (input: string): string => {
  if (input.includes('cansado') || input.includes('cansada')) {
    return `Eu sei que estudar pode ser cansativo 😓 Mas olha, cada capítulo que você entende é uma vitória! 💪

Que tal a gente fazer um mini-resumo relâmpago só pra você revisar rápido sem cansar tanto?

Ou prefere que eu te dê umas dicas de como estudar de forma mais leve?`;
  }

  if (input.includes('não entendo') || input.includes('difícil') || input.includes('complicado')) {
    return `Relaxa! Todo mundo passa por isso 🤗 O que parece complicado hoje vai fazer total sentido amanhã.

Me conta qual parte tá mais difícil que eu quebro ela em pedacinhos menores pra você!

Vamos resolver isso juntos, no seu ritmo! 🚀`;
  }

  if (input.includes('desanimado') || input.includes('desanimada')) {
    return `Ei, não desanima não! 💙 Você chegou até aqui porque é determinado(a)!

Cada dúvida que você tem é seu cérebro pedindo pra crescer mais. Isso é coisa boa!

Bora transformar esse desânimo em conquista? Me fala o que tá te incomodando que a gente resolve! ✨`;
  }

  return `Entendo você! Estudar às vezes é punk mesmo 😅 Mas você não tá sozinho(a) nisso!

Vamos encontrar um jeito de tornar isso mais fácil pra você?

Me conta qual matéria ou assunto tá te dando trabalho! 🎯`;
};

const generateConceptExplanation = (context: UserContext, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const concept = context.concept || 'esse conceito';
  
  const responses = {
    curto: `Claro! Vou explicar ${concept} de forma simples e direta.

💡 Explicação rápida vindo aí!

Quer que eu use algum exemplo específico ou pode ser geral?`,

    medio: `Entendi! ${concept.charAt(0).toUpperCase()}${concept.slice(1)} pode parecer complicado, mas vou quebrar isso pra você 🧠

**Meu método:**
1. **O que é** - definição simples
2. **Como funciona** - processo explicado  
3. **Exemplo prático** - situação real

Prefere que eu comece pela definição básica ou já vou direto num exemplo prático?`,

    detalhado: `Perfeito! Vou explicar ${concept} de um jeito que vai fazer total sentido pra você! 🎯

**Como vou explicar:**
🔍 **Conceito básico** - em palavras simples
⚙️ **Como funciona** - passo a passo
🌍 **Exemplos do dia a dia** - onde você vê isso
🔗 **Conexões** - como se relaciona com outros temas

Quer que eu use analogias (tipo comparar com coisas que você já conhece) ou prefere explicação mais direta? E tem algum contexto específico que você quer entender melhor?`
  };

  return responses[responseType];
};

const generateContextualQuestion = (context: UserContext): string => {
  if (context.requestType === 'resumo') {
    return `Legal! Vou fazer um resumo pra você 📝

Só me conta rapidinho:
• Qual matéria?
• É pra prova, trabalho ou só revisão?

Assim eu faço algo mais certeiro pro que você precisa! 🎯`;
  }

  if (context.requestType === 'quiz') {
    return `Boa ideia! Quiz é ótimo pra fixar o conteúdo 🎯

Me fala:
• Sobre qual matéria/assunto?
• Quer quantas perguntas?

Vou preparar algo desafiador mas justo pra você! 💪`;
  }

  if (context.requestType === 'exemplo') {
    return `Exemplos práticos são a melhor forma de entender! 💡

Qual conceito você quer ver na prática? E prefere exemplos do dia a dia ou mais técnicos?

Vou mostrar onde você encontra isso no mundo real! 🌍`;
  }

  return `Interessante! Vou te ajudar com isso 😊

Só pra eu dar a resposta mais útil possível:
• Qual matéria estamos falando?
• É pra que tipo de situação?

Assim eu personalizo tudo pro seu caso! ✨`;
};

const generateNaturalResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `Entendi! Vou te ajudar com isso 👍

Me dá mais uma informação rapidinha pra eu acertar na resposta?

Qual matéria ou assunto específico você quer focar?`,

    medio: `Legal! Adoro quando os alunos trazem perguntas interessantes! 🤓

Pra eu te dar uma resposta mais certeira:
• Qual matéria estamos falando?
• É pra alguma situação específica?

Assim eu personalizo tudo pro que você realmente precisa! 🎯`,

    detalhado: `Que ótimo! Vejo que você tá interessado em aprender mais sobre isso! 🌟

Pra eu criar uma resposta que realmente vai te ajudar, me conta:

📚 **Sobre o conteúdo:**
• Qual matéria específica?
• Tem algum tópico que você quer focar?

🎯 **Sobre o contexto:**
• É pra prova, trabalho ou curiosidade?
• Qual seu nível atual no assunto?

Assim eu adapto tudo pro seu perfil e necessidade! Vamos fazer isso render! 🚀`
  };

  return responses[responseType];
};