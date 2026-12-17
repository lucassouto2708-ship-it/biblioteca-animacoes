// Lote 2 de demos (versões nossas). Juntado ao DEMOS do index.html.
window.DEMOS_EXTRA = (() => {
  const rep = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join('');
  const col = (alvo) => `<div class="col" style="--n:${alvo}">${rep(10, k => `<span>${k}</span>`)}</div>`;
  return {
    ilha: () => `<div class="ilha"><i></i><span>chamada · lucas_souto</span></div>`,
    abas: () => `<div class="abas"><b></b><span>início</span><span>projetos</span><span>contato</span></div>`,
    feixe: () => `<div class="feixe">[ quero meu site ] →</div>`,
    terminal: () => `<div class="term"><div class="bar">●○○ ~/projeto</div><p>$ npx criar-site --rapido</p><p>✓ 24 páginas geradas</p><p>&gt; pronto em 1.2s_</p></div>`,
    numero: () => `<div class="numero"><span class="fixo">R$</span>${col(6)}${col(7)},${col(6)}${col(7)}</div>`,
    dock: () => `<div class="dock">${rep(5, () => '<i></i>')}</div>`,
    toasts: () => `<div class="toasts">${['novo pedido · R$ 19,90', 'deploy concluído ✓', 'mensagem do cliente'].map(t => `<div class="toast"><i></i>${t}</div>`).join('')}</div>`,
    carteira: () => `<div class="carteira"><div class="passe"><span>VOO · CNF → GRU</span><span>08:40</span></div><div class="passe"><span>SHOW · ARENA</span><span>21:00</span></div><div class="passe"><span>&gt; lucas_souto.sites</span><span>PASSE</span></div></div>`,
    flap: () => `<div class="flap">${'SITES'.split('').map(c => `<span><b>${c}</b></span>`).join('')}</div>`,
    holo: () => `<div class="holo"><small>Nº 027 · raro</small><span>L.</span></div>`,
    persiana: () => `<div class="persiana"><div class="janela-p">${rep(6, k => `<i style="top:${k * 10}px"></i>`)}</div><span class="estado-p"></span></div>`,
    parede: () => `<div class="parede">${rep(6, () => `<div class="coluna">${rep(8, () => '<i></i>')}</div>`)}</div>`,
    tw: () => `<div class="tw">feito à <em>mão</em>.</div>`,
    metal: () => `<div class="metal">[ comprar agora ] →</div>`,
    neu: () => `<div class="neu">[ aperte ]</div>`,
    dobra: () => `<div class="dobra">// nota<br>canto que dobra</div>`,
    shift: () => `<div class="shift"><i>antes</i><i>depois</i></div>`,
    c3d: () => `<div class="c3d">${rep(8, k => `<i style="transform:rotateY(${k*45}deg) translateZ(120px)"></i>`)}</div>`,
    logos: (txt) => { const l = (txt || 'acme, nóvo, kilo, orbe, pulso, vela, trama, grão').split(',').map(t => t.trim().replace(/[<>&"]/g, '')).filter(Boolean); const h = l.map(t => `<b>${t}</b>`).join(''); return `<div class="logos"><div>${h}${h}</div></div>`; },
    rabisco: () => `<svg class="rabisco" viewBox="0 0 240 110" width="240"><text x="8" y="34">olha aqui</text><path pathLength="1" d="M20 50 C 60 100, 110 20, 150 65 S 195 85, 222 52"/><path class="ponta" pathLength="1" d="M208.6 55.8 L 222 52 L 221 65.9"/></svg>`,
    prog: () => `<div class="prog"><div class="tr"><b></b></div><span>enviando arquivos_</span></div>`,
    pix: () => { const m = ['100010101110111011100', '100010101000101010000', '100010101000111011100', '100010101000101000100', '111011101110101011101']; return `<div class="pix">${m.map((r, y) => r.split('').map((c, x) => c === '1' ? `<i class="${x > 19 ? 'az' : ''}" style="animation-delay:${(x * .04 + y * .05).toFixed(2)}s"></i>` : '<i style="visibility:hidden"></i>').join('')).join('')}</div>`; },
    cp: () => `<div class="cp"><code>npx criar-site</code><b></b></div>`,
    rodapeT: () => `<div class="rodape-t"><div class="lin"><span>© 2026 · feito à mão</span><b>[ voltar ao topo ] ↑</b></div><div class="marca">${'lucas'.split('').map((c, k) => `<span style="animation-delay:${k * .06}s">${c}</span>`).join('')}<span style="animation-delay:.36s">.</span></div></div>`,
    rodapeG: () => { const f = ['sites sob medida', 'motion', 'carregamento rápido', 'design que converte'].map(t => `<span>${t}</span><i>✦</i>`).join(''); return `<div class="rodape-g"><div><span class="cta">Bora fazer o seu <em>site</em>?</span><span class="lk">[ fale comigo ] →</span></div><div><b>// páginas</b><span class="lk">trabalhos</span><span class="lk">processo</span><span class="lk">contato</span></div><div><b>// redes</b><span class="lk">instagram</span><span class="lk">github</span><span class="lk">x</span></div><div class="base"><div>${f}${f}</div></div></div>`; },
  };
})();
