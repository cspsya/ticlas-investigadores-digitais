/* Música de fundo dos jogos do Ticl@s.
   As melodias são originais e tocadas pelo navegador: não há ficheiros de som nem direitos de terceiros.
   Acrescentado por base/construir.py --preparar-site aos jogos com data a partir de janeiro de 2027. */
(function () {
  'use strict';
  if (window.ticlasMusica) return;
  var ESCALA = [0, 2, 4, 5, 7, 9, 11], VOLUME = 0.65;
  /* tom: nota dó/ré/… em MIDI; t: batidas por minuto; c: colcheias por compasso;
     a/b: acordes (graus) e melodia (graus da escala, «.» prolonga), um grupo por compasso */
  var TEMAS = [
    { tom: 67, t: 96, c: 8, som: 'madeira', a: ['1 6 4 5 1 6 5 1', '5 . 3 . 5 . 8 .|6 . . 5 3 . . .|4 . 6 . 8 . 6 .|5 . . . . . . .|5 . 3 . 5 . 8 .|6 . 8 . 10 . 8 .|9 . 7 . 5 . 7 .|8 . . . . . . .'], b: ['4 1 5 6 4 1 5 1', '8 . 6 . 4 . 6 .|5 . 3 . . . 3 .|2 . 5 . 7 . 5 .|6 . . . . . . .|8 . 9 . 11 . 8 .|5 . . 6 5 . 3 .|2 . 4 . 5 . 2 .|1 . . . . . . .'] },
    { tom: 62, t: 104, c: 6, som: 'caixa', a: ['1 5 6 3 4 1 4 5', '3 . 5 . 8 .|7 . 5 . . .|6 . 8 . 10 .|7 . 5 . . .|6 . 4 . 6 .|5 . 3 . 1 .|4 . 6 . 4 .|5 . . . . .'], b: ['6 4 1 5 6 4 5 1', '8 . 6 . 3 .|4 . . 6 8 .|5 . 8 . 10 .|9 . . . 7 .|8 . 6 . . .|6 . 8 . 6 .|5 . 7 . 9 .|8 . . . . .'] },
    { tom: 65, t: 84, c: 8, som: 'flauta', a: ['1 4 1 5 1 4 5 1', '1 . 2 3 5 . . .|6 . 5 . 4 . . .|5 . 3 . 1 . 3 .|2 . . . . . . .|1 . 2 3 5 . 8 .|6 . . 8 6 . 4 .|5 . 4 . 2 . 0 .|1 . . . . . . .'], b: ['6 3 4 1 2 5 1 1', '3 . 6 . 8 . 6 .|7 . 5 . 3 . . .|4 . 6 . 8 . . .|5 . . 3 5 . . .|6 . 4 . 2 . 4 .|5 . 2 . 0 . 2 .|3 . 1 . 3 . 5 .|8 . . . . . . .'] },
    { tom: 60, t: 108, c: 8, som: 'corda', a: ['1 1 4 4 5 5 1 1', '1 3 5 . 3 . 5 .|8 . . 5 3 . . .|4 6 8 . 6 . 8 .|6 . . 4 . . . .|5 7 9 . 7 . 9 .|7 . . 5 2 . . .|3 . 5 . 8 . 5 .|1 . . . . . . .'], b: ['6 3 4 1 2 4 5 1', '8 . 6 . . . 3 .|5 . 3 . . . 7 .|6 . 4 . . . 1 .|3 . 5 . . . . .|2 4 6 . 4 . 2 .|4 6 8 . 6 . 4 .|5 . 7 . 9 . 7 .|8 . . . . . . .'] },
    { tom: 63, t: 88, c: 6, som: 'caixa', a: ['1 4 1 5 1 4 5 1', '5 . . 3 5 .|6 . 8 . . .|5 . . 3 1 .|2 . . . . .|3 . . 5 8 .|6 . . 8 6 .|5 . 7 . 2 .|1 . . . . .'], b: ['4 1 2 6 4 1 5 1', '6 . 8 . 11 .|10 . . 8 . .|9 . 6 . 4 .|8 . . . . .|6 . 4 . 6 .|5 . 8 . 5 .|7 . 5 . 2 .|1 . . . . .'] },
    { tom: 69, t: 92, c: 8, som: 'madeira', a: ['1 3 4 1 4 1 2 5', '8 . . 5 3 . 5 .|7 . 5 . 3 . . .|6 . . 4 1 . 4 .|3 . . . . . . .|4 . 6 . 8 . 6 .|5 . . 3 1 . 3 .|2 . 4 . 6 . 4 .|5 . . . . . . .'], b: ['1 3 4 1 4 5 6 1', '8 . . 5 3 . 5 .|7 . 5 . 3 . . .|6 . . 4 6 . 8 .|5 . . . . . . .|4 . 6 . 4 . . .|5 . 7 . 5 . . .|6 . 8 . 6 . . .|1 . . . . . . .'] }
  ];
  TEMAS.forEach(function (m) { ['a', 'b'].forEach(function (k) { m[k] = { ac: m[k][0].split(' ').map(Number), me: m[k][1].split('|').map(function (x) { return x.trim().split(/\s+/); }) }; }); });

  var ac = null, saida, eco, relogio = 0, quando = 0, tema = 0, volta = 0, comp = 0, tocou = false, falava = false, bt;
  var freq = function (tom, g) { var i = g - 1, o = Math.floor(i / 7); return 440 * Math.pow(2, (tom + ESCALA[i - 7 * o] + 12 * o - 69) / 12); };

  function som(ctx, para, f, t, dur, tipo, vol, ataque, corte) {
    var o = ctx.createOscillator(), g = ctx.createGain(), fim = t + dur; o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, fim);
    if (corte) { var q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = corte; o.connect(q); q.connect(g); } else o.connect(g);
    g.connect(para); o.start(t); o.stop(fim + 0.03);
  }
  function nota(ctx, s, e, inst, f, t, dur) {
    var d = Math.max(dur, 0.3);
    if (inst === 'madeira') { som(ctx, s, f, t, d + 0.5, 'sine', 0.17, 0.006); som(ctx, s, f * 4, t, 0.12, 'sine', 0.035, 0.003); som(ctx, e, f, t, d + 0.3, 'sine', 0.05, 0.006); }
    else if (inst === 'caixa') { som(ctx, s, f * 2, t, d + 1, 'sine', 0.09, 0.004); som(ctx, s, f * 6, t, 0.25, 'sine', 0.012, 0.003); som(ctx, e, f * 2, t, d + 0.8, 'sine', 0.045, 0.004); }
    else if (inst === 'corda') { som(ctx, s, f, t, d * 0.6 + 0.25, 'triangle', 0.17, 0.006, 1800); som(ctx, e, f, t, 0.35, 'triangle', 0.05, 0.006, 1400); }
    else { som(ctx, s, f, t, d + 0.35, 'sine', 0.14, 0.07); som(ctx, s, f * 2, t, d + 0.1, 'sine', 0.018, 0.09); som(ctx, e, f, t, d, 'sine', 0.045, 0.07); }
  }
  /* escreve um compasso a partir do instante t e devolve quanto dura */
  function compasso(ctx, s, e, m, v, n, t) {
    var P = [m.a, m.a, m.b, m.a][v % 4], u = 30 / m.t, ac_ = P.ac[n], me = P.me[n], dur = m.c * u, i, k;
    [ac_, ac_ + 2, ac_ + 4].forEach(function (g) { som(ctx, s, freq(m.tom - 12, g), t, dur * 1.15, 'triangle', 0.022, dur * 0.3, 700); });
    som(ctx, s, freq(m.tom - 24, ac_), t, dur * 0.55, 'sine', 0.13, 0.015);
    if (m.c === 8) som(ctx, s, freq(m.tom - 24, ac_ + 4), t + 4 * u, dur * 0.4, 'sine', 0.085, 0.015);
    for (i = 0; i < me.length; i++) { if (me[i] === '.') continue; for (k = i + 1; k < me.length && me[k] === '.';) k++; nota(ctx, s, e, m.som, freq(m.tom, +me[i]), t + i * u, (k - i) * u); }
    if (v % 2) for (i = 1; i < m.c; i += 2) som(ctx, e, freq(m.tom, ac_ + [0, 2, 4, 2][(i >> 1) % 4]), t + i * u, 0.5, 'sine', 0.022, 0.006);
    return dur;
  }
  function mesa(ctx) {
    var c = ctx.createDynamicsCompressor(), g = ctx.createGain(), a = ctx.createDelay(1), r = ctx.createGain(); g.gain.value = VOLUME; a.delayTime.value = 0.31; r.gain.value = 0.28;
    var en = ctx.createGain(); en.connect(a); a.connect(r); r.connect(a); a.connect(g); g.connect(c); c.connect(ctx.destination); return { g: g, eco: en };
  }

  /* cada jogo começa por uma melodia diferente */
  (function () { var s = decodeURIComponent(location.pathname.split('/').pop() || ''), x = 7, i; for (i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0; tema = x % TEMAS.length; })();

  /* ligada em casa; desligada, até alguém a ligar, no quadro interativo e no modo calmo */
  function modo() { var c = document.body.classList; return c.contains('calmo') ? 'calmo' : c.contains('quadro') ? 'quadro' : 'computador'; }
  var escolha = {};
  function ligada() { var m = modo(), v = escolha[m]; if (v == null) { try { v = localStorage.getItem('ticlas-musica-' + m); } catch (e) { v = null; } } return v == null ? m === 'computador' : v === '1'; }

  function passo() {
    if (!ac || ac.state !== 'running') return;
    var fala = false; try { fala = speechSynthesis.speaking; } catch (e) { /* sem voz */ }
    if (fala !== falava) { falava = fala; saida.g.gain.setTargetAtTime(fala ? VOLUME * 0.18 : VOLUME, ac.currentTime, fala ? 0.08 : 0.5); }
    if (quando < ac.currentTime) quando = ac.currentTime + 0.1;
    while (quando < ac.currentTime + 0.7) {
      quando += compasso(ac, saida.g, saida.eco, TEMAS[tema], volta, comp, quando);
      if (++comp === 8) { comp = 0; if (++volta === 8) { volta = 0; tema = (tema + 1) % TEMAS.length; quando += 3; } }
    }
  }
  function acertar() {
    var toca = ligada() && tocou && !document.hidden;
    if (toca) {
      try {
        if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); saida = mesa(ac); }
        if (ac.state !== 'running') { var p = ac.resume(); if (p && p.catch) p.catch(function () { /* sem som */ }); }
        if (!relogio) relogio = setInterval(passo, 200);
      } catch (e) { /* sem som neste computador */ }
    } else { clearInterval(relogio); relogio = 0; if (ac && ac.state === 'running') { var q = ac.suspend(); if (q && q.catch) q.catch(function () { /* já parado */ }); } }
    if (bt) { var l = ligada(); bt.setAttribute('aria-pressed', String(l)); bt.title = l ? 'Desligar a música' : 'Ligar a música'; bt.setAttribute('aria-label', 'Música de fundo'); }
  }
  function botao() {
    var st = document.createElement('style');
    st.textContent = '#ticlas-musica-bt{box-sizing:border-box;flex:0 0 auto;width:46px;height:42px;padding:0;display:inline-flex;align-items:center;justify-content:center;background:#fff;color:#12395b;border:2px solid #cfe0ea;border-radius:12px;cursor:pointer;touch-action:manipulation}#ticlas-musica-bt:hover{border-color:#1f6fb8}#ticlas-musica-bt:focus-visible{outline:4px solid #ffc94d;outline-offset:2px}#ticlas-musica-bt svg{width:24px;height:24px;display:block}#ticlas-musica-bt[aria-pressed=true] .n,#ticlas-musica-bt[aria-pressed=false] .s{display:none}#ticlas-musica-bt[aria-pressed=false]{color:#5d7485}#ticlas-musica-bt.hbtn{width:40px;height:auto;min-height:34px;align-self:center}@media(max-width:760px){#ticlas-musica-bt.hbtn{order:9;width:34px;min-height:32px;padding:0}}#ticlas-musica-bt.hbtn svg{width:20px;height:20px}#ticlas-musica-bt.solto{position:fixed;right:10px;bottom:10px;z-index:60}@media print{#ticlas-musica-bt{display:none}}';
    document.head.appendChild(st);
    bt = document.createElement('button'); bt.type = 'button'; bt.id = 'ticlas-musica-bt';
    bt.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="18" r="2.8"/><circle cx="17" cy="16" r="2.8"/><path d="M9.8 18V6.5l10-2.300V16"/><path class="n" d="M4 4l16 17"/></svg>';
    bt.addEventListener('click', function () { var n = ligada() ? '0' : '1', m = modo(); tocou = true; escolha[m] = n; try { localStorage.setItem('ticlas-musica-' + m, n); } catch (e) { /* conta sem gravação */ } acertar(); });
    var s = document.getElementById('btSom') || document.getElementById('btnFull'); if (s && s.classList.contains('hbtn')) bt.className = 'hbtn'; if (s && s.parentNode) s.parentNode.insertBefore(bt, s); else { bt.className = 'solto'; document.body.appendChild(bt); }
  }
  function primeiro() { tocou = true; acertar(); }
  function iniciar() {
    botao(); acertar();
    /* os navegadores só deixam tocar depois do primeiro toque ou tecla */
    ['pointerup', 'keydown', 'click'].forEach(function (n) { document.addEventListener(n, function (e) { if (bt.contains(e.target)) return; if (!tocou || (ligada() && ac && ac.state !== 'running')) primeiro(); }, true); });
    document.addEventListener('visibilitychange', acertar); addEventListener('pagehide', function () { if (ac && ac.state === 'running') ac.suspend(); }); addEventListener('pageshow', acertar);
    new MutationObserver(acertar).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  window.ticlasMusica = { temas: TEMAS, mesa: mesa, compasso: compasso, estado: function () { return { ligada: ligada(), a_tocar: !!(relogio && ac && ac.state === 'running'), tema: tema, volume: saida ? saida.g.gain.value : 0, ctx: ac, saida: saida }; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
