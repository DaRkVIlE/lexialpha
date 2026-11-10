/**
 * LexiQuest Fase 1 — Patch principal
 * 1. Quiz invertido: perguntas primeiro, captura no final
 * 2. Atalho "Já decidi"
 * 3. UTM persistence
 * 4. Analytics events
 * 5. Copy updates (hero, guarantee, FAQ, offer section)
 * 6. Noscript fallback
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '..', 'src', 'pages', 'index.astro');
let src = readFileSync(filePath, 'utf8');
const original = src;

const changes = [];

function replace(desc, from, to) {
  if (!src.includes(from)) {
    changes.push({ ok: false, desc, snippet: from.slice(0, 60) });
    return;
  }
  const n = (src.split(from).length - 1);
  src = src.replaceAll(from, to);
  changes.push({ ok: true, desc, n });
}

// ═══════════════════════════════════════════════════════════════════════════
// 1. HERO — Subtítulo + microcopy + oferta
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'Hero: subtítulo → versão do plano §6.2',
  `Prática diária de voz com IA, 3 encontros por semana com o Gabe e uma trilha imersiva em formato de jogo. Menos que uma pizza por semana: <strong>R$ 197/mês</strong> no plano trimestral, com 30 dias de garantia incondicional.`,
  `90 dias de prática guiada: 15 minutos por dia de conversa por voz com uma IA que não julga, e 3 encontros por semana, ao vivo, em turma pequena com o Gabe. <strong>R$ 197/mês · R$ 591 no total</strong> · Garantia incondicional de 30 dias.`
);

// Hero: microcopy abaixo dos botões
replace(
  'Hero: adicionar microcopy abaixo do button-row',
  `</div>

            <!-- Stats Grid Hero -->`,
  `</div>
            <p style="font-size: 13px; color: #7f8a93; font-family: var(--font-mono); margin-top: -24px; margin-bottom: 32px; line-height: 1.5;">Sem cartão agora. Depois do quiz, você conversa com o Gabe pelo WhatsApp para confirmar sua vaga e seu Portal.</p>

            <!-- Stats Grid Hero -->`
);

// Hero: "se não destravar" → versão A incondicional
replace(
  'Hero stats card: garantia → versão A incondicional',
  `<p class="paragraph-small" style="color: #7f8a93; margin-top: 4px;">Garantia incondicional: se não destravar, 100% de reembolso</p>`,
  `<p class="paragraph-small" style="color: #7f8a93; margin-top: 4px;">Se não for para você, 100% de reembolso. Sem perguntas.</p>`
);

// ═══════════════════════════════════════════════════════════════════════════
// 2. NAV — Reduzir de 8 para 4 itens + header stats bar update
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'Nav: reduzir para 4 itens + botão hero',
  `<nav role="navigation" class="header_nav-menu w-nav-menu">
            <a href="#desafio" class="header_nav-link w-nav-link">O Desafio</a>
            <a href="#metodo" class="header_nav-link w-nav-link">Método SPARK</a>
            <a href="#portal0" class="header_nav-link w-nav-link" style="color: #58f27f; font-weight: 600;">Portal 0 (Degustação)</a>
            <a href="#portais" class="header_nav-link w-nav-link">Os 4 Portais</a>
            <a href="#sistema" class="header_nav-link w-nav-link">O Sistema</a>
            <a href="#pesquisa" class="header_nav-link w-nav-link">Ciência</a>
            <a href="#oferta" class="header_nav-link w-nav-link">Turma Alpha</a>
            <a href="#faq" class="header_nav-link w-nav-link">FAQ</a>
          </nav>`,
  `<nav role="navigation" class="header_nav-menu w-nav-menu">
            <a href="#sistema" class="header_nav-link w-nav-link">Como funciona</a>
            <a href="#portal0" class="header_nav-link w-nav-link" style="color: #58f27f; font-weight: 600;">Portal 0 grátis</a>
            <a href="#oferta" class="header_nav-link w-nav-link">Preço</a>
            <a href="#faq" class="header_nav-link w-nav-link">FAQ</a>
          </nav>`
);

// ═══════════════════════════════════════════════════════════════════════════
// 3. ATALHO "JÁ DECIDI" — adicionar após o hero CTA row
// ═══════════════════════════════════════════════════════════════════════════
replace(
  '"Já decidi": adicionar link de texto após button-row',
  `<p style="font-size: 13px; color: #7f8a93; font-family: var(--font-mono); margin-top: -24px; margin-bottom: 32px; line-height: 1.5;">Sem cartão agora. Depois do quiz, você conversa com o Gabe pelo WhatsApp para confirmar sua vaga e seu Portal.</p>`,
  `<p style="font-size: 13px; color: #7f8a93; font-family: var(--font-mono); margin-top: -24px; margin-bottom: 16px; line-height: 1.5;">Sem cartão agora. Depois do quiz, você conversa com o Gabe pelo WhatsApp para confirmar sua vaga e seu Portal.</p>
            <p style="font-size: 13px; margin-bottom: 32px; line-height: 1.5; color: #a4b3bf;">Já conhece o método? <a href="#reserva-direta" style="color: #58f27f; font-weight: 600;">Reservar minha vaga direto →</a></p>`
);

// ═══════════════════════════════════════════════════════════════════════════
// 4. QUIZ HTML — substituir pelo layout invertido (perguntas primeiro)
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'Quiz HTML: substituir bloco completo por versão invertida + noscript + "Já decidi"',
  `<!-- 12. QUIZ DIAGNÓSTICO INTERATIVO -->
    <section id="quiz" class="section">
      <div class="w-layout-blockcontainer container w-container">
        <div fade-in-200ms="" class="inner-container_center max-w-55ch">
          <div class="display-subtitle" style="color: #58f27f;">Diagnóstico Preciso</div>
          <h2 class="display-6 mg-bottom-large">Descubra em qual Portal você começa</h2>
          <p class="paragraph-small" style="color: #a4b3bf; margin-top: -16px; margin-bottom: 32px;">
            8 perguntas práticas baseadas em situações reais. Ao final, você descobre se o seu ponto de partida é o Portal 1, 2, 3 ou 4.
          </p>
        </div>

        <div fade-in-200ms="" class="inner-container_center" style="max-width: 680px; margin: 0 auto;">
          <div class="quiz-card" id="quiz-container">
            
            <!-- Lead Capture Step -->
            <div id="quiz-step-lead">
              <div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 8px;">ETAPA 1 DE 2 · IDENTIFICAÇÃO</div>
              <h3 style="font-size: 22px; color: #ffffff; margin-bottom: 8px;">Para onde devemos enviar seu diagnóstico completo?</h3>
              <p style="font-size: 14px; color: #a4b3bf; margin-bottom: 24px;">
                Preencha para liberar as 8 perguntas situacionais. Seus dados estão seguros conosco.
              </p>

              <label style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU NOME COMPLETO</label>
              <input type="text" id="quiz-name" class="quiz-input" placeholder="Ex: Maria Silva" required>

              <label style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU MELHOR E-MAIL</label>
              <input type="email" id="quiz-email" class="quiz-input" placeholder="Ex: maria@email.com" required>

              <label style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU WHATSAPP COM DDD</label>
              <input type="tel" id="quiz-phone" class="quiz-input" placeholder="Ex: (11) 98765-4321" required>

              <button type="button" id="btn-start-quiz" class="button is-primary" style="width: 100%; border: none; cursor: pointer; padding: 16px;">
                <span class="button_text">Iniciar Perguntas do Diagnóstico &rarr;</span>
                <span class="button_circle" style="background-color: #58f27f;"></span>
              </button>
            </div>

            <!-- Questions Step -->
            <div id="quiz-step-questions" style="display: none;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <span id="quiz-progress-text" style="font-family: var(--font-mono); font-size: 12px; color: #58f27f;">PERGUNTA 1 DE 8</span>
                <span id="quiz-block-badge" style="font-family: var(--font-mono); font-size: 11px; padding: 2px 8px; border-radius: 4px; background: rgba(88,242,127,0.1); color: #58f27f;">BLOCO A1 &rarr; A2</span>
              </div>
              <div style="width: 100%; height: 4px; background: rgba(255,255,255,0.06); border-radius: 2px; margin-bottom: 24px; overflow: hidden;">
                <div id="quiz-progress-bar" style="width: 12.5%; height: 100%; background: #58f27f; transition: width 0.3s ease;"></div>
              </div>

              <h4 id="quiz-question-title" style="font-size: 19px; color: #ffffff; line-height: 1.4; margin-bottom: 12px;"><!-- preenchido por JS --></h4>
              <p id="quiz-question-context" style="font-size: 14px; color: #a4b3bf; margin-bottom: 24px;"><!-- preenchido por JS --></p>

              <div id="quiz-options-container">
                <!-- Options rendered dynamically -->
              </div>
            </div>

            <!-- Result Step -->
            <div id="quiz-step-result" style="display: none; text-align: center;">
              <div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 8px;">DIAGNÓSTICO CONCLUÍDO</div>
              <div id="result-badge" style="display: inline-block; padding: 6px 14px; border-radius: 6px; background: rgba(88,242,127,0.15); color: #58f27f; font-family: var(--font-mono); font-size: 13px; font-weight: 700; margin-bottom: 16px;">
                Portal 1 · O Descongelamento
              </div>
              <h3 id="result-title" style="font-size: 28px; color: #ffffff; margin-bottom: 16px;">Seu ponto de partida ideal</h3>
              <p id="result-plan" style="font-size: 15px; color: #a4b3bf; line-height: 1.6; margin-bottom: 32px; max-width: 50ch; margin-left: auto; margin-right: auto;">
                <!-- preenchido por JS -->
              </p>

              <a id="btn-result-whatsapp" href="https://wa.me/5511967239791" target="_blank" rel="noopener noreferrer" class="button is-primary" style="text-decoration: none; padding: 18px 36px; display: inline-block;" aria-label="Conversar com Gabe no WhatsApp">
                <span class="button_text">Conversar com Gabe no WhatsApp e Garantir Vaga &rarr;</span>
                <span class="button_circle" style="background-color: #58f27f;"></span>
              </a>
              <div style="font-family: var(--font-mono); font-size: 12px; color: #7f8a93; margin-top: 14px;">
                Mensagem pré-formatada com o seu resultado pronta para envio.
              </div>
            </div>

            <!-- Barrier C1 Step -->
            <div id="quiz-step-barrier" style="display: none; text-align: center;">
              <div style="font-size: 40px; margin-bottom: 12px;">⚠️</div>
              <h3 id="barrier-title" style="font-size: 24px; color: #ffffff; margin-bottom: 12px;">Você já está no nível C1 / Avançado</h3>
              <p id="barrier-desc" style="font-size: 15px; color: #a4b3bf; line-height: 1.6; margin-bottom: 24px;">
                A Turma Alpha é desenhada para destravar a fala entre o A1 e o B2. Seu nível já ultrapassou o escopo desta turma piloto!
              </p>
              <a href="https://wa.me/5511967239791?text=Ol%C3%A1%20Gabe!%20Fiz%20o%20quiz%20da%20LexiQuest%20e%20deu%20n%C3%ADvel%20C1.%20Podemos%20conversar?" target="_blank" rel="noopener noreferrer" class="button is-secondary" style="text-decoration: none; padding: 16px 28px;">
                <span class="button_text">Conversar com Gabe sobre Mentoria Avançada &rarr;</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>`,
  `<!-- 12. QUIZ DIAGNÓSTICO INTERATIVO (INVERTIDO: perguntas primeiro) -->
    <section id="quiz" class="section">
      <div class="w-layout-blockcontainer container w-container">
        <div fade-in-200ms="" class="inner-container_center max-w-55ch">
          <div class="display-subtitle" style="color: #58f27f;">Diagnóstico Preciso</div>
          <h2 class="display-6 mg-bottom-large">Descubra em qual Portal você começa</h2>
          <p class="paragraph-small" style="color: #a4b3bf; margin-top: -16px; margin-bottom: 32px;">
            8 perguntas situacionais, cerca de 3 minutos. Seus dados só são pedidos no final.
          </p>
        </div>

        <div fade-in-200ms="" class="inner-container_center" style="max-width: 680px; margin: 0 auto;">
          <div class="quiz-card" id="quiz-container">

            <!-- Intro Step (novo: começa aqui) -->
            <div id="quiz-step-intro">
              <div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 12px;">DIAGNÓSTICO DE NÍVEL · 8 PERGUNTAS · ~3 MIN</div>
              <h3 style="font-size: 22px; color: #ffffff; margin-bottom: 12px;">Pronto para descobrir seu Portal?</h3>
              <p style="font-size: 15px; color: #a4b3bf; margin-bottom: 28px; line-height: 1.6;">8 situações reais de quem usa inglês no trabalho e na vida. Responda com sinceridade — não há resposta certa ou errada. No final, você descobre seu ponto de partida.</p>
              <button type="button" id="btn-begin-quiz" class="button is-primary" style="width: 100%; border: none; cursor: pointer; padding: 18px;" aria-label="Iniciar quiz diagnóstico">
                <span class="button_text">Iniciar Diagnóstico &rarr;</span>
                <span class="button_circle" style="background-color: #58f27f;"></span>
              </button>
              <noscript>
                <div style="margin-top: 20px; padding: 16px; background: rgba(88,242,127,0.06); border: 1px solid rgba(88,242,127,0.2); border-radius: 6px;">
                  <p style="font-size: 14px; color: #a4b3bf; margin-bottom: 12px;">O quiz precisa de JavaScript. Sem JS, fale direto com o Gabe:</p>
                  <a href="https://wa.me/5511967239791?text=Ol%C3%A1%20Gabe!%20Quero%20saber%20mais%20sobre%20a%20Turma%20Alpha%20da%20LexiQuest." target="_blank" rel="noopener noreferrer" style="color: #58f27f; font-weight: 600;">Falar com o Gabe no WhatsApp →</a>
                </div>
              </noscript>
            </div>

            <!-- Questions Step -->
            <div id="quiz-step-questions" style="display: none;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <span id="quiz-progress-text" style="font-family: var(--font-mono); font-size: 12px; color: #58f27f;">PERGUNTA 1 DE 8</span>
                <span id="quiz-block-badge" style="font-family: var(--font-mono); font-size: 11px; padding: 2px 8px; border-radius: 4px; background: rgba(88,242,127,0.1); color: #58f27f;">BLOCO A1 &rarr; A2</span>
              </div>
              <div role="progressbar" aria-valuemin="0" aria-valuemax="8" aria-valuenow="1" aria-label="Progresso do quiz" style="width: 100%; height: 4px; background: rgba(255,255,255,0.06); border-radius: 2px; margin-bottom: 24px; overflow: hidden;">
                <div id="quiz-progress-bar" style="width: 12.5%; height: 100%; background: #58f27f; transition: width 0.3s ease;"></div>
              </div>

              <fieldset style="border: none; padding: 0; margin: 0;">
                <legend id="quiz-question-title" style="font-size: 19px; color: #ffffff; line-height: 1.4; margin-bottom: 8px; display: block; width: 100%;"><!-- preenchido por JS --></legend>
                <p id="quiz-question-context" style="font-size: 14px; color: #a4b3bf; margin-bottom: 24px;"><!-- preenchido por JS --></p>
                <div id="quiz-options-container">
                  <!-- Options rendered dynamically as radio buttons -->
                </div>
              </fieldset>

              <div style="display: flex; justify-content: flex-start; margin-top: 8px;">
                <button type="button" id="btn-quiz-back" style="font-family: var(--font-mono); font-size: 12px; color: #7f8a93; background: none; border: none; cursor: pointer; padding: 8px 0;" aria-label="Voltar à pergunta anterior">← Voltar</button>
              </div>
            </div>

            <!-- Result Step (mostrado ANTES da captura) -->
            <div id="quiz-step-result" style="display: none; text-align: center;">
              <div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 8px;">DIAGNÓSTICO CONCLUÍDO</div>
              <div id="result-badge" style="display: inline-block; padding: 6px 14px; border-radius: 6px; background: rgba(88,242,127,0.15); color: #58f27f; font-family: var(--font-mono); font-size: 13px; font-weight: 700; margin-bottom: 16px;">Portal 1 · O Descongelamento</div>
              <h3 id="result-title" style="font-size: 28px; color: #ffffff; margin-bottom: 12px;">Seu ponto de partida ideal</h3>
              <p id="result-plan" style="font-size: 15px; color: #a4b3bf; line-height: 1.6; margin-bottom: 28px; max-width: 50ch; margin-left: auto; margin-right: auto;"><!-- preenchido por JS --></p>
              <p style="font-size: 14px; color: #e5e9ec; margin-bottom: 24px;">Para confirmar sua vaga e seu Portal, o Gabe precisa de algumas informações:</p>
            </div>

            <!-- Lead Capture Step (movido para DEPOIS do resultado) -->
            <div id="quiz-step-lead" style="display: none;">
              <div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 8px;">ÚLTIMO PASSO</div>
              <h3 style="font-size: 20px; color: #ffffff; margin-bottom: 8px;">Para onde enviamos seu resultado?</h3>
              <p style="font-size: 14px; color: #a4b3bf; margin-bottom: 24px; line-height: 1.5;">O Gabe usa essas informações para confirmar sua vaga. Você <strong>não</strong> precisa pagar agora.</p>

              <label for="quiz-name" style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU NOME COMPLETO</label>
              <input type="text" id="quiz-name" class="quiz-input" placeholder="Ex: Maria Silva" autocomplete="name" required aria-required="true">
              <div id="quiz-name-error" style="display:none; color:#f87171; font-size:13px; margin-top:-14px; margin-bottom:10px;" role="alert"></div>

              <label for="quiz-phone" style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU WHATSAPP COM DDD</label>
              <input type="tel" id="quiz-phone" class="quiz-input" placeholder="Ex: (11) 98765-4321" autocomplete="tel" inputmode="tel" required aria-required="true">
              <div id="quiz-phone-error" style="display:none; color:#f87171; font-size:13px; margin-top:-14px; margin-bottom:10px;" role="alert"></div>

              <label for="quiz-email" style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU MELHOR E-MAIL</label>
              <input type="email" id="quiz-email" class="quiz-input" placeholder="Ex: maria@email.com" autocomplete="email" required aria-required="true">
              <div id="quiz-email-error" style="display:none; color:#f87171; font-size:13px; margin-top:-14px; margin-bottom:10px;" role="alert"></div>

              <!-- Consentimento LGPD (desmarcado por padrão) -->
              <div style="margin-bottom: 20px;">
                <label style="display: flex; align-items: flex-start; gap: 12px; cursor: pointer; font-size: 13px; color: #a4b3bf; line-height: 1.5;">
                  <input type="checkbox" id="quiz-consent" style="margin-top: 3px; accent-color: #58f27f; flex-shrink: 0;" required aria-required="true">
                  <span>Li a <a href="/privacidade" target="_blank" style="color: #58f27f;">Política de Privacidade</a> e aceito ser contatado pelo Gabe por WhatsApp sobre a Turma Alpha.</span>
                </label>
                <div id="quiz-consent-error" style="display:none; color:#f87171; font-size:13px; margin-top:6px;" role="alert"></div>
              </div>

              <!-- Honeypot (anti-spam, oculto) -->
              <input type="text" name="website" id="quiz-honeypot" style="display:none;" tabindex="-1" autocomplete="off">

              <button type="button" id="btn-submit-lead" class="button is-primary" style="width: 100%; border: none; cursor: pointer; padding: 16px;" aria-label="Enviar resultado ao Gabe no WhatsApp">
                <span class="button_text" id="btn-submit-lead-text">Enviar resultado ao Gabe no WhatsApp &rarr;</span>
                <span class="button_circle" style="background-color: #58f27f;"></span>
              </button>

              <div id="quiz-submit-error" style="display:none; padding: 12px; background: rgba(248,113,113,0.1); border: 1px solid rgba(248,113,113,0.3); border-radius: 4px; color: #f87171; font-size: 13px; margin-top: 12px; text-align: center;" role="alert"></div>
            </div>

            <!-- Confirmation Step -->
            <div id="quiz-step-confirm" style="display: none; text-align: center; padding: 20px 0;">
              <div style="font-size: 40px; margin-bottom: 16px;">✅</div>
              <h3 style="font-size: 24px; color: #ffffff; margin-bottom: 12px;">Resultado enviado!</h3>
              <p id="confirm-msg" style="font-size: 15px; color: #a4b3bf; line-height: 1.6; margin-bottom: 24px;">O Gabe recebeu seu resultado e responde em breve pelo WhatsApp.</p>
              <a id="btn-result-whatsapp" href="https://wa.me/5511967239791" target="_blank" rel="noopener noreferrer" class="button is-primary" style="text-decoration: none; padding: 16px 28px; display: inline-block;" aria-label="Abrir WhatsApp do Gabe">
                <span class="button_text">Abrir WhatsApp do Gabe &rarr;</span>
                <span class="button_circle" style="background-color: #58f27f;"></span>
              </a>
              <p style="font-family: var(--font-mono); font-size: 11px; color: #7f8a93; margin-top: 14px;">Mensagem pré-formatada com seu resultado. Basta enviar.</p>
            </div>

            <!-- Barrier C1 Step -->
            <div id="quiz-step-barrier" style="display: none; text-align: center;">
              <div style="font-size: 40px; margin-bottom: 12px;">🎯</div>
              <h3 id="barrier-title" style="font-size: 24px; color: #ffffff; margin-bottom: 12px;">Você já está no nível avançado</h3>
              <p id="barrier-desc" style="font-size: 15px; color: #a4b3bf; line-height: 1.6; margin-bottom: 24px;">A Turma Alpha é desenhada para destravar a fala entre o A2 e o B2. Seu nível já foi além — a mentoria individual pode ser mais adequada para você.</p>
              <a href="https://wa.me/5511967239791?text=Ol%C3%A1%20Gabe!%20Fiz%20o%20quiz%20da%20LexiQuest%20e%20o%20resultado%20indicou%20n%C3%ADvel%20C1.%20Podemos%20conversar%20sobre%20mentoria%3F" target="_blank" rel="noopener noreferrer" class="button is-secondary" style="text-decoration: none; padding: 16px 28px;">
                <span class="button_text">Conversar com Gabe sobre Mentoria &rarr;</span>
              </a>
            </div>

          </div>

          <!-- Noscript fallback -->
          <noscript>
            <div style="margin-top: 24px; padding: 20px; background: rgba(88,242,127,0.06); border: 1px solid rgba(88,242,127,0.2); border-radius: 8px; text-align: center;">
              <p style="font-size: 15px; color: #e5e9ec; margin-bottom: 12px;">O quiz diagnóstico precisa de JavaScript habilitado.</p>
              <p style="font-size: 14px; color: #a4b3bf; margin-bottom: 16px;">Fale diretamente com o Gabe pelo WhatsApp — ele descobre seu Portal em 5 minutos de conversa:</p>
              <a href="https://wa.me/5511967239791?text=Ol%C3%A1%20Gabe!%20Vi%20a%20LexiQuest%20e%20quero%20descobrir%20meu%20Portal%20e%20garantir%20uma%20vaga%20na%20Turma%20Alpha." target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #58f27f; color: #0b0d0e; padding: 14px 24px; border-radius: 6px; font-weight: 700; text-decoration: none; font-size: 15px;">Falar com o Gabe no WhatsApp →</a>
            </div>
          </noscript>
        </div>
      </div>
    </section>

    <!-- RESERVA DIRETA ("Já decidi") -->
    <section id="reserva-direta" class="section is-bg-secondary" style="border-top: 1px solid rgba(88,242,127,0.1);">
      <div class="w-layout-blockcontainer container w-container">
        <div class="inner-container_center" style="max-width: 600px; margin: 0 auto; text-align: center;">
          <div class="display-subtitle" style="color: #f5b955;">Para quem já decidiu</div>
          <h2 class="display-6" style="margin-top: 8px; margin-bottom: 12px;">Reservar minha vaga direto</h2>
          <p style="font-size: 16px; color: #a4b3bf; margin-bottom: 28px; line-height: 1.6; max-width: 50ch; margin-left: auto; margin-right: auto;">Sem o quiz. O Gabe descobre seu Portal na conversa e confirma se a Turma Alpha é a melhor opção para você.</p>
          <div style="max-width: 440px; margin: 0 auto; text-align: left;">
            <label for="reserva-nome" style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU NOME</label>
            <input type="text" id="reserva-nome" class="quiz-input" placeholder="Ex: Maria Silva" autocomplete="name">
            <label for="reserva-phone" style="font-family: var(--font-mono); font-size: 12px; color: #a4b3bf; display: block; margin-bottom: 4px;">SEU WHATSAPP COM DDD</label>
            <input type="tel" id="reserva-phone" class="quiz-input" placeholder="Ex: (11) 98765-4321" autocomplete="tel" inputmode="tel">
            <label style="display: flex; align-items: flex-start; gap: 12px; cursor: pointer; font-size: 13px; color: #a4b3bf; line-height: 1.5; margin-bottom: 20px;">
              <input type="checkbox" id="reserva-consent" style="margin-top: 3px; accent-color: #58f27f; flex-shrink: 0;">
              <span>Li a <a href="/privacidade" target="_blank" style="color: #58f27f;">Política de Privacidade</a> e aceito ser contatado pelo Gabe por WhatsApp.</span>
            </label>
            <!-- Honeypot -->
            <input type="text" name="website2" id="reserva-honeypot" style="display:none;" tabindex="-1" autocomplete="off">
            <button type="button" id="btn-reserva-direta" class="button is-primary" style="width: 100%; border: none; cursor: pointer; padding: 16px;" aria-label="Reservar vaga direto com o Gabe">
              <span class="button_text">Falar com o Gabe e Reservar &rarr;</span>
              <span class="button_circle" style="background-color: #58f27f;"></span>
            </button>
            <p style="font-family: var(--font-mono); font-size: 11px; color: #7f8a93; margin-top: 10px; text-align: center;">Sem pagamento agora. A vaga é confirmada na conversa.</p>
          </div>
        </div>
      </div>
    </section>`
);

// ═══════════════════════════════════════════════════════════════════════════
// 5. FAQ — Atualizar para as 10 perguntas canônicas do plano §6.11
// ═══════════════════════════════════════════════════════════════════════════

// Atualizar pergunta "posso experimentar"
replace(
  'FAQ P1: "Posso experimentar" — atualizar resposta',
  `<div class="faq-accordion-content">
              Sim! O Portal 0 é uma degustação gratuita do ambiente LexiQuest. Ele abre direto no Moodle, sem login e sem cartão. Você faz 5 miniatividades e tem um primeiro contato prático com o método antes de decidir.
            </div>`,
  `<div class="faq-accordion-content">
              Sim. O Portal 0 abre direto no ambiente de estudo, sem login e sem cartão. Não é um nível: é um primeiro contato prático com o método, em cerca de 15 minutos. <a href="https://lexi-moodle-docker-production.up.railway.app/course/view.php?id=7" target="_blank" rel="noopener" style="color: #58f27f;">Acessar o Portal 0 →</a>
            </div>`
);

// Atualizar pergunta de nível (A1/C1)
replace(
  'FAQ P4: níveis — atualizar com aviso A1 e C1',
  `<div class="faq-accordion-content">
              A Turma Alpha atende desde quem está destravando as primeiras frases (A1/A2) até quem já tem autonomia e busca fluência profissional (B1/B2). O quiz de nível inicial direciona você exatamente para o Portal certo (1, 2, 3 ou 4) para você não perder tempo. Alunos já em nível C1 são direcionados para programas de mentoria executiva.
            </div>`,
  `<div class="faq-accordion-content">
              A Turma Alpha é para quem entende inglês mas trava ao falar (A2 a B2). Se você está nas primeiras frases (A1), o Portal 1 foi feito para você, mas os encontros ao vivo exigem entender frases simples — converse com o Gabe antes. Se já está no C1, conversamos sobre mentoria individual.
            </div>`
);

// Atualizar pergunta de horários
replace(
  'FAQ P: horários — confirmar dias e citar gravação',
  `<div class="faq-accordion-content">
              As sessões acontecem em horários noturnos acessíveis para quem trabalha (geralmente segundas, quartas e quintas às 20h de Brasília). Todas as sessões são gravadas na íntegra e ficam disponíveis na Arena Moodle para você assistir se perder algum dia.
            </div>`,
  `<div class="faq-accordion-content">
              Os encontros são segundas, quartas e quintas, às 20h (horário de Brasília), pelo Google Meet. [CONFIRMAR: pausas em feriados.] Todos os encontros são gravados e ficam disponíveis na Arena em até 24 horas.
            </div>`
);

// Atualizar pergunta de pagamento
replace(
  'FAQ P: pagamento — adicionar [CONFIRMAR] formas',
  `<div class="faq-accordion-content">
              O investimento da Turma Alpha é de R$ 197/mês no plano trimestral (total R$ 591). [CONFIRMAR: formas de pagamento aceitas — cartão, PIX, boleto?] Menos que o valor de uma pizza por semana para ter acompanhamento humano e IA de ponta.
            </div>`,
  `<div class="faq-accordion-content">
              R$ 197 por mês no plano trimestral, R$ 591 no total. [CONFIRMAR: formas de pagamento — 3 parcelas mensais no cartão, PIX ou boleto?] O link de pagamento chega depois da conversa com o Gabe e da confirmação da vaga.
            </div>`
);

// Remover FAQ do Moodle/Boss Raids (já coberto nos portais)
replace(
  'FAQ: remover pergunta "Por que o Moodle"',
  `<details class="faq-accordion-item">
            <summary class="faq-accordion-summary">
              <span>Por que vocês usam o Moodle como LMS?</span>
              <span class="faq-accordion-icon">+</span>
            </summary>
            <div class="faq-accordion-content">
              O Moodle é uma das plataformas de aprendizagem mais utilizadas no mundo acadêmico e corporativo. Ele permite rastreamento detalhado de competências, áudios integrados, exercícios interativos e métricas transparentes que plataformas fechadas de curso online não entregam.
            </div>
          </details>`,
  `<!-- FAQ Moodle removido (§6.11): conteúdo absorvido pelos cards dos Portais -->`
);

// ═══════════════════════════════════════════════════════════════════════════
// 6. OFFER SECTION — Adicionar tabela logística + atualizar copy
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'Offer: "Apenas 15 vagas disponíveis" → adicionar tabela logística',
  `<div style="font-family: var(--font-mono); font-size: 12px; color: #7f8a93; margin-top: 12px;">
              Apenas 15 vagas disponíveis · Início em 01 de Dezembro de 2026
            </div>`,
  `<div style="font-family: var(--font-mono); font-size: 12px; color: #7f8a93; margin-top: 12px; margin-bottom: 28px;">
              Apenas 15 vagas · Início em 01 de Dezembro de 2026
            </div>
            <!-- Tabela logística §6.9 -->
            <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 24px; text-align: left;">
              <div style="font-family: var(--font-mono); font-size: 12px; color: #58f27f; margin-bottom: 14px;">RESUMO DA TURMA</div>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px; color: #a4b3bf;">
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 10px 0; font-weight: 600; color: #e5e9ec; width: 40%;">Início</td>
                  <td style="padding: 10px 0;">Terça, 01/12/2026</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 10px 0; font-weight: 600; color: #e5e9ec;">Duração</td>
                  <td style="padding: 10px 0;">3 meses (~13 semanas)</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 10px 0; font-weight: 600; color: #e5e9ec;">Encontros ao vivo</td>
                  <td style="padding: 10px 0;">Seg, Qua e Qui · 20h (Brasília) · Google Meet</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 10px 0; font-weight: 600; color: #e5e9ec;">Turma</td>
                  <td style="padding: 10px 0;">15 pessoas, agrupadas por Portal</td>
                </tr>
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                  <td style="padding: 10px 0; font-weight: 600; color: #e5e9ec;">Renovação</td>
                  <td style="padding: 10px 0;">[CONFIRMAR: valor e condições]</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; font-weight: 600; color: #e5e9ec;">Garantia</td>
                  <td style="padding: 10px 0;">30 dias incondicionais a partir do 1º encontro</td>
                </tr>
              </table>
            </div>`
);

// ═══════════════════════════════════════════════════════════════════════════
// 7. SUBSTITUIR O SCRIPT DO QUIZ pelo novo engine invertido + analytics + UTM
// ═══════════════════════════════════════════════════════════════════════════
replace(
  'Quiz JS: substituir engine completo por versão invertida + analytics + UTM',
  `    // Quiz State Engine
    const quizData = [
      {
        block: 'A1 &rarr; A2',
        title: 'Você desembarca em um aeroporto fora do país e precisa pedir informação sobre onde pegar a sua mala.',
        context: 'Como você reage instantaneamente?',
        options: [
          { text: 'Travo completamente. Procuro placas em silêncio ou aponto o celular com tradutor.', score: 0 },
          { text: 'Falo palavras soltas como "Excuse me... baggage... where?" e fico muito inseguro.', score: 1 },
          { text: 'Consigo falar uma frase pronta no reflexo como "Excuse me, where can I find baggage claim?" sem traduzir.', score: 2 }
        ]
      },
      {
        block: 'A1 &rarr; A2',
        title: 'Na cafeteria, o atendente pergunta rápido: "For here or to go? What kind of milk?"',
        context: 'O que acontece na sua cabeça?',
        options: [
          { text: 'Não entendo de primeira e peço para repetir ou apenas concordo sem ter certeza.', score: 0 },
          { text: 'Entendo, mas demoro alguns segundos para montar a frase em português antes de falar.', score: 1 },
          { text: 'Respondo no reflexo: "To go, please. Whole milk." sem hesitar.', score: 2 }
        ]
      },
      {
        block: 'A2 &rarr; B1',
        title: 'No hotel, o recepcionista diz que seu quarto ainda não está pronto e oferece deixar as malas.',
        context: 'Como você lida com esse imprevisto?',
        options: [
          { text: 'Fico nervoso, aceito calado e não consigo perguntar a que horas posso voltar.', score: 0 },
          { text: 'Consigo me virar com esforço, mas gaguejo para perguntar sobre a senha do Wi-Fi e horários.', score: 1 },
          { text: 'Converso com tranquilidade, pergunto opções de restaurantes por perto e combino o retorno.', score: 2 }
        ]
      },
      {
        block: 'A2 &rarr; B1',
        title: 'Um colega estrangeiro pergunta sobre o seu fim de semana ou o seu trabalho em uma call informal.',
        context: 'Qual é o seu nível de conforto?',
        options: [
          { text: 'Digo "It was good" e fico torcendo para ele não fazer mais perguntas.', score: 0 },
          { text: 'Consigo contar o que fiz, mas com pausas longas para lembrar tempos verbais no passado.', score: 1 },
          { text: 'Conto histórias curtas, emendo ideias e consigo manter o bate-papo fluindo.', score: 2 }
        ]
      },
      {
        block: 'B1 &rarr; B2',
        title: 'Em uma reunião de trabalho em inglês, você discorda da ideia apresentada e quer sugerir outro caminho.',
        context: 'O que você faz?',
        options: [
          { text: 'Fico quieto para não me expor ou concordo apenas balançando a cabeça.', score: 0 },
          { text: 'Falo com dificuldade, perco palavras técnicas e fico com vergonha do meu sotaque.', score: 1 },
          { text: 'Coloco meu ponto de vista usando frases de transição como "I see your point, but what if we..." com calma.', score: 2 }
        ]
      },
      {
        block: 'B1 &rarr; B2',
        title: 'Você assiste a um podcast ou filme sem legendas e alguém faz uma piada rápida ou comentário irônico.',
        context: 'Você consegue acompanhar o tom?',
        options: [
          { text: 'Não consigo entender sem legenda em inglês ou dublagem.', score: 0 },
          { text: 'Entendo a ideia geral, mas perco piadas, gírias e referências culturais rápidas.', score: 1 },
          { text: 'Entendo a piada no mesmo instante e rio junto sem esforço cognitivo.', score: 2 }
        ]
      },
      {
        block: 'B2 &rarr; C1',
        title: 'Você precisa liderar uma apresentação importante ou negociar termos com parceiros estrangeiros.',
        context: 'Qual é o seu nível de domínio?',
        options: [
          { text: 'Não tenho condições de conduzir isso em inglês no momento.', score: 0 },
          { text: 'Consigo conduzir se ensaiar muito antes, mas sinto insegurança ao ser pego de surpresa.', score: 1 },
          { text: 'Conduzo com autonomia total, improviso com elegância e ajusto o tom da conversa em tempo real.', score: 2 }
        ]
      },
      {
        block: 'B2 &rarr; C1',
        title: 'Quando você fala inglês hoje, qual frase melhor resume a sua sensação mental?',
        context: 'Sinceridade total:',
        options: [
          { text: '"Eu sei a gramática, mas minha boca não obedece e dá branco."', score: 0 },
          { text: '"Eu me comunico, mas sinto que pareço um robô limitado a frases simples."', score: 1 },
          { text: '"Eu falo com naturalidade quase o tempo todo, só buscando refinamento e vocabulário executivo."', score: 2 }
        ]
      }
    ];

    let currentQ = 0;
    const scores = [];
    let userData = { name: '', email: '', phone: '' };

    const leadEl = document.getElementById('quiz-step-lead');
    const questionsEl = document.getElementById('quiz-step-questions');
    const resultEl = document.getElementById('quiz-step-result');
    const barrierEl = document.getElementById('quiz-step-barrier');

    document.getElementById('btn-start-quiz').addEventListener('click', () => {
      const name = document.getElementById('quiz-name').value.trim();
      const email = document.getElementById('quiz-email').value.trim();
      const phone = document.getElementById('quiz-phone').value.trim();

      if (!name || !email || !phone) {
        alert('Por favor, preencha todos os campos para iniciar o diagnóstico.');
        return;
      }

      userData = { name, email, phone };
      leadEl.style.display = 'none';
      questionsEl.style.display = 'block';
      renderQuestion();
    });

    function renderQuestion() {
      const q = quizData[currentQ];
      document.getElementById('quiz-progress-text').textContent = 'PERGUNTA ' + (currentQ + 1) + ' DE ' + quizData.length;
      document.getElementById('quiz-block-badge').innerHTML = 'BLOCO ' + q.block;
      document.getElementById('quiz-progress-bar').style.width = ((currentQ + 1) / quizData.length * 100) + '%';
      document.getElementById('quiz-question-title').innerHTML = q.title;
      document.getElementById('quiz-question-context').textContent = q.context;

      const container = document.getElementById('quiz-options-container');
      container.innerHTML = '';
      const letters = ['A', 'B', 'C'];

      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        btn.innerHTML = '<span class="quiz-option-letter">' + letters[idx] + '</span> <span>' + opt.text + '</span>';
        btn.onclick = () => selectOption(opt.score);
        container.appendChild(btn);
      });
    }

    function selectOption(score) {
      scores.push(score);
      currentQ++;
      if (currentQ < quizData.length) {
        renderQuestion();
      } else {
        calculateResult();
      }
    }

    function calculateResult() {
      questionsEl.style.display = 'none';

      const c1Score = (scores[6] || 0) + (scores[7] || 0);
      if (c1Score >= 3) {
        barrierEl.style.display = 'block';
        document.getElementById('barrier-title').textContent = 'Você já está no nível C1 / Avançado!';
        document.getElementById('barrier-desc').textContent = 'Parabéns, ' + userData.name + '! O seu domínio de inglês já é avançado. A Turma Alpha foi desenhada especificamente para alunos que estão destravando a fala entre o A1 e o B2. Não seria ético aceitar seu investimento em um programa que você já ultrapassou.';
        return;
      }

      const b1 = (scores[0] || 0) + (scores[1] || 0);
      const b2 = (scores[2] || 0) + (scores[3] || 0);
      const b3 = (scores[4] || 0) + (scores[5] || 0);

      let portalName = '';
      let guardian = '';
      let portalBadge = '';
      let planText = '';

      if (b3 >= 2) {
        portalBadge = 'Portal 4 · Nível B2 &rarr; C1 · Guardiã: Alexandra';
        portalName = 'Portal 4 · O Domínio';
        guardian = 'Alexandra';
        planText = 'Foco em precisão executiva, velocidade e sutileza para reuniões de alta liderança e negociação sob pressão.';
      } else if (b2 >= 2) {
        portalBadge = 'Portal 3 · Nível B1 &rarr; B2 · Guardião: Zack';
        portalName = 'Portal 3 · O Território';
        guardian = 'Zack';
        planText = 'Foco em argumentar, sustentar pontos de vista espontâneos e improvisar com naturalidade sem roteiro prévio.';
      } else if (b1 >= 2) {
        portalBadge = 'Portal 2 · Nível A2 &rarr; B1 · Guardião: Miles';
        portalName = 'Portal 2 · A Travessia';
        guardian = 'Miles';
        planText = 'Foco em sustentar pequenas conversas, fazer perguntas rápidas e resolver imprevistos sem travar a fala.';
      } else {
        portalBadge = 'Portal 1 · Nível A1 &rarr; A2 · Guardião: Jordan';
        portalName = 'Portal 1 · O Descongelamento';
        guardian = 'Jordan';
        planText = 'Foco em destravar o reflexo motor oral, quebrar o medo de falar e automatizar chunks básicos cotidianos no bolso.';
      }

      resultEl.style.display = 'block';
      document.getElementById('result-badge').innerHTML = portalBadge;
      document.getElementById('result-title').textContent = portalName;
      document.getElementById('result-plan').textContent = planText;

      const waMsg = encodeURIComponent(
        'Olá Gabe! Meu nome é ' + userData.name + '. Fiz o diagnóstico da LexiQuest e meu ponto de partida indicado foi o ' + portalName + ' (Guardião: ' + guardian + '). Quero conversar sobre a minha vaga na Turma Alpha!'
      );
      document.getElementById('btn-result-whatsapp').href = 'https://wa.me/5511967239791?text=' + waMsg;
    }
  </script>`,
  `    // ═══════════════════════════════════════════════════════════════════
    // LexiQuest Quiz Engine v2 — Invertido (perguntas → resultado → captura)
    // + UTM persistence + Analytics events + localStorage
    // ═══════════════════════════════════════════════════════════════════

    // ── UTM Persistence ─────────────────────────────────────────────────
    (function persistUTMs() {
      const params = new URLSearchParams(window.location.search);
      const utmKeys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
      const stored = {};
      utmKeys.forEach(k => {
        const v = params.get(k);
        if (v) { sessionStorage.setItem(k, v); stored[k] = v; }
        else {
          const sv = sessionStorage.getItem(k);
          if (sv) stored[k] = sv;
        }
      });
      window.__lexiUTMs = stored;
    })();

    // ── Analytics helper (fires to dataLayer if present, else console) ──
    function lexi_track(event, params) {
      const payload = Object.assign({}, params, window.__lexiUTMs || {});
      if (window.dataLayer) {
        window.dataLayer.push({ event, ...payload });
      } else {
        console.debug('[lexi_analytics]', event, payload);
      }
    }

    // Track section views (50% threshold)
    (function trackSections() {
      const sections = document.querySelectorAll('section[id]');
      if (!('IntersectionObserver' in window)) return;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio >= 0.5) {
            lexi_track('section_view', { section: e.target.id });
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.5 });
      sections.forEach(s => obs.observe(s));
    })();

    // Track all CTA clicks
    document.addEventListener('click', function(e) {
      const el = e.target.closest('a[href], button');
      if (!el) return;
      const id = el.id || el.className.split(' ')[0];
      const section = el.closest('section') ? el.closest('section').id : 'unknown';
      lexi_track('cta_click', { cta_id: id, section });
    });

    // ── Quiz Data ────────────────────────────────────────────────────────
    const quizData = [
      {
        block: 'A1 → A2',
        title: 'Você desembarca em um aeroporto e precisa pedir informação sobre onde pegar a sua mala.',
        context: 'Como você reage na hora?',
        options: [
          { text: 'Travo. Procuro placas em silêncio ou aponto o celular com tradutor.', score: 0 },
          { text: 'Falo palavras soltas como "Excuse me... baggage... where?" e fico muito inseguro.', score: 1 },
          { text: 'Falo no reflexo: "Excuse me, where can I find baggage claim?" sem traduzir.', score: 2 }
        ]
      },
      {
        block: 'A1 → A2',
        title: 'Na cafeteria, o atendente pergunta rápido: "For here or to go? What kind of milk?"',
        context: 'O que acontece na sua cabeça?',
        options: [
          { text: 'Não entendo de primeira e peço para repetir ou concordo sem ter certeza.', score: 0 },
          { text: 'Entendo, mas demoro segundos para montar a resposta em português antes de falar.', score: 1 },
          { text: 'Respondo no reflexo: "To go, please. Whole milk." sem hesitar.', score: 2 }
        ]
      },
      {
        block: 'A2 → B1',
        title: 'No hotel, o recepcionista diz que seu quarto ainda não está pronto e oferece guardar as malas.',
        context: 'Como você lida com esse imprevisto?',
        options: [
          { text: 'Aceito calado e não consigo perguntar a que horas posso voltar.', score: 0 },
          { text: 'Me viro com esforço, mas gaguejo para perguntar sobre Wi-Fi e horários.', score: 1 },
          { text: 'Converso com tranquilidade, pergunto restaurantes por perto e combino o retorno.', score: 2 }
        ]
      },
      {
        block: 'A2 → B1',
        title: 'Um colega estrangeiro pergunta sobre o seu fim de semana em uma call informal.',
        context: 'Qual é o seu conforto?',
        options: [
          { text: 'Digo "It was good" e torço para ele não fazer mais perguntas.', score: 0 },
          { text: 'Conto o que fiz, mas com pausas para lembrar os tempos verbais.', score: 1 },
          { text: 'Conto histórias curtas e mantenho o bate-papo fluindo sem esforço.', score: 2 }
        ]
      },
      {
        block: 'B1 → B2',
        title: 'Em uma reunião em inglês, você discorda de uma ideia e quer sugerir outro caminho.',
        context: 'O que você faz?',
        options: [
          { text: 'Fico quieto para não me expor.', score: 0 },
          { text: 'Falo, mas perco palavras técnicas e fico com vergonha do sotaque.', score: 1 },
          { text: 'Coloco meu ponto usando frases como "I see your point, but what if we..." com calma.', score: 2 }
        ]
      },
      {
        block: 'B1 → B2',
        title: 'Você assiste a um podcast sem legendas e alguém faz uma piada ou comentário irônico.',
        context: 'Você acompanha o tom?',
        options: [
          { text: 'Não consigo entender sem legenda.', score: 0 },
          { text: 'Entendo a ideia geral, mas perco piadas e referências rápidas.', score: 1 },
          { text: 'Entendo a piada na hora e rio junto, sem esforço cognitivo.', score: 2 }
        ]
      },
      {
        block: 'B2 → C1',
        title: 'Você precisa liderar uma apresentação ou negociar com parceiros estrangeiros.',
        context: 'Qual é o seu domínio?',
        options: [
          { text: 'Não tenho condições de conduzir isso em inglês no momento.', score: 0 },
          { text: 'Consigo se ensaiar muito, mas sinto insegurança ao ser surpreendido.', score: 1 },
          { text: 'Conduzo com autonomia total e improviso com elegância em tempo real.', score: 2 }
        ]
      },
      {
        block: 'B2 → C1',
        title: 'Quando você fala inglês hoje, qual frase resume melhor a sua sensação?',
        context: 'Seja honesto:',
        options: [
          { text: '"Eu sei a gramática, mas minha boca não obedece."', score: 0 },
          { text: '"Eu me comunico, mas pareço um robô de frases simples."', score: 1 },
          { text: '"Falo com naturalidade quase sempre, buscando só refinamento executivo."', score: 2 }
        ]
      }
    ];

    // ── State ────────────────────────────────────────────────────────────
    let currentQ = 0;
    const scores = [];
    let quizResult = null; // { portalName, guardian, portalBadge, planText }

    // ── DOM Refs ─────────────────────────────────────────────────────────
    const stepIntro     = document.getElementById('quiz-step-intro');
    const stepQuestions = document.getElementById('quiz-step-questions');
    const stepResult    = document.getElementById('quiz-step-result');
    const stepLead      = document.getElementById('quiz-step-lead');
    const stepConfirm   = document.getElementById('quiz-step-confirm');
    const stepBarrier   = document.getElementById('quiz-step-barrier');

    function showStep(el) {
      [stepIntro, stepQuestions, stepResult, stepLead, stepConfirm, stepBarrier].forEach(s => {
        if (s) s.style.display = 'none';
      });
      if (el) {
        el.style.display = 'block';
        // Move focus to first heading/button in step
        const focusTarget = el.querySelector('h3, h4, button, legend');
        if (focusTarget) focusTarget.focus();
      }
    }

    // ── Init: Intro step ─────────────────────────────────────────────────
    document.getElementById('btn-begin-quiz')?.addEventListener('click', () => {
      showStep(stepQuestions);
      lexi_track('quiz_start', { source: 'intro_button' });
      renderQuestion();
    });

    // Back button
    document.getElementById('btn-quiz-back')?.addEventListener('click', () => {
      if (currentQ > 0) {
        currentQ--;
        scores.pop();
        renderQuestion();
      } else {
        showStep(stepIntro);
      }
    });

    // ── Render question ──────────────────────────────────────────────────
    function renderQuestion() {
      const q = quizData[currentQ];
      const pBar = document.getElementById('quiz-progress-bar');
      const pText = document.getElementById('quiz-progress-text');
      const pRole = pBar?.parentElement;

      if (pText) pText.textContent = 'PERGUNTA ' + (currentQ + 1) + ' DE ' + quizData.length;
      if (pBar) pBar.style.width = ((currentQ + 1) / quizData.length * 100) + '%';
      if (pRole) pRole.setAttribute('aria-valuenow', currentQ + 1);

      const badge = document.getElementById('quiz-block-badge');
      if (badge) badge.textContent = 'BLOCO ' + q.block;

      const titleEl = document.getElementById('quiz-question-title');
      const ctxEl   = document.getElementById('quiz-question-context');
      if (titleEl) titleEl.textContent = q.title;
      if (ctxEl)   ctxEl.textContent   = q.context;

      const container = document.getElementById('quiz-options-container');
      if (!container) return;
      container.innerHTML = '';

      const letters = ['A', 'B', 'C'];
      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-btn';
        btn.setAttribute('aria-label', 'Opção ' + letters[idx] + ': ' + opt.text);
        btn.innerHTML =
          '<span class="quiz-option-letter" aria-hidden="true">' + letters[idx] + '</span> ' +
          '<span>' + opt.text + '</span>';
        btn.addEventListener('click', () => selectOption(opt.score, idx, currentQ));
        container.appendChild(btn);
      });

      // Show/hide back button
      const backBtn = document.getElementById('btn-quiz-back');
      if (backBtn) backBtn.style.display = currentQ > 0 ? 'inline' : 'none';

      lexi_track('quiz_answer', { question_n: currentQ + 1 });
    }

    function selectOption(score, optIdx, qIdx) {
      scores.push(score);
      currentQ++;
      if (currentQ < quizData.length) {
        renderQuestion();
      } else {
        calculateResult();
      }
    }

    // ── Calculate result ─────────────────────────────────────────────────
    function calculateResult() {
      const c1Score = (scores[6] || 0) + (scores[7] || 0);

      if (c1Score >= 3) {
        showStep(stepBarrier);
        lexi_track('quiz_complete', { portal: 'C1' });
        return;
      }

      const b1 = (scores[0] || 0) + (scores[1] || 0);
      const b2 = (scores[2] || 0) + (scores[3] || 0);
      const b3 = (scores[4] || 0) + (scores[5] || 0);

      if (b3 >= 2) {
        quizResult = {
          portalBadge: 'Portal 4 · Nível B2 → C1 · Guardiã: Alexandra',
          portalName: 'Portal 4 · O Domínio',
          guardian: 'Alexandra',
          planText: 'Você já fala bem e quer precisão executiva: conduzir reuniões, negociar sob pressão e responder com rapidez e elegância.'
        };
      } else if (b2 >= 2) {
        quizResult = {
          portalBadge: 'Portal 3 · Nível B1 → B2 · Guia: Zack',
          portalName: 'Portal 3 · O Território',
          guardian: 'Zack',
          planText: 'Você já conversa, mas com roteiro. O foco é argumentar, dar opiniões e participar de conversas profissionais sem precisar preparar tudo antes.'
        };
      } else if (b1 >= 2) {
        quizResult = {
          portalBadge: 'Portal 2 · Nível A2 → B1 · Guia: Miles',
          portalName: 'Portal 2 · A Travessia',
          guardian: 'Miles',
          planText: 'Você se vira em frases curtas, mas trava em imprevistos. O foco é sustentar pequenas conversas e resolver situações reais sem congelar.'
        };
      } else {
        quizResult = {
          portalBadge: 'Portal 1 · Nível A1 → A2 · Guia: Jordan',
          portalName: 'Portal 1 · O Descongelamento',
          guardian: 'Jordan',
          planText: 'Você entende, mas a boca trava. O foco é destravar o reflexo oral e automatizar os blocos de fala básicos do dia a dia — sem decorar gramática.'
        };
      }

      // Show result + fill data
      document.getElementById('result-badge').textContent = quizResult.portalBadge;
      document.getElementById('result-title').textContent = quizResult.portalName;
      document.getElementById('result-plan').textContent  = quizResult.planText;
      showStep(stepResult);

      lexi_track('quiz_complete', { portal: quizResult.portalName });

      // Auto-scroll to lead form after 1.5s
      setTimeout(() => { showStep(stepLead); }, 1500);
    }

    // ── Lead capture submit ───────────────────────────────────────────────
    document.getElementById('btn-submit-lead')?.addEventListener('click', async () => {
      // Honeypot check
      if (document.getElementById('quiz-honeypot')?.value) return;

      const name    = document.getElementById('quiz-name')?.value.trim() || '';
      const phone   = document.getElementById('quiz-phone')?.value.trim() || '';
      const email   = document.getElementById('quiz-email')?.value.trim() || '';
      const consent = document.getElementById('quiz-consent')?.checked;

      let valid = true;

      function showFieldErr(id, msg) {
        const el = document.getElementById(id);
        if (el) { el.textContent = msg; el.style.display = 'block'; }
        valid = false;
      }
      function clearFieldErr(id) {
        const el = document.getElementById(id);
        if (el) { el.textContent = ''; el.style.display = 'none'; }
      }

      clearFieldErr('quiz-name-error');
      clearFieldErr('quiz-phone-error');
      clearFieldErr('quiz-email-error');
      clearFieldErr('quiz-consent-error');
      clearFieldErr('quiz-submit-error');

      if (!name) showFieldErr('quiz-name-error', 'Informe seu nome completo.');
      if (!phone || phone.replace(/\D/g,'').length < 10) showFieldErr('quiz-phone-error', 'Confira o número: DDD + 9 dígitos.');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) showFieldErr('quiz-email-error', 'Informe um e-mail válido.');
      if (!consent) showFieldErr('quiz-consent-error', 'É necessário aceitar para continuar.');

      if (!valid) return;

      // Disable button
      const btn = document.getElementById('btn-submit-lead');
      const btnText = document.getElementById('btn-submit-lead-text');
      if (btn) btn.disabled = true;
      if (btnText) btnText.textContent = 'Salvando…';

      // Save to localStorage BEFORE opening WhatsApp
      const leadData = {
        name, phone, email,
        portal: quizResult?.portalName || 'desconhecido',
        guardian: quizResult?.guardian || '',
        scores,
        utms: window.__lexiUTMs || {},
        timestamp: new Date().toISOString(),
        consent: true,
        consentText: 'Versão Fase1 — Li a Política de Privacidade e aceito ser contatado pelo Gabe por WhatsApp sobre a Turma Alpha.',
      };

      try {
        const existing = JSON.parse(localStorage.getItem('lexiquest_leads') || '[]');
        // Deduplication: skip if same phone in last 24h
        const recent = existing.filter(l => l.phone === phone && Date.now() - new Date(l.timestamp) < 86400000);
        if (recent.length === 0) {
          existing.push(leadData);
          localStorage.setItem('lexiquest_leads', JSON.stringify(existing));
        }
      } catch(e) {
        console.warn('localStorage error:', e);
      }

      lexi_track('lead_submit', {
        portal: quizResult?.portalName,
        path: 'quiz',
        utm_source: (window.__lexiUTMs || {}).utm_source || ''
      });

      // Build WhatsApp message
      const waMsg = encodeURIComponent(
        'Olá, Gabe! Me chamo ' + name + '. Fiz o diagnóstico da LexiQuest e o resultado foi: ' +
        (quizResult?.portalName || 'Portal 1') +
        '. Quero confirmar minha vaga na Turma Alpha. Meu melhor horário para conversar é [ ].'
      );
      const waURL = 'https://wa.me/5511967239791?text=' + waMsg;

      // Update WhatsApp button in confirmation step
      const waBtn = document.getElementById('btn-result-whatsapp');
      if (waBtn) waBtn.href = waURL;

      // Show confirmation
      showStep(stepConfirm);
      lexi_track('whatsapp_click', { origin: 'quiz_lead_submit' });

      // Open WhatsApp in new tab
      window.open(waURL, '_blank', 'noopener,noreferrer');
    });

    // ── Reserva direta ("Já decidi") ──────────────────────────────────────
    document.getElementById('btn-reserva-direta')?.addEventListener('click', () => {
      if (document.getElementById('reserva-honeypot')?.value) return;

      const nome    = document.getElementById('reserva-nome')?.value.trim() || '';
      const phone   = document.getElementById('reserva-phone')?.value.trim() || '';
      const consent = document.getElementById('reserva-consent')?.checked;

      if (!nome || !phone || !consent) {
        alert('Preencha nome, WhatsApp e marque o consentimento para continuar.');
        return;
      }

      // Save to localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('lexiquest_leads') || '[]');
        const recent = existing.filter(l => l.phone === phone && Date.now() - new Date(l.timestamp) < 86400000);
        if (recent.length === 0) {
          existing.push({
            name: nome, phone, email: '',
            portal: 'direto',
            path: 'reserva_direta',
            utms: window.__lexiUTMs || {},
            timestamp: new Date().toISOString(),
            consent: true,
          });
          localStorage.setItem('lexiquest_leads', JSON.stringify(existing));
        }
      } catch(e) {}

      lexi_track('lead_submit', { portal: 'direto', path: 'reserva_direta' });
      lexi_track('whatsapp_click', { origin: 'reserva_direta' });

      const waMsg = encodeURIComponent(
        'Olá, Gabe! Me chamo ' + nome + '. Já decidi que quero participar da Turma Alpha da LexiQuest. Pode me ajudar a garantir minha vaga?'
      );
      window.open('https://wa.me/5511967239791?text=' + waMsg, '_blank', 'noopener,noreferrer');
    });

  </script>`
);

// ── Write file ────────────────────────────────────────────────────────────
if (src === original) {
  console.error('❌ Nenhuma alteração aplicada. Verifique os padrões.');
  process.exit(1);
}

writeFileSync(filePath, src, 'utf8');

console.log('\n✅ FASE 1 — Patch aplicado em index.astro\n');
console.log('─'.repeat(70));
let ok = 0, miss = 0;
for (const c of changes) {
  if (c.ok) {
    console.log(`✅ ${c.desc} (${c.n}x)`);
    ok++;
  } else {
    console.log(`⚠️  NOT FOUND: ${c.desc}`);
    console.log(`   snippet: "${c.snippet}"`);
    miss++;
  }
}
console.log('─'.repeat(70));
console.log(`Total: ${ok} OK, ${miss} não encontrados`);
