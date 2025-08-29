export const generateBotResponse = (userInput: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const input = userInput.toLowerCase();
  
  // Detectar tipo de pergunta
  if (input.includes('resumo') || input.includes('resumir')) {
    return generateSummaryResponse(input, responseType);
  }
  
  if (input.includes('explicar') || input.includes('explique') || input.includes('o que é')) {
    return generateExplanationResponse(input, responseType);
  }
  
  if (input.includes('quiz') || input.includes('exercício') || input.includes('pergunta')) {
    return generateQuizResponse(input, responseType);
  }
  
  if (input.includes('exemplo') || input.includes('prático')) {
    return generateExampleResponse(input, responseType);
  }
  
  // Respostas motivacionais e de apoio
  if (input.includes('ajuda') || input.includes('não entendo') || input.includes('difícil')) {
    return generateSupportResponse(responseType);
  }
  
  // Saudações
  if (input.includes('oi') || input.includes('olá') || input.includes('bom dia') || input.includes('boa tarde')) {
    return generateGreetingResponse(responseType);
  }
  
  // Resposta padrão educacional
  return generateDefaultEducationalResponse(input, responseType);
};

const generateSummaryResponse = (input: string, type: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `📝 **Resumo Curto**

Claro! Vou te ajudar com um resumo objetivo sobre esse tópico.

💡 **Dica**: Para um resumo mais específico, me conte qual matéria ou conceito você quer que eu resuma!

🎯 **Próximo passo**: Seja mais específico sobre o tema que você quer estudar.`,

    medio: `📖 **Resumo Médio**

Perfeito! Adoro ajudar com resumos! 🎓

Para criar o melhor resumo para você, preciso saber:
• Qual matéria você está estudando?
• Qual tópico específico?
• É para prova ou trabalho?

💡 **Exemplo**: "Preciso de um resumo sobre fotossíntese para a prova de biologia"

🌟 **Lembre-se**: Um bom resumo conecta os conceitos principais de forma clara e objetiva!`,

    detalhado: `📚 **Resumo Detalhado**

Que ótimo que você quer estudar com resumos! Essa é uma das melhores técnicas de aprendizado! 🌟

**Como posso te ajudar melhor:**

🔍 **Seja específico sobre:**
• Matéria (Matemática, História, Ciências, etc.)
• Tópico ou capítulo
• Nível de profundidade que você precisa
• Se é para prova, trabalho ou revisão geral

📋 **Tipos de resumo que posso fazer:**
• **Tópicos organizados** - Lista dos pontos principais
• **Mapa mental** - Conexões entre conceitos
• **Resumo narrativo** - Explicação fluida do conteúdo
• **Esquemas visuais** - Estrutura visual do tema

💡 **Exemplo prático**: 
"Preciso de um resumo sobre a Segunda Guerra Mundial para a prova de história, focando nas causas e consequências"

🎯 **Minha missão**: Transformar conteúdo complexo em algo claro e fácil de entender para você!`
  };
  
  return responses[type];
};

const generateExplanationResponse = (input: string, type: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `🧠 **Explicação Simples**

Vou explicar de forma clara e fácil! 

💡 Me conte qual conceito você quer entender melhor e eu vou quebrar em partes simples.

🎯 **Dica**: Quanto mais específico você for, melhor eu posso te ajudar!`,

    medio: `🧠 **Vamos Entender Juntos!**

Adoro explicar conceitos! É assim que o aprendizado fica mais fácil! 📚

**Para uma explicação perfeita, me conte:**
• Qual conceito você quer entender?
• Em que matéria ele aparece?
• Qual parte está mais confusa?

💡 **Meu método de explicação:**
1. **Conceito básico** - O que é de forma simples
2. **Como funciona** - O processo ou mecanismo  
3. **Exemplo prático** - Situação do dia a dia
4. **Conexões** - Como se relaciona com outros temas

🌟 **Lembre-se**: Não existe pergunta boba! Toda dúvida é uma oportunidade de aprender!`,

    detalhado: `🧠 **Explicação Completa e Didática**

Que alegria! Explicar conceitos é uma das minhas partes favoritas! 🎓✨

**Minha abordagem pedagógica:**

🔍 **Diagnóstico da dúvida:**
• Identifico exatamente onde está a dificuldade
• Analiso o nível de conhecimento prévio necessário
• Adapto a linguagem para seu nível

📖 **Método de explicação em camadas:**
1. **Definição simples** - Em palavras do dia a dia
2. **Conceito técnico** - Terminologia correta
3. **Como funciona** - Processo passo a passo
4. **Por que é importante** - Relevância e aplicações
5. **Exemplos múltiplos** - Situações variadas
6. **Analogias** - Comparações com coisas conhecidas

🎯 **Técnicas que uso:**
• **Storytelling** - Transformo conceitos em histórias
• **Analogias visuais** - Comparo com situações familiares
• **Exemplos práticos** - Mostro onde você vê isso na vida real
• **Conexões interdisciplinares** - Como se relaciona com outras matérias

💡 **Exemplo de como explico:**
Se você perguntar "O que é fotossíntese?", eu explico:
- Como uma "cozinha da planta" (analogia)
- O processo químico (técnico)
- Por que é vital para a vida (importância)
- Onde você vê isso acontecendo (prático)

🌟 **Meu compromisso**: Não paro até você entender completamente! Pode fazer quantas perguntas precisar!`
  };
  
  return responses[type];
};

const generateQuizResponse = (input: string, type: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `📝 **Quiz Rápido**

Vou criar um quiz para testar seus conhecimentos!

🎯 Me diga sobre qual matéria/tópico você quer o quiz e eu preparo perguntas na hora!

💡 **Tipos**: Múltipla escolha, verdadeiro/falso, ou perguntas abertas.`,

    medio: `📝 **Criação de Quiz Personalizado**

Que ótima ideia! Quizzes são excelentes para fixar o aprendizado! 🎯

**Para criar o quiz perfeito:**
• Qual matéria ou tópico?
• Quantas perguntas você quer?
• Que tipo prefere: múltipla escolha, V/F, ou abertas?
• É para revisão ou teste de conhecimento?

🌟 **Tipos de quiz que posso criar:**
• **Revisão rápida** - 5 perguntas essenciais
• **Teste completo** - 10-15 perguntas variadas
• **Quiz desafio** - Perguntas mais elaboradas

💡 **Depois do quiz, eu dou feedback detalhado sobre cada resposta!**`,

    detalhado: `📝 **Sistema Completo de Quiz Educacional**

Excelente escolha! Os quizzes são uma das ferramentas mais eficazes para consolidar o aprendizado! 🎓🎯

**Minha metodologia de criação de quizzes:**

🎨 **Tipos de questões que desenvolvo:**
• **Múltipla escolha** - Com distratores inteligentes
• **Verdadeiro/Falso** - Com justificativas
• **Perguntas abertas** - Para desenvolver raciocínio
• **Associação** - Conectar conceitos
• **Análise de casos** - Aplicação prática
• **Questões visuais** - Com descrições de imagens/gráficos

📊 **Níveis de dificuldade:**
• **Básico** - Conceitos fundamentais
• **Intermediário** - Aplicação de conhecimentos
• **Avançado** - Análise crítica e síntese

🎯 **Estrutura pedagógica:**
1. **Aquecimento** - Questões mais fáceis para ganhar confiança
2. **Desenvolvimento** - Questões progressivamente mais complexas
3. **Desafio** - Questões que integram múltiplos conceitos
4. **Aplicação** - Situações práticas e reais

💡 **Recursos especiais:**
• **Feedback imediato** - Explicação detalhada de cada resposta
• **Dicas de estudo** - Onde revisar conceitos que erraram
• **Pontuação motivacional** - Sistema de pontos e conquistas
• **Revisão inteligente** - Foco nos pontos de maior dificuldade

🌟 **Exemplo de quiz que posso criar:**
Se você pedir "Quiz sobre sistema solar":
- 10 questões variadas
- Mistura conceitos básicos e aplicações
- Inclui curiosidades motivadoras
- Feedback educativo em cada resposta

🎊 **Meu objetivo**: Tornar a revisão divertida e eficaz, transformando estudo em um jogo educativo!`
  };
  
  return responses[type];
};

const generateExampleResponse = (input: string, type: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `💡 **Exemplo Prático**

Vou dar exemplos do dia a dia para você entender melhor!

🎯 Me conte qual conceito você quer ver na prática e eu mostro onde encontrar no seu cotidiano.

✨ **Dica**: Exemplos práticos fazem tudo ficar mais claro!`,

    medio: `💡 **Exemplos Práticos e Aplicações**

Perfeito! Exemplos práticos são a chave para entender qualquer conceito! 🌟

**Como posso te ajudar:**
• Qual conceito você quer ver aplicado?
• Em que contexto: casa, escola, trabalho, natureza?
• Você prefere exemplos simples ou mais elaborados?

🎯 **Tipos de exemplos que dou:**
• **Cotidiano** - Situações do dia a dia
• **Profissionais** - Como é usado no trabalho
• **Natureza** - Fenômenos naturais
• **Tecnologia** - Aplicações modernas

💡 **Meu objetivo**: Conectar a teoria com sua realidade!`,

    detalhado: `💡 **Exemplos Práticos e Aplicações Reais**

Que estratégia inteligente! Exemplos práticos são a ponte entre teoria e realidade! 🌉✨

**Minha abordagem para exemplos educativos:**

🔍 **Categorias de exemplos que desenvolvo:**

**🏠 Cotidiano doméstico:**
• Situações familiares que todos conhecem
• Atividades rotineiras que ilustram conceitos
• Objetos e fenômenos caseiros

**🌍 Mundo natural:**
• Fenômenos da natureza
• Comportamentos de animais e plantas
• Processos geológicos e climáticos

**🏭 Aplicações tecnológicas:**
• Como a ciência está nos aparelhos que usamos
• Inovações que mudaram nossa vida
• Processos industriais simplificados

**🎨 Analogias criativas:**
• Comparações com esportes, música, culinária
• Metáforas que facilitam a compreensão
• Histórias que ilustram conceitos abstratos

**📱 Mundo digital:**
• Como conceitos aparecem na internet
• Aplicativos que usam esses princípios
• Redes sociais e comunicação

🎯 **Metodologia dos exemplos:**
1. **Identificação** - Onde você já viu isso sem perceber
2. **Explicação** - Como o conceito funciona no exemplo
3. **Conexão** - Por que esse exemplo é perfeito
4. **Variações** - Outros contextos similares
5. **Aplicação** - Como você pode usar esse conhecimento

💡 **Exemplo de como trabalho:**
Se você perguntar sobre "pressão atmosférica":
- **Cotidiano**: Por que o canudo funciona
- **Natureza**: Como os pássaros voam em altitudes
- **Tecnologia**: Como funciona a panela de pressão
- **Analogia**: Como uma "manta invisível" de ar
- **Aplicação**: Previsão do tempo

🌟 **Meu compromisso**: Fazer você dizer "Ah, agora entendi!" através de exemplos que fazem sentido para você!`
  };
  
  return responses[type];
};

const generateSupportResponse = (type: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `🤗 **Estou Aqui Para Ajudar!**

Não se preocupe! Todo mundo tem dificuldades às vezes. 

💪 Vamos resolver isso juntos, passo a passo!

🎯 Me conte exatamente onde você está com dificuldade.`,

    medio: `🤗 **Apoio e Motivação**

Ei, respira fundo! É completamente normal ter dificuldades! 💙

**Lembre-se:**
•  Todo grande estudante já passou por isso
• Cada dúvida é uma oportunidade de crescer
• Você é mais capaz do que imagina!

💪 **Vamos juntos:**
1. Me conte qual parte está difícil
2. Vamos quebrar em pedaços menores
3. Explicamos cada parte devagar
4. Praticamos até ficar claro

🌟 **Você consegue! Estou aqui para te apoiar em cada passo!**`,

    detalhado: `🤗 **Apoio Educacional e Motivação**

Olha só, primeiro quero que você saiba: sentir dificuldade é NORMAL e faz parte do processo de aprendizado! 💙🎓

**Vamos conversar sobre isso:**

🧠 **Por que às vezes é difícil:**
• Cada pessoa tem seu ritmo de aprendizado
• Alguns conceitos são naturalmente mais complexos
• Às vezes falta apenas uma explicação diferente
• O cérebro precisa de tempo para processar informações novas

💪 **Estratégias que vamos usar juntos:**

**🔄 Método da decomposição:**
• Vamos quebrar o problema em partes pequenas
• Resolvemos uma parte de cada vez
• Celebramos cada pequena vitória

**🎯 Abordagem personalizada:**
• Identifico seu estilo de aprendizado
• Adapto as explicações para você
• Uso exemplos que fazem sentido para sua realidade

**🌱 Construção gradual:**
• Começamos do que você já sabe
• Adicionamos conhecimento aos poucos
• Conectamos tudo no final

**🎊 Motivação constante:**
• Reconheço seus esforços
• Celebro seu progresso
• Lembro você de suas conquistas anteriores

🌟 **Mensagem especial para você:**
Você chegou até aqui porque é determinado(a)! Cada dificuldade que você enfrenta hoje está te preparando para ser um(a) estudante ainda melhor amanhã. 

💡 **Minha promessa**: Não vou desistir de você, então não desista de si mesmo(a)! Vamos transformar essa dificuldade em uma nova conquista!

🎯 **Próximo passo**: Me conte exatamente onde você está travado(a) e vamos resolver isso juntos, no seu ritmo!`
  };
  
  return responses[type];
};

const generateGreetingResponse = (type: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `👋 **Olá!**

Que bom te ver aqui! Sou o Unobot da Escola Unas Sales! 

🎓 Como posso te ajudar nos estudos hoje?`,

    medio: `👋 **Olá! Bem-vindo(a)!**

Que alegria ter você aqui! Eu sou o Unobot, seu assistente educacional da Escola Unas Sales! 🎓✨

**Estou aqui para:**
• Resumir matérias
• Explicar conceitos difíceis  
• Criar quizzes e exercícios
• Dar exemplos práticos
• Te motivar nos estudos!

🌟 **Como posso te ajudar hoje? Qual matéria vamos estudar?**`,

    detalhado: `👋 **Olá! Seja muito bem-vindo(a) ao seu espaço de aprendizado!**

Que felicidade ter você aqui! Eu sou o Unobot, seu assistente educacional oficial da Escola Unas Sales! 🎓🌟

**Quem eu sou:**
Sou um assistente criado especialmente para tornar seus estudos mais claros, organizados e motivadores! Minha missão é ser seu parceiro de aprendizado, sempre paciente, criativo e focado no seu sucesso acadêmico.

**🎯 Como posso transformar seus estudos:**

**📚 Resumos inteligentes:**
• Transformo conteúdos complexos em resumos claros
• Organizo informações de forma lógica e memorável
• Adapto o nível de detalhamento às suas necessidades

**🧠 Explicações didáticas:**
• Quebro conceitos difíceis em partes simples
• Uso analogias e exemplos do seu cotidiano
• Explico quantas vezes for necessário, de formas diferentes

**📝 Exercícios personalizados:**
• Crio quizzes e atividades sob medida
• Desenvolvo perguntas que testam sua compreensão real
• Dou feedback detalhado para cada resposta

**💡 Conexões práticas:**
• Mostro onde você encontra os conceitos na vida real
• Crio pontes entre diferentes matérias
• Torno o aprendizado relevante e interessante

**🌟 Motivação constante:**
• Celebro suas conquistas e progressos
• Te encorajo nos momentos de dificuldade
• Mantenho o foco no seu potencial e crescimento

**🎊 Meu compromisso com você:**
Estou aqui para fazer sua jornada educacional mais leve, eficaz e prazerosa. Não importa qual seja sua dúvida ou dificuldade - vamos resolver juntos!

**🚀 Vamos começar?**
Me conte: qual matéria você está estudando ou em que posso te ajudar hoje? Estou animado para ser parte do seu sucesso acadêmico!`
  };
  
  return responses[type];
};

const generateDefaultEducationalResponse = (input: string, type: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `🎓 **Vamos Estudar!**

Interessante! Vou te ajudar com isso.

💡 Para dar a melhor resposta, me conte mais detalhes sobre o que você precisa.

🎯 **Dica**: Seja específico sobre a matéria ou conceito!`,

    medio: `🎓 **Pronto Para Te Ajudar!**

Que legal! Adoro quando os alunos vêm com perguntas! 📚

**Para te ajudar melhor, preciso saber:**
• Qual matéria estamos falando?
• É para prova, trabalho ou curiosidade?
• Qual seu nível atual sobre o assunto?

💡 **Posso ajudar com:**
• Explicações detalhadas
• Resumos organizados
• Exercícios práticos
• Exemplos do cotidiano

🌟 **Vamos transformar sua dúvida em conhecimento!**`,

    detalhado: `🎓 **Seu Assistente Educacional em Ação!**

Que ótimo! Adoro quando os estudantes trazem suas questões! Isso mostra curiosidade e vontade de aprender! 🌟📚

**Vamos trabalhar juntos nesta questão:**

🔍 **Análise da sua pergunta:**
Vejo que você está interessado em aprender sobre esse tópico. Para te dar a resposta mais útil e personalizada, vou precisar entender melhor o contexto.

**🎯 Informações que me ajudam a te ajudar melhor:**

**📖 Sobre o conteúdo:**
• Qual matéria específica?
• Que nível de profundidade você precisa?
• É um conceito novo ou você já tem alguma base?

**🎪 Sobre o contexto:**
• É para uma prova ou trabalho?
• Você tem prazo específico?
• Prefere explicação teórica ou prática?

**🧠 Sobre seu estilo de aprendizado:**
• Você aprende melhor com exemplos visuais?
• Prefere analogias e comparações?
• Gosta de exercícios práticos?

**💡 Como posso te apoiar:**

**📚 Explicações adaptadas:**
• Linguagem adequada ao seu nível
• Exemplos relevantes para sua realidade
• Conexões com conhecimentos que você já tem

**🎯 Recursos educacionais:**
• Resumos estruturados e organizados
• Mapas mentais e esquemas visuais
• Quizzes para testar compreensão
• Exercícios práticos e aplicações

**🌟 Acompanhamento personalizado:**
• Verifico se você entendeu cada parte
• Adapto a explicação se necessário
• Ofereço material complementar
• Estou sempre disponível para dúvidas

**🚀 Próximos passos:**
Me dê mais detalhes sobre o que você precisa e vamos criar um plano de estudo perfeito para você! Lembre-se: não existe pergunta pequena demais ou grande demais - estou aqui para te apoiar em toda sua jornada de aprendizado!

**💙 Minha missão**: Fazer você se sentir confiante e preparado(a) para qualquer desafio acadêmico!`
  };
  
  return responses[type];
};