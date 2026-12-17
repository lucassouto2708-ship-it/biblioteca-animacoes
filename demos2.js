// Lote 2 de demos (versões nossas). Juntado ao DEMOS do index.html.
window.DEMOS_EXTRA = (() => {
  const rep = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join('');
  const col = (alvo) => `<div class="col" style="--n:${alvo}">${rep(10, k => `<span>${k}</span>`)}</div>`;
  return {
    ilha: () => `<div class="ilha"><i></i><span>chamada · lucas_souto</span></div>`,
    abas: () => `<div class="abas"><b></b><span>início</span><span>projetos</span><span>contato</span></div>`,
    feixe: () => `<div class="feixe">[ quero meu site ] →</div>`,
    terminal: () => `<div class="term"><div class="bar">●○○ ~/projeto</div><p>$ npx criar-site --rapido</p><p>✓ 24 páginas geradas</p><p>&gt; pronto em 1.2s_</p></div>`,
    numero: () => `<div class="numero"><span class="fixo">R$</span>${col(1)}${col(9)},${col(9)}${col(0)}</div>`,
    dock: () => `<div class="dock">${rep(5, () => '<i></i>')}</div>`,
    toasts: () => `<div class="toasts">${['novo pedido · R$ 19,90', 'deploy concluído ✓', 'mensagem do cliente'].map(t => `<div class="toast"><i></i>${t}</div>`).join('')}</div>`,
    carteira: () => `<div class="carteira"><div class="passe"><span>VOO · CNF → GRU</span><span>08:40</span></div><div class="passe"><span>SHOW · ARENA</span><span>21:00</span></div><div class="passe"><span>&gt; lucas_souto.sites</span><span>PASSE</span></div></div>`,
    flap: () => `<div class="flap">${'SITES'.split('').map(c => `<span><b>${c}</b></span>`).join('')}</div>`,
    holo: () => `<div class="holo"><small>Nº 027 · raro</small><span>L.</span></div>`,
    persiana: () => `<div class="persiana"><div class="janela-p">${rep(6, k => `<i style="top:${k * 10}px"></i>`)}</div><span class="estado-p"></span></div>`,
    parede: () => `<div class="parede">${rep(6, () => `<div class="coluna">${rep(8, () => '<i></i>')}</div>`)}</div>`,
  };
})();
