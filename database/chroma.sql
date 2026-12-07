-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Tempo de geração: 30/11/2026 às 17:24
-- Versão do servidor: 10.4.32-MariaDB
-- Versão do PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `chroma2`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `communication_profiles`
--

CREATE TABLE `communication_profiles` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `profile_type` enum('PREDOMINANTE','MISTO_2','MISTO_3','EQUILIBRADO') NOT NULL,
  `visual_color` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `communication_profiles`
--

INSERT INTO `communication_profiles` (`id`, `name`, `profile_type`, `visual_color`) VALUES
(1, 'O Determinado', 'PREDOMINANTE', 'Vermelho'),
(2, 'O Comunicador', 'PREDOMINANTE', 'Amarelo'),
(3, 'O Cooperativo', 'PREDOMINANTE', 'Verde'),
(4, 'O Analítico', 'PREDOMINANTE', 'Azul'),
(5, 'O Estratega', 'MISTO_2', 'Roxo'),
(6, 'O Dinamizador', 'MISTO_2', 'Laranja'),
(7, 'O Líder Colaborativo', 'MISTO_2', 'Castanho'),
(8, 'O Conector', 'MISTO_2', 'Verde-lima'),
(9, 'O Criativo Analítico', 'MISTO_2', 'Verde-azulado'),
(10, 'O Organizador Cooperativo', 'MISTO_2', 'Turquesa'),
(11, 'O Mobilizador', 'MISTO_3', 'Gradiente'),
(12, 'O Inovador Estratégico', 'MISTO_3', 'Gradiente'),
(13, 'O Gestor Equilibrado', 'MISTO_3', 'Gradiente'),
(14, 'O Colaborador Criativo', 'MISTO_3', 'Gradiente'),
(15, 'O Versátil', 'EQUILIBRADO', 'Gradiente');

-- --------------------------------------------------------

--
-- Estrutura para tabela `communication_styles`
--

CREATE TABLE `communication_styles` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `color_hex` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `communication_styles`
--

INSERT INTO `communication_styles` (`id`, `name`, `color_hex`) VALUES
(1, 'Vermelho', '#EF393E'),
(2, 'Amarelo', '#F8DD3F'),
(3, 'Verde', '#5AC846'),
(4, 'Azul', '#3F85E5');

-- --------------------------------------------------------

--
-- Estrutura para tabela `conversations`
--

CREATE TABLE `conversations` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `scenario_id` int(11) NOT NULL,
  `style_id` int(11) NOT NULL,
  `started_at` datetime DEFAULT current_timestamp(),
  `finished_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `conversation_feedback`
--

CREATE TABLE `conversation_feedback` (
  `id` int(11) NOT NULL,
  `conversation_id` int(11) NOT NULL,
  `clarity_feedback` text DEFAULT NULL,
  `tone_feedback` text DEFAULT NULL,
  `adaptation_feedback` text DEFAULT NULL,
  `improvement_suggestion` text DEFAULT NULL,
  `score` int(11) DEFAULT NULL,
  `summary` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `messages`
--

CREATE TABLE `messages` (
  `id` int(11) NOT NULL,
  `conversation_id` int(11) NOT NULL,
  `sender` enum('USER','AI') DEFAULT NULL,
  `content` text DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `profile_content`
--

CREATE TABLE `profile_content` (
  `id` int(11) NOT NULL,
  `profile_id` int(11) NOT NULL,
  `section_name` varchar(100) DEFAULT NULL,
  `section_order` int(11) DEFAULT NULL,
  `content` longtext DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `profile_content`
--

INSERT INTO `profile_content` (`id`, `profile_id`, `section_name`, `section_order`, `content`) VALUES
(1, 1, 'Sobre Ti', 1, 'A personalidade vermelha é determinada, independente e orientada para resultados.'),
(2, 13, 'Pontos a Melhorar', 4, 'Evita centralizar decisões; comunica de forma acessível; não deixes que a procura de equilíbrio atrase ações necessárias.'),
(3, 13, 'Conselho Personalizado', 25, 'Define critérios transparentes; envolve as pessoas relevantes; comunica decisões e motivos; acompanha resultados e ajusta o plano quando necessário.'),
(4, 14, 'Sobre Ti', 1, 'Combinas expressividade, empatia e organização. Gostas de trocar ideias, compreender pessoas e transformar contributos diferentes em propostas estruturadas.'),
(5, 14, 'Pontos Fortes', 3, 'Incentivas a criatividade coletiva; escutas perspetivas; facilitas a participação; organizas ideias e ajudas a desenvolver soluções partilhadas.'),
(6, 14, 'Pontos a Melhorar', 4, 'Evita perder o foco entre muitas ideias; toma posição quando necessário; distingue sugestões interessantes de ações prioritárias.'),
(7, 14, 'Conselho Personalizado', 25, 'Regista as ideias; agrupa-as por temas; escolhe prioridades com o grupo; define responsáveis e próximos passos sem perder abertura à criatividade.'),
(8, 15, 'Sobre Ti', 1, 'Apresentas uma distribuição relativamente equilibrada entre os quatro estilos de comunicação. Podes ajustar a forma de comunicar ao contexto, às pessoas e às necessidades da situação.'),
(9, 15, 'Pontos Fortes', 3, 'Consegues combinar clareza, entusiasmo, empatia e organização; consideras diferentes perspetivas; tens flexibilidade para adaptar a comunicação.'),
(10, 15, 'Pontos a Melhorar', 4, 'Evita adaptar-te tanto aos outros que percas a tua própria posição; identifica qual a abordagem mais útil em cada situação; mantém consistência nas decisões.'),
(11, 15, 'Conselho Personalizado', 25, 'Avalia o contexto antes de escolher como comunicar; combina escuta e clareza; ajusta o nível de detalhe; procura manter equilíbrio entre objetivos, relações e informação.'),
(12, 1, 'Pontos Fortes', 3, 'Expressas opiniões com clareza; tomas decisões com iniciativa; manténs o foco nos objetivos; consegues mobilizar uma conversa para chegar a uma solução.'),
(13, 1, 'Pontos a Melhorar', 4, 'Abranda quando a outra pessoa precisa de mais tempo; evita que a objetividade seja interpretada como impaciência; escuta opiniões diferentes antes de fechar uma decisão.'),
(14, 1, 'Conselho Personalizado', 25, 'Explica o objetivo e o motivo das tuas decisões; faz perguntas antes de concluir; adapta o tom ao contexto; confirma se todos compreenderam os próximos passos.'),
(15, 2, 'Sobre Ti', 1, 'Tens uma comunicação expressiva, sociável e entusiasta. Gostas de partilhar ideias, conversar e criar ligação com as pessoas. A interação e a criatividade ajudam-te a participar.'),
(16, 2, 'Pontos Fortes', 3, 'Transmites energia e entusiasmo; crias proximidade; apresentas ideias de forma apelativa; incentivas a participação e consegues tornar as conversas dinâmicas.'),
(17, 2, 'Pontos a Melhorar', 4, 'Procura manter o foco no assunto; dá espaço para outras pessoas falarem; confirma detalhes importantes; evita assumir que todos interpretaram a mensagem da mesma forma.'),
(18, 2, 'Conselho Personalizado', 25, 'Organiza as ideias principais antes de falar; resume decisões no final; combina entusiasmo com informação concreta; convida os outros a contribuir.'),
(19, 3, 'Sobre Ti', 1, 'Tens uma comunicação empática, paciente e colaborativa. Valorizas relações positivas, a compreensão mútua e decisões que tenham em conta as pessoas envolvidas.'),
(20, 3, 'Pontos Fortes', 3, 'Escutas com atenção; demonstras disponibilidade; procuras reduzir tensões; facilitas a cooperação e ajudas a criar um ambiente de confiança.'),
(21, 3, 'Pontos a Melhorar', 4, 'Expressa as tuas necessidades com clareza; não evites todos os desacordos; estabelece limites quando necessário; reconhece que discordar também pode ser construtivo.'),
(22, 3, 'Conselho Personalizado', 25, 'Partilha a tua opinião mesmo quando é diferente; coloca limites respeitosos; confirma responsabilidades; procura soluções que conciliem as necessidades sem ignorar as tuas.'),
(23, 4, 'Sobre Ti', 1, 'Tens uma comunicação organizada, metódica e lógica. Gostas de compreender os detalhes, reunir informação e estruturar ideias antes de chegar a uma conclusão.'),
(24, 4, 'Pontos Fortes', 3, 'Explicas assuntos com rigor; identificas inconsistências; organizas informação; ponderas consequências e valorizas decisões fundamentadas.'),
(25, 4, 'Pontos a Melhorar', 4, 'Evita prolongar demasiado a análise; aceita que nem sempre existe informação completa; considera também o impacto emocional da mensagem; comunica a conclusão de forma simples.'),
(26, 4, 'Conselho Personalizado', 25, 'Começa pela ideia principal; separa factos de hipóteses; define quando existe informação suficiente para decidir; adapta o nível de detalhe a quem te ouve.'),
(27, 5, 'Sobre Ti', 1, 'Combinas determinação com análise. Procuras alcançar objetivos, mas valorizas o planeamento, a lógica e a informação que sustenta cada decisão.'),
(28, 5, 'Pontos Fortes', 3, 'Planeias com foco; avalias riscos; organizas prioridades; transformas problemas complexos em passos concretos e manténs a orientação para resultados.'),
(29, 5, 'Pontos a Melhorar', 4, 'Evita insistir apenas no teu plano; partilha o raciocínio sem sobrecarregar os outros com detalhes; mantém abertura a alternativas e a mudanças de contexto.'),
(30, 5, 'Conselho Personalizado', 25, 'Apresenta primeiro o objetivo e depois os dados essenciais; explica os critérios da decisão; pede contributos antes de fechar o plano; define ações e prazos claros.'),
(31, 6, 'Sobre Ti', 1, 'Combinas energia, expressividade e determinação. Gostas de envolver pessoas, defender ideias e transformar conversas em ação.'),
(32, 6, 'Pontos Fortes', 3, 'Mobilizas os outros; comunicas com confiança; transmites entusiasmo; tens iniciativa e consegues dar impulso a projetos e decisões.'),
(33, 6, 'Pontos a Melhorar', 4, 'Evita decidir demasiado depressa; confirma se todos tiveram oportunidade de participar; acompanha o entusiasmo com planeamento e atenção aos detalhes.'),
(34, 6, 'Conselho Personalizado', 25, 'Define prioridades antes de agir; escuta objeções sem as interpretar como resistência; resume quem faz o quê; acompanha as ideias com passos realistas.'),
(35, 7, 'Sobre Ti', 1, 'Juntas assertividade e cooperação. Procuras orientar a conversa e alcançar objetivos sem perder de vista as pessoas e as relações envolvidas.'),
(36, 7, 'Pontos Fortes', 3, 'Assumes responsabilidade; procuras consensos práticos; defendes posições com firmeza; apoias o grupo e facilitas a resolução de problemas.'),
(37, 7, 'Pontos a Melhorar', 4, 'Evita assumir todas as responsabilidades; aceita que nem sempre será possível agradar a todos; comunica desacordos de forma direta e respeitosa.'),
(38, 7, 'Conselho Personalizado', 25, 'Distribui tarefas e decisões; pergunta de que apoio os outros precisam; explica limites e prioridades; procura equilíbrio entre resultados e participação.'),
(39, 8, 'Sobre Ti', 1, 'Combinas sociabilidade e empatia. Gostas de criar relações, aproximar pessoas e manter uma comunicação acessível e positiva.'),
(40, 8, 'Pontos Fortes', 3, 'Crias ligações entre pessoas; escutas diferentes perspetivas; facilitas a colaboração; comunicas de forma próxima e acolhedora.'),
(41, 8, 'Pontos a Melhorar', 4, 'Não deixes que o desejo de harmonia esconda problemas; mantém o foco nos objetivos; expressa discordâncias e limites quando necessário.'),
(42, 8, 'Conselho Personalizado', 25, 'Resume os acordos; confirma responsabilidades; aborda assuntos difíceis com respeito; mantém a proximidade sem evitar decisões.'),
(43, 9, 'Sobre Ti', 1, 'Combinas criatividade e curiosidade com organização e pensamento lógico. Gostas de explorar possibilidades, mas também de compreender como as ideias podem funcionar.'),
(44, 9, 'Pontos Fortes', 3, 'Geras alternativas; fazes perguntas relevantes; relacionas informação; consegues estruturar ideias originais e avaliar a sua viabilidade.'),
(45, 9, 'Pontos a Melhorar', 4, 'Evita analisar todas as possibilidades indefinidamente; transforma ideias em prioridades; comunica propostas de forma simples e não apenas conceptual.'),
(46, 9, 'Conselho Personalizado', 25, 'Apresenta a ideia, a razão e o próximo passo; testa alternativas em pequena escala; define critérios de avaliação; aceita contributos que melhorem a solução.'),
(47, 10, 'Sobre Ti', 1, 'Combinas paciência, método e colaboração. Valorizas processos claros, relações estáveis e uma organização que permita trabalhar em conjunto.'),
(48, 10, 'Pontos Fortes', 3, 'Organizas tarefas; escutas com paciência; acompanhas compromissos; contribuis para ambientes previsíveis e cooperativos.'),
(49, 10, 'Pontos a Melhorar', 4, 'Adapta-te quando os planos mudam; evita esperar por consenso absoluto; comunica prioridades e dificuldades atempadamente.'),
(50, 10, 'Conselho Personalizado', 25, 'Define etapas e responsabilidades em conjunto; sinaliza alterações cedo; procura soluções práticas; mantém a flexibilidade sem perder organização.'),
(51, 11, 'Sobre Ti', 1, 'Reúnes determinação, expressividade e empatia. Consegues defender objetivos, envolver pessoas e considerar diferentes necessidades durante a comunicação.'),
(52, 11, 'Pontos Fortes', 3, 'Incentivas a participação; transmites energia; assumes iniciativa; aproximas pessoas em torno de objetivos comuns.'),
(53, 11, 'Pontos a Melhorar', 4, 'Equilibra o ritmo com a escuta; evita dispersar a conversa; garante que as decisões consideram quem é menos expressivo.'),
(54, 11, 'Conselho Personalizado', 25, 'Explica o propósito comum; dá voz a diferentes participantes; transforma entusiasmo em tarefas concretas; confirma que todos conhecem os próximos passos.'),
(55, 12, 'Sobre Ti', 1, 'Combinas determinação, criatividade e análise. Procuras soluções novas, mas gostas de avaliar a sua utilidade e orientar a implementação para objetivos.'),
(56, 12, 'Pontos Fortes', 3, 'Propões melhorias; analisas problemas por diferentes ângulos; tens iniciativa; consegues ligar visão, planeamento e execução.'),
(57, 12, 'Pontos a Melhorar', 4, 'Evita privilegiar apenas soluções ambiciosas; valida as ideias com quem será afetado; aceita ajustar o plano perante novas evidências.'),
(58, 12, 'Conselho Personalizado', 25, 'Apresenta o problema antes da solução; explica benefícios e riscos; recolhe opiniões; define uma experiência ou etapa concreta para testar a proposta.'),
(59, 13, 'Sobre Ti', 1, 'Combinas determinação, cooperação e análise. Procuras organizar pessoas e tarefas, tomar decisões fundamentadas e manter em consideração o impacto no grupo.'),
(60, 13, 'Pontos Fortes', 3, 'Estruturas processos; ponderas decisões; assumes responsabilidades; procuras conciliar objetivos, qualidade e colaboração.'),
(61, 1, 'Frase que Te Define', 2, 'Transformar uma intenção numa ação é o meu ponto de partida.'),
(62, 1, 'O Que Te Motiva', 5, 'Metas claras, autonomia e desafios com resultados observáveis podem dar-te energia.'),
(63, 1, 'O Que Te Desmotiva', 6, 'Reuniões sem decisões, obstáculos repetidos e responsabilidades pouco claras podem frustrar-te.'),
(64, 1, 'Como Tomas Decisões', 7, 'Começas pelo objetivo, comparas caminhos e tendes a escolher o mais eficaz. Experimenta ouvir uma alternativa antes de fechar a decisão.'),
(65, 1, 'Estilo de Comunicação', 8, 'Preferes mensagens diretas e pedidos concretos. Explicar o motivo de uma decisão ajuda a evitar que a firmeza pareça imposição.'),
(66, 1, 'Nas Amizades e Relações', 9, 'Podes demonstrar cuidado através de ações práticas. Reserva também tempo para ouvir sem tentar resolver imediatamente o problema.'),
(67, 1, 'Maior Medo', 10, 'Uma preocupação possível é perder autonomia ou não conseguir avançar; não é um medo que o quiz possa determinar.'),
(68, 1, 'Potencial Escondido', 11, 'A tua capacidade de orientar pode tornar-se uma forma de apoiar os outros quando delegas e reconheces os seus contributos.'),
(69, 1, 'Carreiras Compatíveis', 12, 'Explora gestão de projetos, operações ou empreendedorismo se estas atividades te interessarem.'),
(70, 1, 'Áreas de Estudo Compatíveis', 13, 'Gestão, engenharia e logística são possibilidades para investigar, não prescrições.'),
(71, 1, 'Hobbies Compatíveis', 14, 'Desportos com objetivos pessoais, jogos de estratégia ou pequenos projetos de construção podem ser experiências interessantes.'),
(72, 1, 'Personalidades Conhecidas', 15, 'Serena Williams é uma referência ilustrativa de perseverança pública; não lhe atribuímos um perfil psicológico.'),
(73, 1, 'Personagens Ficcionais Parecidas', 16, 'Miranda Priestly, de O Diabo Veste Prada, exemplifica firmeza ficcional; observa também os custos de uma comunicação pouco recetiva.'),
(74, 1, 'Filmes e Séries que Podes Gostar', 17, 'Moneyball e O Diabo Veste Prada permitem explorar decisões, liderança e os seus impactos.'),
(75, 1, 'Estilos Musicais Compatíveis', 18, 'Rock energético ou hip-hop podem acompanhar tarefas exigentes, se forem do teu gosto.'),
(76, 1, 'Ambiente Ideal', 19, 'Objetivos definidos, autonomia e decisões transparentes podem favorecer a tua participação.'),
(77, 1, 'Como Lidas com a Pressão', 20, 'Podes acelerar a ação quando há pressão. Faz uma pausa breve para confirmar prioridades e consequências.'),
(78, 1, 'Cor Complementar', 21, 'Azul: acrescenta análise e critérios à orientação para resultados.'),
(79, 1, 'Cor Oposta', 22, 'Verde: oferece um contraste pedagógico de ritmo e atenção às relações; não significa incompatibilidade.'),
(80, 1, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, define responsabilidades; com Amarelo, abre espaço a ideias; com Verde, escuta; com Azul, apresenta critérios.'),
(81, 1, 'Curiosidade Sobre Ti', 24, 'Uma mensagem curta pode tornar-se mais eficaz quando inclui uma pergunta que convida à participação.'),
(82, 2, 'Frase que Te Define', 2, 'Uma boa ideia cresce quando é partilhada.'),
(83, 2, 'O Que Te Motiva', 5, 'Troca de ideias, reconhecimento de contributos e liberdade para experimentar podem entusiasmar-te.'),
(84, 2, 'O Que Te Desmotiva', 6, 'Tarefas repetitivas sem interação ou reuniões que não permitem contribuir podem reduzir a motivação.'),
(85, 2, 'Como Tomas Decisões', 7, 'Podes explorar alternativas através da conversa. Registar critérios e prazos ajuda a transformar entusiasmo em decisão.'),
(86, 2, 'Estilo de Comunicação', 8, 'Usas exemplos e energia para envolver. Resume a mensagem principal e verifica se os detalhes ficaram claros.'),
(87, 2, 'Nas Amizades e Relações', 9, 'Podes criar proximidade com humor e partilha. Dá espaço a quem prefere falar menos e respeita os seus limites.'),
(88, 2, 'Maior Medo', 10, 'Uma preocupação possível é sentir que não tens espaço para participar ou ser ouvido; o quiz não avalia medos reais.'),
(89, 2, 'Potencial Escondido', 11, 'A tua capacidade de contar histórias pode ajudar a traduzir informação complexa para públicos diferentes.'),
(90, 2, 'Carreiras Compatíveis', 12, 'Comunicação, formação, marketing ou organização de eventos são áreas a explorar por interesse.'),
(91, 2, 'Áreas de Estudo Compatíveis', 13, 'Design, comunicação social e educação podem oferecer atividades de expressão e colaboração.'),
(92, 2, 'Hobbies Compatíveis', 14, 'Teatro, fotografia, improvisação ou clubes de debate são experiências possíveis.'),
(93, 2, 'Personalidades Conhecidas', 15, 'Oprah Winfrey é uma referência pública de entrevista e narrativa, sem qualquer classificação psicológica.'),
(94, 2, 'Personagens Ficcionais Parecidas', 16, 'Leslie Knope, de Parks and Recreation, ilustra entusiasmo e mobilização num contexto ficcional.'),
(95, 2, 'Filmes e Séries que Podes Gostar', 17, 'Parks and Recreation e The Intern exploram interação, iniciativa e relações profissionais.'),
(96, 2, 'Estilos Musicais Compatíveis', 18, 'Pop, funk ou música dançável são sugestões livres para momentos criativos.'),
(97, 2, 'Ambiente Ideal', 19, 'Um espaço que permita diálogo, experimentação e períodos de concentração pode ser agradável.'),
(98, 2, 'Como Lidas com a Pressão', 20, 'Sob pressão, podes procurar muitas ideias ao mesmo tempo. Escolhe uma prioridade e termina-a antes de iniciar outra.'),
(99, 2, 'Cor Complementar', 21, 'Verde: acrescenta escuta e atenção ao ritmo dos interlocutores.'),
(100, 2, 'Cor Oposta', 22, 'Azul: representa um contraste pedagógico entre espontaneidade e estrutura, não uma oposição pessoal.'),
(101, 2, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, define objetivos; com Amarelo, distribui o tempo de fala; com Verde, escuta; com Azul, organiza detalhes.'),
(102, 2, 'Curiosidade Sobre Ti', 24, 'O entusiasmo ganha força quando a conversa termina com um próximo passo concreto.'),
(103, 3, 'Frase que Te Define', 2, 'Ouvir também é uma forma de construir soluções.'),
(104, 3, 'O Que Te Motiva', 5, 'Confiança, apoio mútuo e objetivos partilhados podem tornar as tarefas significativas.'),
(105, 3, 'O Que Te Desmotiva', 6, 'Conflitos tratados sem respeito, mudanças sem aviso e falta de reciprocidade podem desgastar-te.'),
(106, 3, 'Como Tomas Decisões', 7, 'Podes considerar primeiro o impacto nas pessoas. Define um prazo para decidir mesmo quando não existe consenso total.'),
(107, 3, 'Estilo de Comunicação', 8, 'Tendes a privilegiar a escuta e a linguagem cuidadosa. Formula pedidos diretos para que as tuas necessidades sejam compreendidas.'),
(108, 3, 'Nas Amizades e Relações', 9, 'Podes valorizar disponibilidade e confiança. Lembra-te de que estabelecer limites também protege a relação.'),
(109, 3, 'Maior Medo', 10, 'Uma preocupação possível é prejudicar uma relação ao discordar; não se trata de uma avaliação emocional.'),
(110, 3, 'Potencial Escondido', 11, 'A tua escuta pode apoiar a mediação de conflitos quando também expressas a tua posição.'),
(111, 3, 'Carreiras Compatíveis', 12, 'Explora educação, apoio ao cliente, mediação ou trabalho comunitário, conforme os teus interesses.'),
(112, 3, 'Áreas de Estudo Compatíveis', 13, 'Educação, serviço social e recursos humanos são exemplos de áreas com trabalho relacional.'),
(113, 3, 'Hobbies Compatíveis', 14, 'Voluntariado, jardinagem, jogos cooperativos ou atividades em grupo são sugestões possíveis.'),
(114, 3, 'Personalidades Conhecidas', 15, 'Fred Rogers é uma referência pública de comunicação cuidadosa, sem atribuição de um estilo psicológico.'),
(115, 3, 'Personagens Ficcionais Parecidas', 16, 'Samwise Gamgee, de O Senhor dos Anéis, representa apoio e compromisso numa narrativa ficcional.'),
(116, 3, 'Filmes e Séries que Podes Gostar', 17, 'O Senhor dos Anéis e Paddington permitem refletir sobre cooperação e confiança.'),
(117, 3, 'Estilos Musicais Compatíveis', 18, 'Folk, soul ou música acústica podem ser opções para momentos tranquilos.'),
(118, 3, 'Ambiente Ideal', 19, 'Um ambiente respeitador, previsível e aberto a contributos pode facilitar a tua participação.'),
(119, 3, 'Como Lidas com a Pressão', 20, 'Podes tentar reduzir a tensão antes de agir. Identifica o que é urgente e comunica os teus limites.'),
(120, 3, 'Cor Complementar', 21, 'Amarelo: acrescenta espontaneidade e iniciativa social à escuta.'),
(121, 3, 'Cor Oposta', 22, 'Vermelho: oferece um contraste pedagógico de assertividade e ritmo, não uma incompatibilidade.'),
(122, 3, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, explicita necessidades; com Amarelo, acompanha ideias; com Verde, evita adiar desacordos; com Azul, clarifica factos.'),
(123, 3, 'Curiosidade Sobre Ti', 24, 'Discordar com respeito pode fortalecer uma relação em vez de a enfraquecer.'),
(124, 4, 'Frase que Te Define', 2, 'Compreender os detalhes ajuda-me a escolher com clareza.'),
(125, 4, 'O Que Te Motiva', 5, 'Critérios verificáveis, tempo para investigar e processos bem definidos podem motivar-te.'),
(126, 4, 'O Que Te Desmotiva', 6, 'Informação contraditória, decisões sem fundamento e expectativas vagas podem dificultar o envolvimento.'),
(127, 4, 'Como Tomas Decisões', 7, 'Podes recolher evidências e comparar riscos. Define antecipadamente o que constitui informação suficiente.'),
(128, 4, 'Estilo de Comunicação', 8, 'Tendes a estruturar explicações com precisão. Começa pela conclusão e oferece detalhes quando forem úteis.'),
(129, 4, 'Nas Amizades e Relações', 9, 'Podes mostrar atenção ao cumprir compromissos e recordar pormenores. Expressa também reconhecimento de forma explícita.'),
(130, 4, 'Maior Medo', 10, 'Uma preocupação possível é cometer erros por falta de informação; o quiz não mede ansiedade nem medos.'),
(131, 4, 'Potencial Escondido', 11, 'O teu rigor pode ajudar a simplificar problemas complexos se traduzires os dados em exemplos acessíveis.'),
(132, 4, 'Carreiras Compatíveis', 12, 'Análise de dados, qualidade, investigação ou desenvolvimento de software são possibilidades a explorar.'),
(133, 4, 'Áreas de Estudo Compatíveis', 13, 'Informática, matemática, engenharia e ciências podem oferecer atividades de análise e experimentação.'),
(134, 4, 'Hobbies Compatíveis', 14, 'Puzzles, programação, leitura investigativa ou modelismo são sugestões de atividades.'),
(135, 4, 'Personalidades Conhecidas', 15, 'Katherine Johnson é uma referência histórica de trabalho matemático rigoroso; não lhe atribuímos um perfil.'),
(136, 4, 'Personagens Ficcionais Parecidas', 16, 'Spock, de Star Trek, ilustra raciocínio lógico ficcional, incluindo a necessidade de considerar relações.'),
(137, 4, 'Filmes e Séries que Podes Gostar', 17, 'Hidden Figures e Star Trek oferecem temas de investigação, precisão e colaboração.'),
(138, 4, 'Estilos Musicais Compatíveis', 18, 'Jazz instrumental, música clássica ou ambient podem acompanhar a concentração, conforme o gosto.'),
(139, 4, 'Ambiente Ideal', 19, 'Tempo para preparar, objetivos mensuráveis e acesso à informação podem ajudar-te a contribuir.'),
(140, 4, 'Como Lidas com a Pressão', 20, 'Podes procurar mais dados perante pressão. Distingue as decisões reversíveis das que exigem revisão aprofundada.'),
(141, 4, 'Cor Complementar', 21, 'Vermelho: acrescenta rapidez de execução e foco nas prioridades.'),
(142, 4, 'Cor Oposta', 22, 'Amarelo: contrasta pedagogicamente exploração espontânea com planeamento, sem prever conflitos reais.'),
(143, 4, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, resume conclusões; com Amarelo, testa ideias; com Verde, considera impactos; com Azul, evita análise excessiva.'),
(144, 4, 'Curiosidade Sobre Ti', 24, 'Um bom resumo pode ser tão rigoroso como uma explicação longa, se preservar o essencial.'),
(145, 5, 'Frase que Te Define', 2, 'Defino o destino e verifico o caminho.'),
(146, 5, 'O Que Te Motiva', 5, 'Desafios com metas mensuráveis e liberdade para construir um plano podem entusiasmar-te.'),
(147, 5, 'O Que Te Desmotiva', 6, 'Decisões arbitrárias, mudanças sem justificação e execução sem prioridades podem gerar frustração.'),
(148, 5, 'Como Tomas Decisões', 7, 'Podes combinar critérios objetivos com rapidez. Deixa espaço para contributos de quem executará o plano.'),
(149, 5, 'Estilo de Comunicação', 8, 'Tendes a apresentar objetivos e evidências. Adapta a quantidade de detalhe e pergunta se existem dúvidas.'),
(150, 5, 'Nas Amizades e Relações', 9, 'Podes valorizar confiança construída através de compromissos cumpridos. Partilha também preocupações antes de propor soluções.'),
(151, 5, 'Maior Medo', 10, 'Uma preocupação possível é investir esforço num plano que perde direção; não é uma conclusão clínica.'),
(152, 5, 'Potencial Escondido', 11, 'Podes usar a análise para tornar a delegação mais clara, não apenas para controlar resultados.'),
(153, 5, 'Carreiras Compatíveis', 12, 'Gestão de operações, consultoria, arquitetura de sistemas ou planeamento são caminhos a investigar.'),
(154, 5, 'Áreas de Estudo Compatíveis', 13, 'Engenharia, gestão, informática e economia oferecem problemas de estratégia e análise.'),
(155, 5, 'Hobbies Compatíveis', 14, 'Xadrez, jogos de gestão, robótica ou planeamento de projetos pessoais são sugestões.'),
(156, 5, 'Personalidades Conhecidas', 15, 'Indra Nooyi é uma referência pública de estratégia empresarial, sem atribuição de perfil.'),
(157, 5, 'Personagens Ficcionais Parecidas', 16, 'Jean-Luc Picard, de Star Trek, ilustra decisões fundamentadas e liderança numa narrativa.'),
(158, 5, 'Filmes e Séries que Podes Gostar', 17, 'Moneyball e The Martian exploram objetivos, dados e adaptação de planos.'),
(159, 5, 'Estilos Musicais Compatíveis', 18, 'Música instrumental, rock progressivo ou bandas sonoras são possibilidades de escuta.'),
(160, 5, 'Ambiente Ideal', 19, 'Autonomia, critérios de sucesso e acesso a informação fiável podem favorecer o desempenho.'),
(161, 5, 'Como Lidas com a Pressão', 20, 'Podes concentrar-te em recuperar o controlo do plano. Revê o objetivo e delega tarefas com critérios claros.'),
(162, 5, 'Cor Complementar', 21, 'Verde: acrescenta consideração pelo ritmo e pelas necessidades das pessoas.'),
(163, 5, 'Cor Oposta', 22, 'Amarelo e Verde são estilos de contraste neste perfil; não existe uma única cor oposta nem incompatibilidade automática.'),
(164, 5, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, acorda prioridades; com Amarelo, explora alternativas; com Verde, consulta impactos; com Azul, valida evidências.'),
(165, 5, 'Curiosidade Sobre Ti', 24, 'Um plano com margem para revisão pode ser mais robusto do que um plano perfeitamente detalhado.'),
(166, 6, 'Frase que Te Define', 2, 'Uma ideia ganha valor quando mobiliza pessoas para agir.'),
(167, 6, 'O Que Te Motiva', 5, 'Projetos visíveis, oportunidades de apresentar propostas e metas desafiantes podem dar-te energia.'),
(168, 6, 'O Que Te Desmotiva', 6, 'Longos períodos de espera, falta de participação e decisões que nunca avançam podem desmotivar-te.'),
(169, 6, 'Como Tomas Decisões', 7, 'Podes escolher rapidamente uma ideia promissora e mobilizar o grupo. Confirma recursos e riscos antes de avançar.'),
(170, 6, 'Estilo de Comunicação', 8, 'Combinas assertividade e entusiasmo. Dá tempo aos interlocutores para formular objeções.'),
(171, 6, 'Nas Amizades e Relações', 9, 'Podes propor atividades e tomar iniciativa nas relações. Confirma se os outros desejam o mesmo ritmo.'),
(172, 6, 'Maior Medo', 10, 'Uma preocupação possível é sentir que o grupo perdeu impulso ou liberdade de ação; o quiz não mede medos.'),
(173, 6, 'Potencial Escondido', 11, 'A tua energia pode tornar-se facilitação quando convidas pessoas menos expressivas a liderar partes do trabalho.'),
(174, 6, 'Carreiras Compatíveis', 12, 'Empreendedorismo, vendas consultivas, produção de eventos ou gestão de equipas são opções a conhecer.'),
(175, 6, 'Áreas de Estudo Compatíveis', 13, 'Gestão, marketing, comunicação e inovação podem oferecer projetos com interação e execução.'),
(176, 6, 'Hobbies Compatíveis', 14, 'Desportos coletivos, apresentações, teatro ou criação de projetos em grupo são sugestões.'),
(177, 6, 'Personalidades Conhecidas', 15, 'Richard Branson é uma referência pública de iniciativa empresarial e comunicação promocional, não um perfil atribuído.'),
(178, 6, 'Personagens Ficcionais Parecidas', 16, 'Tony Stark, do universo Marvel, ilustra iniciativa e expressividade ficcionais, com limites a discutir.'),
(179, 6, 'Filmes e Séries que Podes Gostar', 17, 'Iron Man e The Greatest Showman exploram iniciativa e mobilização, incluindo consequências das escolhas.'),
(180, 6, 'Estilos Musicais Compatíveis', 18, 'Pop-rock, funk ou eletrónica podem ser opções energéticas, sem relação comprovada com o perfil.'),
(181, 6, 'Ambiente Ideal', 19, 'Um ambiente dinâmico com autonomia e responsabilidades definidas pode ajudar-te a concretizar ideias.'),
(182, 6, 'Como Lidas com a Pressão', 20, 'Podes aumentar o ritmo e falar mais depressa. Escolhe prioridades e confirma o entendimento da equipa.'),
(183, 6, 'Cor Complementar', 21, 'Azul: acrescenta avaliação de riscos e estrutura à energia de execução.'),
(184, 6, 'Cor Oposta', 22, 'Verde e Azul são contrastes possíveis; nenhum estilo é uma oposição pessoal fixa.'),
(185, 6, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, divide decisões; com Amarelo, seleciona ideias; com Verde, ajusta o ritmo; com Azul, apresenta dados.'),
(186, 6, 'Curiosidade Sobre Ti', 24, 'Dar a palavra a outra pessoa pode ser uma forma eficaz de manter a energia coletiva.'),
(187, 7, 'Frase que Te Define', 2, 'Avançar em conjunto é mais importante do que avançar sozinho.'),
(188, 7, 'O Que Te Motiva', 5, 'Objetivos partilhados, autonomia responsável e oportunidades de apoiar a equipa podem motivar-te.'),
(189, 7, 'O Que Te Desmotiva', 6, 'Falta de compromisso, decisões impostas sem diálogo e conflitos ignorados podem desgastar-te.'),
(190, 7, 'Como Tomas Decisões', 7, 'Podes procurar uma solução que concilie eficácia e necessidades da equipa. Define limites para a procura de consenso.'),
(191, 7, 'Estilo de Comunicação', 8, 'Combinas firmeza com atenção às relações. Explica claramente o que é negociável e o que não é.'),
(192, 7, 'Nas Amizades e Relações', 9, 'Podes assumir iniciativa e oferecer apoio. Evita assumir responsabilidades que os outros podem gerir.'),
(193, 7, 'Maior Medo', 10, 'Uma preocupação possível é falhar um objetivo sem preservar a confiança do grupo; não é uma avaliação psicológica.'),
(194, 7, 'Potencial Escondido', 11, 'A tua combinação de direção e escuta pode ajudar a distribuir liderança entre várias pessoas.'),
(195, 7, 'Carreiras Compatíveis', 12, 'Coordenação de equipas, gestão de serviços, educação ou projetos comunitários são caminhos a explorar.'),
(196, 7, 'Áreas de Estudo Compatíveis', 13, 'Gestão de pessoas, educação, administração e desenvolvimento comunitário são exemplos de áreas.'),
(197, 7, 'Hobbies Compatíveis', 14, 'Desportos coletivos, voluntariado organizado ou clubes com projetos comuns podem ser interessantes.'),
(198, 7, 'Personalidades Conhecidas', 15, 'Jacinda Ardern é uma referência pública de discursos que conjugam liderança e empatia; não lhe atribuímos um perfil.'),
(199, 7, 'Personagens Ficcionais Parecidas', 16, 'Capitão América, do universo Marvel, ilustra liderança cooperativa numa narrativa ficcional.'),
(200, 7, 'Filmes e Séries que Podes Gostar', 17, 'Remember the Titans e The Intern oferecem situações de liderança e relações de equipa.'),
(201, 7, 'Estilos Musicais Compatíveis', 18, 'Soul, pop-rock ou música coral são sugestões livres para explorar.'),
(202, 7, 'Ambiente Ideal', 19, 'Objetivos claros, confiança e espaço para decisões partilhadas podem favorecer o teu contributo.'),
(203, 7, 'Como Lidas com a Pressão', 20, 'Podes tentar proteger o grupo enquanto assumes decisões. Distribui tarefas e comunica limites de tempo.'),
(204, 7, 'Cor Complementar', 21, 'Azul: acrescenta critérios e acompanhamento objetivo aos acordos da equipa.'),
(205, 7, 'Cor Oposta', 22, 'Amarelo e Azul oferecem contrastes úteis de expressão e análise; não há cor oposta única.'),
(206, 7, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, divide autoridade; com Amarelo, acolhe ideias; com Verde, explicita decisões; com Azul, define critérios.'),
(207, 7, 'Curiosidade Sobre Ti', 24, 'Delegar pode demonstrar confiança e não falta de compromisso.'),
(208, 8, 'Frase que Te Define', 2, 'A conversa aproxima pessoas e abre possibilidades.'),
(209, 8, 'O Que Te Motiva', 5, 'Relações positivas, projetos participativos e oportunidades de criar ligações podem dar-te energia.'),
(210, 8, 'O Que Te Desmotiva', 6, 'Ambientes hostis, exclusão de colegas e tarefas sem contacto humano podem reduzir a motivação.'),
(211, 8, 'Como Tomas Decisões', 7, 'Podes conversar para perceber necessidades e explorar alternativas. Regista a decisão para evitar ambiguidades.'),
(212, 8, 'Estilo de Comunicação', 8, 'Combinas proximidade, entusiasmo e escuta. Introduz pedidos concretos quando a conversa precisa de avançar.'),
(213, 8, 'Nas Amizades e Relações', 9, 'Podes ser disponível e procurar incluir pessoas. Respeita também a necessidade de espaço e os teus próprios limites.'),
(214, 8, 'Maior Medo', 10, 'Uma preocupação possível é sentir afastamento ou tensão entre pessoas; o quiz não mede medos pessoais.'),
(215, 8, 'Potencial Escondido', 11, 'Podes transformar a capacidade de aproximação em mediação que reconhece desacordos sem os esconder.'),
(216, 8, 'Carreiras Compatíveis', 12, 'Comunicação interna, formação, experiência do cliente ou dinamização comunitária são possibilidades.'),
(217, 8, 'Áreas de Estudo Compatíveis', 13, 'Comunicação, educação, recursos humanos e turismo podem oferecer atividades relacionais.'),
(218, 8, 'Hobbies Compatíveis', 14, 'Clubes de leitura, dança, voluntariado ou organização de encontros são sugestões.'),
(219, 8, 'Personalidades Conhecidas', 15, 'Dolly Parton é uma referência pública de comunicação calorosa e iniciativas comunitárias, sem tipificação psicológica.'),
(220, 8, 'Personagens Ficcionais Parecidas', 16, 'Ted Lasso ilustra incentivo e construção de relações numa série de ficção.'),
(221, 8, 'Filmes e Séries que Podes Gostar', 17, 'Ted Lasso e The Intouchables permitem refletir sobre confiança e diferenças interpessoais.'),
(222, 8, 'Estilos Musicais Compatíveis', 18, 'Soul, pop ou música de conjunto são opções possíveis, conforme o gosto.'),
(223, 8, 'Ambiente Ideal', 19, 'Um espaço acolhedor, com diálogo e objetivos partilhados, pode facilitar a participação.'),
(224, 8, 'Como Lidas com a Pressão', 20, 'Podes tentar manter o ambiente positivo e adiar conflitos. Nomeia o problema com respeito e combina um próximo passo.'),
(225, 8, 'Cor Complementar', 21, 'Vermelho: acrescenta assertividade e rapidez quando é preciso decidir.'),
(226, 8, 'Cor Oposta', 22, 'Vermelho e Azul são contrastes de foco e método; não indicam incompatibilidade.'),
(227, 8, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, apresenta pedidos claros; com Amarelo, mantém foco; com Verde, aborda divergências; com Azul, regista acordos.'),
(228, 8, 'Curiosidade Sobre Ti', 24, 'Uma ligação genuína pode incluir conversas difíceis, não apenas momentos agradáveis.'),
(229, 9, 'Frase que Te Define', 2, 'Exploro possibilidades e procuro perceber como funcionam.'),
(230, 9, 'O Que Te Motiva', 5, 'Problemas abertos, acesso a informação e liberdade para testar ideias podem entusiasmar-te.'),
(231, 9, 'O Que Te Desmotiva', 6, 'Rotinas rígidas sem explicação, ideias rejeitadas sem análise e decisões precipitadas podem frustrar-te.'),
(232, 9, 'Como Tomas Decisões', 7, 'Podes gerar alternativas e comparar a sua viabilidade. Escolhe um critério e um prazo para terminar a exploração.'),
(233, 9, 'Estilo de Comunicação', 8, 'Combinas exemplos criativos com explicações estruturadas. Evita sobrecarregar a conversa com todas as hipóteses.'),
(234, 9, 'Nas Amizades e Relações', 9, 'Podes criar ligação através da curiosidade e de interesses partilhados. Escuta experiências mesmo quando não têm resposta lógica imediata.'),
(235, 9, 'Maior Medo', 10, 'Uma preocupação possível é ver uma ideia promissora perder-se por falta de compreensão; não é um diagnóstico.'),
(236, 9, 'Potencial Escondido', 11, 'Podes transformar a curiosidade em protótipos que tornam ideias abstratas mais fáceis de discutir.'),
(237, 9, 'Carreiras Compatíveis', 12, 'Design de produto, investigação aplicada, desenvolvimento de software ou comunicação científica são opções.'),
(238, 9, 'Áreas de Estudo Compatíveis', 13, 'Design, informática, engenharia e multimédia podem oferecer projetos de criação e análise.'),
(239, 9, 'Hobbies Compatíveis', 14, 'Fotografia experimental, programação criativa, puzzles ou escrita são sugestões.'),
(240, 9, 'Personalidades Conhecidas', 15, 'Ada Lovelace é uma referência histórica de imaginação matemática, sem classificação de personalidade.'),
(241, 9, 'Personagens Ficcionais Parecidas', 16, 'Shuri, de Black Panther, ilustra criatividade tecnológica e raciocínio numa obra de ficção.'),
(242, 9, 'Filmes e Séries que Podes Gostar', 17, 'The Martian e Black Panther exploram invenção e aplicação prática do conhecimento.'),
(243, 9, 'Estilos Musicais Compatíveis', 18, 'Jazz, eletrónica experimental ou bandas sonoras podem inspirar experiências, se apreciares estes géneros.'),
(244, 9, 'Ambiente Ideal', 19, 'Acesso a ferramentas, tempo de investigação e espaço para experimentar podem favorecer o contributo.'),
(245, 9, 'Como Lidas com a Pressão', 20, 'Podes abrir demasiadas hipóteses sob pressão. Testa primeiro a opção mais simples que permita aprender.'),
(246, 9, 'Cor Complementar', 21, 'Vermelho: ajuda a escolher prioridades e passar do conceito à ação.'),
(247, 9, 'Cor Oposta', 22, 'Vermelho e Verde são contrastes possíveis de execução e atenção relacional, não opostos pessoais.'),
(248, 9, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, propõe protótipos; com Amarelo, seleciona ideias; com Verde, escuta necessidades; com Azul, limita a análise.'),
(249, 9, 'Curiosidade Sobre Ti', 24, 'Um protótipo imperfeito pode esclarecer uma hipótese melhor do que uma longa discussão.'),
(250, 10, 'Frase que Te Define', 2, 'Um processo claro facilita o trabalho de todos.'),
(251, 10, 'O Que Te Motiva', 5, 'Responsabilidades definidas, confiança e oportunidades de melhorar processos em equipa podem motivar-te.'),
(252, 10, 'O Que Te Desmotiva', 6, 'Desorganização persistente, mudanças sem comunicação e falta de respeito pelos acordos podem desgastar-te.'),
(253, 10, 'Como Tomas Decisões', 7, 'Podes ponderar os dados e o impacto nas pessoas. Define um limite temporal para chegar a uma decisão.'),
(254, 10, 'Estilo de Comunicação', 8, 'Tendes a explicar etapas com paciência e rigor. Destaca primeiro o objetivo antes dos detalhes.'),
(255, 10, 'Nas Amizades e Relações', 9, 'Podes demonstrar apoio através de consistência e atenção a compromissos. Expressa necessidades antes que se acumulem.'),
(256, 10, 'Maior Medo', 10, 'Uma preocupação possível é que a falta de organização prejudique a equipa; não é uma previsão de medo.'),
(257, 10, 'Potencial Escondido', 11, 'Podes transformar a atenção aos detalhes em ferramentas que tornam a colaboração mais acessível.'),
(258, 10, 'Carreiras Compatíveis', 12, 'Coordenação administrativa, qualidade, gestão de serviços ou apoio a projetos são áreas a explorar.'),
(259, 10, 'Áreas de Estudo Compatíveis', 13, 'Gestão, logística, informática de gestão e educação podem oferecer tarefas organizativas e colaborativas.'),
(260, 10, 'Hobbies Compatíveis', 14, 'Jogos cooperativos, jardinagem planeada, artesanato ou organização de atividades são sugestões.'),
(261, 10, 'Personalidades Conhecidas', 15, 'Florence Nightingale é uma referência histórica de organização de cuidados e uso de dados, sem atribuição de perfil.'),
(262, 10, 'Personagens Ficcionais Parecidas', 16, 'Hermione Granger, de Harry Potter, ilustra preparação e apoio aos colegas numa narrativa ficcional.'),
(263, 10, 'Filmes e Séries que Podes Gostar', 17, 'Hidden Figures e The Intern permitem refletir sobre organização e cooperação.'),
(264, 10, 'Estilos Musicais Compatíveis', 18, 'Música acústica, clássica ou ambient são opções para experimentar em períodos de trabalho.'),
(265, 10, 'Ambiente Ideal', 19, 'Processos claros, comunicação respeitosa e tempo para preparar mudanças podem ajudar-te.'),
(266, 10, 'Como Lidas com a Pressão', 20, 'Podes procurar restaurar a ordem e apoiar os colegas. Identifica o mínimo necessário para avançar sem sobrecarga.'),
(267, 10, 'Cor Complementar', 21, 'Amarelo: acrescenta flexibilidade e exploração de novas possibilidades.'),
(268, 10, 'Cor Oposta', 22, 'Vermelho e Amarelo são contrastes possíveis de ritmo e espontaneidade, não incompatibilidades.'),
(269, 10, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, negoceia prazos; com Amarelo, acolhe alternativas; com Verde, expressa divergências; com Azul, simplifica processos.'),
(270, 10, 'Curiosidade Sobre Ti', 24, 'Uma lista de tarefas partilhada pode funcionar como instrumento de confiança, não apenas de controlo.'),
(271, 11, 'Frase que Te Define', 2, 'Junto pessoas e energia em torno de um objetivo comum.'),
(272, 11, 'O Que Te Motiva', 5, 'Projetos com participação, impacto concreto e liberdade para incentivar outras pessoas podem entusiasmar-te.'),
(273, 11, 'O Que Te Desmotiva', 6, 'Falta de compromisso, isolamento e conflitos que bloqueiam a ação coletiva podem reduzir a motivação.'),
(274, 11, 'Como Tomas Decisões', 7, 'Podes combinar iniciativa, ideias e atenção ao grupo. Usa critérios explícitos para selecionar a solução.'),
(275, 11, 'Estilo de Comunicação', 8, 'Combinas energia, firmeza e proximidade. Verifica se todos compreenderam as responsabilidades.'),
(276, 11, 'Nas Amizades e Relações', 9, 'Podes promover encontros e assumir iniciativa. Escuta também quem prefere participar de modo mais discreto.'),
(277, 11, 'Maior Medo', 10, 'Uma preocupação possível é perder a união do grupo enquanto o objetivo fica por alcançar; não é uma avaliação de medo.'),
(278, 11, 'Potencial Escondido', 11, 'Podes usar a capacidade de mobilização para criar condições em que outras pessoas também assumam liderança.'),
(279, 11, 'Carreiras Compatíveis', 12, 'Gestão de projetos sociais, formação, coordenação de eventos ou liderança de equipas são possibilidades.'),
(280, 11, 'Áreas de Estudo Compatíveis', 13, 'Gestão, comunicação, educação e desenvolvimento comunitário oferecem atividades que podes investigar.'),
(281, 11, 'Hobbies Compatíveis', 14, 'Voluntariado, desporto coletivo, teatro de grupo ou organização de iniciativas são sugestões.'),
(282, 11, 'Personalidades Conhecidas', 15, 'Malala Yousafzai é uma referência pública de mobilização através da comunicação; não lhe atribuímos um perfil.'),
(283, 11, 'Personagens Ficcionais Parecidas', 16, 'Moana, da Disney, ilustra iniciativa e procura de um objetivo coletivo numa narrativa ficcional.'),
(284, 11, 'Filmes e Séries que Podes Gostar', 17, 'Moana e Remember the Titans exploram mobilização, responsabilidade e cooperação.'),
(285, 11, 'Estilos Musicais Compatíveis', 18, 'Pop, gospel ou rock com participação coletiva são sugestões de escuta, sem valor diagnóstico.'),
(286, 11, 'Ambiente Ideal', 19, 'Um ambiente participativo com objetivos claros e espaço para experimentação pode ser estimulante.'),
(287, 11, 'Como Lidas com a Pressão', 20, 'Podes aumentar a energia para manter o grupo em movimento. Reserva tempo para ouvir e confirmar recursos.'),
(288, 11, 'Cor Complementar', 21, 'Azul: acrescenta rigor, planeamento e critérios de avaliação.'),
(289, 11, 'Cor Oposta', 22, 'Azul é o estilo ausente da combinação, um contraste pedagógico que pode complementar o perfil.'),
(290, 11, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, divide direção; com Amarelo, estrutura ideias; com Verde, respeita ritmos; com Azul, verifica critérios.'),
(291, 11, 'Curiosidade Sobre Ti', 24, 'Uma equipa pode manter a motivação mesmo quando o líder não é a pessoa que mais fala.'),
(292, 12, 'Frase que Te Define', 2, 'Imagino alternativas, testo hipóteses e transformo ideias em ação.'),
(293, 12, 'O Que Te Motiva', 5, 'Desafios complexos, autonomia e oportunidades de experimentar soluções com resultados observáveis podem motivar-te.'),
(294, 12, 'O Que Te Desmotiva', 6, 'Decisões sem critérios, obstáculos à experimentação e projetos sem direção podem frustrar-te.'),
(295, 12, 'Como Tomas Decisões', 7, 'Podes combinar visão, análise e execução. Inclui desde cedo as pessoas afetadas pela decisão.'),
(296, 12, 'Estilo de Comunicação', 8, 'Tendes a apresentar propostas ambiciosas com argumentos. Adapta o ritmo e verifica se as necessidades foram ouvidas.'),
(297, 12, 'Nas Amizades e Relações', 9, 'Podes partilhar projetos e ideias com entusiasmo. Reserva momentos de conversa sem procurar otimizar tudo.'),
(298, 12, 'Maior Medo', 10, 'Uma preocupação possível é ficar limitado a soluções que não respondem ao problema; não é uma conclusão clínica.'),
(299, 12, 'Potencial Escondido', 11, 'A tua capacidade de inovar pode incluir testar ideias pequenas e abandonar as que não funcionam sem perder o propósito.'),
(300, 12, 'Carreiras Compatíveis', 12, 'Inovação de produto, consultoria tecnológica, empreendedorismo ou investigação aplicada são possibilidades.'),
(301, 12, 'Áreas de Estudo Compatíveis', 13, 'Engenharia, informática, design e gestão de inovação podem oferecer desafios variados.'),
(302, 12, 'Hobbies Compatíveis', 14, 'Robótica, jogos de estratégia, prototipagem ou escrita de ficção são sugestões.'),
(303, 12, 'Personalidades Conhecidas', 15, 'Grace Hopper é uma referência histórica de inovação e aplicação informática, sem atribuição de perfil.'),
(304, 12, 'Personagens Ficcionais Parecidas', 16, 'Mark Watney, de The Martian, ilustra criatividade, análise e ação perante problemas ficcionais.'),
(305, 12, 'Filmes e Séries que Podes Gostar', 17, 'The Martian e Apollo 13 oferecem situações de experimentação, planeamento e execução.'),
(306, 12, 'Estilos Musicais Compatíveis', 18, 'Rock progressivo, eletrónica ou jazz podem acompanhar momentos criativos, conforme preferências.'),
(307, 12, 'Ambiente Ideal', 19, 'Liberdade para experimentar, acesso a dados e metas claras podem favorecer o teu contributo.'),
(308, 12, 'Como Lidas com a Pressão', 20, 'Podes propor soluções rapidamente e aprofundar detalhes em simultâneo. Define o que pode esperar e consulta a equipa.'),
(309, 12, 'Cor Complementar', 21, 'Verde: acrescenta escuta, paciência e atenção ao impacto humano.'),
(310, 12, 'Cor Oposta', 22, 'Verde é o estilo ausente, um contraste de ritmo e relações que não implica incompatibilidade.'),
(311, 12, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, acorda metas; com Amarelo, testa ideias; com Verde, recolhe necessidades; com Azul, confirma evidências.'),
(312, 12, 'Curiosidade Sobre Ti', 24, 'A melhor inovação nem sempre é a mais complexa; pode ser a que resolve uma necessidade concreta.'),
(313, 13, 'Frase que Te Define', 2, 'Procuro decisões claras, fundamentadas e justas para o grupo.'),
(314, 13, 'O Que Te Motiva', 5, 'Responsabilidade, critérios transparentes e cooperação orientada para resultados podem motivar-te.'),
(315, 13, 'O Que Te Desmotiva', 6, 'Falta de planeamento, decisões arbitrárias e incumprimento repetido de acordos podem desgastar-te.'),
(316, 13, 'Como Tomas Decisões', 7, 'Podes avaliar objetivos, dados e impactos nas pessoas. Define quando termina a consulta e começa a execução.'),
(317, 13, 'Estilo de Comunicação', 8, 'Combinas firmeza, rigor e respeito. Apresenta primeiro a decisão e depois os motivos e espaço para perguntas.'),
(318, 13, 'Nas Amizades e Relações', 9, 'Podes demonstrar cuidado através de organização e compromisso. Valoriza também momentos espontâneos sem agenda.'),
(319, 13, 'Maior Medo', 10, 'Uma preocupação possível é tomar uma decisão que comprometa qualidade ou confiança; não é uma avaliação psicológica.'),
(320, 13, 'Potencial Escondido', 11, 'Podes usar a tua capacidade de coordenação para criar processos simples que permitam autonomia à equipa.'),
(321, 13, 'Carreiras Compatíveis', 12, 'Gestão de serviços, operações, qualidade ou coordenação de projetos são áreas a investigar.'),
(322, 13, 'Áreas de Estudo Compatíveis', 13, 'Gestão, administração, engenharia e recursos humanos oferecem exemplos de atividades relevantes.'),
(323, 13, 'Hobbies Compatíveis', 14, 'Jogos cooperativos de estratégia, organização de iniciativas ou projetos de melhoria são sugestões.'),
(324, 13, 'Personalidades Conhecidas', 15, 'Eleanor Roosevelt é uma referência histórica de organização e defesa pública de causas, sem classificação psicológica.'),
(325, 13, 'Personagens Ficcionais Parecidas', 16, 'Jean-Luc Picard, de Star Trek, ilustra responsabilidade, critérios e consideração pelos outros numa narrativa.'),
(326, 13, 'Filmes e Séries que Podes Gostar', 17, 'Apollo 13 e The West Wing exploram coordenação, decisão e responsabilidade.'),
(327, 13, 'Estilos Musicais Compatíveis', 18, 'Música clássica, soul ou bandas sonoras são sugestões livres para diferentes momentos.'),
(328, 13, 'Ambiente Ideal', 19, 'Objetivos claros, confiança mútua e processos ajustáveis podem facilitar o desempenho.'),
(329, 13, 'Como Lidas com a Pressão', 20, 'Podes tentar organizar tudo e proteger a equipa. Prioriza o essencial e distribui decisões.'),
(330, 13, 'Cor Complementar', 21, 'Amarelo: acrescenta espontaneidade, exploração e expressão criativa.'),
(331, 13, 'Cor Oposta', 22, 'Amarelo é o estilo ausente, um contraste pedagógico que pode trazer flexibilidade.'),
(332, 13, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, negoceia prioridades; com Amarelo, permite exploração; com Verde, escuta limites; com Azul, simplifica critérios.'),
(333, 13, 'Curiosidade Sobre Ti', 24, 'Uma regra útil é aquela que ajuda as pessoas a agir sem precisar de pedir autorização a cada passo.'),
(334, 14, 'Frase que Te Define', 2, 'Reúno ideias diferentes e dou-lhes forma em conjunto.'),
(335, 14, 'O Que Te Motiva', 5, 'Troca de perspetivas, relações de confiança e projetos criativos com estrutura podem entusiasmar-te.'),
(336, 14, 'O Que Te Desmotiva', 6, 'Ambientes que excluem contributos, decisões impostas e falta de organização podem reduzir a motivação.'),
(337, 14, 'Como Tomas Decisões', 7, 'Podes recolher ideias, considerar necessidades e avaliar viabilidade. Define uma prioridade para transformar discussão em ação.'),
(338, 14, 'Estilo de Comunicação', 8, 'Combinas expressão, escuta e organização. Resume as propostas e indica claramente o próximo passo.'),
(339, 14, 'Nas Amizades e Relações', 9, 'Podes valorizar interesses partilhados e conversas cuidadosas. Expressa desacordos sem esperar que os outros os adivinhem.'),
(340, 14, 'Maior Medo', 10, 'Uma preocupação possível é que boas ideias ou contributos sejam ignorados; o quiz não determina medos reais.'),
(341, 14, 'Potencial Escondido', 11, 'Podes transformar a diversidade de perspetivas em soluções acessíveis através de facilitação e prototipagem.'),
(342, 14, 'Carreiras Compatíveis', 12, 'Design de serviços, educação, comunicação ou investigação colaborativa são possibilidades.'),
(343, 14, 'Áreas de Estudo Compatíveis', 13, 'Design, multimédia, educação e informática centrada no utilizador são áreas a explorar.'),
(344, 14, 'Hobbies Compatíveis', 14, 'Escrita coletiva, fotografia, música de conjunto ou projetos de design são sugestões.');
INSERT INTO `profile_content` (`id`, `profile_id`, `section_name`, `section_order`, `content`) VALUES
(345, 14, 'Personalidades Conhecidas', 15, 'Jane Goodall é uma referência pública de investigação e comunicação educativa, sem atribuição de perfil.'),
(346, 14, 'Personagens Ficcionais Parecidas', 16, 'Luna Lovegood, de Harry Potter, ilustra abertura a perspetivas diferentes; a comparação é apenas narrativa.'),
(347, 14, 'Filmes e Séries que Podes Gostar', 17, 'Inside Out e Hidden Figures permitem refletir sobre perspetivas, criatividade e cooperação.'),
(348, 14, 'Estilos Musicais Compatíveis', 18, 'Indie, jazz ou música acústica são sugestões livres para experimentar.'),
(349, 14, 'Ambiente Ideal', 19, 'Um espaço respeitador com liberdade criativa, ferramentas e etapas claras pode facilitar o contributo.'),
(350, 14, 'Como Lidas com a Pressão', 20, 'Podes procurar ouvir todas as pessoas e explorar muitas soluções. Escolhe uma prioridade e combina um prazo.'),
(351, 14, 'Cor Complementar', 21, 'Vermelho: acrescenta assertividade e foco na decisão e execução.'),
(352, 14, 'Cor Oposta', 22, 'Vermelho é o estilo ausente, um contraste pedagógico útil quando é preciso decidir rapidamente.'),
(353, 14, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, explicita propostas; com Amarelo, organiza ideias; com Verde, exprime limites; com Azul, define critérios.'),
(354, 14, 'Curiosidade Sobre Ti', 24, 'Agrupar ideias por temas pode ajudar a equipa a descobrir soluções que ninguém tinha proposto sozinho.'),
(355, 15, 'Frase que Te Define', 2, 'Adapto a forma de comunicar sem perder o propósito.'),
(356, 15, 'O Que Te Motiva', 5, 'Variedade de desafios, autonomia para escolher abordagens e oportunidades de aprender podem motivar-te.'),
(357, 15, 'O Que Te Desmotiva', 6, 'Expectativas contraditórias, rigidez sem motivo e falta de clareza sobre o papel a assumir podem dificultar a participação.'),
(358, 15, 'Como Tomas Decisões', 7, 'Podes alternar entre objetivos, ideias, relações e dados. Escolhe critérios adequados à situação em vez de tentar usar todos sempre.'),
(359, 15, 'Estilo de Comunicação', 8, 'Podes ajustar ritmo, tom e detalhe ao interlocutor. Confirma se a adaptação continua coerente com a tua mensagem.'),
(360, 15, 'Nas Amizades e Relações', 9, 'Podes demonstrar flexibilidade e disponibilidade. Mantém também limites e preferências próprios.'),
(361, 15, 'Maior Medo', 10, 'Uma preocupação possível é perder clareza sobre a própria posição ao adaptar-te; não é uma conclusão psicológica.'),
(362, 15, 'Potencial Escondido', 11, 'Podes desenvolver a capacidade de traduzir mensagens entre pessoas com necessidades comunicativas diferentes.'),
(363, 15, 'Carreiras Compatíveis', 12, 'Gestão de projetos, formação, consultoria ou funções interdisciplinares são caminhos a explorar segundo os interesses.'),
(364, 15, 'Áreas de Estudo Compatíveis', 13, 'Gestão, comunicação, informática e educação são exemplos de áreas com abordagens variadas.'),
(365, 15, 'Hobbies Compatíveis', 14, 'Projetos multidisciplinares, jogos cooperativos, leitura variada ou atividades criativas são sugestões.'),
(366, 15, 'Personalidades Conhecidas', 15, 'Leonardo da Vinci é uma referência histórica de interesses diversificados, não uma prova de perfil equilibrado.'),
(367, 15, 'Personagens Ficcionais Parecidas', 16, 'Aang, de Avatar: The Last Airbender, ilustra a aprendizagem de abordagens diferentes numa narrativa ficcional.'),
(368, 15, 'Filmes e Séries que Podes Gostar', 17, 'Avatar: The Last Airbender e The Intern oferecem situações de adaptação e aprendizagem interpessoal.'),
(369, 15, 'Estilos Musicais Compatíveis', 18, 'Explorar géneros diversos, do jazz ao pop ou à música clássica, é uma sugestão sem previsão de preferência.'),
(370, 15, 'Ambiente Ideal', 19, 'Um ambiente com objetivos compreensíveis, variedade e autonomia para ajustar métodos pode favorecer o contributo.'),
(371, 15, 'Como Lidas com a Pressão', 20, 'Podes mudar de abordagem conforme a situação. Identifica primeiro a necessidade principal e evita mudanças excessivas.'),
(372, 15, 'Cor Complementar', 21, 'Não existe uma cor complementar fixa: escolhe a abordagem menos utilizada na situação concreta.'),
(373, 15, 'Cor Oposta', 22, 'Não existe cor oposta neste perfil, que inclui os quatro estilos; diferenças de contexto continuam relevantes.'),
(374, 15, 'Compatibilidade com as Outras Cores', 23, 'Com Vermelho, clarifica metas; com Amarelo, explora ideias; com Verde, escuta; com Azul, valida dados. Mantém a tua posição quando necessário.'),
(375, 15, 'Curiosidade Sobre Ti', 24, 'Equilíbrio nas respostas não significa dominar todas as competências; é um ponto de partida para experimentar abordagens.');

-- --------------------------------------------------------

--
-- Estrutura para tabela `profile_styles`
--

CREATE TABLE `profile_styles` (
  `profile_id` int(11) NOT NULL,
  `style_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `profile_styles`
--

INSERT INTO `profile_styles` (`profile_id`, `style_id`) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(5, 1),
(5, 4),
(6, 1),
(6, 2),
(7, 1),
(7, 3),
(8, 2),
(8, 3),
(9, 2),
(9, 4),
(10, 3),
(10, 4),
(11, 1),
(11, 2),
(11, 3),
(12, 1),
(12, 2),
(12, 4),
(13, 1),
(13, 3),
(13, 4),
(14, 2),
(14, 3),
(14, 4),
(15, 1),
(15, 2),
(15, 3),
(15, 4);

-- --------------------------------------------------------

--
-- Estrutura para tabela `quiz_attempts`
--

CREATE TABLE `quiz_attempts` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `started_at` datetime DEFAULT NULL,
  `completed_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `quiz_categories`
--

CREATE TABLE `quiz_categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `quiz_categories`
--

INSERT INTO `quiz_categories` (`id`, `name`) VALUES
(1, 'Comunicação'),
(2, 'Trabalho em Equipa'),
(3, 'Tomada de Decisão'),
(4, 'Conflitos e Feedback'),
(5, 'Organização e Adaptação');

-- --------------------------------------------------------

--
-- Estrutura para tabela `quiz_options`
--

CREATE TABLE `quiz_options` (
  `id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `option_text` text NOT NULL,
  `style_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `quiz_options`
--

INSERT INTO `quiz_options` (`id`, `question_id`, `option_text`, `style_id`) VALUES
(1, 1, 'Vou diretamente ao assunto e explico o essencial.', 1),
(2, 1, 'Apresento a ideia com entusiasmo e exemplos criativos.', 2),
(3, 1, 'Procuro envolver os colegas e perceber as suas opiniões.', 3),
(4, 1, 'Organizo a informação e explico os detalhes.', 4),
(5, 2, 'Que explique tudo de forma clara e organizada.', 4),
(6, 2, 'Que me dê espaço para partilhar ideias.', 2),
(7, 2, 'Que seja direto e vá ao ponto.', 1),
(8, 2, 'Que tenha paciência e confirme se compreendi.', 3),
(9, 3, 'Gosto de ouvir e garantir que todos participam.', 3),
(10, 3, 'Costumo falar bastante e trazer entusiasmo à conversa.', 2),
(11, 3, 'Prefiro apresentar argumentos bem estruturados.', 4),
(12, 3, 'Gosto de orientar a conversa para chegar a uma conclusão.', 1),
(13, 4, 'Explico os passos com calma e dou tempo para compreender.', 3),
(14, 4, 'Apresento uma explicação lógica, com exemplos e detalhes.', 4),
(15, 4, 'Simplifico a explicação e vou diretamente ao essencial.', 1),
(16, 4, 'Torno a explicação mais dinâmica e interessante.', 2),
(17, 5, 'De forma objetiva, com os pontos principais.', 1),
(18, 5, 'Num ambiente descontraído, onde possa fazer perguntas e conversar.', 2),
(19, 5, 'Com todos os detalhes e informação bem estruturada.', 4),
(20, 5, 'De forma tranquila, sem pressão e com tempo para assimilar.', 3),
(21, 6, 'Apresento a minha opinião com confiança e firmeza.', 1),
(22, 6, 'Partilho a minha perspetiva de forma entusiasta.', 2),
(23, 6, 'Analiso os argumentos antes de apresentar a minha opinião.', 4),
(24, 6, 'Explico o que penso, procurando respeitar todas as opiniões.', 3),
(25, 7, 'Ter os conteúdos organizados e preparados.', 4),
(26, 7, 'Sentir que estou a comunicar com pessoas e não apenas a apresentar.', 2),
(27, 7, 'Saber exatamente o objetivo e poder ir direto ao assunto.', 1),
(28, 7, 'Sentir um ambiente tranquilo e acolhedor.', 3),
(57, 13, 'Partilho ideias para motivar o grupo.', 2),
(58, 13, 'Tomo a iniciativa e distribuo as tarefas.', 1),
(59, 13, 'Procuro ouvir todos e chegar a um acordo.', 3),
(60, 13, 'Analiso o trabalho e proponho um plano organizado.', 4),
(61, 14, 'O de organizar tarefas e garantir que tudo fica correto.', 4),
(62, 14, 'O de manter o grupo unido e ajudar quando necessário.', 3),
(63, 14, 'O de orientar o grupo e garantir que os objetivos são cumpridos.', 1),
(64, 14, 'O de apresentar ideias e manter a motivação.', 2),
(65, 15, 'Converso com ele para perceber o que se passa e tentar ajudar.', 3),
(66, 15, 'Chamo a atenção e procuro resolver a situação rapidamente.', 1),
(67, 15, 'Tento motivá-lo e encontrar uma forma de o envolver.', 2),
(68, 15, 'Analiso o impacto no trabalho e proponho uma reorganização.', 4),
(69, 16, 'Objetivos claros e resultados concretos.', 1),
(70, 16, 'Boa disposição, criatividade e troca de ideias.', 2),
(71, 16, 'Respeito, cooperação e confiança.', 3),
(72, 16, 'Organização, responsabilidade e qualidade.', 4),
(73, 17, 'Comparo as vantagens e desvantagens de cada ideia.', 4),
(74, 17, 'Incentivo todos a participar e procuro uma solução consensual.', 3),
(75, 17, 'Escolho a opção que parece mais eficaz para atingir o objetivo.', 1),
(76, 17, 'Exploro as possibilidades mais criativas e interessantes.', 2),
(77, 18, 'Gosto da oportunidade de conhecer pessoas e trocar ideias.', 2),
(78, 18, 'Prefiro conhecer as pessoas primeiro e criar um ambiente de confiança.', 3),
(79, 18, 'Sinto-me confortável se houver organização e objetivos definidos.', 4),
(80, 18, 'Adapto-me rapidamente e procuro assumir um papel ativo.', 1),
(81, 19, 'Procuro acalmar o grupo e distribuir novamente as tarefas.', 3),
(82, 19, 'Defino prioridades e começo a resolver o que falta.', 1),
(83, 19, 'Tento recuperar a motivação e encontrar novas ideias.', 2),
(84, 19, 'Verifico o que falta e reorganizo o plano com cuidado.', 4),
(85, 20, 'Analiso todas as informações disponíveis.', 4),
(86, 20, 'Penso no resultado que quero alcançar e escolho um caminho.', 1),
(87, 20, 'Considero como a decisão pode afetar as pessoas envolvidas.', 3),
(88, 20, 'Penso nas possibilidades e escolho a que me entusiasma mais.', 2),
(89, 21, 'Escolho a que parece mais interessante e criativa.', 2),
(90, 21, 'Comparo os detalhes e os riscos de cada opção.', 4),
(91, 21, 'Escolho a que permite avançar mais rapidamente.', 1),
(92, 21, 'Considero qual será melhor para todos os envolvidos.', 3),
(93, 22, 'Procuro uma solução rápida e prática.', 1),
(94, 22, 'Exploro várias ideias e possibilidades.', 2),
(95, 22, 'Mantenho a calma e penso cuidadosamente antes de agir.', 3),
(96, 22, 'Procuro perceber todos os detalhes do problema.', 4),
(97, 23, 'A lógica, os factos e a informação disponível.', 4),
(98, 23, 'Os objetivos e os resultados que pretendo alcançar.', 1),
(99, 23, 'A minha intuição e entusiasmo pelas possibilidades.', 2),
(100, 23, 'O impacto da decisão nas pessoas envolvidas.', 3),
(101, 24, 'Escolho rapidamente aquilo que me parece mais eficaz.', 1),
(102, 24, 'Tento manter a tranquilidade e considerar as pessoas envolvidas.', 3),
(103, 24, 'Confio numa ideia que me pareça interessante.', 2),
(104, 24, 'Avalio rapidamente os factos mais importantes.', 4),
(105, 25, 'Tento perceber o que correu mal e aprender com a situação.', 4),
(106, 25, 'Procuro outra solução e avanço sem perder tempo.', 1),
(107, 25, 'Converso com os envolvidos e tento resolver a situação.', 3),
(108, 25, 'Procuro uma nova abordagem e mantenho uma atitude positiva.', 2),
(109, 26, 'Gosto de definir etapas e acompanhar o progresso.', 4),
(110, 26, 'Gosto de estabelecer metas ambiciosas e alcançá-las.', 1),
(111, 26, 'Gosto de manter a motivação e imaginar diferentes possibilidades.', 2),
(112, 26, 'Gosto de avançar com tranquilidade e ao meu próprio ritmo.', 3),
(113, 27, 'Tento compreender a opinião dele e encontrar um entendimento.', 3),
(114, 27, 'Defendo a minha posição de forma direta.', 1),
(115, 27, 'Peço argumentos e comparo as alternativas.', 4),
(116, 27, 'Tento convencê-lo através de novas ideias.', 2),
(117, 28, 'Tento perceber exatamente o que devo melhorar.', 4),
(118, 28, 'Procuro manter uma atitude positiva e encarar a crítica como uma oportunidade.', 2),
(119, 28, 'Ouço com atenção e tento não levar a crítica para o lado pessoal.', 3),
(120, 28, 'Analiso a crítica e decido rapidamente o que fazer a seguir.', 1),
(121, 29, 'Chegar rapidamente a uma solução.', 1),
(122, 29, 'Garantir que todos conseguem expressar a sua opinião.', 3),
(123, 29, 'Manter a conversa dinâmica e aberta a novas ideias.', 2),
(124, 29, 'Compreender os factos e os argumentos apresentados.', 4),
(125, 30, 'Vejo a diferença de opiniões como uma oportunidade para trocar ideias e explorar novas possibilidades.', 2),
(126, 30, 'Posso sentir necessidade de defender a minha opinião.', 1),
(127, 30, 'Procuro evitar que a situação se transforme num conflito.', 3),
(128, 30, 'Quero perceber os motivos e os argumentos da outra pessoa.', 4),
(129, 31, 'Assumo o erro e procuro corrigi-lo imediatamente.', 1),
(130, 31, 'Tento perceber o que aconteceu para evitar repeti-lo.', 4),
(131, 31, 'Procuro manter uma atitude positiva e aprender com a experiência.', 2),
(132, 31, 'Reconheço o erro e procuro resolver a situação sem prejudicar o grupo.', 3),
(133, 32, 'De forma cuidadosa, respeitando os sentimentos da pessoa.', 3),
(134, 32, 'De forma direta, indicando o que deve ser melhorado.', 1),
(135, 32, 'Com exemplos concretos e sugestões bem fundamentadas.', 4),
(136, 32, 'De forma positiva, destacando também o que está bem.', 2),
(137, 33, 'Tento orientar o grupo para resolver o problema.', 1),
(138, 33, 'Procuro aliviar o ambiente e trazer uma perspetiva mais positiva.', 2),
(139, 33, 'Analiso a situação e procuro perceber as causas.', 4),
(140, 33, 'Tento acalmar as pessoas e recuperar a harmonia.', 3),
(141, 34, 'Divido a tarefa em etapas e defino prioridades.', 4),
(142, 34, 'Começo imediatamente a trabalhar.', 1),
(143, 34, 'Procuro ideias para realizar a tarefa de forma interessante.', 2),
(144, 34, 'Converso com os colegas para organizar o trabalho.', 3),
(145, 35, 'Gosto de ter um plano definido e horários organizados.', 4),
(146, 35, 'Defino o que é mais importante e trato primeiro dessas tarefas.', 1),
(147, 35, 'Prefiro alguma flexibilidade para aproveitar oportunidades.', 2),
(148, 35, 'Procuro equilibrar as minhas tarefas com o tempo para os outros.', 3),
(149, 36, 'Adapto-me com facilidade e vejo a mudança como uma oportunidade.', 2),
(150, 36, 'Tento perceber a nova situação e manter a calma.', 3),
(151, 36, 'Procuro uma alternativa rapidamente para não perder tempo.', 1),
(152, 36, 'Reavalio o plano e verifico como a mudança afeta os restantes passos.', 4),
(153, 37, 'Começo pela tarefa mais urgente e importante.', 1),
(154, 37, 'Começo pela que exige mais análise e preparação.', 4),
(155, 37, 'Escolho uma tarefa que me motive e ajude a ganhar ritmo.', 2),
(156, 37, 'Organizo as tarefas tendo em conta os prazos e as pessoas envolvidas.', 3),
(157, 38, 'Ter liberdade para experimentar e mudar de ideias.', 2),
(158, 38, 'Ter um plano claro e saber exatamente o que é esperado.', 4),
(159, 38, 'Ter objetivos desafiantes e autonomia para os alcançar.', 1),
(160, 38, 'Ter um ambiente estável, cooperativo e tranquilo.', 3),
(161, 39, 'Exploro a ferramenta e experimento diferentes funcionalidades.', 2),
(162, 39, 'Leio as instruções e compreendo o funcionamento antes de começar.', 4),
(163, 39, 'Começo a utilizá-la e aprendo enquanto resolvo os problemas.', 1),
(164, 39, 'Peço ajuda ou aprendo com alguém que já a conhece.', 3),
(165, 40, 'Saber que o resultado ficou correto e bem executado.', 4),
(166, 40, 'Saber que o objetivo foi alcançado com sucesso.', 1),
(167, 40, 'Saber que todos colaboraram e que o grupo funcionou bem.', 3),
(168, 40, 'Saber que o projeto foi criativo e que todos se envolveram.', 2);

-- --------------------------------------------------------

--
-- Estrutura para tabela `quiz_questions`
--

CREATE TABLE `quiz_questions` (
  `id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `question_text` text NOT NULL,
  `question_order` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `quiz_questions`
--

INSERT INTO `quiz_questions` (`id`, `category_id`, `question_text`, `question_order`) VALUES
(1, 1, 'Quando tens de apresentar uma ideia à turma, como costumas agir?', 1),
(2, 1, 'Quando alguém te explica uma tarefa, o que valorizas mais?', 2),
(3, 1, 'Numa conversa de grupo, qual é o teu comportamento mais habitual?', 3),
(4, 1, 'Quando precisas de explicar algo complicado a um colega, como fazes?', 4),
(5, 1, 'Como preferes receber informações importantes?', 5),
(6, 1, 'Quando tens uma opinião diferente da maioria, o que fazes?', 6),
(7, 1, 'Quando tens de falar em público, o que te ajuda mais?', 7),
(13, 2, 'Estás a realizar um trabalho de grupo e ninguém toma a iniciativa. O que fazes?', 8),
(14, 2, 'Num trabalho de grupo, que papel costumas assumir?', 9),
(15, 2, 'Um colega não está a cumprir a sua parte do trabalho. Como reages?', 10),
(16, 2, 'O que consideras mais importante num bom grupo de trabalho?', 11),
(17, 2, 'Quando o grupo tem várias ideias diferentes, como ajudas a escolher?', 12),
(18, 2, 'Se tiveres de trabalhar com pessoas que não conheces, como te sentes?', 13),
(19, 2, 'Quando um trabalho de grupo está atrasado, qual é a tua reação?', 14),
(20, 3, 'Quando tens de tomar uma decisão importante, o que fazes primeiro?', 15),
(21, 3, 'Tens duas opções para realizar um projeto. Como escolhes?', 16),
(22, 3, 'Quando precisas de resolver um problema inesperado, como ages?', 17),
(23, 3, 'O que mais influencia as tuas decisões?', 18),
(24, 3, 'Quando tens pouco tempo para escolher, o que costumas fazer?', 19),
(25, 3, 'Se uma decisão não correr como esperavas, o que fazes?', 20),
(26, 3, 'Quando planeias um objetivo pessoal ou académico, o que te caracteriza mais?', 21),
(27, 4, 'Um colega discorda da tua proposta. Como costumas reagir?', 22),
(28, 4, 'Quando recebes uma crítica ao teu trabalho, o que fazes?', 23),
(29, 4, 'Durante uma discussão, o que é mais importante para ti?', 24),
(30, 4, 'Quando alguém não concorda contigo, como costumas sentir-te?', 25),
(31, 4, 'Se cometeres um erro num trabalho, como reages?', 26),
(32, 4, 'Quando precisas de dar feedback a um colega, como preferes fazê-lo?', 27),
(33, 4, 'Quando existe tensão num grupo, qual é a tua reação mais habitual?', 28),
(34, 5, 'Recebes um trabalho com um prazo apertado. Qual é a tua primeira reação?', 29),
(35, 5, 'Como costumas organizar o teu dia?', 30),
(36, 5, 'Quando os planos mudam à última hora, como reages?', 31),
(37, 5, 'Quando tens várias tarefas para terminar, como decides por onde começar?', 32),
(38, 5, 'Qual destas situações te deixa mais confortável?', 33),
(39, 5, 'Quando tens de aprender a utilizar uma ferramenta nova, como preferes fazê-lo?', 34),
(40, 5, 'No final de um projeto, o que te dá maior satisfação?', 35);

-- --------------------------------------------------------

--
-- Estrutura para tabela `quiz_results`
--

CREATE TABLE `quiz_results` (
  `id` int(11) NOT NULL,
  `attempt_id` int(11) NOT NULL,
  `red_score` int(11) DEFAULT 0,
  `yellow_score` int(11) DEFAULT 0,
  `green_score` int(11) DEFAULT 0,
  `blue_score` int(11) DEFAULT 0,
  `red_percent` decimal(5,2) DEFAULT NULL,
  `yellow_percent` decimal(5,2) DEFAULT NULL,
  `green_percent` decimal(5,2) DEFAULT NULL,
  `blue_percent` decimal(5,2) DEFAULT NULL,
  `profile_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `revoked_tokens`
--

CREATE TABLE `revoked_tokens` (
  `id` int(11) NOT NULL,
  `token_jti` varchar(36) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `scenarios`
--

CREATE TABLE `scenarios` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `scenarios`
--

INSERT INTO `scenarios` (`id`, `name`, `description`) VALUES
(1, 'Pedir ajuda', 'Pratica a forma de pedir ajuda a um colega, explicando as tuas dificuldades e adaptando a comunicacao ao estilo da outra pessoa.'),
(2, 'Dar feedback', 'Aprende a transmitir feedback construtivo, destacando aspetos positivos e oportunidades de melhoria de forma clara e respeitosa.'),
(3, 'Resolver conflitos', 'Pratica a gestao de desacordos, compreendendo diferentes perspetivas e procurando uma solucao equilibrada.'),
(4, 'Trabalho em equipa', 'Desenvolve competencias de colaboracao, distribuicao de tarefas e comunicacao com pessoas de diferentes estilos.');

-- --------------------------------------------------------

--
-- Estrutura para tabela `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `user_answers`
--

CREATE TABLE `user_answers` (
  `id` int(11) NOT NULL,
  `attempt_id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `option_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estrutura para tabela `user_preferences`
--

CREATE TABLE `user_preferences` (
  `user_id` int(11) NOT NULL,
  `theme` enum('light','dark','system') NOT NULL DEFAULT 'system',
  `language` varchar(10) NOT NULL DEFAULT 'pt-PT',
  `notifications_enabled` tinyint(1) NOT NULL DEFAULT 0,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `communication_profiles`
--
ALTER TABLE `communication_profiles`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `communication_styles`
--
ALTER TABLE `communication_styles`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `conversations`
--
ALTER TABLE `conversations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `scenario_id` (`scenario_id`),
  ADD KEY `style_id` (`style_id`);

--
-- Índices de tabela `conversation_feedback`
--
ALTER TABLE `conversation_feedback`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_conversation_feedback` (`conversation_id`),
  ADD KEY `conversation_id` (`conversation_id`);

--
-- Índices de tabela `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `conversation_id` (`conversation_id`);

--
-- Índices de tabela `profile_content`
--
ALTER TABLE `profile_content`
  ADD PRIMARY KEY (`id`),
  ADD KEY `profile_id` (`profile_id`);

--
-- Índices de tabela `profile_styles`
--
ALTER TABLE `profile_styles`
  ADD PRIMARY KEY (`profile_id`,`style_id`),
  ADD KEY `style_id` (`style_id`);

--
-- Índices de tabela `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Índices de tabela `quiz_categories`
--
ALTER TABLE `quiz_categories`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `quiz_options`
--
ALTER TABLE `quiz_options`
  ADD PRIMARY KEY (`id`),
  ADD KEY `question_id` (`question_id`),
  ADD KEY `style_id` (`style_id`);

--
-- Índices de tabela `quiz_questions`
--
ALTER TABLE `quiz_questions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Índices de tabela `quiz_results`
--
ALTER TABLE `quiz_results`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_quiz_attempt` (`attempt_id`),
  ADD KEY `attempt_id` (`attempt_id`),
  ADD KEY `profile_id` (`profile_id`);

--
-- Índices de tabela `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `token_jti` (`token_jti`);

--
-- Índices de tabela `scenarios`
--
ALTER TABLE `scenarios`
  ADD PRIMARY KEY (`id`);

--
-- Índices de tabela `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Índices de tabela `user_answers`
--
ALTER TABLE `user_answers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_attempt_question` (`attempt_id`,`question_id`),
  ADD KEY `attempt_id` (`attempt_id`),
  ADD KEY `question_id` (`question_id`),
  ADD KEY `option_id` (`option_id`);

--
-- Índices de tabela `user_preferences`
--
ALTER TABLE `user_preferences`
  ADD PRIMARY KEY (`user_id`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `communication_profiles`
--
ALTER TABLE `communication_profiles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `communication_styles`
--
ALTER TABLE `communication_styles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `conversations`
--
ALTER TABLE `conversations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `conversation_feedback`
--
ALTER TABLE `conversation_feedback`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `profile_content`
--
ALTER TABLE `profile_content`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `quiz_categories`
--
ALTER TABLE `quiz_categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `quiz_options`
--
ALTER TABLE `quiz_options`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `quiz_questions`
--
ALTER TABLE `quiz_questions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `quiz_results`
--
ALTER TABLE `quiz_results`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `scenarios`
--
ALTER TABLE `scenarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de tabela `user_answers`
--
ALTER TABLE `user_answers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Restrições para tabelas despejadas
--

--
-- Restrições para tabelas `conversations`
--
ALTER TABLE `conversations`
  ADD CONSTRAINT `conversations_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `conversations_ibfk_2` FOREIGN KEY (`scenario_id`) REFERENCES `scenarios` (`id`),
  ADD CONSTRAINT `conversations_ibfk_3` FOREIGN KEY (`style_id`) REFERENCES `communication_styles` (`id`);

--
-- Restrições para tabelas `conversation_feedback`
--
ALTER TABLE `conversation_feedback`
  ADD CONSTRAINT `conversation_feedback_ibfk_1` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`id`);

--
-- Restrições para tabelas `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_ibfk_1` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`id`);

--
-- Restrições para tabelas `profile_content`
--
ALTER TABLE `profile_content`
  ADD CONSTRAINT `profile_content_ibfk_1` FOREIGN KEY (`profile_id`) REFERENCES `communication_profiles` (`id`);

--
-- Restrições para tabelas `profile_styles`
--
ALTER TABLE `profile_styles`
  ADD CONSTRAINT `profile_styles_ibfk_1` FOREIGN KEY (`profile_id`) REFERENCES `communication_profiles` (`id`),
  ADD CONSTRAINT `profile_styles_ibfk_2` FOREIGN KEY (`style_id`) REFERENCES `communication_styles` (`id`);

--
-- Restrições para tabelas `quiz_attempts`
--
ALTER TABLE `quiz_attempts`
  ADD CONSTRAINT `quiz_attempts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Restrições para tabelas `quiz_options`
--
ALTER TABLE `quiz_options`
  ADD CONSTRAINT `quiz_options_ibfk_1` FOREIGN KEY (`question_id`) REFERENCES `quiz_questions` (`id`),
  ADD CONSTRAINT `quiz_options_ibfk_2` FOREIGN KEY (`style_id`) REFERENCES `communication_styles` (`id`);

--
-- Restrições para tabelas `quiz_questions`
--
ALTER TABLE `quiz_questions`
  ADD CONSTRAINT `quiz_questions_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `quiz_categories` (`id`);

--
-- Restrições para tabelas `quiz_results`
--
ALTER TABLE `quiz_results`
  ADD CONSTRAINT `quiz_results_ibfk_1` FOREIGN KEY (`attempt_id`) REFERENCES `quiz_attempts` (`id`),
  ADD CONSTRAINT `quiz_results_ibfk_2` FOREIGN KEY (`profile_id`) REFERENCES `communication_profiles` (`id`);

--
-- Restrições para tabelas `user_answers`
--
ALTER TABLE `user_answers`
  ADD CONSTRAINT `user_answers_ibfk_1` FOREIGN KEY (`attempt_id`) REFERENCES `quiz_attempts` (`id`),
  ADD CONSTRAINT `user_answers_ibfk_2` FOREIGN KEY (`question_id`) REFERENCES `quiz_questions` (`id`),
  ADD CONSTRAINT `user_answers_ibfk_3` FOREIGN KEY (`option_id`) REFERENCES `quiz_options` (`id`);

--
-- Restrições para tabelas `user_preferences`
--
ALTER TABLE `user_preferences`
  ADD CONSTRAINT `fk_preferences_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
