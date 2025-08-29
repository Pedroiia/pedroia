export const generateBotResponse = (userInput: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const input = userInput.toLowerCase().trim();
  
  // Análise contextual da entrada do usuário
  const context = analyzeUserInput(input);
  
  // Se tem informações completas, gera conteúdo direto
  if (context.hasCompleteInfo) {
    return generateDirectContent(context, responseType);
  }
  
  // Respostas específicas baseadas no contexto
  if (context.isGreeting) {
    return generateNaturalGreeting();
  }
  
  if (context.isMotivationalNeed) {
    return generateMotivationalResponse(input);
  }
  
  if (context.isSpecificConcept) {
    return generateConceptExplanation(context, responseType);
  }
  
  if (context.hasPartialInfo) {
    return generatePartialResponse(context, responseType);
  }
  
  // Só pergunta se realmente não tiver informação suficiente
  if (context.needsMoreInfo) {
    return generateContextualQuestion(context);
  }
  
  // Resposta padrão mais natural
  return generateNaturalResponse(input, responseType);
};

interface UserContext {
  hasCompleteInfo: boolean;
  hasPartialInfo: boolean;
  isGreeting: boolean;
  isMotivationalNeed: boolean;
  isSpecificConcept: boolean;
  needsMoreInfo: boolean;
  subject?: string;
  purpose?: string;
  level?: string;
  concept?: string;
  requestType?: 'resumo' | 'explicacao' | 'quiz' | 'exemplo' | 'dica';
}

const analyzeUserInput = (input: string): UserContext => {
  const context: UserContext = {
    hasCompleteInfo: false,
    hasPartialInfo: false,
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
  if (input.match(/\b(cansado|cansada|desanimado|desanimada|difícil|não consigo|complicado|chato|tô desanimado)\b/)) {
    context.isMotivationalNeed = true;
    context.needsMoreInfo = false;
    return context;
  }

  // Detectar matérias e contextos
  const subjects = ['história', 'matemática', 'português', 'ciências', 'geografia', 'física', 'química', 'biologia', 'inglês', 'literatura', 'filosofia', 'sociologia'];
  const purposes = ['prova', 'trabalho', 'teste', 'avaliação', 'vestibular', 'enem', 'apresentação', 'seminário'];
  const levels = ['nível 1', 'nível 2', 'nível 3', 'nível 4', 'nível 5', 'básico', 'intermediário', 'avançado', 'fundamental', 'médio'];

  const foundSubject = subjects.find(subject => input.includes(subject));
  const foundPurpose = purposes.find(purpose => input.includes(purpose));
  const foundLevel = levels.find(level => input.includes(level));

  // Detectar padrões como "História para minha prova", "resumo de matemática", etc.
  const directPatterns = [
    /(.+?)\s+para\s+(minha|meu|a|o)?\s*(prova|trabalho|teste)/,
    /resumo\s+de\s+(.+?)(?:\s|$)/,
    /(.+?)\s+do\s+(fundamental|médio|ensino)/,
    /explicar?\s+(.+?)(?:\s|$)/,
    /não entendi\s+(.+?)(?:\s|$)/
  ];

  for (const pattern of directPatterns) {
    const match = input.match(pattern);
    if (match) {
      context.hasCompleteInfo = true;
      context.needsMoreInfo = false;
      
      if (match[1] && subjects.includes(match[1].trim())) {
        context.subject = match[1].trim();
      }
      
      if (input.includes('prova') || input.includes('teste')) {
        context.purpose = 'prova';
      } else if (input.includes('trabalho')) {
        context.purpose = 'trabalho';
      }
      
      if (input.includes('resumo')) {
        context.requestType = 'resumo';
      } else if (input.includes('explicar') || input.includes('não entendi')) {
        context.requestType = 'explicacao';
      }
      
      return context;
    }
  }

  // Se encontrou matéria + contexto, tem informação completa
  if (foundSubject && foundPurpose) {
    context.hasCompleteInfo = true;
    context.needsMoreInfo = false;
    context.subject = foundSubject;
    context.purpose = foundPurpose;
    context.level = foundLevel;
  }
  // Se encontrou só matéria ou só contexto, tem informação parcial
  else if (foundSubject || foundPurpose) {
    context.hasPartialInfo = true;
    context.needsMoreInfo = false;
    context.subject = foundSubject;
    context.purpose = foundPurpose;
    context.level = foundLevel;
  }

  // Detectar conceitos específicos
  const concepts = ['feudalismo', 'fotossíntese', 'equação', 'revolução', 'átomo', 'célula', 'verbo', 'substantivo', 'mitose', 'meiose', 'democracia', 'república'];
  const foundConcept = concepts.find(concept => input.includes(concept));
  
  if (foundConcept || input.includes('não entendi') || input.includes('explica')) {
    context.isSpecificConcept = true;
    context.needsMoreInfo = false;
    context.concept = foundConcept || extractConceptFromInput(input);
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
  } else if (input.includes('como estudar') || input.includes('dica')) {
    context.requestType = 'dica';
  }

  return context;
};

const extractConceptFromInput = (input: string): string => {
  const conceptMatch = input.match(/(?:não entendi|explica|o que é|como funciona)\s+(.+?)(?:\s|$)/);
  return conceptMatch ? conceptMatch[1] : '';
};

const generateDirectContent = (context: UserContext, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const { subject, purpose, level, requestType } = context;
  
  // Gerar conteúdo direto baseado no que foi solicitado
  if (requestType === 'resumo' || (subject && purpose)) {
    return generateSubjectSummary(subject!, purpose, level, responseType);
  }
  
  if (requestType === 'explicacao') {
    return generateSubjectExplanation(subject!, responseType);
  }
  
  if (requestType === 'quiz') {
    return generateQuizContent(subject!, responseType);
  }
  
  if (requestType === 'dica') {
    return generateStudyTips(subject, responseType);
  }
  
  // Fallback para resposta direta
  return generateDirectResponse(context, responseType);
};

const generateSubjectSummary = (subject: string, purpose?: string, level?: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const summaries = {
    história: {
      curto: `📚 **Resumo de História ${purpose ? `para ${purpose}` : ''}**

**Principais períodos:**
• **Pré-História** - Paleolítico, Neolítico, descoberta do fogo
• **Idade Antiga** - Egito, Grécia, Roma, grandes civilizações
• **Idade Média** - Feudalismo, Cruzadas, Igreja Católica
• **Idade Moderna** - Renascimento, Grandes Navegações, Absolutismo
• **Idade Contemporânea** - Revoluções, Guerras Mundiais, mundo atual

💡 **Dica**: Foque nas causas e consequências dos principais eventos!

Quer que eu detalhe algum período específico?`,

      medio: `📚 **Resumo Completo de História ${purpose ? `para ${purpose}` : ''}**

**🏛️ Idade Antiga (4000 a.C. - 476 d.C.)**
• Mesopotâmia: berço da civilização, escrita cuneiforme
• Egito: faraós, pirâmides, mumificação
• Grécia: democracia, filosofia, teatro
• Roma: república, império, direito romano

**🏰 Idade Média (476 - 1453)**
• Feudalismo: sistema político-econômico
• Igreja: poder espiritual e temporal
• Cruzadas: expedições religiosas
• Renascimento Comercial: crescimento das cidades

**🎨 Idade Moderna (1453 - 1789)**
• Renascimento: humanismo, arte, ciência
• Grandes Navegações: descobrimentos
• Reforma Protestante: divisão do cristianismo
• Absolutismo: concentração do poder real

**🏭 Idade Contemporânea (1789 - hoje)**
• Revolução Francesa: liberdade, igualdade, fraternidade
• Revolução Industrial: máquinas, urbanização
• Guerras Mundiais: conflitos globais
• Guerra Fria: capitalismo vs socialismo

Precisa de mais detalhes sobre algum período?`,

      detalhado: `📚 **História Completa ${purpose ? `para ${purpose}` : ''} ${level ? `- ${level}` : ''}**

**🏛️ IDADE ANTIGA (4000 a.C. - 476 d.C.)**

**Mesopotâmia:**
• Localização: entre rios Tigre e Eufrates
• Povos: sumérios, babilônios, assírios
• Contribuições: escrita, roda, código de Hamurabi
• Religião: politeísta, zigurates

**Egito Antigo:**
• Períodos: Antigo, Médio, Novo Reino
• Sociedade: faraó (deus-vivo), sacerdotes, escribas, camponeses
• Religião: politeísta, mumificação, vida após a morte
• Legado: pirâmides, medicina, matemática

**Grécia Antiga:**
• Cidades-Estado: Atenas (democracia), Esparta (militarismo)
• Cultura: filosofia (Sócrates, Platão, Aristóteles), teatro, Olimpíadas
• Política: democracia ateniense (limitada)
• Legado: filosofia, política, arte

**Roma Antiga:**
• Fases: Monarquia, República, Império
• Expansão: conquista do Mediterrâneo
• Direito Romano: base do direito ocidental
• Cristianismo: de perseguição à religião oficial

**🏰 IDADE MÉDIA (476 - 1453)**

**Feudalismo:**
• Estrutura: suserano-vassalo, feudo
• Sociedade: clero, nobreza, servos
• Economia: agrícola, subsistência
• Política: descentralizada

**Igreja Medieval:**
• Poder temporal e espiritual
• Educação: mosteiros, universidades
• Cruzadas: reconquista da Terra Santa
• Inquisição: combate às heresias

Quer que eu continue com Idade Moderna e Contemporânea? Ou prefere focar em algum período específico?`
    },

    matemática: {
      curto: `🔢 **Resumo de Matemática ${purpose ? `para ${purpose}` : ''}**

**Operações Básicas:**
• Adição, subtração, multiplicação, divisão
• Propriedades: comutativa, associativa, distributiva

**Frações e Decimais:**
• Simplificação, operações, conversões

**Geometria:**
• Figuras planas: área e perímetro
• Figuras espaciais: volume

**Álgebra:**
• Equações do 1º e 2º grau
• Sistemas de equações

💡 **Dica**: Pratique muito os exercícios!

Qual tópico você quer que eu explique melhor?`,

      medio: `🔢 **Matemática Completa ${purpose ? `para ${purpose}` : ''}**

**📊 Aritmética:**
• Números naturais, inteiros, racionais, reais
• Operações fundamentais e propriedades
• Frações: simplificação, operações, problemas
• Decimais: conversões, operações
• Porcentagem: cálculos, aplicações

**📐 Geometria Plana:**
• Figuras: triângulo, quadriláteros, círculo
• Perímetro e área de figuras planas
• Teorema de Pitágoras
• Semelhança de triângulos

**📦 Geometria Espacial:**
• Prismas, pirâmides, cilindros, cones, esferas
• Área superficial e volume
• Planificação de sólidos

**🔤 Álgebra:**
• Expressões algébricas
• Equações do 1º grau: resolução e problemas
• Equações do 2º grau: fórmula de Bhaskara
• Sistemas de equações

**📈 Funções:**
• Função do 1º grau: gráfico, coeficientes
• Função do 2º grau: parábola, vértice
• Função exponencial e logarítmica

Precisa de exercícios sobre algum tópico específico?`,

      detalhado: `🔢 **Matemática Detalhada ${purpose ? `para ${purpose}` : ''} ${level ? `- ${level}` : ''}**

**📊 ARITMÉTICA FUNDAMENTAL**

**Conjuntos Numéricos:**
• ℕ (Naturais): 1, 2, 3, 4, ...
• ℤ (Inteiros): ..., -2, -1, 0, 1, 2, ...
• ℚ (Racionais): frações a/b, b≠0
• ℝ (Reais): todos os números da reta

**Operações e Propriedades:**
• Comutativa: a + b = b + a
• Associativa: (a + b) + c = a + (b + c)
• Distributiva: a(b + c) = ab + ac
• Elemento neutro: a + 0 = a, a × 1 = a

**Frações:**
• Simplificação: dividir por MDC
• Soma: denominadores iguais ou MMC
• Multiplicação: numerador × numerador
• Divisão: multiplicar pelo inverso

**📐 GEOMETRIA PLANA**

**Triângulos:**
• Classificação: equilátero, isósceles, escaleno
• Ângulos: acutângulo, retângulo, obtusângulo
• Área: (base × altura) ÷ 2
• Teorema de Pitágoras: a² = b² + c²

**Quadriláteros:**
• Quadrado: 4 lados iguais, 4 ângulos retos
• Retângulo: lados opostos iguais, 4 ângulos retos
• Paralelogramo: lados opostos paralelos
• Trapézio: um par de lados paralelos

**Círculo:**
• Área: π × r²
• Perímetro: 2 × π × r
• π ≈ 3,14159...

Quer que eu continue com álgebra e funções? Ou tem algum exercício específico?`
    }
  };

  const subjectSummaries = summaries[subject as keyof typeof summaries];
  if (subjectSummaries) {
    return subjectSummaries[responseType];
  }

  // Fallback para matérias não mapeadas
  return `📚 **${subject.charAt(0).toUpperCase()}${subject.slice(1)} ${purpose ? `para ${purpose}` : ''}**

Vou te ajudar com ${subject}! 

Ainda não tenho esse conteúdo específico carregado, mas posso te ajudar com:
• Técnicas de estudo para ${subject}
• Como organizar o conteúdo
• Dicas para ${purpose || 'estudar melhor'}

Me conta qual tópico específico de ${subject} você quer estudar que eu te oriento! 🎯`;
};

const generateSubjectExplanation = (subject: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  return `🧠 **Explicação de ${subject.charAt(0).toUpperCase()}${subject.slice(1)}**

Vou explicar os conceitos principais de ${subject} de forma clara e didática!

Qual conceito específico de ${subject} você quer que eu explique? Por exemplo:
${subject === 'história' ? '• Feudalismo, Revolução Francesa, Segunda Guerra...' : ''}
${subject === 'matemática' ? '• Equações, funções, geometria, frações...' : ''}
${subject === 'português' ? '• Classes gramaticais, análise sintática, figuras de linguagem...' : ''}

Me fala o que tá mais difícil que eu quebro em partes simples! 💡`;
};

const generateQuizContent = (subject: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const quizzes = {
    história: `📝 **Quiz de História**

**Pergunta 1:** Qual sistema político-econômico predominou na Europa durante a Idade Média?
a) Capitalismo
b) Feudalismo
c) Socialismo
d) Mercantilismo

**Pergunta 2:** A Revolução Francesa começou em que ano?
a) 1789
b) 1792
c) 1799
d) 1804

**Pergunta 3:** Quem foi o primeiro imperador romano?
a) Júlio César
b) Marco Antônio
c) Augusto
d) Nero

Quer as respostas ou prefere tentar responder primeiro? 🤔`,

    matemática: `📝 **Quiz de Matemática**

**Pergunta 1:** Qual é o resultado de 2x + 5 = 15?
a) x = 5
b) x = 10
c) x = 7
d) x = 3

**Pergunta 2:** A área de um quadrado de lado 6 cm é:
a) 24 cm²
b) 36 cm²
c) 12 cm²
d) 18 cm²

**Pergunta 3:** Qual é a raiz quadrada de 144?
a) 11
b) 12
c) 13
d) 14

Vai tentar resolver ou quer que eu explique como fazer? 💪`
  };

  return quizzes[subject as keyof typeof quizzes] || `📝 **Quiz de ${subject.charAt(0).toUpperCase()}${subject.slice(1)}**

Vou criar um quiz personalizado sobre ${subject}!

Me conta qual tópico específico você quer testar e eu monto perguntas na hora! 🎯

Quer questões de múltipla escolha, verdadeiro/falso ou abertas?`;
};

const generateStudyTips = (subject: string | undefined, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `💡 **Dicas de Estudo ${subject ? `para ${subject.charAt(0).toUpperCase()}${subject.slice(1)}` : ''}**

• **Organize** seu tempo com cronograma
• **Faça resumos** dos pontos principais  
• **Pratique** com exercícios
• **Revise** regularmente
• **Descanse** - seu cérebro precisa!

Quer dicas mais específicas sobre alguma técnica? 🎯`,

    medio: `💡 **Guia de Estudo Eficiente ${subject ? `para ${subject.charAt(0).toUpperCase()}${subject.slice(1)}` : ''}**

**📅 Organização:**
• Crie um cronograma realista
• Divida o conteúdo em blocos pequenos
• Defina metas diárias

**📝 Técnicas de Estudo:**
• Resumos com suas próprias palavras
• Mapas mentais para conectar ideias
• Flashcards para memorização
• Ensine para alguém (ou para o espelho!)

**🧠 Memorização:**
• Repita em intervalos (hoje, amanhã, semana)
• Use associações e analogias
• Crie histórias com o conteúdo

**⚡ Produtividade:**
• Técnica Pomodoro: 25min estudo + 5min pausa
• Elimine distrações (celular longe!)
• Estude no seu melhor horário

Quer que eu detalhe alguma dessas técnicas? 🚀`,

    detalhado: `💡 **Manual Completo de Estudo ${subject ? `para ${subject.charAt(0).toUpperCase()}${subject.slice(1)}` : ''}**

**📅 PLANEJAMENTO ESTRATÉGICO**

**Cronograma Inteligente:**
• Avalie quanto tempo você tem
• Liste todos os tópicos a estudar
• Priorize por dificuldade e importância
• Reserve tempo para revisão
• Inclua pausas e lazer

**Metas SMART:**
• Específicas: "estudar feudalismo"
• Mensuráveis: "fazer 10 exercícios"
• Atingíveis: realistas para seu tempo
• Relevantes: focadas no seu objetivo
• Temporais: com prazo definido

**📝 TÉCNICAS DE APRENDIZADO**

**Método Cornell:**
• Divida a página em 3 partes
• Notas principais no centro
• Palavras-chave na lateral
• Resumo na parte inferior

**Mapas Mentais:**
• Tópico central no meio
• Ramificações para subtemas
• Use cores e símbolos
• Conecte ideias relacionadas

**Técnica Feynman:**
1. Escolha um conceito
2. Explique em linguagem simples
3. Identifique lacunas no conhecimento
4. Volte ao material e simplifique mais

**🧠 ESTRATÉGIAS DE MEMORIZAÇÃO**

**Repetição Espaçada:**
• 1º revisão: no mesmo dia
• 2º revisão: no dia seguinte
• 3º revisão: após 1 semana
• 4º revisão: após 1 mês

**Técnicas Mnemônicas:**
• Acrônimos: primeira letra de cada item
• Rimas e músicas
• Histórias malucas
• Associações visuais

Quer que eu adapte essas técnicas especificamente para ${subject || 'sua matéria'}? 🎯`
  };

  return responses[responseType];
};

const generatePartialResponse = (context: UserContext, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const { subject, purpose } = context;
  
  if (subject && !purpose) {
    return `Legal! ${subject.charAt(0).toUpperCase()}${subject.slice(1)} é uma matéria interessante! 📚

É para prova, trabalho, ou só quer revisar o conteúdo?

Assim eu foco no que você realmente precisa! 🎯`;
  }
  
  if (purpose && !subject) {
    return `Entendi! Você tem ${purpose} chegando! 📝

Qual matéria você precisa estudar? Assim eu preparo o conteúdo certinho para você!

Vamos arrasar nessa ${purpose}! 💪`;
  }
  
  return generateNaturalResponse('', responseType);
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

  if (input.includes('desanimado') || input.includes('desanim')) {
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