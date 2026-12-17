// Lote 2 de demos (versões nossas). Juntado ao DEMOS do index.html.
window.DEMOS_EXTRA = (() => {
  const rep = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join('');
  const col = (alvo) => `<div class="col" style="--n:${alvo}">${rep(10, k => `<span>${k}</span>`)}</div>`;
  return {
    ilha: () => `<div class="ilha"><i></i><span>chamada · lucas_souto</span></div>`,
    abas: () => `<div class="abas"><b></b><span>início</span><span>projetos</span><span>contato</span></div>`,
    feixe: () => `<div class="feixe">[ quero meu site ] →</div>`,
    terminal: () => `<div class="term"><div class="bar">●○○ ~/projeto</div><p>$ npx criar-site --rapido</p><p>✓ 24 páginas geradas</p><p>&gt; pronto em 1.2s_</p></div>`,
    numero: (t) => { const v = (t || '67,67').replace(/[^0-9.,]/g, '').slice(0, 8) || '0'; return `<div class="numero"><span class="fixo">R$</span>${v.split('').map(c => /\d/.test(c) ? col(+c) : `<span>${c}</span>`).join('')}</div>`; },
    dock: () => `<div class="dock">${rep(5, () => '<i></i>')}</div>`,
    toasts: () => `<div class="toasts">${['novo pedido · R$ 19,90', 'deploy concluído ✓', 'mensagem do cliente'].map(t => `<div class="toast"><i></i>${t}</div>`).join('')}</div>`,
    carteira: () => `<div class="carteira"><div class="passe"><span>VOO · CNF → GRU</span><span>08:40</span></div><div class="passe"><span>SHOW · ARENA</span><span>21:00</span></div><div class="passe"><span>&gt; lucas_souto.sites</span><span>PASSE</span></div></div>`,
    flap: (t) => `<div class="flap">${(t || 'SITES').toUpperCase().replace(/[<>&"]/g, '').slice(0, 10).split('').map((c, k) => `<span><b style="animation-delay:${k * .1}s">${c === ' ' ? '&nbsp;' : c}</b></span>`).join('')}</div>`,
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
    pix: (t) => { const F = {A:'111101111101101',B:'110101110101110',C:'111100100100111',D:'110101101101110',E:'111100111100111',F:'111100111100100',G:'111100101101111',H:'101101111101101',I:'111010010010111',J:'001001001101111',K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'111101101101111',P:'111101111100100',Q:'111101101111001',R:'110101110101101',S:'111100111001111',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111',' ':'000000000000000','.':'000000000000010','!':'010010010000010'}; const s = [...(t || 'LUCAS.').toUpperCase()].filter(c => F[c]).slice(0, 9); const m = [0,1,2,3,4].map(y => s.map(c => c === '.' || c === '!' ? F[c].substr(y * 3 + 1, 1) : F[c].substr(y * 3, 3)).join('0')); const n = m[0].length, ult = n - (s.at(-1) === '.' || s.at(-1) === '!' ? 1 : 0); return `<div class="pix" style="grid-template-columns:repeat(${n},9px)">${m.map((r, y) => r.split('').map((c, x) => c === '1' ? `<i class="${x >= ult && ult < n ? 'az' : ''}" style="animation-delay:${(x * .04 + y * .05).toFixed(2)}s"></i>` : '<i style="visibility:hidden"></i>').join('')).join('')}</div>`; },
    cp: () => `<div class="cp"><code>npx criar-site</code><b></b></div>`,
    rodapeT: (t) => `<div class="rodape-t"><div class="lin"><span>© 2026 · feito à mão</span><b>[ voltar ao topo ] ↑</b></div><div class="marca">${(t || 'lucas').replace(/[<>&"]/g, '').slice(0, 12).split('').map((c, k) => `<span style="animation-delay:${k * .06}s">${c}</span>`).join('')}<span style="animation-delay:.36s">.</span></div></div>`,
    rodapeG: (t) => { const f = (t || 'sites sob medida, motion, carregamento rápido, design que converte').split(',').map(x => x.trim().replace(/[<>&"]/g, '')).filter(Boolean).map(t => `<span>${t}</span><i>✦</i>`).join(''); return `<div class="rodape-g"><div><span class="cta">Bora fazer o seu <em>site</em>?</span><span class="lk">[ fale comigo ] →</span></div><div><b>// páginas</b><span class="lk">trabalhos</span><span class="lk">processo</span><span class="lk">contato</span></div><div><b>// redes</b><span class="lk">instagram</span><span class="lk">github</span><span class="lk">x</span></div><div class="base"><div>${f}${f}</div></div></div>`; },
  };
})();
