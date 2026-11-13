# COPY AUDIT — LexiQuest Turma Alpha
**Copy Chief Senior · Auditoria vs PRD · 13/11/2026**

---

## 1. SUMÁRIO EXECUTIVO

Os problemas mais críticos que precisam de correção **antes de qualquer nova divulgação**:

- 🔴 **OfertaAlpha: Preço completamente errado** — a seção exibe `12x de R$ 49,70` e `R$ 497 à vista no PIX`. O PRD define **R$ 197/mês**, pagamento via Pix manual. Uma diferença de R$ 300/mês pode derrubar vendas e gerar conflitos legais.
- 🔴 **OfertaAlpha: "10 Vagas"** em dois lugares (badge e selo no card). O PRD define **15 vagas**. Inconsistente com Hero, FinalCTA e StickyMobileCTA, que já estão corretos.
- 🔴 **OfertaAlpha: "7 Guardiões"** no título do item e "Hayes" listado no descritivo — o PRD define **4 Guardiões**: Jordan, Miles, Zack, Alexandra. "Hayes" não existe no PRD.
- 🔴 **OfertaAlpha: "5 Portais"** no item de Acesso de Fundador. O PRD define **4 portais**. Feature inexistente vendida como produto.
- 🔴 **OfertaAlpha: "FSRS-6"** nomeado como feature do plano. O PRD afirma explicitamente que **FSRS-6 não está no piloto**.
- 🔴 **OfertaAlpha + Faq + FinalCTA: Garantia descrita como "incondicional"** — o PRD exige condições objetivas (≥ 3 sessões + Seção 0 completa + ≥ 2 Speaking Quests). "Incondicional" é juridicamente incorreto e contrário ao PRD.
- 🔴 **OfertaAlpha: "LEXI Alpha"** é o nome do produto no componente, quando o nome correto do produto é **LexiQuest** (a oferta se chama Turma Alpha).
- 🟡 **Problem.astro + Hero.astro: "30 dias para destravar"** — hipótese interna que não deve ir para marketing. O PRD pede cautela: "30 dias" como promessa pode configurar garantia de resultado não comprovada.
- 🟡 **Solution + LexiAlphaFeatures: linguagem de IA detectada** — "engrenagem", "Torre de Controle", "Microdose Diária", "agilidade motora imediata", "autoridade executiva", "sincroniza três forças".

---

## 2. AUDIT POR COMPONENTE

---

### 2.1 OfertaAlpha.astro — 🔴 CRÍTICO (múltiplos erros graves)

#### Erros vs PRD

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 17: `Turma Piloto Alpha • 10 Vagas Exclusivas` | **10 vagas** — PRD define 15 | 🔴 Crítico |
| 2 | Linha 20: `A Oferta da Turma Alpha • LEXI Alpha` | **"LEXI Alpha"** não é o nome do produto. É LexiQuest. | 🔴 Crítico |
| 3 | Linha 23: `na plataforma própria da LEXI Alpha` | Repete "LEXI Alpha" como marca errada + "plataforma própria" (é Moodle 5.0.2, não LMS próprio) | 🔴 Crítico |
| 4 | Linha 31: `Apenas 10 Vagas` (selo no card) | Duplica o erro de 10 vagas | 🔴 Crítico |
| 5 | Linha 48: `LMS Próprio & 5 Portais` | **5 Portais não existem** (são 4); **"LMS próprio"** não condiz com o PRD (Moodle 5.0.2) | 🔴 Crítico |
| 6 | Linha 62: `Treinador de Reflexo Oral FSRS-6` | **FSRS-6 não está no piloto** — feature inexistente prometida ao comprador | 🔴 Crítico |
| 7 | Linha 63: `monitora sua automaticidade e destrava respostas em < 4 segundos` | Hipótese interna de lag — não vai para marketing | 🟡 Médio |
| 8 | Linha 76: `Motor Nativo de Gamificação LEXI Alpha (100% Focado na Fluência)` | "LEXI Alpha" errado; "100% Focado" = hipérbole sem evidência | 🟡 Médio |
| 9 | Linha 90: `Salas de Imersão com os 7 Guardiões da IA` | **7 Guardiões — inexistente**. PRD define 4: Jordan, Miles, Zack, Alexandra | 🔴 Crítico |
| 10 | Linha 91: `Jordan, Miles, Zack, Alexandra, Hayes` | **Hayes não existe no PRD**. Lista 5 de um suposto total de 7 — tudo errado | 🔴 Crítico |
| 11 | Linha 140: `12x de R$ 49,70` | **Preço errado**. PRD = R$ 197/mês via Pix manual. Não há parcelamento. | 🔴 Crítico |
| 12 | Linha 142: `ou R$ 497 à vista no PIX` | **Preço errado** (deveria ser R$ 197). E o parcelamento em 12x não existe. | 🔴 Crítico |
| 13 | Linha 149: `garantir uma das 10 vagas` | Link do WhatsApp com texto "10 vagas" — erro se propaga até o contato direto | 🔴 Crítico |
| 14 | Linha 165: `Garantia Incondicional de 30 Dias` | **A garantia tem condições objetivas** (≥ 3 sessões + Seção 0 + ≥ 2 Speaking Quests). "Incondicional" é falso e arriscado juridicamente. | 🔴 Crítico |

#### O que está correto
- Design visual e estrutura Hormozi de value stack: bem executados.
- Bônus 1 (Diagnóstico Individual) e Bônus 2 (Companion de Bolso 24/7): coerentes com o produto.
- CTA para WhatsApp: correto o número.

---

### 2.2 Faq.astro — 🟡 MÉDIO (1 erro crítico, resto OK)

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 34–35: `garantia incondicional de 30 dias` / `Se em 30 dias você praticar e sentir que o método não destravou sua fala` | A descrição ainda é vaga — "se praticar" não especifica as condições do PRD (≥ 3 sessões + Seção 0 + ≥ 2 Speaking Quests). "Incondicional" é palavra errada. | 🔴 Crítico |
| 2 | Linha 15: `Respostas transparentes sobre a metodologia, as 3 sessões semanais e o formato da Turma Alpha.` | Copy de chatbot. "Respostas transparentes" é frase vazia de FAQ corporativo. | 🟡 Médio |

#### O que está correto
- Preço R$ 197/mês ✓ (linha 45)
- 15 alunos fundadores ✓ (linha 45)
- Pagamento Pix manual ✓ (linha 45)
- Descrição do LibreChat e Spaced Recasting ✓ (linha 40)
- Sem matrícula, sem fidelidade ✓ (linha 45)
- Neurociência (mielinização, 3 sessões semanais): coerente ✓

---

### 2.3 Problem.astro — 🟡 MÉDIO (hipótese no visual, linguagem OK)

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 89–91: `30` / `dias para destravar sua primeira fala sem traduzir` | "30 dias" como promessa de resultado é hipótese interna — pode configurar garantia implícita. No contexto visual parece uma promessa mensurável. Sugerir reformulação mais cautelosa. | 🟡 Médio |

#### O que está correto
- Os 3 sintomas (Lag, Duolingo, Medo de Errar): canônicos, humanos e precisos ✓
- Descrição do Spaced Recasting no LibreChat ✓
- Sem números de lag em segundos ✓ (hipótese não vazou)
- "2.500 chunks" mencionado na Solution apenas para neurociência, não como promessa ✓

---

### 2.4 Hero.astro — 🟢 QUASE OK (pequeno ajuste de enquadramento)

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 35: `Destrave sua fala em 30 dias.` | Mesmo risco da Problem.astro — "30 dias" como headline pode ser lido como promessa. No hero tem o peso maior por ser a primeira impressão. | 🟡 Médio |
| 2 | Linha 69: `Garantia 30 Dias: sua fala destrava ou devolvemos 100% via Pix.` | Garantia sem condições visíveis — reforça a percepção de incondicional | 🟡 Médio |

#### O que está correto
- **15 Vagas** ✓ (linha 22 e 155)
- Preço não mencionado (correto para o hero) ✓
- Dinâmica: 15 min LibreChat + 3 sessões individuais ✓
- Quiz de nivelamento como CTA primário ✓ (não pede pagamento de cara)
- Zero caneta vermelha, chunks, Spaced Recasting: todos corretos ✓

---

### 2.5 Solution.astro — 🟡 MÉDIO (linguagem de IA detectada)

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 20: `Uma engrenagem desenhada para quem não tem horas livres` | "Engrenagem" = jargão corporativo vazio de startup. Não soa humano. | 🟡 Médio |
| 2 | Linha 80: `Torre de Controle` (label do Passo 03) | Metáfora pomposa e genérica para o Portal do Aluno. Sem substância real. | 🟡 Médio |
| 3 | Linha 131: `agilidade motora imediata` | Termo técnico aspiracional sem âncora — soa de chatbot de neuromarketing | 🟡 Médio |
| 4 | Linha 131: `autoridade executiva` | Hipérbole sem evidência. Não está no PRD como promessa do produto. | 🟡 Médio |

#### O que está correto
- 3 pilares (LibreChat, Gabe, Moodle Hub) estruturalmente corretos ✓
- Descrição do Spaced Recasting: precisa e honesta ✓
- Neurociência expandível (memória declarativa vs procedural, Lexical Chunking/Michael Lewis) ✓
- "2.500 chunks" aparece em contexto educativo, não como promessa de prazo ✓
- Formato 2x15m + 1x30m Boss Raid: correto ✓

---

### 2.6 LexiAlphaFeatures.astro — 🟡 MÉDIO (linguagem de IA, pequeno erro de nomenclatura)

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 16: `O Ecossistema Completo` / Linha 23: `ecossistema LexiQuest` | "Ecossistema" = jargão startup overused. Aparece 2x. | 🟢 Menor |
| 2 | Linha 20: `A engrenagem que não te deixa parar.` | Repete a metáfora de "engrenagem" da Solution. | 🟡 Médio |
| 3 | Linha 23: `sincroniza três forças em um fluxo contínuo` | Verbo pomposo ("sincroniza três forças") — soa como bullet point de IA gerando copy de produto | 🟡 Médio |
| 4 | Linha 76: `Tutor IA 24/7` (SVG do diagrama) | PRD define: AIDA = companion de IA no LibreChat. "Tutor IA 24/7" é nome genérico que apaga a identidade de AIDA | 🟡 Médio |
| 5 | Linha 99: `Microdose Diária` (label do card LibreChat) | Jargão vazio. Não está no PRD. Soa como buzzword de wellness app. | 🟡 Médio |
| 6 | Linha 151: `Torre de Controle` (label do Portal do Aluno) | Duplica o problema da Solution.astro. Metáfora sem substância. | 🟡 Médio |

#### O que está correto
- Estrutura triádica (IA + Gabe + Portal) ✓
- Descrição real do LibreChat e Spaced Recasting ✓
- Formato 2x15m + 1x30m ✓
- Moodle Hub nomeado corretamente ✓

---

### 2.7 AboutGabriel.astro — 🟢 OK (apenas 1 ajuste menor)

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 84: `precisão milimétrica` | Adjetivo empilhado vindo da coquetelaria — no contexto funciona melhor do que em copy de produto, mas ainda é adjetivo vazio. | 🟢 Menor |
| 2 | Linha 75: `Um retorno definitivo.` | "Definitivo" = adjetivo grandioso sem substância real. Pode soar autoproclamatório. | 🟢 Menor |

#### O que está correto
- História do Gabriel: autêntica, humana, bem narrada ✓
- 15 vagas ✓
- 3 sessões individuais + LibreChat ✓
- Sem promessas de prazo ou resultado ✓

---

### 2.8 FinalCTA.astro — 🟡 MÉDIO (1 erro de garantia)

| # | Localização exata | Problema | Severidade |
|---|---|---|---|
| 1 | Linha 85: `R$ 197/mês travado + Garantia incondicional de 30 dias` | "Incondicional" é incorreto. Repete o erro do OfertaAlpha. | 🔴 Crítico |

#### O que está correto
- 15 vagas ✓
- R$ 197/mês ✓
- Dinâmica correta ✓
- WhatsApp link correto com 15 vagas no texto ✓

---

## 3. TABELA DE INCONSISTÊNCIAS VS PRD

| Campo | O que está na landing | O que diz o PRD | Componentes afetados |
|---|---|---|---|
| **Preço** | R$ 497 à vista / 12x R$ 49,70 | R$ 197/mês via Pix manual | OfertaAlpha |
| **Nº de vagas** | 10 vagas | **15 vagas** | OfertaAlpha (2x) |
| **Nome do produto** | LEXI Alpha | **LexiQuest** (Turma Alpha) | OfertaAlpha (3x) |
| **Nº de Guardiões** | 7 Guardiões | **4 Guardiões** | OfertaAlpha |
| **Nomes dos Guardiões** | Jordan, Miles, Zack, Alexandra, Hayes | Jordan, Miles, Zack, Alexandra | OfertaAlpha |
| **Nº de Portais** | 5 Portais | **4 portais** | OfertaAlpha |
| **FSRS-6** | Listado como feature | **Não está no piloto** | OfertaAlpha |
| **LMS próprio** | "Plataforma própria da LEXI Alpha" | **Moodle 5.0.2** (não LMS próprio) | OfertaAlpha |
| **Garantia** | "Incondicional" / "Se sentir" | **Condicional** (≥ 3 sessões + Seção 0 + ≥ 2 Speaking Quests) | OfertaAlpha, Faq, FinalCTA |
| **AIDA** | "Tutor IA 24/7" / "Companion de Bolso 24/7" | AIDA = companion no LibreChat (identidade específica) | LexiAlphaFeatures, OfertaAlpha |
| **Lag de fala** | `< 4 segundos` (OfertaAlpha) | Hipótese interna — não vai para marketing | OfertaAlpha |
| **"30 dias"** | Headline de resultado (Hero, Problem) | Hipótese — não é promessa de resultado | Hero, Problem, FinalCTA |

---

## 4. FRASES "CARA DE IA" COM REESCRITAS SUGERIDAS

### 4.1 Jargão Corporativo Vazio

| Frase original | Componente | Por que é problemático | Reescrita sugerida |
|---|---|---|---|
| `"Uma engrenagem desenhada para quem não tem horas livres"` | Solution.astro | "Engrenagem" é metáfora industrial fria — não conecta com quem quer falar inglês | `"Feito para caber na rotina de quem não tem tempo sobrando"` |
| `"O ecossistema LexiQuest sincroniza três forças em um fluxo contínuo"` | LexiAlphaFeatures | "Ecossistema", "sincroniza", "três forças", "fluxo contínuo" — 4 buzzwords em 1 frase | `"IA para praticar todo dia, Gabe para corrigir o rumo, Portal para ver onde você chegou"` |
| `"A engrenagem que não te deixa parar."` | LexiAlphaFeatures | Metáfora mecânica sem alma. Repete "engrenagem" da Solution. | `"O sistema que mantém você praticando, mesmo nos dias difíceis."` |
| `"Torre de Controle"` (label do Portal) | Solution, LexiAlphaFeatures | Grandiosidade vazia para o que é essencialmente um painel de acompanhamento | `"Seu Painel de Progresso"` ou simplesmente `"Portal do Aluno"` |
| `"Microdose Diária"` (label do LibreChat) | LexiAlphaFeatures | Wellness buzzword importado de apps de meditação — não é a voz do LexiQuest | `"15 min por dia"` ou `"Prática Diária"` |

### 4.2 Verbos Pomposos Sem Âncora Real

| Frase original | Componente | Por que é problemático | Reescrita sugerida |
|---|---|---|---|
| `"agilidade motora imediata"` | LexiAlphaFeatures | Jargão de neuromarketing desconectado. "Motora" é técnico demais para copy de vendas. | `"destravar a fala no reflexo"` |
| `"autoridade executiva"` | LexiAlphaFeatures, Problem | Hipérbole sem base. Nenhum dado do PRD suporta "autoridade executiva" como resultado. | Remover. Substituir por `"segurança para liderar uma reunião em inglês"` |
| `"improviso sob pressão e autoridade executiva"` | Problem.astro (l. 135) | Duplo problema: hipérbole + jargão de self-help corporativo | `"conversar de verdade quando a pressão aparece"` |

### 4.3 Estruturas Binárias de IA

| Frase original | Componente | Por que é problemático | Reescrita sugerida |
|---|---|---|---|
| `"Não é X, é Y"` (padrão implícito) | — | Quando usada em excesso, o padrão contraste soa gerado. No LexiQuest está moderado — OK no FinalCTA comparação. | — |
| `"Respostas transparentes sobre a metodologia, as 3 sessões semanais e o formato da Turma Alpha."` | Faq.astro | Frase de chatbot. "Respostas transparentes" é o que qualquer empresa escreve num FAQ corporativo. | `"Dúvidas reais de quem tá quase convencido."` ou `"As perguntas que sempre chegam antes do 'tô dentro'."` |

### 4.4 Hipérboles Sem Evidência

| Frase original | Componente | Por que é problemático | Reescrita sugerida |
|---|---|---|---|
| `"100% Focado na Fluência"` | OfertaAlpha | "100%" sem dados = hipérbole de chatbot. Todo produto de inglês diz isso. | Remover o qualificador. `"Motor de Gamificação — sem anúncios, sem distração."` |
| `"Um retorno definitivo."` | AboutGabriel | "Definitivo" é grandioso e autoproclamatório. | `"Um retorno com método diferente."` |
| `"precisão milimétrica"` | AboutGabriel | Adjetivo empilhado vindo da coquetelaria — funciona no contexto, mas é adjetivo clichê. | `"a atenção ao detalhe"` ou `"o olho clínico"` |
| `"Destrave sua fala em 30 dias."` (headline hero) | Hero.astro | "30 dias" como promessa implícita de resultado. | `"Pare de travar. Comece a falar."` ou `"Destravar sua fala começa aqui."` |
| `"Destrave em 30 dias"` (sticky CTA) | StickyMobileCTA | Mesmo risco em formato comprimido | `"Fale inglês de verdade"` |

---

## 5. PRÓXIMOS PASSOS PRIORITÁRIOS

### SPRINT DE CORREÇÃO IMEDIATA — OfertaAlpha.astro

> [!CAUTION]
> Estes itens precisam ser corrigidos **hoje**, antes de qualquer tráfego pago ou divulgação. São erros de preço, número de vagas e features inexistentes que podem resultar em chargebacks, reclamações no Procon e perda de credibilidade.

**OfertaAlpha.astro — 10 edições necessárias (em ordem de risco):**

1. **Preço**: trocar `12x de R$ 49,70` e `R$ 497 à vista` → `R$ 197/mês via Pix`
2. **Vagas badge** (linha 17): `10 Vagas Exclusivas` → `15 Vagas Exclusivas`
3. **Vagas selo** (linha 31): `Apenas 10 Vagas` → `Apenas 15 Vagas`
4. **Link WhatsApp** (linha 149): texto `"10 vagas"` → `"15 vagas"`
5. **Nome do produto** (linhas 20, 23): `LEXI Alpha` → `LexiQuest`
6. **Item 1** (linha 48): remover `LMS Próprio & 5 Portais` → `Portal do Aluno (Moodle) & 4 Módulos`
7. **Item 2** (linha 62): remover `FSRS-6` → `Motor de Repetição Espaçada (Spaced Recasting)`; remover referência ao lag `< 4 segundos`
8. **Item 4** (linhas 90–91): `7 Guardiões` → `4 Guardiões` (Jordan, Miles, Zack, Alexandra); remover "Hayes"
9. **Item 3** (linha 76): remover `100% Focado na Fluência` → `Motor de Gamificação LexiQuest`
10. **Garantia** (linha 165): `Garantia Incondicional de 30 Dias` → `Garantia de 30 Dias com Condições Claras`; atualizar descrição com as condições objetivas

---

### SPRINT SECUNDÁRIO — Garantia em toda a landing

> [!IMPORTANT]
> Em todos os componentes onde aparece "garantia incondicional" ou "sua fala destrava ou devolvemos", adicionar uma frase de âncora com as condições mínimas.

**Componentes afetados:**
- `Faq.astro` linha 34: reformular resposta da garantia
- `FinalCTA.astro` linha 85: `Garantia incondicional` → `Garantia de 30 dias`
- `Hero.astro` linha 69: adicionar `(com condições objetivas)` ou reformular

**Sugestão de copy para garantia condicional (humano e direto):**
> *"Se nos primeiros 30 dias você completar as 3 primeiras sessões, a Seção 0 e pelo menos 2 Speaking Quests — e ainda assim sentir que não avançou — devolvo 100% do valor via Pix. Sem burocracia, sem ressentimento."*

---

### SPRINT TERCIÁRIO — Limpeza de linguagem de IA

| Prioridade | Componente | Ação |
|---|---|---|
| Alta | LexiAlphaFeatures | Substituir "Torre de Controle", "Microdose Diária", "sincroniza três forças", "ecossistema" |
| Alta | Solution | Substituir "Torre de Controle", "engrenagem", "autoridade executiva", "agilidade motora imediata" |
| Média | Faq | Reescrever subtítulo da seção (linha 15) |
| Baixa | AboutGabriel | Suavizar "definitivo", "milimétrica" |
| Baixa | Problem | Reformular "30 dias" para hipótese, não promessa |

---

### SPRINT QUATERNÁRIO — Nomenclatura e identidade

| Item | Ação |
|---|---|
| "Tutor IA 24/7" | Substituir por "AIDA" (nome do companion) + breve descrição do que é |
| "Companion de Bolso 24/7" | OK como benefício, mas especificar que é o LibreChat mobile |
| "Destrave em 30 dias" (StickyMobileCTA) | Reformular para não ser promessa implícita |

---

## 6. RESUMO DE RISCO LEGAL

| Risco | Fonte | Status |
|---|---|---|
| Preço divergente da realidade | OfertaAlpha | 🔴 Corrigir imediatamente |
| Feature inexistente vendida (FSRS-6) | OfertaAlpha | 🔴 Corrigir imediatamente |
| Feature inexistente (5 Portais, 7 Guardiões) | OfertaAlpha | 🔴 Corrigir imediatamente |
| Garantia "incondicional" sendo condicional | OfertaAlpha, Faq, FinalCTA | 🔴 Corrigir imediatamente |
| Promessa de resultado em 30 dias | Hero, Problem, Faq | 🟡 Reformular com cautela |

---

## 7. STATUS DE IMPLEMENTAÇÃO E RESOLUÇÃO (100% CONCLUÍDO)

Todos os sprints de correção foram executados e validados pelo Copy Squad e KAIROS Orchestrator:

| Componente | Ações Realizadas | Status |
|---|---|---|
| `OfertaAlpha.astro` | Preço corrigido para R$ 197/mês (Pix); 15 vagas ajustadas em todos os pontos; nome LexiQuest padronizado; 4 Portais e 4 Guardiões alinhados ao PRD; FSRS-6 e ancoragens irreais removidas; garantia condicional com 3 requisitos; eliminadas frases binárias ("não é isso, é aquilo"). | ✅ **Resolvido** |
| `Faq.astro` | Garantia de 30 dias com as 3 condições do PRD (≥ 3 sessões + Seção 0 + ≥ 2 Speaking Quests); tom desrobotizado sem clichês corporativos. | ✅ **Resolvido** |
| `Problem.astro` | Eliminados números fictícios de 95%; suavizada a promessa de 30 dias para evolução percebida; removido "autoridade executiva". | ✅ **Resolvido** |
| `LexiAlphaFeatures.astro` | Removido "Nem app solitário..., nem curso..."; eliminadas metáforas de "engrenagem", "Torre de Controle" e "Microdose Diária"; nome AIDA 24/7 restabelecido. | ✅ **Resolvido** |
| `Solution.astro` | Removida metáfora de "engrenagem" e "Torre de Controle"; alinhamento para linguagem direta e humana do Gabe. | ✅ **Resolvido** |
| `FinalCTA.astro` | Removida "garantia incondicional"; ajustado para R$ 197/mês com garantia de critérios claros. | ✅ **Resolvido** |
| `Pricing.astro` | Garantia atualizada para 30 dias com critérios claros; vagas e preço conferidos. | ✅ **Resolvido** |
| `MontanhaB2.astro` & `SocialProof.astro` | Jargão "Microdose Diária" substituído por "Prática Diária". | ✅ **Resolvido** |
| `pages/index.astro` (página principal) | Eliminada "Garantia Incondicional" no header, hero, oferta e FAQ; eliminadas as frases de IA "o problema não é você", "não é um nível: é...", "A Turma Alpha não é um curso gravado... É um..."; condições objetivas da garantia inseridas no FAQ e no card de preço. | ✅ **Resolvido** |

---

*Relatório aprovado e consolidado por Cyrus (Copy Chief) & KAIROS NOESIS · 13/11/2026*
*Todas as superfícies da Landing Page estão agora 100% coerentes com o PRD da Turma Alpha e livres de vícios de IA.*
