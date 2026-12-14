import { home, type Lang } from './copy';

export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string; aspectRatio: string }
  | { type: 'steps'; items: { label: string; text: string; code?: string; afterCode?: string }[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface ArticleCopy {
  lang: Lang;
  slug: string;
  backLabel: string;
  title: string;
  subtitle: string;
  readTime: string;
  date: string;
  tags: string;
  sourceLabel?: string;
  sourceHref?: string;
  body: ArticleBlock[];
  contactTitle: string;
  contact: { label: string; href: string; icon: 'mail' | 'linkedin' | 'medium' | 'github' }[];
  footerRole: string;
  footerClockSuffix: string;
}

const mediumHref = 'https://medium.com/@carolinacajazeira/ensinando-dois-sistemas-de-design-a-conversar-5eb82bac5488';

export const designSystemsClaude: Record<Lang, ArticleCopy> = {
  en: {
    lang: 'en',
    slug: 'design-systems-claude',
    backLabel: 'Back to Index',
    title: 'Teaching two design systems to talk to each other using Claude',
    subtitle: 'How I orchestrated AI agents to cut a 36-hour weekly workflow down to 1 hour',
    readTime: '5 min read',
    date: 'May 12, 2026',
    tags: 'ai, design, claude',
    sourceLabel: 'Originally published on Medium',
    sourceHref: mediumHref,
    body: [
      {
        type: 'paragraph',
        text: "Since joining Wave, I've faced several genuinely interesting challenges. Beyond adapting to a new industry (I moved from fintech to telecom), there was also a new way of working to learn.",
      },
      {
        type: 'paragraph',
        text: "On the projects for the client I work with, preparing handoffs in Figma meant taking every interface component and manually translating it into the language of our internal library, where each smallest interface element is a 'block' with its own specific properties and attributes.",
      },
      {
        type: 'image',
        src: '/assets/articles/block-breakdown.webp',
        alt: "How a component gets 'broken down' into blocks.",
        caption: "How a component gets 'broken down' into blocks.",
        aspectRatio: '1682 / 888',
      },
      { type: 'paragraph', text: 'So the process looked like this:' },
      {
        type: 'list',
        items: [
          'Identify which blocks existed in each interface component',
          'Map the properties each block has',
          'Document each block with its properties in Figma',
          "Share it with the devs so they could generate the JSONs they'd use as the base for implementation.",
        ],
      },
      {
        type: 'paragraph',
        text: 'Manual, repetitive work, but necessary to keep development flowing smoothly. Still, I was spending around 36 hours a week on this process. There was barely room left for anything else in the week.',
      },
      {
        type: 'paragraph',
        text: 'That’s when I started thinking about how to optimize the process to save time.',
      },
      { type: 'heading', text: 'Why "automate" wasn’t the right word' },
      {
        type: 'paragraph',
        text: 'My first instinct was to put together documentation directly in Figma and ask the devs for help writing a script that could automate the matching between Figma components and blocks.',
      },
      {
        type: 'paragraph',
        text: "The problem is that the two systems run on different logic. In the client's design system, a component is one complete unit. In our library, that same component might break down into several blocks, or simply have no equivalent at all. A direct match isn't possible.",
      },
      {
        type: 'paragraph',
        text: 'A script follows rules, but what I actually needed was something that could interpret context.',
      },
      {
        type: 'paragraph',
        text: "From that realization, I started exploring agent orchestration using Claude. Not because I already understood the concept deeply, but because I understood that the problem called for a solution that could 'reason', rather than just execute a chain of rules.",
      },
      { type: 'heading', text: 'How the agents "learn" to translate' },
      {
        type: 'image',
        src: '/assets/articles/agent-orchestration.png',
        alt: 'The agent orchestration process.',
        caption: 'The agent orchestration process.',
        aspectRatio: '2000 / 908',
      },
      {
        type: 'paragraph',
        text: "The core logic is simple to understand: the orchestrator reads our entire block library, with all its properties, variants, and rules. Then it reads the client's component. Instead of trying to make a direct one-to-one match, it breaks the client's component down to the smallest possible unit and tries to rebuild it using the blocks' vocabulary.",
      },
      {
        type: 'paragraph',
        text: 'It works like a translator that understands grammar, not like a dictionary that just explains what each word means.',
      },
      {
        type: 'paragraph',
        text: 'The result is a representation of the full structure: the parent component and all the child blocks inside it, with the correct properties, in whichever format I choose — documentation directly in Figma, or a ready-made JSON, in the format the devs need for implementation.',
      },
      {
        type: 'paragraph',
        text: "When a block or property doesn't exist in our library, the agent doesn't ignore it; it flags it and logs it in a spreadsheet. That became part of the process, and eventually we'll have a list of gaps to evaluate and decide whether it's worth creating new blocks in our library or thinking of another approach.",
      },
      { type: 'heading', text: 'Four problems solved at once' },
      {
        type: 'paragraph',
        text: "When I started mapping out what I needed to solve, I realized it wasn't one problem. It was four:",
      },
      {
        type: 'list',
        items: [
          "Documentation in Figma: translated components are documented automatically, following our blocks API's standard. What used to take hours per component now happens in seconds.",
          "Gap mapping: when something doesn't exist in the library, the agent highlights it. Nothing gets forgotten.",
          'JSON generation: the file devs use as the base for implementation is generated with the full structure, parent and children. This cut their side of the work by 50%.',
          "Clean SVGs: some of the client's design system icons used masks that broke during implementation. The agents detect when this happens and remove those masks and hidden layers, delivering clean SVG files ready for implementation.",
        ],
      },
      {
        type: 'paragraph',
        text: 'The whole process, from reading the API to the final documentation, happens directly in Figma, using a plugin I also built with Claude.',
      },
      {
        type: 'image',
        src: '/assets/articles/figma-docs-demo.gif',
        alt: 'Block documentation in Figma',
        caption: 'Block documentation in Figma',
        aspectRatio: '1232 / 704',
      },
      { type: 'heading', text: '36 hours back' },
      {
        type: 'paragraph',
        text: "What used to take up nearly my entire week now happens in 1 hour, sometimes less. After generating all the documentation, I review the agents' output, adjust anything that wasn't found in the API, and that's it. This changed not just how I work, but also gave me time to focus on other tasks and keep up the quality of what I deliver.",
      },
      {
        type: 'paragraph',
        text: 'Of course the agents make mistakes. Not often, but especially on heavily customized components, where the gap between the two languages is too wide for a clean interpretation.',
      },
      {
        type: 'paragraph',
        text: "The most frequent case is a component that uses Figma's auto layout: when the spacing between elements is set to 'auto', for instance, the agent interprets auto as zero, and the blocks end up glued together when the JSON is rendered. It's a small error, but it shows up regularly enough to stay on the radar, and for now it still needs to be corrected manually.",
      },
      {
        type: 'paragraph',
        text: "Human review is still part of the process, and I think it probably always will be. The goal was never to eliminate our team's review, but to optimize, and maybe eliminate, the mechanical and repetitive work that used to eat up so much time every sprint.",
      },
      { type: 'heading', text: 'Process design is design too ✨' },
      {
        type: 'paragraph',
        text: 'The whole orchestration was built with Claude. What I learned is key to making any of this work is thinking the problem through carefully before picking the tool. First, define the comparison rules, the expected output structure, the edge cases. The AI did the heavy lifting, but the process design was 100% human.',
      },
    ],
    contactTitle: home.en.contactTitle,
    contact: home.en.contact,
    footerRole: home.en.footerRole,
    footerClockSuffix: home.en.footerClockSuffix,
  },
  pt: {
    lang: 'pt',
    slug: 'design-systems-claude',
    backLabel: 'Voltar para Início',
    title: 'Ensinando dois sistemas de design a conversar com Claude',
    subtitle: 'Como orquestrei agentes de IA para diminuir o fluxo de trabalho de 36h semanais para 1h',
    readTime: '5 min de leitura',
    date: '12 mai 2026',
    tags: 'ai, design, claude',
    sourceLabel: 'Publicado originalmente no Medium',
    sourceHref: mediumHref,
    body: [
      {
        type: 'paragraph',
        text: 'Desde que me juntei à Wave, tenho encontrado vários desafios extremamente interessantes. Começando pela adaptação a uma nova indústria (saí de fintech para telecom), ainda havia um novo processo de trabalho.',
      },
      {
        type: 'paragraph',
        text: "Nos projetos do cliente com o qual eu trabalho, ao preparar handoffs no Figma, era necessário pegar cada componente da interface e traduzir manualmente para a linguagem da nossa biblioteca interna, em que cada menor elemento da interface é um 'block' com propriedades e atributos específicos.",
      },
      {
        type: 'image',
        src: '/assets/articles/block-breakdown.webp',
        alt: "Como um componente é 'quebrado' em block.",
        caption: "Como um componente é 'quebrado' em block.",
        aspectRatio: '1682 / 888',
      },
      { type: 'paragraph', text: 'Então o processo era:' },
      {
        type: 'list',
        items: [
          'Identificar quais blocks existiam em cada componente da interface',
          'Mapear as propriedades que cada block possui',
          'Documentar cada block com suas propriedades no Figma',
          'Compartilhar com os devs para que eles pudessem gerar os JSONs que iriam usar como base para a implementação.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Trabalho manual, repetitivo, mas muito necessário para garantir fluidez no desenvolvimento. No entanto, eu passava cerca de 36 horas semanais nesse processo. Quase nada mais cabia na semana.',
      },
      {
        type: 'paragraph',
        text: 'Foi aí que comecei a pensar em como otimizar o processo para economizar tempo.',
      },
      { type: 'heading', text: 'Por que “automatizar” não era a palavra certa' },
      {
        type: 'paragraph',
        text: 'Meu primeiro instinto foi preparar uma documentação no próprio Figma e pedir ajuda aos devs para escrever um script capaz de automatizar a correspondência entre componentes do Figma e blocks.',
      },
      {
        type: 'paragraph',
        text: 'O problema é que os dois sistemas funcionam com lógicas diferentes. No design system do cliente, um componente é uma unidade completa. Na nossa biblioteca, esse mesmo componente pode se quebrar em vários blocks ou simplesmente não ter equivalente nenhum. Não dá pra fazer uma correspondência direta.',
      },
      {
        type: 'paragraph',
        text: 'Um script segue regras, mas o que eu precisava mesmo era de algo que interpretasse o contexto.',
      },
      {
        type: 'paragraph',
        text: "A partir dessa constatação, eu comecei a explorar uma orquestração de agentes utilizando o Claude. Não fiz isso porque dominava o conceito, mas porque entendia que aquele problema pedia uma solução que 'raciocinasse', em vez de apenas executar uma série de regras encadeadas.",
      },
      { type: 'heading', text: 'Como os agentes “aprendem” a traduzir' },
      {
        type: 'image',
        src: '/assets/articles/agent-orchestration.png',
        alt: 'Processo de orquestração dos agentes.',
        caption: 'Processo de orquestração dos agentes.',
        aspectRatio: '2000 / 908',
      },
      {
        type: 'paragraph',
        text: 'A lógica central é simples de entender: o orquestrador lê a nossa biblioteca inteira de blocks, com todas as propriedades, variantes e regras. Depois lê o componente do cliente. Então, em vez de tentar fazer uma correspondência direta de um para um, ele desmonta o componente do cliente até a menor unidade possível e tenta reconstruí-lo usando o vocabulário dos blocks.',
      },
      {
        type: 'paragraph',
        text: 'Ele funciona como um tradutor que entende gramática, não como um dicionário que explica o que cada palavra significa.',
      },
      {
        type: 'paragraph',
        text: 'O resultado é a representação da estrutura completa: o componente pai e todos os blocks filhos dentro dele, com as propriedades corretas no formato que eu escolher: documentação direta no Figma, ou um JSON pronto, no formato que os devs precisam para implementar.',
      },
      {
        type: 'paragraph',
        text: 'Quando um block ou propriedade não existe na nossa biblioteca, o agente não ignora; ele sinaliza e documenta em uma planilha. Isso virou parte do processo e, mais tarde, teremos uma lista de gaps para avaliar e decidir se vale criar blocks novos dentro da nossa biblioteca ou pensar em outra abordagem.',
      },
      { type: 'heading', text: 'Quatro problemas resolvidos de uma vez' },
      {
        type: 'paragraph',
        text: 'Quando comecei a mapear o que precisava resolver, percebi que não era um problema. Eram quatro:',
      },
      {
        type: 'list',
        items: [
          'Documentação no Figma: os componentes traduzidos são documentados automaticamente, seguindo o padrão da nossa API de blocks. O que antes eu demorava horas para fazer por componente, agora acontece em segundos.',
          'Mapeamento de gaps: quando algo não existe na biblioteca, o agente destaca. Nada cai no esquecimento.',
          'Geração de JSON: o arquivo que os devs usam como base para implementação é gerado com a estrutura completa, pai e filhos. Isso reduziu em 50% o trabalho do lado deles.',
          'SVGs limpos: alguns ícones do design system do cliente usavam máscaras que quebravam na implementação. Os agentes identificam quando isso acontece e removem essas máscaras e camadas ocultas, entregando arquivos SVG limpos e prontos para implementação.',
        ],
      },
      {
        type: 'paragraph',
        text: 'O processo inteiro, da leitura da API à documentação final, acontece direto no Figma utilizando o plugin que também gerei com o Claude.',
      },
      {
        type: 'image',
        src: '/assets/articles/figma-docs-demo.gif',
        alt: 'Documentação de blocks no Figma',
        caption: 'Documentação de blocks no Figma',
        aspectRatio: '1232 / 704',
      },
      { type: 'heading', text: '36 horas de volta' },
      {
        type: 'paragraph',
        text: 'O que antes exigia quase a minha dedicação exclusiva durante a semana agora é feito em 1 hora, às vezes menos. Após gerar toda a documentação, eu reviso o output dos agentes, ajusto o que não foi encontrado na API e pronto. Isso mudou não só o meu trabalho, mas também me deu tempo para focar em outras tarefas e manter a qualidade das entregas.',
      },
      {
        type: 'paragraph',
        text: 'Claro que os agentes erram. Não com frequência, mas erram especialmente em componentes muito customizados, onde a distância entre as duas linguagens é grande demais pra uma interpretação sem ruídos.',
      },
      {
        type: 'paragraph',
        text: "O caso mais frequente é um componente que usa o autolayout do Figma: quando o espaçamento entre elementos está definido como “auto”, por exemplo, o agente interpreta que auto = zero e os blocks aparecem colados quando o JSON é renderizado. É um erro pequeno, mas que aparece com regularidade suficiente pra estar no radar e, atualmente, ainda precisa ser corrigido manualmente.",
      },
      {
        type: 'paragraph',
        text: 'A revisão humana ainda é parte do processo e penso que provavelmente sempre vai ser. O objetivo nunca foi eliminar a revisão do nosso time, mas otimizar e talvez eliminar, sim, o trabalho mecânico e repetitivo que consumia muito tempo em cada sprint.',
      },
      { type: 'heading', text: 'Design de processo também é design ✨' },
      {
        type: 'paragraph',
        text: 'Toda a orquestração foi construída com Claude. O que eu aprendi que é chave para viabilizar tudo é pensar bem no problema antes de escolher a ferramenta. Primeiro, definir as regras de comparação, a estrutura do output esperado, os casos de exceção. A IA fez o trabalho pesado, mas o design do processo foi 100% humano.',
      },
    ],
    contactTitle: home.pt.contactTitle,
    contact: home.pt.contact,
    footerRole: home.pt.footerRole,
    footerClockSuffix: home.pt.footerClockSuffix,
  },
};

export const agentCrew: Record<Lang, ArticleCopy> = {
  en: {
    lang: 'en',
    slug: 'agent-crew',
    backLabel: 'Back to Index',
    title: 'Bringing order and clarity to vibe coding with the agent-crew plugin',
    subtitle: 'How I designed an agent pipeline that shows the plan, explains every step and the why behind every code change',
    readTime: '7 min read',
    date: 'November 5, 2026',
    tags: 'ai, claude code, agents',
    body: [
      {
        type: 'image',
        src: '/assets/articles/agent-crew-pipeline-en.webp',
        alt: 'The agent-crew pipeline panel inside Claude Code, open on step 4 of 8, Implement.',
        caption: 'The pipeline panel, open at step 4 of 8',
        aspectRatio: '1600 / 940',
      },
      {
        type: 'paragraph',
        text: "With AI, the gap between designing and building keeps getting smaller. Working in the repository, turning a Figma flow into code to test an idea, fixing a screen detail without waiting for the next sprint: things that used to belong to the dev team are becoming part of designers' routine. I felt that market push too.",
      },
      {
        type: 'paragraph',
        text: "But a good prompt means turning the idea in your head into clear instructions. And even when the request is well written, the answer isn't always clear. Which files did Claude add, remove or change? How does that affect the project? And credits: does every task really need the most expensive model?",
      },
      {
        type: 'paragraph',
        text: "I didn't have those answers. Claude does tell you what it's doing, in the terminal and in the chat, but I watched the changes happen without understanding what they meant.",
      },
      {
        type: 'paragraph',
        text: "[agent-crew](https://github.com/akacaja/agent-crew) was born out of that discomfort. It's an open-source plugin for Claude Code (VS Code, Cursor, JetBrains or the terminal) that takes care of both ends: it starts by really understanding what you want to build and ends by explaining what was done, at your level of experience. In between, each stage uses the right model for the job. In this post I share how the idea came up, how it evolved and a step-by-step guide so you can try it.",
      },
      { type: 'heading', text: 'How the pipeline works' },
      {
        type: 'paragraph',
        text: 'The idea came from reading how other people were working with agents. Instead of a loose request, they asked for a plan to be carried out in stages, each with its own agent. I tried that format on my own projects and built my own crew of agents, organized like a product team.',
      },
      {
        type: 'paragraph',
        text: "My pain was not understanding what was going on. I'd ask for a change, Claude would make it, and I'd end up with code that worked but that I couldn't explain. Reviewing it was impossible. And if something broke later, I wouldn't know where to start.",
      },
      {
        type: 'paragraph',
        text: "So agent-crew starts by showing the plan and only builds after you approve it. While it works, every stage shows up in the panel, so you know where the card is. At the end comes the mentor, which was what I missed most. Claude already tells you what it did, but in a programmer's language. The mentor translates which files changed, how and why, at your level of knowledge.",
      },
      {
        type: 'paragraph',
        text: "With that context, every card teaches me a bit of development. If you're already a dev, the same context helps you follow the changes without reading everything.",
      },
      {
        type: 'paragraph',
        text: 'Every request becomes a **card**, which goes through eight stages.',
      },
      {
        type: 'image',
        src: '/assets/articles/agent-crew-stages-en.svg',
        alt: 'Diagram: every card goes through eight stages, each handled by the right Claude model, with a loop back to fix a problem found in testing or review.',
        caption: 'agent-crew pipeline · 8 stages, 1 loop back for fixes',
        aspectRatio: '760 / 384',
      },
      { type: 'heading', text: 'Why use different models?' },
      { type: 'paragraph', text: 'Claude has three model families.' },
      {
        type: 'list',
        items: [
          "Opus reasons best, but it's the slowest and the most expensive.",
          'Sonnet balances quality and cost.',
          'Haiku is the fastest and the cheapest.',
        ],
      },
      {
        type: 'paragraph',
        text: "Using Opus for everything would be like asking the most senior person on the team to take screenshots. So it stays in the stages where a mistake is costly, like understanding the request, planning and reviewing. If one of them fails, everything else goes wrong. Sonnet builds and explains, following the plan Opus created and you approved. Haiku handles well-defined tasks, like reading the code, running the tests and writing the pull request description. If a model isn't available, the kit switches to a backup and lets you know in the panel.",
      },
      { type: 'heading', text: 'Conversation is design too' },
      {
        type: 'paragraph',
        text: "Almost everything in agent-crew happens in a conversation. That's where I spent most of my design time.",
      },
      {
        type: 'paragraph',
        text: "It all starts with a quick setup, done once per project. The goal is to let the kit know who it's talking to, so it can adapt the explanations, the examples and the code. It asks about your preferred language, your level of experience with AI-assisted development, your field and the type of project. Any question can be skipped and changed later with commands like `/agent-crew:set-level`.",
      },
      {
        type: 'paragraph',
        text: "The design system the project should use is part of the setup too. It can come from Figma, an existing library or what's already in the code. If there's none, the kit builds a simple theme from your answers to four questions.",
      },
      {
        type: 'paragraph',
        text: "After the setup comes the part that solves the prompt pain. While the idea isn't 100% clear, agent-crew doesn't start writing code. Before planning, it lists what's still open in the request and asks. With your answers, it turns the idea in your head into a plan that makes sense, and that plan guides all the other agents.",
      },
      { type: 'heading', text: 'How to try it' },
      {
        type: 'paragraph',
        text: "Use Claude Code wherever you like, in the Claude app, your IDE or the terminal. You don't need a GitHub account to use it.",
      },
      { type: 'paragraph', text: 'To install, follow these steps:' },
      {
        type: 'steps',
        items: [
          {
            label: 'Install.',
            text: 'Open Claude Code in your chosen environment and paste:',
            code: 'Install agent-crew for me. In the terminal, run: claude plugin install agent-crew --marketplace akacaja/agent-crew\nIf that command doesn\'t work, first run "claude plugin marketplace add akacaja/agent-crew" and then "claude plugin install agent-crew@agent-crew".\nAt the end, tell me if it worked and what I need to do for the commands to show up.',
            afterCode: 'The pipeline panel comes with it.',
          },
          {
            label: 'Open an empty folder.',
            text: 'Create a folder just for the test and open Claude Code in it, for example `hello-test`.',
          },
          {
            label: 'Set up the project.',
            text: 'Type `/agent-crew:start`. The kit asks for your language, then your level, your field, the project type and the design system. You can skip any question.',
          },
          {
            label: 'Run your first card.',
            text: 'Describe the task after the command:',
            code: '/agent-crew:card I want a waitlist page for a recipe app. It needs a title, a short line about the app, an email field and a "Join the list" button. Use the project\'s theme and make it work well on mobile.',
          },
          {
            label: 'Answer and approve.',
            text: 'The planner will ask questions and then show the plan. When the panel says "Waiting for you", it\'s your turn.',
          },
          {
            label: 'Read the mentor and see the result.',
            text: 'At the end, it explains what was done and what to do next. To see the page working, ask:',
            code: 'Run the project locally and tell me how to open it in the browser.',
          },
        ],
      },
      { type: 'heading', text: 'Commands worth knowing' },
      {
        type: 'table',
        headers: ['Command', "What it's for"],
        rows: [
          ['`/agent-crew:card`', 'Starts a new task'],
          ['`/agent-crew:mentor`', "Asks for an explanation of what's going on"],
          ['`/agent-crew:pause` and `/agent-crew:resume`', 'Saves the card to continue another day'],
          ['`/agent-crew:profile`', 'Shows your settings and how to change each one'],
          [
            '`/agent-crew:set-level`',
            "Changes how detailed explanations are (there's also `set-language`, `set-area`, `set-project`, `set-design`)",
          ],
          ['`/crew-panel`', 'Opens the pipeline panel'],
          ['`/crew-feedback`', 'Sends your opinion about the kit'],
        ],
      },
      { type: 'heading', text: 'Next steps' },
      {
        type: 'paragraph',
        text: "agent-crew is at version 0.9.6, and the idea is for it to evolve through real use. Every piece of feedback and every need that comes up can turn into a tweak or a new feature. So if you try it, tell me how it went.",
      },
      {
        type: 'paragraph',
        text: 'Right in Claude Code, type `/crew-feedback` to leave a comment, no GitHub account needed. Or, if you prefer, open an issue in the [repository](https://github.com/akacaja/agent-crew) explaining where you got stuck or what else you\'d like the kit to do.',
      },
    ],
    contactTitle: home.en.contactTitle,
    contact: home.en.contact,
    footerRole: home.en.footerRole,
    footerClockSuffix: home.en.footerClockSuffix,
  },
  pt: {
    lang: 'pt',
    slug: 'agent-crew',
    backLabel: 'Voltar para Início',
    title: 'Trazendo organização e clareza para o vibe coding com o plugin agent-crew',
    subtitle: 'Como desenhei uma pipeline de agentes que mostra o plano, explica as etapas e o porquê de cada mudança no código',
    readTime: '7 min de leitura',
    date: '5 nov 2026',
    tags: 'ai, claude code, agents',
    body: [
      {
        type: 'image',
        src: '/assets/articles/agent-crew-pipeline-pt.webp',
        alt: 'O painel da pipeline do agent-crew dentro do Claude Code, aberto na etapa 4 de 8, Implementar.',
        caption: 'O painel da pipeline, na etapa 4 de 8',
        aspectRatio: '1600 / 940',
      },
      {
        type: 'paragraph',
        text: 'Com IA, a distância entre desenhar e construir está ficando cada vez menor. Mexer no repositório, transformar um fluxo do Figma em código para testar uma ideia, corrigir um detalhe de tela sem esperar a próxima sprint: coisas que antes ficavam com o time de desenvolvimento estão entrando na rotina dos designers. Eu senti esse empurrão do mercado também.',
      },
      {
        type: 'paragraph',
        text: 'Só que um bom prompt exige transformar a ideia que está na sua cabeça em instruções claras. E, mesmo quando o pedido sai bem escrito, a resposta nem sempre é. Quais arquivos o Claude adicionou, removeu ou modificou? Como isso impacta o projeto? E os créditos: toda tarefa precisa mesmo do modelo mais caro?',
      },
      {
        type: 'paragraph',
        text: 'Eu não tinha essas respostas. O Claude até conta o que está fazendo, no terminal e na conversa, mas eu via as mudanças acontecendo sem entender o que significavam.',
      },
      {
        type: 'paragraph',
        text: 'O [agent-crew](https://github.com/akacaja/agent-crew) nasceu desse incômodo. É um plugin open source para o Claude Code (VS Code, Cursor, JetBrains ou terminal) que cuida das duas pontas: começa entendendo direito o que você quer construir e termina explicando o que foi feito, respeitando o seu nível de experiência. No meio, cada etapa usa o modelo certo para a tarefa. Neste artigo eu conto como a ideia surgiu, como ela evoluiu e o passo a passo para você testar.',
      },
      { type: 'heading', text: 'Como funciona a pipeline' },
      {
        type: 'paragraph',
        text: 'A ideia veio ao ler como outras pessoas trabalhavam com agentes. Em vez de um pedido solto, elas pediam a execução de um plano, em etapas, cada uma com um agente. Testei esse formato nos meus projetos e montei a minha própria equipe de agentes, organizada como um time de produto.',
      },
      {
        type: 'paragraph',
        text: 'A minha dor era não entender o que estava acontecendo. Eu pedia uma mudança, o Claude fazia, e eu ficava com um código que funcionava, mas que eu não sabia explicar. Revisar era impossível. E, se algo quebrasse depois, eu não saberia por onde começar.',
      },
      {
        type: 'paragraph',
        text: 'Então o agent-crew começa mostrando o plano e só constrói depois que você aprova. Enquanto trabalha, cada etapa aparece no painel, e você sabe em que ponto o card está. No fim, entra o mentor, que era o que mais me faltava. O Claude já conta o que fez, mas na linguagem de quem programa. O mentor traduz quais arquivos mudaram, como e por quê, respeitando o seu nível de conhecimento.',
      },
      {
        type: 'paragraph',
        text: 'Com esse contexto, cada card me ensina um pouco de desenvolvimento. Se você já é dev, o mesmo contexto serve para acompanhar as mudanças sem precisar ler tudo.',
      },
      {
        type: 'paragraph',
        text: 'Cada pedido vira um **card**, que passa por oito etapas.',
      },
      {
        type: 'image',
        src: '/assets/articles/agent-crew-stages-pt.svg',
        alt: 'Diagrama: cada card passa por oito etapas, cada uma cuidada pelo modelo certo do Claude, com uma volta para corrigir um problema encontrado em teste ou revisão.',
        caption: 'pipeline do agent-crew · 8 etapas, 1 volta para correção',
        aspectRatio: '760 / 384',
      },
      { type: 'heading', text: 'Por que usar modelos diferentes?' },
      { type: 'paragraph', text: 'O Claude tem três famílias de modelos.' },
      {
        type: 'list',
        items: [
          'O Opus é o que raciocina melhor, mas é o mais lento e o mais caro.',
          'O Sonnet equilibra qualidade e custo.',
          'O Haiku é o mais rápido e o mais barato.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Usar o Opus em tudo seria como chamar a pessoa mais sênior do time para tirar print de tela. Por isso ele fica nas etapas em que um erro custa caro, como entender o pedido, planejar e revisar. Se uma delas falhar, todo o resto sai errado. O Sonnet constrói e explica, seguindo o plano que o Opus criou e você aprovou. O Haiku cuida das tarefas bem definidas, como ler o código, rodar os testes e escrever a descrição do pull request. Se um modelo não estiver disponível, o kit troca por um reserva e avisa no painel.',
      },
      { type: 'heading', text: 'Conversa também se desenha' },
      {
        type: 'paragraph',
        text: 'Quase tudo no agent-crew acontece numa conversa. Por isso foi ali que passei mais tempo desenhando.',
      },
      {
        type: 'paragraph',
        text: 'Tudo começa com um setup rápido, feito uma vez por projeto. O objetivo é deixar o kit saber com quem está falando, para adaptar as explicações, os exemplos e o código. Ele faz perguntas como idioma de preferência, nível de conhecimento em desenvolvimento com IA, área de atuação e o tipo de projeto. Qualquer pergunta pode ser pulada e ajustada depois, com comandos como `/agent-crew:set-level`.',
      },
      {
        type: 'paragraph',
        text: 'O sistema de design que deve ser utilizado no projeto também entra no setup. Pode vir do Figma, de uma biblioteca pronta ou do que já existe no código. Se não tiver nenhum, o kit monta um tema simples a partir das respostas a quatro perguntas.',
      },
      {
        type: 'paragraph',
        text: 'Depois do setup, vem a parte que resolve a dor do prompt. Enquanto a ideia não está 100% clara, o agent-crew não começa a construir o código. Antes de planejar, ele lista o que ficou em aberto no pedido e pergunta. Com as respostas, transforma a ideia que estava na sua cabeça em um plano que faz sentido, e é esse plano que guia todos os outros agentes.',
      },
      { type: 'heading', text: 'Como testar?' },
      {
        type: 'paragraph',
        text: 'Use o Claude Code onde preferir, seja no app do Claude, na sua IDE ou no terminal. Não é necessário ter uma conta no GitHub para usar.',
      },
      { type: 'paragraph', text: 'Para instalar, siga os passos:' },
      {
        type: 'steps',
        items: [
          {
            label: 'Instale.',
            text: 'Abra o Claude Code no ambiente escolhido e cole:',
            code: 'Instale o agent-crew para mim. No terminal, rode: claude plugin install agent-crew --marketplace akacaja/agent-crew\nSe esse comando não funcionar, rode antes "claude plugin marketplace add akacaja/agent-crew" e depois "claude plugin install agent-crew@agent-crew".\nNo fim, me diga se deu certo e o que eu preciso fazer para os comandos aparecerem.',
            afterCode: 'O painel da pipeline vem junto.',
          },
          {
            label: 'Abra uma pasta vazia.',
            text: 'Crie uma pasta só para o teste e abra o Claude Code nela, por exemplo `ola-teste`.',
          },
          {
            label: 'Prepare o projeto.',
            text: 'Digite `/agent-crew:start`. O kit pergunta o idioma, depois o seu nível, a sua área, o tipo de projeto e o sistema de design. Pode pular qualquer pergunta.',
          },
          {
            label: 'Rode o primeiro card.',
            text: 'Descreva a tarefa depois do comando:',
            code: '/agent-crew:card Quero uma página de lista de espera para um app de receitas. Ela precisa de um título, uma frase curta sobre o app, um campo de e-mail e um botão "Quero entrar". Use o tema do projeto e deixe funcionando bem no celular.',
          },
          {
            label: 'Responda e aprove.',
            text: 'O planner vai fazer perguntas e depois mostrar o plano. Quando o painel disser "Aguardando você", é a sua vez.',
          },
          {
            label: 'Leia o mentor e veja o resultado.',
            text: 'No fim, ele explica o que foi feito e diz o que fazer agora. Para ver a página funcionando, peça:',
            code: 'Rode o projeto localmente e me diga como abrir no navegador.',
          },
        ],
      },
      { type: 'heading', text: 'Comandos que vale conhecer' },
      {
        type: 'table',
        headers: ['Comando', 'Para que serve'],
        rows: [
          ['`/agent-crew:card`', 'Começa uma tarefa nova'],
          ['`/agent-crew:mentor`', 'Pede uma explicação sobre o que está acontecendo'],
          ['`/agent-crew:pause` e `/agent-crew:resume`', 'Salva o card para continuar outro dia'],
          ['`/agent-crew:profile`', 'Mostra as suas configurações e como mudar cada uma'],
          [
            '`/agent-crew:set-level`',
            'Muda o nível das explicações (e há `set-language`, `set-area`, `set-project`, `set-design`)',
          ],
          ['`/crew-panel`', 'Abre o painel da pipeline'],
          ['`/crew-feedback`', 'Manda a sua opinião sobre o kit'],
        ],
      },
      { type: 'heading', text: 'Próximos passos' },
      {
        type: 'paragraph',
        text: 'O agent-crew está na versão 0.9.6, e a ideia é que ele evolua a partir do uso de verdade. Cada feedback e cada necessidade que aparecer pode virar um ajuste ou uma funcionalidade nova. Por isso, se você testar, me conta como foi.',
      },
      {
        type: 'paragraph',
        text: 'No próprio Claude Code, digite `/crew-feedback` para escrever um comentário, sem precisar de uma conta no GitHub. Ou, se preferir, abra uma issue no [repositório](https://github.com/akacaja/agent-crew) explicando onde travou ou o que mais você gostaria que o kit fizesse.',
      },
    ],
    contactTitle: home.pt.contactTitle,
    contact: home.pt.contact,
    footerRole: home.pt.footerRole,
    footerClockSuffix: home.pt.footerClockSuffix,
  },
};
