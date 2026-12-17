---
title: Um design system white-label para o MapBiomas
subtitle: Criei do zero o design system do MapBiomas, a base que permitiu lançar o Meu MapBiomas em 3 meses.
company: MapBiomas
type: Design system white-label
domain: Monitoramento ambiental
year: 2025
role: Product Designer
team: 1 product designer (+1 designer júnior em alguns momentos) · 3 desenvolvedores · 3 POs
timeline: 6 meses
platform: Web
cover: /assets/mapbiomas-ds/featured.png
---

![Os módulos do design system do MapBiomas](/assets/mapbiomas-ds/featured.png)
*Os módulos do design system do MapBiomas*

## 01 · Contexto e o que estava em jogo

Em 2024, a plataforma do MapBiomas ainda usava uma linguagem visual antiga: componentes desatualizados, inconsistências entre os sub-módulos e cores com problemas de contraste. A plataforma tinha crescido rápido, e os desenvolvedores tomavam as decisões de design pelo caminho, então os componentes escolhidos nem sempre atendiam à necessidade.

O MapBiomas está sempre adicionando novos módulos com dados de sensoriamento remoto, e queria permitir que organizações criassem dashboards personalizados, o que depois virou o Meu MapBiomas. A plataforma precisava de uma interface moderna, com temas claro e escuro e novos componentes que deixassem os controles mais intuitivos. E precisava escalar, para que cada novo módulo e subproduto pudesse reaproveitar a mesma base.

## 02 · O problema, reformulado

Sem um design system, cada novo módulo e subproduto começava do zero: seus próprios componentes, suas próprias cores, seu próprio jeito de resolver os mesmos controles. A plataforma ficava menos consistente a cada módulo, e cada lançamento significava refazer um trabalho de design e desenvolvimento que já existia em outro lugar.

Por isso desenhei o sistema para funcionar como um white-label: uma base compartilhada de tokens e componentes que cada módulo e subproduto podia reaproveitar, mantendo a própria identidade.

## 03 · Pesquisa e descoberta

Comecei por um conceito: o estado ideal da nova interface, a partir da plataforma que já existia. Com ele, mapeei os tokens e componentes de que o sistema precisaria. Olhando a plataforma antiga, vi que cada sub-módulo (uso da terra, fogo e outros) usava componentes diferentes para ações que deveriam funcionar do mesmo jeito. Cada time escolhia os seus, sem critério comum, e cada sub-módulo parecia um produto separado em vez de parte da mesma plataforma.

![Exploração inicial da nova interface, antes de refinar os componentes](/assets/mapbiomas-ds/exploration.png)
*Exploração inicial, antes de refinar os componentes*

## 04 · A decisão principal

A decisão mais importante foi o sistema de cores, porque ele definiu a lógica white-label de todo o design system. Definimos 27 tokens de cor, cada um com uma versão clara e uma escura, além de uma cor para cada módulo de dados que existia na época. Os desenvolvedores foram fundamentais para mapear e definir os tokens.

No MapBiomas, a cor pesa ainda mais: cada mapa tem o próprio sistema de cores, definido pelos institutos que fornecem os dados. Por isso, gráficos, legendas e outros componentes não podiam partir de uma paleta fixa. Precisavam ser flexíveis e funcionar com sistemas de cores que não estavam definidos de antemão.

Quando uma instituição aplica a própria identidade, o que muda são principalmente as cores, os filtros e a forma como os dados aparecem no mapa. As regras continuam as mesmas: a cor primária sempre nos ícones, a secundária sempre na borda do card de configurações, e assim por diante. É isso que mantém todas as versões consistentes.

![O mesmo módulo nos temas claro e escuro](/assets/mapbiomas-ds/light-dark.png)
*O mesmo módulo nos temas claro e escuro: cada token de cor tem uma versão para cada tema*

## 05 · A solução

O sistema tem duas camadas:

1. **Fundações:** 59 tokens: 27 de cor, 13 de espaçamento, 8 de tipografia, 6 de arredondamento, 3 de sombra e 2 de borda.
2. **Módulos:** a interface é dividida em 8 grandes módulos, agrupamentos de componentes como configurações, estatísticas e legendas, construídos a partir de 24 componentes.


Desenhei tudo do zero no Figma e entreguei ao time em pacotes, para o desenvolvimento começar antes de o sistema inteiro ficar pronto. Primeiro vieram as fundações. Depois, os módulos, cada um entregue com seus componentes: o de configurações com os controles de configuração, o de estatísticas com gráficos, tabelas e afins. Ordenei os componentes por uso, para que os mais recorrentes nos designs fossem construídos primeiro.

<video autoplay loop muted playsinline poster="/assets/mapbiomas-ds/platform-poster.jpg" aria-label="A plataforma do MapBiomas em uso, com os módulos e componentes do design system"><source src="/assets/mapbiomas-ds/platform.webm" type="video/webm"><source src="/assets/mapbiomas-ds/platform.mp4" type="video/mp4"></video>

*Os módulos e componentes em funcionamento na plataforma*

## 06 · Impacto

| Tokens | Componentes | Meu MapBiomas, do zero à produção |
| --- | --- | --- |
| 59 | 24 | 3 meses |

Com a base do design system pronta, o Meu MapBiomas foi do zero à produção em 3 meses. Qualquer instituição pode usá-lo com a própria identidade visual. O Meu MapBiomas é o primeiro subproduto construído sobre ele: [leia o case completo](/pt/mapbiomas).

## 07 · Reflexão

Foi um projeto muito curto, então no começo dediquei mais tempo às definições básicas da interface como um todo e, depois, às fundações. Isso me deixou menos tempo para os componentes, e documentar todos eles sozinha a tempo foi difícil. Hoje, a IA deixou esse processo muito mais rápido e organizado.

O que eu manteria é a colaboração próxima com os desenvolvedores para mapear e definir os tokens: foi essencial para o sucesso do design system.
