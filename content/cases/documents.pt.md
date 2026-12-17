---
title: Um só padrão para as abas de autoatendimento
subtitle: Desenhei a aba que levou os informes fiscais ao app da Questrade antes da temporada de impostos, e virou padrão.
company: Questrade
type: Padrão de navegação
domain: Fintech
year: 2025
role: Product Designer
team: 2 POs · 4 engenheiros · 1 UI designer · 1 content designer
timeline: 2 meses
platform: iOS e Android
cover: /assets/documents/page-pattern-PT-poster.jpg
---

<video autoplay loop muted playsinline poster="/assets/documents/page-pattern-PT-poster.jpg" aria-label="A estrutura padrão da página e como Documents, Reports e Move Money preenchem os três blocos"><source src="/assets/documents/page-pattern-PT.webm" type="video/webm"><source src="/assets/documents/page-pattern-PT.mp4" type="video/mp4"></video>

*Uma estrutura, três abas de autoatendimento*

## 01 · Contexto e o que estava em jogo

Extratos e informes fiscais só existiam no portal web da Questrade, pensado para desktop. Com a temporada de impostos do Canadá chegando, os clientes precisavam deles no QuestMobile, o app de investimentos.

Reports e Move Money, as outras áreas de autoatendimento do app, também precisavam sair do web, onde cada página tinha sido desenhada de forma isolada.

Desenhei com base em dois critérios:

- Informes fiscais no app antes de janeiro de 2025, quando começariam a sair os informes de 2024.
- Uma estrutura de página que as outras abas de autoatendimento pudessem reaproveitar.

## 02 · O problema, reformulado

A leitura óbvia era uma adaptação: refazer cada página do web para uma tela pequena.

Mas as páginas de autoatendimento tinham conteúdos diferentes da mesma natureza: o que fazer, o que conferir e registros anteriores. Isso tornava possível um único padrão, em vez de um desenho por aba.

## 03 · Pesquisa e descoberta

Usei o Analytics do portal web para ordenar o conteúdo pela frequência de uso. As três abas de autoatendimento somavam cerca de 108 mil acessos por mês (dezembro de 2023): Reports 50.767, Move Money 31.272 e Documents 25.653. Também escrevi cenários de uso e revisei com o PO.

Dois achados definiram o desenho:

- Os informes fiscais são baixados por conta, porque a declaração no Canadá é feita conta a conta.
- Nos extratos, o comportamento mais comum era procurar um mês específico.

![Uma estrutura de página para todas as abas de autoatendimento: ações principais, resumos e histórico, nessa ordem, usada por Documents, Reports e Move Money](/assets/documents/page-structure-PT.svg)
*Uma estrutura de página para todas as abas de autoatendimento*

## 04 · A decisão principal

![Extratos agrupados por conta no portal web e por mês no app](/assets/documents/statements.png)
*De agrupados por conta no web para agrupados por mês no app*

No portal web, extratos e informes fiscais eram agrupados por conta. Manter isso no app deixaria tudo igual ao resto da Questrade.

Em vez disso, agrupei os extratos por mês e mantive os informes por conta. O cliente procura um extrato pelo mês, então isso poupa uma busca. O custo: o app deixou de espelhar o portal web.

## 05 · A solução

Organizei o conteúdo de todas as páginas de autoatendimento em três blocos, sempre na mesma ordem: ações principais, resumos e histórico. As ações que bloqueiam o cliente vêm primeiro, e o resto segue a frequência de uso no web.

A estrutura nasceu na Documents. Reports e Move Money, as outras abas de autoatendimento do app, também passaram a segui-la.

![As três abas de autoatendimento do QuestMobile: Documents em alta fidelidade, Reports e Move Money como conceito](/assets/documents/self-service-tabs.png)
*As três abas de autoatendimento: Documents em alta fidelidade, Reports e Move Money como conceito*

### Duas entregas

A área completa de documentos não ficaria pronta antes da temporada de impostos, então o PM decidiu lançar primeiro os informes fiscais: os documentos que quase todo cliente precisaria nas semanas seguintes. Desenhei cada fase como uma experiência completa, não como uma versão parcial da próxima.

Na fase 1, o cliente ia direto para uma página de informes fiscais. A fase 2 veio um mês depois e trouxe os extratos: a Documents virou uma central onde o cliente abre um ou outro, e a página de informes continuou como ele já conhecia.

<video autoplay loop muted playsinline poster="/assets/documents/phase-1-poster.jpg" aria-label="Fase 1: a página de informes fiscais"><source src="/assets/documents/phase-1.webm" type="video/webm"><source src="/assets/documents/phase-1.mp4" type="video/mp4"></video>

*Fase 1: direto para os informes fiscais*

<video autoplay loop muted playsinline poster="/assets/documents/phase-2-poster.jpg" aria-label="Fase 2: a central de documentos com extratos e informes fiscais"><source src="/assets/documents/phase-2.webm" type="video/webm"><source src="/assets/documents/phase-2.mp4" type="video/mp4"></video>

*Fase 2: a central de documentos, com extratos e informes fiscais*

Ou seja, a Documents foi lançada só com extratos e informes fiscais. A visão completa, com upload, formulários e histórico de uploads, já estava desenhada, para que as próximas funcionalidades coubessem nos mesmos três blocos sem redesenho.

![A central de documentos como desenhada: extratos e informes fiscais no escopo deste projeto, com upload, formulários e histórico de uploads marcados como funcionalidades futuras](/assets/documents/future-vision.png)
*A visão completa, desenhada antes do lançamento*

## 06 · Impacto

| Abas de autoatendimento no padrão | Entregas | Entre as entregas |
| --- | --- | --- |
| 3 de 3 | 2 | 1 mês |

As três abas de autoatendimento do app, Documents, Reports e Move Money, hoje seguem o mesmo padrão. Os informes fiscais saíram na primeira entrega, e os extratos um mês depois. Não tenho dados de uso do lançamento.

## 07 · Reflexão

### O que eu faria a seguir

Mediria quantos clientes baixam os informes fiscais no app em vez do web, e com que frequência procuram e baixam extratos, para confirmar se o agrupamento por mês acompanha esse ritmo.

### O que eu manteria

Mapear o que as abas tinham em comum, em vez de eleger uma delas como fonte da verdade e forçar as outras a se encaixar. Foi isso que permitiu que um só padrão funcionasse para três abas diferentes.
