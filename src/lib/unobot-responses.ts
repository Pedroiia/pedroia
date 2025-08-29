export const generateBotResponse = (userInput: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const input = userInput.toLowerCase().trim();
  
  // Análise do tipo de pergunta/solicitação
  const requestAnalysis = analyzeRequest(input, userInput);
  
  // Gerar resposta baseada na análise
  return generateContextualResponse(requestAnalysis, responseType, userInput);
};

interface RequestAnalysis {
  type: 'greeting' | 'subject_question' | 'concept_explanation' | 'homework_help' | 'study_tips' | 'quiz_request' | 'motivational' | 'general_question' | 'math_problem' | 'history_question' | 'science_question' | 'language_question';
  subject?: string;
  topic?: string;
  difficulty?: 'basic' | 'intermediate' | 'advanced';
  context?: string;
  originalInput: string;
}

const analyzeRequest = (input: string, originalInput: string): RequestAnalysis => {
  const analysis: RequestAnalysis = {
    type: 'general_question',
    originalInput: originalInput
  };

  // Detectar saudações
  if (input.match(/\b(oi|olá|ola|bom dia|boa tarde|boa noite|hey|e aí|hello|hi)\b/)) {
    analysis.type = 'greeting';
    return analysis;
  }

  // Detectar necessidades motivacionais
  if (input.match(/\b(cansado|cansada|desanimado|desanimada|difícil|não consigo|complicado|chato|tô desanimado|help me|ajuda)\b/)) {
    analysis.type = 'motivational';
    return analysis;
  }

  // Detectar problemas matemáticos
  if (input.match(/\d+|\+|\-|\*|\/|=|equação|resolver|calcular|matemática|math/) || 
      input.includes('x') && input.match(/\d/)) {
    analysis.type = 'math_problem';
    analysis.subject = 'matemática';
    return analysis;
  }

  // Detectar perguntas de história
  if (input.match(/\b(história|history|guerra|revolução|império|rei|rainha|século|idade média|feudalismo|renascimento|descobrimento|colonização|independência|república|ditadura|democracia|napoleão|hitler|segunda guerra|primeira guerra)\b/)) {
    analysis.type = 'history_question';
    analysis.subject = 'história';
    
    // Extrair tópico específico
    const historyTopics = ['feudalismo', 'renascimento', 'descobrimento', 'colonização', 'independência', 'república', 'segunda guerra', 'primeira guerra', 'revolução francesa', 'império romano', 'idade média'];
    analysis.topic = historyTopics.find(topic => input.includes(topic));
    
    return analysis;
  }

  // Detectar perguntas de ciências
  if (input.match(/\b(ciências|science|biologia|física|química|fotossíntese|célula|átomo|molécula|dna|evolução|sistema solar|gravidade|energia|matéria)\b/)) {
    analysis.type = 'science_question';
    analysis.subject = input.includes('biologia') ? 'biologia' : 
                     input.includes('física') ? 'física' : 
                     input.includes('química') ? 'química' : 'ciências';
    return analysis;
  }

  // Detectar perguntas de português/linguagem
  if (input.match(/\b(português|portuguese|gramática|verbo|substantivo|adjetivo|sintaxe|semântica|literatura|texto|redação|ortografia)\b/)) {
    analysis.type = 'language_question';
    analysis.subject = 'português';
    return analysis;
  }

  // Detectar solicitações de quiz
  if (input.match(/\b(quiz|teste|pergunta|questão|exercício|praticar)\b/)) {
    analysis.type = 'quiz_request';
    return analysis;
  }

  // Detectar pedidos de dicas de estudo
  if (input.match(/\b(como estudar|dica|método|técnica|organizar|cronograma|memorizar)\b/)) {
    analysis.type = 'study_tips';
    return analysis;
  }

  // Detectar explicações de conceitos
  if (input.match(/\b(o que é|explique|explicar|como funciona|não entendi|define|definição)\b/)) {
    analysis.type = 'concept_explanation';
    return analysis;
  }

  // Detectar ajuda com lição de casa
  if (input.match(/\b(lição|tarefa|dever|trabalho|prova|teste|exercício|ajuda com)\b/)) {
    analysis.type = 'homework_help';
    return analysis;
  }

  // Detectar matérias específicas
  const subjects = ['matemática', 'história', 'português', 'ciências', 'geografia', 'física', 'química', 'biologia', 'inglês', 'literatura', 'filosofia', 'sociologia'];
  analysis.subject = subjects.find(subject => input.includes(subject));

  if (analysis.subject) {
    analysis.type = 'subject_question';
  }

  return analysis;
};

const generateContextualResponse = (analysis: RequestAnalysis, responseType: 'curto' | 'medio' | 'detalhado', originalInput: string): string => {
  switch (analysis.type) {
    case 'greeting':
      return generateGreeting();
      
    case 'motivational':
      return generateMotivationalSupport(originalInput);
      
    case 'math_problem':
      return generateMathResponse(originalInput, responseType);
      
    case 'history_question':
      return generateHistoryResponse(originalInput, analysis.topic, responseType);
      
    case 'science_question':
      return generateScienceResponse(originalInput, analysis.subject!, responseType);
      
    case 'language_question':
      return generateLanguageResponse(originalInput, responseType);
      
    case 'concept_explanation':
      return generateConceptResponse(originalInput, responseType);
      
    case 'homework_help':
      return generateHomeworkResponse(originalInput, responseType);
      
    case 'quiz_request':
      return generateQuizResponse(originalInput, responseType);
      
    case 'study_tips':
      return generateStudyTipsResponse(originalInput, responseType);
      
    case 'subject_question':
      return generateSubjectResponse(originalInput, analysis.subject!, responseType);
      
    default:
      return generateGeneralResponse(originalInput, responseType);
  }
};

const generateGreeting = (): string => {
  const greetings = [
    `Oi! 👋 Sou o Unobot da Escola Unas Sales! Como posso te ajudar hoje?`,
    `Olá! 😊 Pronto para estudar? No que posso te ajudar?`,
    `E aí! 🎓 Sou seu assistente de estudos. Qual sua dúvida hoje?`
  ];
  return greetings[Math.floor(Math.random() * greetings.length)];
};

const generateMotivationalSupport = (input: string): string => {
  if (input.toLowerCase().includes('cansado') || input.toLowerCase().includes('cansada')) {
    return `Entendo que você está cansado(a) 😔 Estudar pode ser exaustivo mesmo! 

💡 **Algumas dicas para quando estiver cansado:**
• Faça pausas de 10-15 minutos a cada hora
• Tente estudar em blocos menores
• Mude de ambiente ou posição
• Beba água e faça um lanche leve

Quer que eu te ajude com um resumo rápido de alguma matéria para não sobrecarregar? 🤗`;
  }

  if (input.toLowerCase().includes('difícil') || input.toLowerCase().includes('não consigo')) {
    return `Sei que pode parecer difícil, mas você consegue! 💪 

Todo mundo passa por momentos assim. O importante é não desistir!

🎯 **Vamos tentar uma abordagem diferente:**
• Me conta qual parte específica está difícil
• Posso explicar de um jeito mais simples
• Podemos quebrar em pedaços menores
• Ou fazer exercícios práticos

Qual matéria ou conceito está te dando trabalho? Vamos resolver juntos! 🚀`;
  }

  return `Ei, não desanima! 🌟 Estudar tem seus altos e baixos, mas você está no caminho certo!

Lembra que cada dúvida que você tem é uma oportunidade de aprender algo novo. 

Como posso te ajudar hoje? Qual matéria você quer focar? 📚✨`;
};

const generateMathResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  // Detectar se é uma equação específica
  if (input.match(/\d+x|x\s*=|\d+\s*=|resolver/)) {
    return `🔢 **Vamos resolver essa questão de matemática!**

Vejo que você tem um problema matemático aqui. Vou te ajudar passo a passo!

**Para resolver equações, geralmente seguimos:**
1. **Isolar a variável** - deixar o x sozinho de um lado
2. **Fazer operações inversas** - se tem +3, subtraímos 3 dos dois lados
3. **Simplificar** - até chegar na resposta

${responseType === 'detalhado' ? `
**Exemplo prático:**
Se temos 2x + 5 = 15
• Primeiro: 2x = 15 - 5
• Depois: 2x = 10  
• Por fim: x = 10 ÷ 2 = 5

**Verificação:** 2(5) + 5 = 10 + 5 = 15 ✓` : ''}

Quer que eu resolva sua equação específica? Manda ela aí que eu faço passo a passo! 💪`;
  }

  // Resposta geral sobre matemática
  const responses = {
    curto: `🔢 **Matemática**

Posso te ajudar com:
• Equações e problemas
• Geometria e cálculos
• Frações e decimais
• Explicações passo a passo

Qual sua dúvida específica? 🤔`,

    medio: `🔢 **Vamos com a Matemática!**

Adoro ajudar com matemática! Posso explicar:

**📊 Álgebra:**
• Equações do 1º e 2º grau
• Sistemas de equações
• Expressões algébricas

**📐 Geometria:**
• Áreas e perímetros
• Volume de sólidos
• Teorema de Pitágoras

**🔢 Aritmética:**
• Frações e decimais
• Porcentagem
• Regra de três

Qual tópico você quer que eu explique? Ou tem algum exercício específico? 🎯`,

    detalhado: `🔢 **Matemática Completa - Vamos Descomplicar!**

Matemática pode parecer complicada, mas com o método certo fica muito mais fácil! 

**🎯 Como posso te ajudar:**

**📊 Álgebra e Equações:**
• Resolução passo a passo de equações
• Explicação de cada operação
• Verificação das respostas
• Dicas para não errar

**📐 Geometria:**
• Cálculo de áreas (triângulos, quadrados, círculos)
• Volume de prismas, cilindros, esferas
• Aplicação do Teorema de Pitágoras
• Problemas práticos do dia a dia

**🔢 Aritmética:**
• Operações com frações (soma, subtração, multiplicação, divisão)
• Conversão entre frações e decimais
• Cálculos de porcentagem
• Regra de três simples e composta

**💡 Minha metodologia:**
1. **Entendo sua dúvida** específica
2. **Explico a teoria** de forma simples
3. **Mostro exemplos** práticos
4. **Resolvo junto** com você
5. **Dou exercícios** para praticar

Qual sua dúvida específica? Manda o problema que você está tentando resolver! 🚀`
  };

  return responses[responseType];
};

const generateHistoryResponse = (input: string, topic: string | undefined, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  // Se mencionou um tópico específico
  if (topic) {
    if (topic === 'feudalismo') {
      const responses = {
        curto: `🏰 **Feudalismo**

Sistema político-econômico da Idade Média (séc. IX-XV):
• **Estrutura:** Suserano → Vassalo → Servo
• **Base:** Troca de terras por proteção
• **Sociedade:** Clero, Nobreza, Servos
• **Economia:** Agrícola e de subsistência

Era um sistema descentralizado onde o poder estava nas mãos dos senhores feudais. Quer que eu explique alguma parte específica? 🤔`,

        medio: `🏰 **Feudalismo - Sistema Medieval**

O feudalismo foi o sistema que organizou a Europa na Idade Média:

**🏛️ Estrutura Política:**
• **Suserano:** Dono das terras (rei, duque)
• **Vassalo:** Recebe terras em troca de serviços
• **Servo:** Trabalha na terra, não pode sair

**⚔️ Relações Feudais:**
• **Homenagem:** Cerimônia de juramento
• **Feudo:** Terra concedida pelo suserano
• **Obrigações:** Militares e econômicas

**🌾 Economia:**
• Agricultura de subsistência
• Pouco comércio
• Autossuficiência dos feudos

**⛪ Sociedade:**
• Clero (orava)
• Nobreza (guerreava)  
• Servos (trabalhava)

Quer que eu detalhe algum aspecto específico? 📚`,

        detalhado: `🏰 **Feudalismo - Sistema Completo da Idade Média**

O feudalismo foi muito mais que um sistema político - foi toda uma forma de organizar a sociedade medieval!

**🏛️ ESTRUTURA POLÍTICA E SOCIAL**

**Hierarquia Feudal:**
• **Rei:** Topo da pirâmide, dono de todas as terras
• **Duques/Condes:** Grandes senhores feudais
• **Barões:** Senhores menores
• **Cavaleiros:** Guerreiros profissionais
• **Servos:** Base da pirâmide, trabalhadores rurais

**⚔️ RELAÇÕES FEUDAIS**

**Contrato Feudal:**
• **Homenagem:** Cerimônia onde o vassalo jura fidelidade
• **Investidura:** Entrega simbólica do feudo
• **Fidelidade:** Obrigação mútua de proteção e serviço

**Obrigações do Vassalo:**
• Serviço militar (40 dias por ano)
• Conselho ao suserano
• Ajuda financeira em ocasiões especiais

**🌾 ECONOMIA FEUDAL**

**Características:**
• Agricultura de subsistência
• Economia natural (pouco dinheiro)
• Autossuficiência dos feudos
• Técnicas agrícolas primitivas

**Obrigações dos Servos:**
• **Corveia:** Trabalho gratuito nas terras do senhor
• **Talha:** Parte da produção para o senhor
• **Banalidades:** Taxas por usar moinho, forno, etc.

**⛪ PAPEL DA IGREJA**
• Maior proprietária de terras
• Legitimava o sistema ("vontade divina")
• Educação nos mosteiros
• Influência política enorme

**🏰 DECLÍNIO (séc. XI-XV)**
• Renascimento comercial
• Crescimento das cidades
• Fortalecimento do poder real
• Peste Negra
• Guerra dos Cem Anos

O feudalismo moldou toda a Europa medieval e suas influências duraram séculos! Quer que eu explique algum aspecto específico com mais detalhes? 🎓`
      };
      return responses[responseType];
    }
  }

  // Resposta geral sobre história
  const responses = {
    curto: `📚 **História**

Posso te ajudar com:
• Períodos históricos
• Eventos importantes
• Personagens históricos
• Causas e consequências

Qual período ou evento você quer saber? 🤔`,

    medio: `📚 **História - Vamos Viajar no Tempo!**

Adoro história! Posso explicar sobre:

**🏛️ Idade Antiga:**
• Civilizações (Egito, Grécia, Roma)
• Grandes impérios
• Invenções importantes

**🏰 Idade Média:**
• Feudalismo
• Cruzadas
• Formação dos reinos

**🎨 Idade Moderna:**
• Renascimento
• Grandes Navegações
• Absolutismo

**🏭 Idade Contemporânea:**
• Revoluções
• Guerras Mundiais
• Mundo atual

Qual período te interessa mais? Ou tem algum evento específico? 📖`,

    detalhado: `📚 **História Completa - Entendendo o Passado**

A história nos ajuda a entender como chegamos até aqui! Vou te ajudar com qualquer período ou evento.

**🎯 Como abordo a História:**

**📖 Contexto Completo:**
• Causas dos eventos
• Como aconteceram
• Consequências
• Conexões com outros fatos

**👥 Personagens Importantes:**
• Quem foram
• O que fizeram
• Por que foram importantes
• Seu impacto na história

**🌍 Conexões Globais:**
• Como eventos se relacionam
• Influências entre civilizações
• Mudanças ao longo do tempo

**📊 Análise Crítica:**
• Diferentes pontos de vista
• Fontes históricas
• Interpretações
• Lições para hoje

**🏛️ Principais Períodos que Domino:**
• **Pré-História:** Evolução humana, primeiras civilizações
• **Idade Antiga:** Egito, Mesopotâmia, Grécia, Roma
• **Idade Média:** Feudalismo, Igreja, Cruzadas, formação da Europa
• **Idade Moderna:** Renascimento, Navegações, Absolutismo, Iluminismo
• **Idade Contemporânea:** Revoluções, Imperialismo, Guerras Mundiais, mundo atual

**🇧🇷 História do Brasil:**
• Período Colonial
• Independência
• Império
• República
• Era Vargas
• Ditadura Militar
• Nova República

Qual período, evento ou personagem você quer conhecer melhor? Vamos mergulhar na história! 🚀`
  };

  return responses[responseType];
};

const generateScienceResponse = (input: string, subject: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  if (input.toLowerCase().includes('fotossíntese')) {
    const responses = {
      curto: `🌱 **Fotossíntese**

Processo onde plantas produzem seu próprio alimento:
• **Ingredientes:** Luz solar + CO₂ + H₂O
• **Resultado:** Glicose + O₂
• **Local:** Cloroplastos (folhas verdes)
• **Importância:** Produz oxigênio que respiramos

É como a "cozinha" da planta! Quer que eu explique alguma parte específica? 🌿`,

      medio: `🌱 **Fotossíntese - A Cozinha das Plantas**

A fotossíntese é o processo mais importante para a vida na Terra!

**🔬 Como Funciona:**
• **Entrada:** Luz solar, gás carbônico (CO₂), água (H₂O)
• **Processamento:** Clorofila captura luz solar
• **Saída:** Glicose (alimento) + oxigênio (O₂)

**📍 Onde Acontece:**
• **Cloroplastos:** Organelas das células vegetais
• **Clorofila:** Pigmento verde que captura luz
• **Principalmente:** Folhas das plantas

**🌍 Importância:**
• Produz oxigênio que respiramos
• Base da cadeia alimentar
• Remove CO₂ da atmosfera
• Fonte de energia para quase toda vida

**⚡ Equação Simplificada:**
6CO₂ + 6H₂O + luz solar → C₆H₁₂O₆ + 6O₂

É literalmente como as plantas "comem" luz solar! Incrível, né? 🌟`,

      detalhado: `🌱 **Fotossíntese - O Processo Mais Importante da Terra**

A fotossíntese é o processo que sustenta praticamente toda a vida no nosso planeta!

**🔬 PROCESSO DETALHADO**

**Fase Clara (Reações de Hill):**
• **Local:** Tilacoides dos cloroplastos
• **Função:** Captura energia luminosa
• **Resultado:** Produz ATP e NADPH
• **Subproduto:** Liberação de O₂

**Fase Escura (Ciclo de Calvin):**
• **Local:** Estroma dos cloroplastos
• **Função:** Fixa CO₂ em moléculas orgânicas
• **Resultado:** Produção de glicose
• **Energia:** Usa ATP e NADPH da fase clara

**🌿 ESTRUTURAS ENVOLVIDAS**

**Cloroplastos:**
• Organelas especializadas
• Contêm clorofila (pigmento verde)
• Dupla membrana
• Tilacoides organizados em granas

**Estômatos:**
• Poros nas folhas
• Controlam entrada de CO₂
• Regulam perda de água
• Abrem e fecham conforme necessidade

**🌍 IMPORTÂNCIA ECOLÓGICA**

**Para as Plantas:**
• Produção de alimento próprio
• Crescimento e desenvolvimento
• Armazenamento de energia

**Para o Planeta:**
• **Produção de O₂:** Todo oxigênio atmosférico vem da fotossíntese
• **Remoção de CO₂:** Ajuda controlar efeito estufa
• **Base alimentar:** Todos os seres vivos dependem direta ou indiretamente
• **Combustíveis fósseis:** Petróleo e carvão são fotossíntese antiga

**⚡ EQUAÇÃO COMPLETA:**
6CO₂ + 12H₂O + energia luminosa → C₆H₁₂O₆ + 6O₂ + 6H₂O

**🔄 CURIOSIDADES:**
• Uma árvore grande produz oxigênio para 2 pessoas por dia
• Algas marinhas fazem 70% da fotossíntese mundial
• Plantas fazem fotossíntese há 3,5 bilhões de anos
• Sem fotossíntese, não existiria vida complexa na Terra

A fotossíntese é literalmente o que permite a vida como conhecemos! Quer que eu explique alguma parte específica? 🌟`
    };
    return responses[responseType];
  }

  // Resposta geral sobre ciências
  const responses = {
    curto: `🔬 **Ciências**

Posso explicar sobre:
• Biologia (vida e organismos)
• Física (movimento e energia)
• Química (átomos e moléculas)
• Experimentos e conceitos

Qual sua dúvida específica? 🧪`,

    medio: `🔬 **Ciências - Desvendando o Mundo!**

Adoro ciências! Posso te ajudar com:

**🧬 Biologia:**
• Células e organismos
• Fotossíntese e respiração
• Evolução e genética
• Ecossistemas

**⚛️ Química:**
• Átomos e moléculas
• Reações químicas
• Tabela periódica
• Estados da matéria

**🌌 Física:**
• Movimento e forças
• Energia e trabalho
• Luz e som
• Eletricidade

Qual área te interessa mais? Ou tem algum conceito específico? 🎯`,

    detalhado: `🔬 **Ciências Completas - Explorando o Universo**

As ciências nos ajudam a entender como tudo funciona, desde o menor átomo até as maiores galáxias!

**🎯 Como Ensino Ciências:**

**🧬 BIOLOGIA - A Ciência da Vida**
• **Células:** Unidades básicas da vida
• **Sistemas:** Como o corpo funciona
• **Ecologia:** Relações entre seres vivos
• **Evolução:** Como a vida se desenvolveu
• **Genética:** Como características passam de pais para filhos

**⚛️ QUÍMICA - A Ciência da Matéria**
• **Átomos:** Blocos básicos de tudo
• **Moléculas:** Como átomos se combinam
• **Reações:** Como substâncias se transformam
• **Estados:** Sólido, líquido, gasoso
• **Aplicações:** Medicamentos, materiais, energia

**🌌 FÍSICA - A Ciência do Movimento e Energia**
• **Mecânica:** Como as coisas se movem
• **Energia:** Diferentes tipos e transformações
• **Ondas:** Som, luz, radiação
• **Eletricidade:** Como funciona e aplicações
• **Astronomia:** Planetas, estrelas, universo

**🔬 MÉTODO CIENTÍFICO**
• **Observação:** O que vemos?
• **Hipótese:** O que achamos que acontece?
• **Experimento:** Como testamos?
• **Conclusão:** O que aprendemos?

**💡 CONEXÕES COM O DIA A DIA**
• Por que o céu é azul?
• Como funciona o celular?
• Por que precisamos comer?
• Como os remédios funcionam?
• Por que chove?

**🌟 CURIOSIDADES CIENTÍFICAS**
• Seu corpo troca todas as células a cada 7 anos
• A luz do Sol demora 8 minutos para chegar aqui
• Você compartilha 50% do DNA com uma banana
• Um raio é 5x mais quente que a superfície do Sol

Qual conceito científico você quer explorar? Vamos descobrir juntos! 🚀`
  };

  return responses[responseType];
};

const generateLanguageResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `📝 **Português**

Posso ajudar com:
• Gramática (verbos, substantivos, etc.)
• Ortografia e acentuação
• Interpretação de texto
• Redação e escrita

Qual sua dúvida específica? ✍️`,

    medio: `📝 **Português - Dominando Nossa Língua!**

Vou te ajudar com português! Posso explicar:

**📖 Gramática:**
• Classes de palavras
• Sintaxe (sujeito, predicado)
• Concordância verbal e nominal
• Regência e crase

**✍️ Redação:**
• Estrutura de textos
• Argumentação
• Coesão e coerência
• Diferentes gêneros textuais

**📚 Literatura:**
• Escolas literárias
• Análise de obras
• Figuras de linguagem
• Interpretação

**🔤 Ortografia:**
• Acentuação
• Uso de hífen
• Palavras difíceis

Qual aspecto você quer focar? 🎯`,

    detalhado: `📝 **Português Completo - Dominando Nossa Língua**

O português é rico e complexo, mas com as técnicas certas fica muito mais fácil!

**🎯 COMO ENSINO PORTUGUÊS:**

**📖 GRAMÁTICA DESCOMPLICADA**

**Classes de Palav ras:**
• **Substantivos:** Nomeiam seres, objetos, sentimentos
• **Adjetivos:** Caracterizam substantivos
• **Verbos:** Indicam ação, estado, fenômeno
• **Advérbios:** Modificam verbos, adjetivos, outros advérbios
• **Preposições, conjunções, artigos:** Conectam e determinam

**Análise Sintática:**
• **Sujeito:** Quem pratica a ação
• **Predicado:** O que se diz sobre o sujeito
• **Complementos:** Objetos direto e indireto
• **Adjuntos:** Adverbial e adnominal

**✍️ REDAÇÃO E ESCRITA**

**Estrutura Textual:**
• **Introdução:** Apresenta o tema
• **Desenvolvimento:** Argumenta e explica
• **Conclusão:** Fecha o raciocínio

**Coesão e Coerência:**
• **Coesão:** Conectivos que ligam ideias
• **Coerência:** Lógica interna do texto
• **Progressão:** Desenvolvimento das ideias

**📚 LITERATURA E INTERPRETAÇÃO**

**Figuras de Linguagem:**
• **Metáfora:** Comparação implícita
• **Metonímia:** Substituição de termos
• **Hipérbole:** Exagero intencional
• **Ironia:** Dizer o contrário do que pensa

**Gêneros Textuais:**
• **Narrativo:** Conta uma história
• **Descritivo:** Caracteriza algo
• **Dissertativo:** Argumenta sobre um tema
• **Injuntivo:** Dá instruções

**🔤 ORTOGRAFIA E ACENTUAÇÃO**

**Regras de Acentuação:**
• **Oxítonas:** Acentuam terminadas em a, e, o, em, ens
• **Paroxítonas:** Não acentuam terminadas em a, e, o, em, ens
• **Proparoxítonas:** Todas são acentuadas

**💡 DICAS PRÁTICAS:**
• Leia muito para melhorar vocabulário
• Pratique redação regularmente
• Use dicionário quando tiver dúvidas
• Revise sempre seus textos

Qual aspecto do português você quer dominar? Vamos praticar juntos! 🚀`
  };

  return responses[responseType];
};

const generateConceptResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  // Extrair o conceito da pergunta
  const concept = input.match(/(?:o que é|explique|explicar|como funciona|não entendi|define|definição)\s+(.+?)(?:\?|$)/i);
  const conceptName = concept ? concept[1].trim() : 'esse conceito';

  const responses = {
    curto: `🧠 **Explicando: ${conceptName}**

Vou explicar ${conceptName} de forma simples e clara!

${conceptName.toLowerCase().includes('átomo') ? 
  'Átomo é a menor parte da matéria. Como um LEGO microscópico que forma tudo!' :
  `Preciso de mais contexto sobre ${conceptName} para dar a melhor explicação.`}

Quer que eu detalhe mais ou tem alguma parte específica? 💡`,

    medio: `🧠 **Entendendo: ${conceptName}**

Vou quebrar ${conceptName} em partes simples para você!

**📖 Definição:**
${conceptName.toLowerCase().includes('átomo') ? 
  'Átomo é a menor unidade da matéria que mantém as propriedades de um elemento químico.' :
  `${conceptName} é um conceito importante que vou explicar detalhadamente.`}

**🔍 Como funciona:**
${conceptName.toLowerCase().includes('átomo') ? 
  'Átomos se combinam para formar moléculas, que formam tudo que vemos!' :
  'Vou explicar o funcionamento passo a passo.'}

**💡 Exemplo prático:**
${conceptName.toLowerCase().includes('átomo') ? 
  'Imagine LEGOs microscópicos - cada peça é um átomo, e juntando eles você constrói tudo!' :
  'Vou dar exemplos do dia a dia para ficar mais claro.'}

Quer que eu foque em algum aspecto específico? 🎯`,

    detalhado: `🧠 **Explicação Completa: ${conceptName}**

Vou explicar ${conceptName} de forma que você nunca mais esqueça!

**📖 DEFINIÇÃO COMPLETA**
${conceptName.toLowerCase().includes('átomo') ? 
  `Átomo é a menor unidade da matéria que ainda mantém as propriedades químicas de um elemento. É composto por:
• **Núcleo:** Prótons (carga +) e nêutrons (sem carga)
• **Eletrosfera:** Elétrons (carga -) orbitando o núcleo` :
  `${conceptName} é um conceito fundamental que preciso explicar com mais detalhes baseado no contexto específico.`}

**🔬 COMO FUNCIONA**
${conceptName.toLowerCase().includes('átomo') ? 
  `• Átomos se ligam através de forças eletromagnéticas
• Formam moléculas quando se combinam
• Diferentes combinações = diferentes substâncias
• São indestrutíveis em reações químicas normais` :
  'Vou explicar o mecanismo de funcionamento detalhadamente.'}

**🌍 EXEMPLOS PRÁTICOS**
${conceptName.toLowerCase().includes('átomo') ? 
  `• Água (H₂O): 2 átomos de hidrogênio + 1 de oxigênio
• Sal (NaCl): 1 átomo de sódio + 1 de cloro
• Seu corpo: trilhões de átomos trabalhando juntos
• Ar que respira: átomos de nitrogênio e oxigênio` :
  'Vou mostrar onde você encontra isso no dia a dia.'}

**🎯 POR QUE É IMPORTANTE**
${conceptName.toLowerCase().includes('átomo') ? 
  `• Base de toda química e física
• Explica como medicamentos funcionam
• Fundamento da tecnologia moderna
• Chave para entender o universo` :
  'Vou explicar a importância e aplicações.'}

**💡 CURIOSIDADES**
${conceptName.toLowerCase().includes('átomo') ? 
  `• Um átomo é 99,9% espaço vazio
• Se um átomo fosse do tamanho de um estádio, o núcleo seria uma bolinha de gude
• Você troca todos os átomos do seu corpo a cada 7 anos
• Átomos do seu corpo vieram de estrelas que explodiram` :
  'Fatos interessantes sobre o conceito.'}

Quer que eu explique alguma parte específica com mais detalhes? Ou tem outras dúvidas relacionadas? 🚀`
  };

  return responses[responseType];
};

const generateHomeworkResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `📚 **Ajuda com Lição**

Vou te ajudar! 💪

Me conta:
• Qual matéria?
• Qual o exercício específico?
• Onde você está com dificuldade?

Vamos resolver juntos passo a passo! 🎯`,

    medio: `📚 **Vamos Resolver Sua Lição!**

Adoro ajudar com tarefas! 🤓

**🎯 Como posso ajudar:**
• Explicar conceitos que você não entendeu
• Resolver exercícios passo a passo
• Dar dicas de como abordar problemas
• Revisar suas respostas

**📝 Para te ajudar melhor, preciso saber:**
• Qual a matéria?
• Qual tipo de exercício?
• Qual parte está difícil?
• Você já tentou resolver?

Manda sua dúvida que vamos descomplicar! 💡`,

    detalhado: `📚 **Assistência Completa para Sua Lição**

Vou ser seu parceiro de estudos para resolver essa tarefa! 🎓

**🎯 MINHA METODOLOGIA DE AJUDA:**

**1. Diagnóstico da Dificuldade:**
• Identifico exatamente onde você está travado
• Analiso que conceitos precisam ser revisados
• Entendo seu nível atual no assunto

**2. Explicação dos Conceitos:**
• Reviso a teoria necessária
• Explico de forma simples e clara
• Uso exemplos práticos
• Conecto com conhecimentos que você já tem

**3. Resolução Passo a Passo:**
• Quebro o problema em partes menores
• Explico cada etapa detalhadamente
• Mostro diferentes formas de resolver
• Ensino a verificar se a resposta está certa

**4. Prática e Fixação:**
• Sugiro exercícios similares
• Dou dicas para não errar
• Ensino técnicas de estudo
• Preparo você para próximas tarefas

**📝 TIPOS DE AJUDA QUE OFEREÇO:**

**Matemática:**
• Equações e problemas
• Geometria e cálculos
• Interpretação de enunciados
• Verificação de resultados

**Ciências:**
• Conceitos e teorias
• Experimentos e observações
• Análise de dados
• Relatórios científicos

**História/Geografia:**
• Pesquisas e trabalhos
• Análise de fontes
• Cronologias e mapas
• Interpretação de eventos

**Português:**
• Interpretação de textos
• Gramática e ortografia
• Redações e resumos
• Análise literária

**💡 IMPORTANTE:**
• Não faço a lição por você - ensino como fazer
• Foco em você aprender, não só ter a resposta
• Adapto explicações ao seu ritmo
• Sempre disponível para tirar dúvidas

Agora me conta: qual sua lição e onde está a dificuldade? Vamos resolver juntos! 🚀`
  };

  return responses[responseType];
};

const generateQuizResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `📝 **Quiz Time!**

Vou criar um quiz para você! 🎯

Me conta:
• Sobre qual matéria?
• Quantas perguntas?
• Nível: fácil, médio ou difícil?

Vamos testar seus conhecimentos! 💪`,

    medio: `📝 **Criando Quiz Personalizado!**

Que ótima ideia! Quizzes são excelentes para fixar o aprendizado! 🧠

**🎯 Tipos de quiz que posso fazer:**
• **Múltipla escolha** - com 4 alternativas
• **Verdadeiro ou Falso** - com justificativas
• **Perguntas abertas** - para desenvolver raciocínio
• **Associação** - conectar conceitos

**📚 Matérias disponíveis:**
• Matemática, História, Ciências
• Português, Geografia, Física
• Ou qualquer tópico específico

**⚡ Níveis de dificuldade:**
• Básico, Intermediário, Avançado

Me fala sobre qual assunto você quer o quiz e eu monto na hora! 🚀`,

    detalhado: `📝 **Sistema Completo de Quiz Educacional**

Vou criar um quiz personalizado que vai realmente testar e melhorar seus conhecimentos! 🎓

**🎯 METODOLOGIA DO QUIZ:**

**Tipos de Questões:**
• **Múltipla Escolha:** 4 alternativas com distratores inteligentes
• **Verdadeiro/Falso:** Com explicação do porquê
• **Questões Abertas:** Para desenvolver argumentação
• **Associação:** Conectar conceitos relacionados
• **Análise:** Interpretar gráficos, textos, situações

**📊 Níveis Progressivos:**
• **Básico:** Conceitos fundamentais
• **Intermediário:** Aplicação prática
• **Avançado:** Análise crítica e síntese

**🎨 Estrutura Pedagógica:**
• **Aquecimento:** Questões mais fáceis para ganhar confiança
• **Desenvolvimento:** Dificuldade crescente
• **Desafio:** Questões que integram múltiplos conceitos
• **Aplicação:** Situações do mundo real

**📚 MATÉRIAS E TÓPICOS:**

**Matemática:**
• Aritmética, Álgebra, Geometria
• Funções, Estatística, Probabilidade

**História:**
• Períodos históricos, Eventos importantes
• Personagens, Causas e consequências

**Ciências:**
• Biologia, Física, Química
• Meio ambiente, Corpo humano

**Português:**
• Gramática, Literatura, Interpretação
• Redação, Ortografia

**💡 RECURSOS ESPECIAIS:**

**Feedback Inteligente:**
• Explicação detalhada de cada resposta
• Dicas de onde estudar mais
• Conexões com outros tópicos
• Sugestões de melhoria

**Sistema de Pontuação:**
• Pontos por acerto
• Bônus por sequência
• Ranking de desempenho
• Metas de aprendizado

**Análise de Desempenho:**
• Pontos fortes e fracos
• Tópicos para revisar
• Progresso ao longo do tempo
• Sugestões personalizadas

**🎊 EXEMPLO DE QUIZ:**
Se você pedir "Quiz de História sobre Segunda Guerra":
• 10 questões variadas
• Mistura fatos, causas, consequências
• Inclui mapas e cronologia
• Feedback educativo completo

Agora me conta: sobre qual assunto você quer o quiz? Quantas questões? Que nível de dificuldade? Vamos criar algo desafiador e educativo! 🚀`
  };

  return responses[responseType];
};

const generateStudyTipsResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `💡 **Dicas de Estudo**

**Técnicas eficazes:**
• Pomodoro (25min + 5min pausa)
• Resumos com suas palavras
• Ensine para alguém
• Revise em intervalos
• Elimine distrações

Quer dicas específicas para alguma matéria? 🎯`,

    medio: `💡 **Guia de Estudo Eficiente**

Vou te ensinar técnicas que realmente funcionam! 📚

**⏰ Organização do Tempo:**
• **Técnica Pomodoro:** 25min estudo + 5min pausa
• **Cronograma realista:** Divida conteúdo em blocos
• **Priorização:** Foque no mais importante primeiro

**🧠 Técnicas de Memorização:**
• **Resumos ativos:** Escreva com suas palavras
• **Mapas mentais:** Conecte ideias visualmente
• **Flashcards:** Para conceitos e fórmulas
• **Ensinar:** Explique para alguém ou espelho

**📖 Métodos de Leitura:**
• **Pré-leitura:** Folheie antes de ler
• **Leitura ativa:** Faça perguntas e anotações
• **Revisão:** Releia pontos importantes

**🎯 Ambiente de Estudo:**
• Local silencioso e organizado
• Boa iluminação
• Celular longe ou no silencioso
• Materiais organizados

Quer que eu detalhe alguma técnica específica? 🚀`,

    detalhado: `💡 **Manual Completo de Técnicas de Estudo**

Vou te ensinar métodos científicamente comprovados para estudar melhor! 🎓

**⏰ GESTÃO DE TEMPO E ORGANIZAÇÃO**

**Técnica Pomodoro:**
• 25 minutos de estudo focado
• 5 minutos de pausa
• A cada 4 pomodoros, pausa de 30min
• Use timer para controlar

**Cronograma Inteligente:**
• Liste tudo que precisa estudar
• Estime tempo necessário para cada tópico
• Distribua ao longo da semana
• Reserve tempo para revisão
• Inclua pausas e lazer

**Priorização (Matriz de Eisenhower):**
• **Urgente + Importante:** Faça primeiro
• **Importante + Não urgente:** Programe
• **Urgente + Não importante:** Delegue ou minimize
• **Não urgente + Não importante:** Elimine

**🧠 TÉCNICAS DE MEMORIZAÇÃO**

**Método Cornell:**
• Divida página em 3 seções
• Notas principais no centro
• Palavras-chave na lateral esquerda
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

**Repetição Espaçada:**
• 1ª revisão: mesmo dia
• 2ª revisão: dia seguinte
• 3ª revisão: 1 semana depois
• 4ª revisão: 1 mês depois

**📖 ESTRATÉGIAS DE LEITURA**

**Leitura Ativa:**
• Faça perguntas antes de ler
• Anote pontos importantes
• Resuma cada seção
• Conecte com conhecimento prévio

**Técnica SQ3R:**
• **Survey:** Examine o material
• **Question:** Formule perguntas
• **Read:** Leia ativamente
• **Recite:** Recite o que aprendeu
• **Review:** Revise regularmente

**🎯 AMBIENTE E CONDIÇÕES IDEAIS**

**Espaço Físico:**
• Mesa organizada e limpa
• Cadeira confortável
• Boa iluminação (natural se possível)
• Temperatura agradável (18-22°C)
• Silêncio ou música instrumental suave

**Preparação Mental:**
• Durma bem (7-9 horas)
• Alimente-se adequadamente
• Hidrate-se regularmente
• Faça exercícios físicos
• Pratique mindfulness

**📱 GESTÃO DE DISTRAÇÕES**

**Tecnologia:**
• Celular no silencioso ou em outro cômodo
• Apps bloqueadores de sites
• Notificações desligadas
• Use tecnologia a seu favor (apps de estudo)

**💡 TÉCNICAS POR MATÉRIA**

**Matemática:**
• Pratique muito exercícios
• Entenda conceitos antes de decorar fórmulas
• Refaça exercícios que errou
• Crie resumos de fórmulas

**História:**
• Crie cronologias
• Conecte eventos (causa-consequência)
• Use mapas mentais
• Relacione com atualidades

**Ciências:**
• Faça experimentos mentais
• Use analogias
• Desenhe processos
• Conecte teoria com prática

**Português:**
• Leia muito e variado
• Pratique redação regularmente
• Faça exercícios de gramática
• Analise textos literários

**🎊 DICAS EXTRAS:**

• **Estude em grupos:** Discuta e ensine
• **Varie métodos:** Não use sempre a mesma técnica
• **Celebre conquistas:** Reconheça seu progresso
• **Seja paciente:** Aprendizado leva tempo
• **Mantenha consistência:** Pouco todo dia é melhor que muito de vez em quando

Quer que eu adapte essas técnicas para sua situação específica? Ou tem alguma matéria que precisa de estratégias especiais? 🚀`
  };

  return responses[responseType];
};

const generateSubjectResponse = (input: string, subject: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `📚 **${subject.charAt(0).toUpperCase()}${subject.slice(1)}**

Vou te ajudar com ${subject}! 

Qual sua dúvida específica? Pode ser:
• Conceitos que não entendeu
• Exercícios para resolver
• Resumos de tópicos
• Dicas de estudo

Me conta o que você precisa! 🎯`,

    medio: `📚 **Vamos com ${subject.charAt(0).toUpperCase()}${subject.slice(1)}!**

Adoro ajudar com ${subject}! Posso te auxiliar com:

**📖 Explicações:**
• Conceitos fundamentais
• Teorias e definições
• Processos e métodos
• Conexões entre tópicos

**💪 Prática:**
• Resolução de exercícios
• Exemplos práticos
• Aplicações no dia a dia
• Dicas para não errar

**📝 Organização:**
• Resumos estruturados
• Mapas mentais
• Cronogramas de estudo
• Material de revisão

Qual aspecto de ${subject} você quer focar hoje? Me conta sua dúvida específica! 🚀`,

    detalhado: `📚 **${subject.charAt(0).toUpperCase()}${subject.slice(1)} Completo - Seu Guia de Aprendizado**

Vou ser seu parceiro completo em ${subject}! Aqui está como posso te ajudar:

**🎯 ABORDAGEM PERSONALIZADA:**

**Diagnóstico:**
• Identifico seu nível atual
• Entendo suas dificuldades específicas
• Adapto explicações ao seu ritmo
• Foco nos seus objetivos

**Metodologia:**
• Explico teoria de forma simples
• Uso exemplos práticos e relevantes
• Conecto com conhecimentos que você já tem
• Pratico com exercícios progressivos

**📖 CONTEÚDO ESTRUTURADO:**

**Conceitos Fundamentais:**
• Definições claras e precisas
• Explicações passo a passo
• Analogias para facilitar compreensão
• Conexões entre diferentes tópicos

**Aplicação Prática:**
• Exercícios resolvidos detalhadamente
• Problemas do mundo real
• Dicas e macetes importantes
• Erros comuns e como evitar

**📝 RECURSOS DE APOIO:**

**Material de Estudo:**
• Resumos organizados por tópicos
• Mapas mentais visuais
• Listas de fórmulas/conceitos importantes
• Cronogramas de revisão

**Acompanhamento:**
• Verifico se você entendeu cada parte
• Adapto explicações se necessário
• Sugiro exercícios complementares
• Estou sempre disponível para dúvidas

**💡 ESTRATÉGIAS ESPECÍFICAS PARA ${subject.toUpperCase()}:**

${subject === 'matemática' ? `
• **Resolução passo a passo** de problemas
• **Visualização** de conceitos abstratos
• **Prática intensiva** com exercícios variados
• **Conexão** entre diferentes áreas da matemática` : ''}

${subject === 'história' ? `
• **Contextualização** de eventos históricos
• **Cronologias** para organizar informações
• **Análise** de causas e consequências
• **Conexões** com o mundo atual` : ''}

${subject === 'ciências' ? `
• **Experimentos mentais** para visualizar conceitos
• **Analogias** com situações do dia a dia
• **Diagramas** para processos complexos
• **Aplicações práticas** dos conceitos` : ''}

${subject === 'português' ? `
• **Análise textual** detalhada
• **Prática** de redação e gramática
• **Interpretação** de diferentes gêneros
• **Técnicas** de escrita eficaz` : ''}

**🌟 MEU COMPROMISSO:**
• Não paro até você entender completamente
• Adapto ao seu estilo de aprendizado
• Celebro cada conquista sua
• Mantenho você motivado e confiante

Agora me conta: qual tópico específico de ${subject} você quer dominar? Qual sua dúvida ou dificuldade atual? Vamos transformar isso em conhecimento sólido! 🚀`
  };

  return responses[responseType];
};

const generateGeneralResponse = (input: string, responseType: 'curto' | 'medio' | 'detalhado'): string => {
  const responses = {
    curto: `🤔 **Interessante!**

Vou te ajudar com isso! 

Para dar a melhor resposta, me conta um pouco mais sobre:
• Qual matéria estamos falando?
• É para alguma situação específica?

Assim posso personalizar minha ajuda! 💡`,

    medio: `🤔 **Vamos Conversar Sobre Isso!**

Que legal que você trouxe essa questão! 😊

Para te dar uma resposta mais útil e personalizada, me ajuda com algumas informações:

**📚 Sobre o conteúdo:**
• Qual matéria ou área?
• É algo específico ou geral?
• Você já tem algum conhecimento sobre?

**🎯 Sobre o contexto:**
• É para prova, trabalho ou curiosidade?
• Tem algum prazo?
• Qual nível de detalhamento você precisa?

Assim eu posso adaptar minha explicação exatamente para o que você precisa! 🚀`,

    detalhado: `🤔 **Vamos Explorar Essa Questão Juntos!**

Que ótimo que você trouxe essa pergunta! Adoro quando estudantes são curiosos e questionadores! 🌟

**🎯 PARA TE AJUDAR DA MELHOR FORMA:**

**Análise da Sua Pergunta:**
Vejo que você está interessado em aprender sobre esse tópico. Para criar uma resposta que realmente vai te ajudar e fazer sentido para você, preciso entender melhor o contexto.

**📖 Informações que me Ajudam:**

**Sobre o Conteúdo:**
• Qual área do conhecimento estamos falando?
• É um conceito novo para você ou já tem alguma base?
• Tem algum aspecto específico que mais te interessa?
• Está relacionado a alguma matéria da escola?

**Sobre o Contexto:**
• É para alguma atividade específica (prova, trabalho, apresentação)?
• Você tem algum prazo ou urgência?
• Prefere explicação mais teórica ou prática?
• Quer exemplos do dia a dia ou mais técnicos?

**Sobre Seu Estilo de Aprendizado:**
• Você aprende melhor com explicações visuais?
• Prefere analogias e comparações?
• Gosta de exercícios práticos?
• Quer material para revisar depois?

**💡 COMO VOU TE AJUDAR:**

**Resposta Personalizada:**
• Adapto a linguagem ao seu nível
• Uso exemplos relevantes para você
• Foco no que você realmente precisa saber
• Organizo a informação de forma clara

**Recursos Complementares:**
• Posso criar resumos estruturados
• Sugerir exercícios para praticar
• Dar dicas de como estudar o tópico
• Indicar conexões com outros assuntos

**Acompanhamento:**
• Verifico se você entendeu
• Esclareço dúvidas que surgirem
• Adapto a explicação se necessário
• Sugiro próximos passos de estudo

**🌟 MINHA FILOSOFIA:**
Acredito que não existe pergunta boba ou simples demais. Cada dúvida é uma oportunidade de aprender algo novo e construir conhecimento sólido!

Agora me conta mais detalhes sobre o que você quer saber! Quanto mais específico você for, melhor eu posso te ajudar! 🚀`
  };

  return responses[responseType];
};