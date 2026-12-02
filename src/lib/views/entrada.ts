/**
 * A página de entrada (moldura) e o formulário de registo, como texto HTML puro.
 *
 * O servidor desenha `/registar` com isto antes de o JavaScript chegar (quem vem de um
 * anúncio, em rede móvel, vê o formulário logo), e o browser usa as mesmas funções em
 * `public.ts`. Por isso este ficheiro não pode importar nada que toque no DOM ou no Supabase.
 *
 * `onsubmit="return false"`: se a pessoa carregar em «Criar conta» antes de a app arrancar,
 * o browser não envia o formulário sozinho (iria parar ao endereço, com a palavra-passe).
 * Depois de a app arrancar, o tratamento normal do formulário corre na mesma.
 */
import { esc, ic, GOOGLE, LOGO } from '../marcacao';
import { COUNTRIES } from '../config';
import type { RegData } from '../state';

/** Frase da prova social, por baixo do «Entrar» (as fotos chegam depois, do Supabase). */
export const CONVITE = 'Descobre o que está por trás da Porta Fechada';

/** Página de entrada (/). A prova social já ocupa o seu lugar, para nada saltar quando as fotos chegam. */
export function inicioHtml(): string {
  return authShell('Entrar', `Ainda não tens conta? <a href="#registar">Criar conta grátis</a>`,
    `<form id="loginForm" class="stack" style="gap:6px" novalidate onsubmit="return false">
     <label class="entra-rot" for="lEmail">Email ou nome de utilizador</label>
     <input class="linp" id="lEmail" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Escreve o teu email ou nome">
     <label class="entra-rot" for="lPass">Palavra-passe</label>
     ${pwField('lPass', 'Escreve a tua palavra-passe', 'current-password', false)}
     <button type="button" class="btn link small" style="align-self:flex-start" data-act="forgot">Esqueceu a palavra-passe?</button>
     <span class="err" id="lErr" hidden></span>
     <button class="btn pri block lg" style="margin-top:6px">Entrar</button>
    </form>
    <div class="or">ou entra com</div>
    <button class="gbtn" data-act="google">${GOOGLE}Continuar com Google</button>
    <div class="provasocial" id="provaSocial"><span>${CONVITE}</span></div>`, true);
}

/** Cadeado dos cartões da foto (decorativo). */
const CADEADO = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none"/></svg>';

/**
 * Moldura das páginas de entrada e de registo: formulário à esquerda, foto da porta à direita
 * (no telemóvel, a foto fica em cima e o formulário sobe por cima dela).
 * Os cartões por cima da foto são só ilustração (`aria-hidden`); nenhum fala em preços.
 */
export function authShell(titulo: string, sub: string, card: string, convite = false): string {
  return `<section class="entra"><div class="entra-caixa">
   <div class="entra-form">
    <div class="lbrand">${LOGO(26, 32)}<span>A Porta Fechada</span></div>
    <h1 class="entra-tit">${titulo}</h1>
    <p class="entra-sub">${sub}</p>
    ${card}
   </div>
   <div class="entra-foto">
    <div class="entra-frase">
     <p class="h">Os teus criadores favoritos, o que só partilham contigo</p>
     <p class="p">Cria a tua conta grátis e segue quem gostas. Só apoias um criador se quiseres.</p>
     ${convite ? '<a class="cta" href="#registar">És criador? Começa a ganhar ›</a>' : ''}
    </div>
    <div class="flut f-live" aria-hidden="true"><b></b>AO VIVO <small>agora</small></div>
    <div class="flut f-icone" aria-hidden="true">${CADEADO}</div>
    <div class="flut f-conta" aria-hidden="true"><span class="r1">A tua conta</span><span class="r2"><span>Criar conta</span><b>Grátis</b></span><span class="r2"><span>Seguir criadores</span><b>Grátis</b></span><span class="ok">Conta criada</span></div>
    <div class="flut f-msg" aria-hidden="true"><span class="av">K</span><span><span class="r1">Mensagem privada</span><span class="r2">Obrigada pelo apoio! Amanhã há novidade 🔥</span></span></div>
    <div class="flut f-novo" aria-hidden="true"><i></i><span>Nova publicação exclusiva<small>de um criador que segues</small></span></div>
   </div>
  </div></section>`;
}
/** Campo de palavra-passe com o olho. `rotulado` = false quando já há um `<label for>` visível. */
export const pwField = (id: string, ph: string, ac: string, rotulado = true): string => `<div class="pw"><input class="linp" id="${id}" type="password" autocomplete="${ac}" placeholder="${ph}"${rotulado ? ` aria-label="${ph}"` : ''}><button type="button" class="eye" data-act="eye" data-for="${id}" aria-label="Mostrar palavra-passe">${ic('eye')}</button></div>`;

/** Formulário de registo, com os valores já escritos (se houver). */
export function registoHtml(d: Partial<RegData>): string {
  return authShell('Criar conta', `Já tens conta? <a href="#inicio">Entrar</a>`,
    `<form id="signupForm" class="stack" style="gap:6px" novalidate onsubmit="return false">
     <label class="entra-rot" for="rName">Nome</label>
     <input class="linp" id="rName" autocomplete="name" placeholder="O teu nome" value="${esc(d.name || '')}">
     <label class="entra-rot" for="rEmail">Email</label>
     <input class="linp" id="rEmail" type="email" autocomplete="email" placeholder="Um email válido" value="${esc(d.email || '')}">
     <label class="entra-rot" for="rCountry">País</label>
     <select class="linp" id="rCountry">${COUNTRIES.map((c) => `<option ${(d.country || 'Angola') === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
     <label class="entra-rot" for="rPass">Palavra-passe</label>
     ${pwField('rPass', 'Escolhe uma palavra-passe', 'new-password', false)}
     <p class="small muted" style="line-height:1.6;margin-top:8px">Ao clicar em “Criar conta”, confirmas que tens 18 anos ou mais e aceitas os <a href="#termos">Termos e condições</a> e a <a href="#privacidade">Política de privacidade</a>.</p>
     <span class="err" id="rErr" hidden></span>
     <button class="btn pri block lg" style="margin-top:6px">Criar conta</button>
    </form>
    <div class="or">ou</div>
    <button class="gbtn" data-act="google">${GOOGLE}Criar conta com Google</button>`);
}
