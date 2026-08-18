
/* ---------- marquee ---------- */
const WORDS = ['Contabilidade','Fiscalidade','Recursos humanos','Auditoria','Contabilidade digital','Constituição de empresas'];
function fillMarquee(el){
  if(!el) return;
  const one = WORDS.map(w => `<span>${w}</span><span aria-hidden="true">&#10022;</span>`).join('');
  el.innerHTML = one + one;
}
fillMarquee(document.getElementById('mq1'));
fillMarquee(document.getElementById('mq2'));

/* ---------- imagens: degradar com elegancia ---------- */
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    img.style.visibility = 'hidden';
    const p = img.closest('.ph,.portrait,.objcard,.logos div');
    if(p) p.classList.add('noimg');
  });
});

/* ---------- year ---------- */
document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- nav ---------- */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('solid', window.scrollY > 24);
onScroll(); addEventListener('scroll', onScroll, {passive:true});

const mob = document.getElementById('mobmenu');
document.getElementById('burger').addEventListener('click', () => mob.classList.add('open'));
document.getElementById('mobclose').addEventListener('click', () => mob.classList.remove('open'));
mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));

/* ---------- reveal ---------- */
const revealAll = () => {
  document.querySelectorAll('.rv:not(.in),.rv-z:not(.in),.rv-l:not(.in)').forEach(el => {
    const r = el.getBoundingClientRect();
    if(r.top < innerHeight - 40 && r.bottom > 0) el.classList.add('in');
  });
};
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:0, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv,.rv-z,.rv-l').forEach(el => io.observe(el));
addEventListener('scroll', revealAll, {passive:true});
addEventListener('resize', revealAll);
revealAll();
// varrimento continuo enquanto houver elementos por revelar
(function sweep(){
  revealAll();
  if(document.querySelector('.rv:not(.in),.rv-z:not(.in),.rv-l:not(.in)')) requestAnimationFrame(sweep);
})();


/* ---------- hero: ajustar o titulo a largura da coluna ---------- */
const fitLines = () => {
  document.querySelectorAll('[data-fit]').forEach(el => {
    const head0 = el.closest('h1,h2');
    if(el.dataset.fitMin && innerWidth < +el.dataset.fitMin){
      el.style.fontSize = '';
      if(head0) head0.querySelectorAll('[data-scale]').forEach(s => s.style.fontSize = '');
      return;
    }
    const parent = el.parentElement.getBoundingClientRect().width;
    if(!parent) return;
    el.style.fontSize = '100px';
    const w = el.scrollWidth;
    if(!w) return;
    const ratio = parseFloat(el.dataset.fit) || 1;
    let size = (parent / w) * 100 * ratio;
    size = Math.max(26, Math.min(size, 200));
    el.style.fontSize = size.toFixed(2) + 'px';
    const head = el.closest('h1,h2');
    if(head) head.querySelectorAll('[data-scale]').forEach(sub => {
      sub.style.fontSize = (size * parseFloat(sub.dataset.scale)).toFixed(2) + 'px';
    });
  });
};
if(document.fonts && document.fonts.ready){ document.fonts.ready.then(() => { fitLines(); revealAll(); }); }
addEventListener('load', fitLines);
addEventListener('resize', fitLines);
fitLines();

/* ---------- counter ---------- */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count;
  const ob = new IntersectionObserver(es => {
    es.forEach(e => {
      if(!e.isIntersecting) return;
      ob.disconnect();
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - t0)/dur);
        const k = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * k);
        if(p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, {threshold:.6});
  ob.observe(el);
});

/* ---------- draw chart paths on view ---------- */
document.querySelectorAll('#heropath, .bandpath').forEach(p => {
  const len = p.getTotalLength();
  p.style.strokeDasharray = len;
  p.style.strokeDashoffset = len;
  const ob = new IntersectionObserver(es => es.forEach(e => {
    if(!e.isIntersecting) return;
    ob.disconnect();
    p.style.transition = 'stroke-dashoffset 2.2s cubic-bezier(.6,0,.2,1)';
    requestAnimationFrame(() => { p.style.strokeDashoffset = 0; });
  }), {threshold:.25});
  ob.observe(p);
});

/* ---------- parallax ---------- */
const px = [...document.querySelectorAll('[data-parallax]')];
let ticking = false;
const runParallax = () => {
  const vh = innerHeight;
  px.forEach(el => {
    const r = el.getBoundingClientRect();
    const d = (r.top + r.height/2 - vh/2) / vh;
    el.style.transform = `translate3d(0, ${d * 110 * parseFloat(el.dataset.parallax)}px, 0)`;
  });
  ticking = false;
};
addEventListener('scroll', () => { if(!ticking){ ticking = true; requestAnimationFrame(runParallax); } }, {passive:true});
runParallax();

/* ---------- missão / visão / valores ---------- */
const MV = [
  { q:'“Queremos ser a solução e não o problema.”', h:'Missão da', s:'nossa empresa',
    p:'Somos uma empresa de contabilidade que acompanha de forma permanente e eficaz cada cliente e o seu negócio, com respostas rápidas para as dúvidas e questões do dia a dia.' },
  { q:'“O seu sucesso será o nosso sucesso.”', h:'Visão da', s:'nossa empresa',
    p:'A rentabilidade do negócio de cada cliente é o nosso foco. Queremos prestar serviços de contabilidade que sustentem um crescimento partilhado, ano após ano.' },
  { q:'“Acrescentamos valor.”', h:'Valores da', s:'nossa empresa',
    p:'Rigor, profissionalismo, honestidade, responsabilidade, transparência, cooperação e competência são os princípios que orientam a relação entre contabilista certificado e cliente.' }
];
const SQUIG = '<svg viewBox="0 0 200 12" preserveAspectRatio="none"><path d="M2 8 Q 18 1 34 8 T 66 8 T 98 8 T 130 8 T 162 8 T 194 8" fill="none" stroke="#FFD400" stroke-width="4" stroke-linecap="round"/></svg>';
const mvq = document.getElementById('mvq'), mvh = document.getElementById('mvh'), mvp = document.getElementById('mvp');
document.querySelectorAll('.mtab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mtab').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-selected','false'); });
    btn.classList.add('on'); btn.setAttribute('aria-selected','true');
    const d = MV[+btn.dataset.mv];
    [mvq,mvh,mvp].forEach(el => el.classList.remove('in'));
    setTimeout(() => {
      mvq.textContent = d.q;
      mvh.innerHTML = d.h + ' <span class="squiggle">' + d.s + SQUIG + '</span>';
      mvp.textContent = d.p;
      [mvq,mvh,mvp].forEach(el => el.classList.add('in'));
    }, 190);
  });
});

/* ---------- three.js particle globe ---------- */
(async function globe(){
  let THREE;
  try { THREE = await import('three'); } catch(e){ console.warn('three indisponivel', e); return; }
  const canvas = document.getElementById('globe');
  if(!canvas) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true}); }
  catch(e){ return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 6.1);

  const COUNT = 15000;
  const pos = new Float32Array(COUNT * 3);
  const col = new Float32Array(COUNT * 3);
  const rnd = new Float32Array(COUNT);
  const c1 = new THREE.Color('#FFD400'), c2 = new THREE.Color('#FF9E2C'), c3 = new THREE.Color('#FFF2B8');
  const R = 2.05;
  for(let i = 0; i < COUNT; i++){
    // fibonacci sphere
    const y = 1 - (i / (COUNT - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y*y));
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    const x = Math.cos(th) * r, z = Math.sin(th) * r;
    pos[i*3] = x * R; pos[i*3+1] = y * R; pos[i*3+2] = z * R;
    rnd[i] = Math.random();
    const mix = (y + 1) / 2;
    const c = mix > .72 ? c3.clone().lerp(c1, (1-mix)*2) : c1.clone().lerp(c2, 1 - mix);
    col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('arnd', new THREE.BufferAttribute(rnd, 1));

  const mat = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    uniforms:{ uTime:{value:0}, uSize:{value: 0.026}, uAmp:{value: 0.0}, uScale:{value: 500.0} },
    vertexColors:true,
    vertexShader:`
      attribute float arnd;
      uniform float uTime, uSize, uAmp, uScale;
      varying vec3 vC; varying float vA;
      void main(){
        vC = color;
        vec3 p = position;
        vec3 n = normalize(p);
        float w = sin(p.y*2.6 + uTime*0.9) * cos(p.x*2.1 - uTime*0.65) * 0.16;
        p += n * (w + uAmp * (arnd - 0.5) * 0.9);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float depth = smoothstep(-8.2, -4.0, mv.z);
        vA = 0.09 + pow(depth, 1.6) * 0.78;
        gl_PointSize = max(1.0, uSize * (0.7 + arnd*0.8) * (uScale / -mv.z));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader:`
      varying vec3 vC; varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        if(d > 0.5) discard;
        float a = smoothstep(0.5, 0.05, d) * vA;
        gl_FragColor = vec4(vC, a);
      }`
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  const resize = () => {
    const w = canvas.clientWidth || 480, h = canvas.clientHeight || 480;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    mat.uniforms.uScale.value = h / (2 * Math.tan(camera.fov * Math.PI / 360)) * Math.min(devicePixelRatio, 2);
  };
  resize(); addEventListener('resize', resize);

  let visible = true;
  new IntersectionObserver(es => es.forEach(e => visible = e.isIntersecting), {threshold:0}).observe(canvas);

  let mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); }, {passive:true});

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t0 = performance.now();
  function loop(){
    requestAnimationFrame(loop);
    if(!visible) return;
    const t = (performance.now() - t0) / 1000;
    mat.uniforms.uTime.value = t;
    mx += (tx - mx) * .05; my += (ty - my) * .05;
    if(!reduce) points.rotation.y = t * 0.16 + mx * 0.7;
    points.rotation.x = -0.18 + my * 0.45;
    mat.uniforms.uAmp.value = 0.06 + Math.sin(t * .5) * 0.05;
    renderer.render(scene, camera);
  }
  loop();
})();
