/* fx.js — moteur de cinématiques : scènes 3D, shaders, halo HDR, aberration chromatique, flou radial, ralentis, sous-titres.
   Chaque scène est une fonction du temps : update(t, post). */
import * as THREE from "three";

const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const bump = (t, c, w) => Math.exp(-Math.pow((t - c) / w, 2));
const hit = (t, c, w) => t < c ? 0 : Math.exp(-(t - c) / w);
const eOut = t => 1 - Math.pow(1 - cl(t), 3), eIn = t => Math.pow(cl(t), 3), eIO = t => { t = cl(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eBack = t => { t = cl(t); const s = 1.9; return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };
const R = (a, b) => a + Math.random() * (b - a);
const FOV = 50, CD = 1 / Math.tan(FOV / 2 * Math.PI / 180);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const GL = `
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.13));}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec3 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),o=h2(n+g);float d=length(g+o-f);if(d<a){b=a;a=d;id=h1(n+g+3.7);}else if(d<b)b=d;}return vec3(a,b,id);}
vec3 irid(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
mat3 axr(vec3 u,float a){float c=cos(a),s=sin(a),o=1.-c;return mat3(c+u.x*u.x*o,u.x*u.y*o+u.z*s,u.x*u.z*o-u.y*s,u.x*u.y*o-u.z*s,c+u.y*u.y*o,u.y*u.z*o+u.x*s,u.x*u.z*o+u.y*s,u.y*u.z*o-u.x*s,c+u.z*u.z*o);}
`;
const FSV = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const canvasTex = (w, h, draw, srgb = true) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const smat = o => new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, side: THREE.DoubleSide, ...o, fragmentShader: GL + o.fragmentShader, vertexShader: GL + o.vertexShader });
const cover = (g, im, x, y, w, h, fy = .15) => { const s = Math.max(w / im.width, h / im.height), iw = im.width * s, ih = im.height * s; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(im, x + (w - iw) / 2, y + (h - ih) * fy, iw, ih); g.restore(); };
const loadImg = src => new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; });

/* reflets de métal, dessinés une fois */
const matcap = (stops, hi = "#fff") => canvasTex(256, 256, (g, w) => { const l = g.createLinearGradient(0, 0, w * .3, w); stops.forEach((s, i) => l.addColorStop(i / (stops.length - 1), s)); g.fillStyle = l; g.fillRect(0, 0, w, w);
  const b = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, "transparent"); g.globalAlpha = a; g.fillStyle = q; g.fillRect(0, 0, w, w); g.globalAlpha = 1; };
  b(80, 60, 60, hi, 1); b(190, 170, 70, hi, .35); b(128, 250, 90, hi, .3); g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(0, 128, w, 14); });

/* chaînes 3D : des maillons instanciés qui jaillissent et se tendent */
function makeChains(lines, mat, size) {
  const step = size * 2.05, items = [];
  lines.forEach(([a, b, dl], li) => { const L = a.distanceTo(b), n = Math.ceil(L / step), dir = b.clone().sub(a).normalize(); for (let i = 0; i <= n; i++) items.push({ p: a.clone().addScaledVector(dir, i * step), dir, i, n, li, dl }); });
  const geo = new THREE.TorusGeometry(size * .78, size * .24, 10, 22); geo.scale(1.55, .82, 1);
  mat.transparent = true; const m = new THREE.InstancedMesh(geo, mat, items.length), o = new THREE.Object3D(), X = V3(1, 0, 0), q = new THREE.Quaternion(), q2 = new THREE.Quaternion();
  m.frustumCulled = false;
  m.userData.set = (t, amp = 0) => { items.forEach((it, k) => { const u = it.i / it.n, e = eOut((t - it.dl - u * .16) / .34); o.position.copy(it.p).addScaledVector(it.dir, -(1 - e) * 5);
      const sag = Math.sin(u * Math.PI) * (amp * Math.sin(t * 34 + it.li) * .05 + .03 * Math.sin(t * 2 + it.li)); o.position.y += sag; o.position.z += Math.abs(sag) * .6;
      q.setFromUnitVectors(X, it.dir); q2.setFromAxisAngle(X, (it.i % 2 ? Math.PI / 2 : 0) + .35 + .12 * Math.sin(t * 3 + it.i)); o.quaternion.copy(q).multiply(q2); o.scale.setScalar(e > 0 ? 1 : .0001); o.updateMatrix(); m.setMatrixAt(k, o.matrix); }); m.instanceMatrix.needsUpdate = true; };
  return m;
}
function makeLock(body, steel, s) {
  const G = new THREE.Group(), sh = new THREE.Shape(), w = .5, h = .42, r = .1;
  sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
  const bg = new THREE.ExtrudeGeometry(sh, { depth: .26, bevelEnabled: true, bevelSize: .05, bevelThickness: .06, bevelSegments: 4 }); bg.translate(0, 0, -.13); G.add(new THREE.Mesh(bg, body));
  const cv = new THREE.CatmullRomCurve3([V3(-.32, .35, 0), V3(-.32, .75, 0), V3(-.2, 1, 0), V3(0, 1.08, 0), V3(.2, 1, 0), V3(.32, .75, 0), V3(.32, .35, 0)]);
  const ar = new THREE.Mesh(new THREE.TubeGeometry(cv, 40, .085, 12), steel); G.add(ar); G.userData.arc = ar;
  const dk = new THREE.MeshBasicMaterial({ color: 0x050308 }); const k = new THREE.Mesh(new THREE.CircleGeometry(.1, 24), dk); k.position.set(0, .06, .2); G.add(k); const k2 = new THREE.Mesh(new THREE.PlaneGeometry(.08, .26), dk); k2.position.set(0, -.08, .2); G.add(k2);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.17, .025, 8, 40), steel); ring.position.set(0, .02, .2); G.add(ring);
  [body, steel, dk].forEach(x => x.transparent = true); G.traverse(x => x.renderOrder = x.material === dk ? 9 : x.material === body ? 7 : 6); G.scale.setScalar(s); return G;
}
/* nuage de particules GPU : départ, vitesse, naissance, durée ; frottement et gravité */
function makeSparks(n, seed, o = {}) {
  const g = new THREE.InstancedBufferGeometry(); const b = new THREE.PlaneGeometry(1, 1); g.index = b.index; g.setAttribute("position", b.attributes.position); g.setAttribute("uv", b.attributes.uv);
  const A = new Float32Array(n * 3), B = new Float32Array(n * 3), C = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const s = seed(i); A.set(s.p, i * 3); B.set(s.v, i * 3); C.set([s.b, s.l, s.s, Math.random()], i * 4); }
  g.setAttribute("aP", new THREE.InstancedBufferAttribute(A, 3)); g.setAttribute("aV", new THREE.InstancedBufferAttribute(B, 3)); g.setAttribute("aT", new THREE.InstancedBufferAttribute(C, 4)); g.instanceCount = n;
  const m = new THREE.Mesh(g, smat({ depthWrite: false, depthTest: o.depth !== false, uniforms: { uT: { value: 0 }, uG: { value: o.g ?? -.6 }, uDrag: { value: o.drag ?? 2 }, uC: { value: new THREE.Color(o.c1 ?? 0xffffff) }, uC2: { value: new THREE.Color(o.c2 ?? o.c1 ?? 0xffffff) }, uK: { value: o.k ?? 2 }, uSt: { value: o.stretch ?? 0 }, uW: { value: o.swirl ?? 0 }, uTx: { value: o.tex || null } },
    defines: o.tex ? { TEX: 1 } : {},
    vertexShader: `attribute vec3 aP,aV;attribute vec4 aT;uniform float uT,uG,uDrag,uSt,uW;varying vec2 vUv;varying float vL,vR,vB;
    void main(){vUv=uv-.5;float k=uT-aT.x;vL=k/aT.y;vR=aT.w;if(k<0.||vL>1.){gl_Position=vec4(9.);return;}
    float e=(1.-exp(-k*uDrag))/uDrag;vec3 P=aP+aV*e;P.y+=uG*k*k*.5;P.xy+=uW*vec2(sin(k*3.+aT.w*40.),cos(k*2.3+aT.w*31.))*k;
    vec4 mv=modelViewMatrix*vec4(P,1.);vec3 vel=aV*exp(-k*uDrag)+vec3(0.,uG*k,0.);vec2 d=(modelViewMatrix*vec4(vel,0.)).xy;float sp=length(d);d=sp>1e-4?d/sp:vec2(0.,1.);
    float near=smoothstep(-.15,-1.4,mv.z);vB=1.-smoothstep(-.4,-1.2,mv.z);float s=aT.z*(1.+vB*2.);vec2 q=position.xy;
    if(uSt>0.){q=vec2(q.x,q.y*(1.+sp*uSt));q=q.y*d+q.x*vec2(-d.y,d.x);}else{float a=aT.w*6.28+k*(aT.w-.5)*7.;q=rot(a)*q;}
    mv.xy+=q*s;gl_Position=mv.z>-.05?vec4(9.):projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 uC,uC2;uniform float uK;varying vec2 vUv;varying float vL,vR,vB;
    #ifdef TEX
    uniform sampler2D uTx;
    #endif
    void main(){float f=smoothstep(0.,.06,vL)*(1.-vL*vL);vec3 c=mix(uC,uC2,vR);
    #ifdef TEX
    float a=texture2D(uTx,vUv+.5).a*f*(1.-vB*.7);gl_FragColor=vec4(c*a*uK,a*.9);
    #else
    float r=length(vUv)*2.,a=exp(-r*r*4.)*smoothstep(1.,.6,r)*f;gl_FragColor=vec4(c*a*uK*(.6+.4*sin(vL*60.*vR+vR*9.)),0.);
    #endif
    }` }));
  m.frustumCulled = false; m.renderOrder = 20; return m;
}
const cardGeo = (w, h) => new THREE.PlaneGeometry(w, h, 14, 18);

/* ============================ SCÈNES ============================ */
const SCENES = {
  /* Fybilis : le givre pousse, devient transparent, se fissure, tombe en éclats puis explose en flocons au ralenti */
  fybilis(E, o) {
    const { asp, O } = E, S = new THREE.Scene(), CH = 2.2, BOOM = 3.7;
    const imgs = o.imgs.filter(Boolean);
    const art = canvasTex(1536, Math.round(1536 / Math.max(.45, asp)), (g, W, H) => { g.fillStyle = "#081526"; g.fillRect(0, 0, W, H); if (!imgs.length) return; const th = Math.max(W, H) / (asp > 1 ? 3.4 : 3.2), tw = th * .75; let k = 0, r = 0;
      for (let y = -th * .25; y < H; y += th * .8, r++) for (let x = -tw * (r % 2 ? .5 : .1); x < W; x += tw * .86) { g.save(); g.translate(x + tw / 2, y + th / 2); g.rotate(R(-.1, .1)); g.shadowColor = "#000"; g.shadowBlur = 24; g.fillStyle = "#000"; g.fillRect(-tw / 2, -th / 2, tw, th); g.shadowBlur = 0; cover(g, imgs[k++ % imgs.length], -tw / 2, -th / 2, tw, th); g.strokeStyle = "rgba(210,240,255,.8)"; g.lineWidth = 3; g.strokeRect(-tw / 2, -th / 2, tw, th); g.restore(); } });
    const ice = E.bake(1024, `varying vec2 vUv;uniform float uA;float H(vec2 p){float v=vor(p*5.).y-vor(p*5.).x;float r=1.-abs(2.*ns(p*vec2(9.,22.)*rot(.6))-1.),r2=1.-abs(2.*ns(p*vec2(26.,8.)*rot(-.5))-1.);return .62*fbm(p*3.)+.10*r*r*r+.09*r2*r2*r2+.24*smoothstep(0.,.45,v);}
      void main(){vec2 p=(vUv*2.-1.)*vec2(uA,1.);float e=.006,h=H(p);vec2 n=vec2(H(p+vec2(e,0.))-h,H(p+vec2(0.,e))-h)/e;gl_FragColor=vec4(n*.10+.5,h*.75,h1(floor(p*260.)));}`, { uA: { value: asp } });
    // éclats en étoile autour du point d'impact
    const pos = [], cen = [], rnd = [], bar = [], far = Math.hypot(asp, 1) * 2 + .2, rings = [0]; for (let r = .07; r < far; r *= 1.42) rings.push(r); rings.push(far);
    const SEC = 20, P = rings.map((r, j) => Array.from({ length: SEC }, (_, i) => { const a = (i + (j % 2) * .5 + R(-.28, .28)) / SEC * 6.2832, q = j && j < rings.length - 1 ? r * R(.86, 1.14) : r; return [O.x + Math.cos(a) * q, O.y + Math.sin(a) * q]; }));
    const tri = (a, b, c) => { const cx = (a[0] + b[0] + c[0]) / 3, cy = (a[1] + b[1] + c[1]) / 3, q = [Math.random(), Math.random(), Math.random()]; if (Math.abs(cx) > asp + .9 || Math.abs(cy) > 1.9) return; [a, b, c].forEach((p, i) => { pos.push(p[0], p[1], 0); cen.push(cx, cy); rnd.push(...q); bar.push(i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0); }); };
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < SEC; i++) { const n = (i + 1) % SEC, a = P[j][i], b = P[j][n], c = P[j + 1][i], d = P[j + 1][n]; if (j) tri(a, b, j % 2 ? d : c); if (j % 2) tri(a, c, d); else { tri(c, d, b); } if (!j) tri([O.x, O.y], c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("aC", new THREE.Float32BufferAttribute(cen, 2)); g.setAttribute("aR", new THREE.Float32BufferAttribute(rnd, 3)); g.setAttribute("aB", new THREE.Float32BufferAttribute(bar, 3));
    const U = { uT: { value: 0 }, uB: { value: 0 }, uO: { value: O }, uA: { value: asp }, uIce: { value: ice }, uArt: { value: art }, uCr: { value: 0 } };
    const vs = `attribute vec2 aC;attribute vec3 aR,aB;uniform float uT,uB;uniform vec2 uO;varying vec2 vP;varying vec3 vB,vN,vV;varying float vK,vR2;
      void main(){vP=position.xy;vB=aB;vR2=aR.y;vec2 dv=aC-uO;float d=length(dv);vec2 dir=d>1e-3?dv/d:vec2(1.,0.);float k=max(0.,uB-d*.05-aR.x*.03);vec3 ax=normalize(aR-.5+vec3(.01));vec3 l=vec3(position.xy-aC,0.);vec3 c=vec3(aC,0.);float an=0.;
      #ifdef ICE
      if(aR.y<.5){float q=max(0.,uT-${CH.toFixed(2)}-aR.z*1.25-d*.12);an+=q*(2.+aR.x*4.);c.z+=q*.55-q*q*.1;c.xy+=dir*q*.12;c.y+=.35*q-1.7*q*q;}
      #endif
      float e=1.-exp(-k*1.6);c.xy+=dir*e*(1.+aR.x*2.4);c.z+=e*(aR.z*3.2-.5);c.y-=k*k*.35;an+=e*(3.+aR.y*9.);mat3 m=axr(ax,an);l=m*l;vN=m*vec3(0.,0.,1.);vK=k;
      #ifdef ICE
      c.z+=.012;
      #endif
      vec4 mv=modelViewMatrix*vec4(c+l,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
    const mk = (ICE) => { const m = new THREE.Mesh(g, smat({ uniforms: U, defines: ICE ? { ICE: 1 } : {}, vertexShader: vs, fragmentShader: `uniform float uT,uA,uCr;uniform vec2 uO;uniform sampler2D uIce,uArt;varying vec2 vP;varying vec3 vB,vN,vV;varying float vK,vR2;
      vec3 env(vec3 r){float y=r.y*.5+.5;vec3 c=mix(vec3(.02,.06,.16),vec3(.35,.7,1.),pow(y,2.));c+=vec3(1.)*pow(max(0.,dot(r,normalize(vec3(-.5,.6,.65)))),24.)*2.;c+=vec3(.5,.7,1.)*pow(max(0.,dot(r,normalize(vec3(.7,-.2,.6)))),12.)*.7;return c;}
      void main(){vec2 u=vec2(vP.x/uA,vP.y)*.5+.5;vec4 h=texture2D(uIce,u);vec2 n=(h.xy-.5)*10.;float d=length(vP-uO);float mb=min(vB.x,min(vB.y,vB.z)),ed=1.-smoothstep(0.,fwidth(mb)*1.6+.004,mb);
      float fl=1.-smoothstep(1.2,2.6,vK);
      #ifdef ICE
      float fr=pow(max(0.,uT),1.55)*1.5-d-(1.-h.z)*1.15-.35*abs(sin(atan(vP.y-uO.y,vP.x-uO.x)*7.+h.z*3.))+.45;if(fr<0.)discard;float clear=smoothstep(.35,1.5,fr);
      vec3 N=normalize(vec3(n*mix(.8,.13,clear),1.));N=normalize(N+(vN-vec3(0.,0.,1.)));vec3 r=reflect(-vV,N);float F=pow(1.-max(0.,dot(N,vV)),3.);
      vec2 rf=u+n*mix(.012,.0055,clear);vec3 a=vec3(texture2D(uArt,rf+vec2(.004,0.)).r,texture2D(uArt,rf).g,texture2D(uArt,rf-vec2(.004,0.)).b);
      vec3 frost=mix(vec3(.10,.24,.44),vec3(.78,.92,1.),pow(h.z,1.6))+h.z*.25;vec3 c=mix(frost,a*vec3(.50,.74,1.)*.85+vec3(.012,.04,.10)+vec3(.35,.6,.9)*pow(h.z,3.)*.35,clear*.93);c+=env(r)*(mix(.16,.09,clear)+F*1.2);c+=step(.993,h.w)*pow(max(0.,sin(uT*4.+h.w*900.)),8.)*2.5;
      c+=vec3(.45,.8,1.)*exp(-fr*13.)*2.2;
      float cr=uCr-d;if(cr>0.)c+=ed*vec3(.75,.95,1.)*(.32+2.2*exp(-cr*5.))*smoothstep(0.,.22,d+.03);
      float al=smoothstep(0.,.05,fr);
      #else
      if(uT<1.9)discard;vec3 c=texture2D(uArt,u).rgb;vec3 N=vN;vec3 r=reflect(-vV,N);c=c*(.55+.6*max(0.,dot(N,normalize(vec3(-.3,.5,.8)))))+env(r)*.12*step(.001,vK)+ed*vec3(.6,.9,1.)*(.15+step(.001,vK)*.8);float al=1.;
      #endif
      gl_FragColor=vec4(c,1.)*al*fl;}` })); m.frustumCulled = false; m.renderOrder = ICE ? 3 : 2; S.add(m); return m; };
    mk(false); mk(true);
    const flake = canvasTex(96, 96, (x, w) => { x.translate(w / 2, w / 2); x.strokeStyle = "#fff"; x.lineWidth = 4; x.lineCap = "round"; for (let k = 0; k < 6; k++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -42); [14, 24, 33].forEach((y, i) => { const l = 12 - i * 2.5; x.moveTo(0, -y); x.lineTo(-l, -y - l * .8); x.moveTo(0, -y); x.lineTo(l, -y - l * .8); }); x.stroke(); } }, false);
    const seed = (big) => () => { const a = R(0, 6.28), d = Math.pow(Math.random(), .6) * Math.hypot(asp, 1), v = R(.6, 3.2); const p = [O.x + Math.cos(a) * d, O.y + Math.sin(a) * d, R(-.1, .1)]; return { p, v: [Math.cos(a) * v, Math.sin(a) * v + .5, R(-1, 3.4)], b: d * .1 + R(0, .15), l: R(1.3, 2.6), s: big ? R(.05, .15) : R(.012, .04) }; };
    const sn = makeSparks(360, seed(true), { tex: flake, c1: 0xffffff, c2: 0xaee2ff, k: 1.3, g: -.5, drag: 1.7, swirl: .05 }), du = makeSparks(700, seed(false), { c1: 0xffffff, c2: 0x6fd0ff, k: 3, g: -.4, drag: 1.5 }); S.add(sn, du);
    // le ralenti : l'explosion démarre fort, le temps se fige presque, puis tout repart
    const slow = k => k <= 0 ? 0 : k < .1 ? k * 1.5 : k < 1.05 ? .15 + (k - .1) * .2 : .34 + (k - 1.05) * 1.5;
    return { S, dur: 6.3, caps: [[.9, 3.5, "Le givre se souvient de chaque visage."]],
      cues: [[0, s => s.ice(0, 1.2)], [.2, s => s.whoosh(0, 1.6, .5)], [1.95, s => s.crack()], [CH, s => s.tinks(0, 1.4, 22)], [BOOM - .35, s => s.whoosh(0, .35, .8)], [BOOM, s => { s.shatter(0); s.thud(0, 1.3); }], [BOOM + 1, s => { s.whoosh(0, 1.1, .6); s.chime(.1, 1318.5); }]],
      update(t, p, cam) { const k = slow(t - BOOM); U.uT.value = t; U.uB.value = k; U.uCr.value = t < 1.95 ? 0 : (t - 1.95) * 3.4; sn.material.uniforms.uT.value = du.material.uniforms.uT.value = t < BOOM ? -1 : k * 1.9;
        const push = sm(.3, BOOM, t) * .16; cam.position.set(O.x * push * .8 + Math.sin(t * .7) * .012, O.y * push * .8, CD - push - .18 * hit(t, BOOM, .5));
        const j = hit(t, 1.95, .12) * .02 + hit(t, BOOM, .2) * .06; cam.position.x += Math.sin(t * 91) * j; cam.position.y += Math.cos(t * 77) * j; cam.rotation.z = Math.sin(t * .5) * .01 + hit(t, BOOM, .5) * .03;
        p.ca = .0015 + .012 * hit(t, 1.95, .15) + .045 * hit(t, BOOM, .3); p.rb = .32 * hit(t, BOOM, .16) + .1 * bump(t, BOOM - .08, .12); p.flash = .75 * hit(t, BOOM, .09); p.fc = [.85, .96, 1]; p.bloom = .75; p.vig = .35 * (1 - sm(BOOM, BOOM + .2, t)); p.c = O; } };
  },

  /* DCU : un parchemin gravé des 13 mondes, qui brûle de bas en haut, se recourbe et s'envole en cendres */
  dcu(E, o) {
    const { asp } = E, S = new THREE.Scene(), W = asp * 1.14, H = 1.14;
    const sig = canvasTex(1024, 1024, (g, w) => { g.translate(w / 2, w / 2); g.strokeStyle = g.fillStyle = "#fff"; const c = (x, y, r, l, f) => { g.lineWidth = l; g.beginPath(); g.arc(x, y, r, 0, 7); f ? g.fill() : g.stroke(); };
      c(0, 0, 480, 5); c(0, 0, 462, 2); c(0, 0, 250, 3); c(0, 0, 90, 5); c(0, 0, 74, 2); for (let i = 0; i < 72; i++) { const a = i / 72 * 6.2832, r = i % 6 ? 446 : 428; g.lineWidth = i % 6 ? 2 : 5; g.beginPath(); g.moveTo(Math.cos(a) * r, Math.sin(a) * r); g.lineTo(Math.cos(a) * 460, Math.sin(a) * 460); g.stroke(); }
      const Q = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.2832 - 1.5708; return [Math.cos(a) * 350, Math.sin(a) * 350, a]; }); g.lineWidth = 1.6; Q.forEach((a, i) => [5, 4].forEach(s => { const b = Q[(i + s) % 12]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }));
      Q.forEach(([x, y, a], i) => { g.globalCompositeOperation = "destination-out"; c(x, y, 56, 1, true); g.globalCompositeOperation = "source-over"; c(x, y, 54, 4); c(x, y, 42, 1.5); g.save(); g.translate(x, y); g.rotate(a); g.lineWidth = 4; const n = 3 + i % 5; g.beginPath(); for (let k = 0; k <= n; k++) { const q = k / n * 6.2832 * (n > 4 ? 2 : 1); g.lineTo(Math.cos(q) * 30, Math.sin(q) * 30); } g.stroke(); g.restore(); c(x, y, 7, 1, true); });
      g.globalCompositeOperation = "destination-out"; c(0, 0, 70, 1, true); g.globalCompositeOperation = "source-over"; g.beginPath(); [[-44, 30], [-52, -26], [-22, -2], [0, -46], [22, -2], [52, -26], [44, 30]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.fillRect(-44, 38, 88, 9); }, false);
    const U = { uT: { value: 0 }, uF: { value: -2 }, uA: { value: asp }, uS: { value: sig }, uP: { value: 0 } };
    const line = `uniform float uT,uF,uA;float edge(vec2 p){return p.y-uF-(fbm(p*vec2(1.7,1.1)+3.)-.5)*.9-(fbm(p*7.+uT*.05)-.5)*.2;}`;
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, H * 2, 60, 90), smat({ uniforms: U, vertexShader: line + `varying vec2 vP;varying vec3 vN;float Z(vec2 p){float e=edge(p);float c=exp(-max(e,0.)*4.5);return c*.34+.03*sin(p.x*3.+p.y*2.+uT*1.3)*(1.+c*2.);}void main(){vP=position.xy;vec3 q=position;float z=Z(q.xy),e=.03;vN=normalize(vec3(-(Z(q.xy+vec2(e,0.))-z)/e,-(Z(q.xy+vec2(0.,e))-z)/e,1.));q.z+=z;q.y+=z*.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`,
      fragmentShader: line + `uniform sampler2D uS;uniform float uP;varying vec2 vP;varying vec3 vN;void main(){float e=edge(vP);if(e<0.)discard;vec3 L=normalize(vec3(.1,-.7,.7));float df=max(0.,dot(vN,L));
        float f=fbm(vP*5.),gr=ns(vP*vec2(240.,40.))*.5+ns(vP*vec2(50.,260.))*.5;vec3 c=mix(vec3(.040,.004,.005),vec3(.105,.016,.012),f)*(.7+.5*gr);c*=.6+.6*df;c*=1.-.55*smoothstep(.5,1.5,length(vP/vec2(uA,1.)));
        float s=texture2D(uS,vP*rot(uT*.05)*.55+.5).a;float heat=exp(-e*2.4);c=mix(c,vec3(.55,.31,.10)*(.35+.9*df),s*.75*uP);c+=s*uP*vec3(3.4,1.05,.18)*(heat*1.5+.10+.1*sin(uT*3.));
        float ch=exp(-e*9.);c=mix(c,vec3(.006,.004,.004),smoothstep(.12,.75,ch));float v=1.-abs(2.*fbm(vP*11.+vec2(0.,uT*.15))-1.);c+=vec3(3.6,.7,.08)*pow(v,9.)*smoothstep(.05,.6,ch)*(1.2+sin(uT*9.+f*30.)*.5);
        c+=vec3(1.5,.35,.05)*heat*.35;c+=vec3(9.,3.4,.7)*exp(-e*70.);gl_FragColor=vec4(c,1.);}` }));
    paper.frustumCulled = false; S.add(paper);
    const fire = new THREE.Mesh(new THREE.PlaneGeometry(W * 2, H * 2.6), smat({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,.12,1.);}`,
      fragmentShader: line + `varying vec2 vP;void main(){float e=edge(vP);vec2 q=vP*vec2(3.2,1.5)-vec2(0.,uT*2.3);q.x+=.35*sin(vP.y*5.+uT*3.);float n=fbm(q+fbm(q*1.7-uT)*.9);float h=(e+.05)/(.12+.62*pow(ns(vec2(vP.x*2.3,uT*.9)),1.4));float f=n*1.35-h;f*=smoothstep(-.09,.02,e);f=clamp(f*1.9,0.,1.);
        vec3 c=vec3(5.,1.15,.12)*f*f+vec3(5.,3.6,1.2)*pow(f,5.);float sm=smoothstep(.25,.8,fbm(q*.6+7.))*exp(-abs(e-.55)*2.6)*.35;gl_FragColor=vec4(c+vec3(.05,.03,.03)*sm,clamp(f*.7+sm,0.,1.));}` })); fire.renderOrder = 10; S.add(fire);
    const F = t => -1.75 + 3.3 * cl((t - .45) / 3.7);
    const seedE = (s0, s1) => () => { const b = R(.6, 4.1), x = R(-asp, asp) * 1.05; return { p: [x, F(b) + R(-.2, .3), R(0, .5)], v: [R(-.5, .5), R(.7, 2.6), R(-.3, 1.7)], b, l: R(.8, 2.4), s: R(s0, s1) }; };
    const em = makeSparks(900, seedE(.008, .026), { c1: 0xffb04a, c2: 0xff4a12, k: 7, g: .35, drag: 1.1, swirl: .16, stretch: .5, depth: false });
    const ashT = canvasTex(64, 64, (x) => { x.fillStyle = "#fff"; x.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, r = R(12, 28); x.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } x.fill(); }, false);
    const ash = makeSparks(160, seedE(.02, .07), { tex: ashT, c1: 0x0b0706, c2: 0x3a1408, k: 1, g: .1, drag: .9, swirl: .25, depth: false }); S.add(ash, em);
    return { S, dur: 5.3, caps: [[.7, 3.5, "Treize mondes. Un seul trône."]],
      cues: [[0, s => s.thud(0, .8)], [.45, s => s.fire(0, 3.2, 1.1)], [.5, s => s.whoosh(0, 1.4, .6)], [3, s => s.whoosh(0, 1, .9)]],
      update(t, p, cam) { U.uT.value = t; U.uF.value = F(t); U.uP.value = sm(.1, .7, t); em.material.uniforms.uT.value = ash.material.uniforms.uT.value = t; const a = sm(0, .28, t); E.fade = a;
        cam.position.set(Math.sin(t * .8) * .05, mix(-.1, .08, t / 5), CD + .06 - sm(0, 3.6, t) * .2); cam.lookAt(0, mix(-.06, .03, t / 5), 0); cam.rotation.z = Math.sin(t * .6) * .015;
        const b = bump(t, 2, 1.3); cam.position.x += Math.sin(t * 47) * .003 * b; p.ca = .002 + .006 * b; p.heat = .006 * b; p.bloom = .62; p.vig = .5 * (1 - sm(3, 4, t)); p.c = { x: 0, y: cl(F(t), -1, 1) }; } };
  },

  /* Personnages : un ouragan de cartes souples, plaquées contre l'écran, puis balayées par une bourrasque */
  persos(E, o) {
    const { asp } = E, S = new THREE.Scene(), imgs = o.imgs.filter(Boolean), N0 = Math.max(1, imgs.length), cols = 6, rows = Math.max(1, Math.ceil(N0 / cols)), tw = 256, th = 341;
    const atlas = canvasTex(cols * tw, rows * th, g => imgs.forEach((im, i) => cover(g, im, (i % cols) * tw, Math.floor(i / cols) * th, tw, th))); const back = canvasTex(256, 341, g => { g.fillStyle = "#300"; g.fillRect(0, 0, 256, 341); if (o.back) g.drawImage(o.back, 0, 0, 256, 341); });
    const h = asp > 1 ? .82 : .7, w = h * .75, spots = []; const nx = Math.ceil(asp * 2 / (w * .66)) + 1, ny = Math.ceil(2 / (h * .62)) + 1;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) spots.push([(i + .5) / nx * 2 * asp - asp + R(-.12, .12), (j + .5) / ny * 2 - 1 + R(-.1, .1)]); spots.sort(() => Math.random() - .5);
    const n = spots.length, IN = 1.9, land = k => .75 + IN * Math.pow(k / n, .8), SW = 3.35, dir = Math.random() < .5 ? 1 : -1;
    const g = new THREE.InstancedBufferGeometry(), b = cardGeo(w, h); g.index = b.index; g.setAttribute("position", b.attributes.position); g.setAttribute("uv", b.attributes.uv);
    const A = new Float32Array(n * 4), B = new Float32Array(n * 4), C = new Float32Array(n * 2); spots.forEach(([x, y], k) => { A.set([x, y, .004 * k, R(-.45, .45)], k * 4); B.set([Math.random(), Math.random(), Math.random(), land(k)], k * 4); const m = k % N0; C.set([m % cols, rows - 1 - Math.floor(m / cols)], k * 2); });
    g.setAttribute("aP", new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute("aR", new THREE.InstancedBufferAttribute(B, 4)); g.setAttribute("aU", new THREE.InstancedBufferAttribute(C, 2)); g.instanceCount = n;
    const U = { uT: { value: 0 }, uW: { value: 9 }, uD: { value: dir }, uA: { value: asp }, uAt: { value: atlas }, uBk: { value: back }, uG: { value: new THREE.Vector2(cols, rows) }, uSz: { value: new THREE.Vector2(w, h) } };
    const vs = sh => `attribute vec4 aP,aR;attribute vec2 aU;uniform float uT,uD,uA;uniform vec2 uSz;varying vec2 vUv,vU;varying vec3 vN,vV;varying float vA,vH;
      void main(){vUv=uv;vU=aU;float k=clamp((uT-aR.w+.75)/.75,0.,1.);float q=1.-k;float imp=uT>aR.w?exp(-(uT-aR.w)*9.)*sin((uT-aR.w)*38.):0.;
      vec3 l=vec3(position.xy${sh ? "*1.16" : ""},0.);float bd=q*.9*(aR.x>.5?1.:-1.)+imp*.35;l.z+=bd*(l.x*l.x/(uSz.x*uSz.x)-.12)*uSz.x*1.4+imp*.12*l.y;vec3 nn=normalize(vec3(-bd*2.8*l.x/uSz.x,0.,1.));
      float an=aP.w+q*q*(aR.y-.5)*16.;float ph=q*(aR.z*7.+3.)*(aR.x>.5?1.:-1.);
      vec3 c=vec3(aP.xy,aP.z);float a0=aR.x*6.28+q*3.2;c+=vec3(cos(a0)*2.6,sin(a0)*1.7,-9.*q)*q*(1.+aR.y);
      float sx=(uD>0.?aP.x+uA:uA-aP.x)/(2.*uA);float s=max(0.,uT-${SW.toFixed(2)}-sx*.42-aR.x*.12);float s2=s*s;c.x+=uD*s2*9.;c.y+=sin(s*5.+aR.y*6.)*s*.7;c.z+=s*(.5+aR.z*1.5)*exp(-s);ph+=uD*s*(3.+aR.z*6.);an+=-uD*s*(1.+aR.y*3.);l.z-=min(s*3.,1.)*uD*l.x*l.x*1.6/uSz.x;
      mat3 m=axr(vec3(0.,0.,1.),an)*axr(normalize(vec3(aR.y-.5,1.,aR.z*.3)),ph);l=m*l;vN=m*nn;vA=smoothstep(0.,.2,k)*(1.-smoothstep(.9,1.4,s));vH=clamp(q*2.+s*2.,0.,1.);
      ${sh ? "c.z-=.003;c.xy+=vec2(.012,-.02)*(1.+vH*4.);" : ""}
      vec4 mv=modelViewMatrix*vec4(c+l,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
    const sdf = `float bx(vec2 u,vec2 s,float r){vec2 q=abs((u-.5)*s)-s*.5+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}`;
    const shd = new THREE.Mesh(g, smat({ uniforms: U, depthWrite: false, vertexShader: vs(true), fragmentShader: sdf + `uniform vec2 uSz;varying vec2 vUv,vU;varying vec3 vN,vV;varying float vA,vH;void main(){float d=bx(vUv,uSz*1.16,.05);float a=smoothstep(.005,-.09,d)*.6*vA*(1.-vH);gl_FragColor=vec4(0.,0.,0.,a);}` }));
    const card = new THREE.Mesh(g, smat({ uniforms: U, vertexShader: vs(false), fragmentShader: sdf + `uniform vec2 uSz,uG;uniform float uT;uniform sampler2D uAt,uBk;varying vec2 vUv,vU;varying vec3 vN,vV;varying float vA,vH;
      void main(){float d=bx(vUv,uSz,.035);float a=1.-smoothstep(-.003,.002,d);if(a*vA<.02)discard;bool f=gl_FrontFacing;vec3 N=normalize(f?vN:-vN);vec2 u=f?vUv:vec2(1.-vUv.x,vUv.y);vec3 c=f?texture2D(uAt,(vU+clamp(u,.004,.996))/uG).rgb:texture2D(uBk,u).rgb;
      vec3 r=reflect(-vV,N);float sp=pow(max(0.,dot(r,normalize(vec3(-.35,.55,.75)))),22.);float F=pow(1.-max(0.,dot(N,vV)),2.);c*=.35+.75*max(0.,dot(N,normalize(vec3(-.2,.4,.9))));vec3 ho=irid(dot(r.xy,vec2(1.3,.9))+u.x*.6+u.y*.4+uT*.06);float lum=dot(c,vec3(.33));c+=ho*(.05+F*.7)*(.25+lum);c+=sp*1.1;
      float br=smoothstep(-.014,-.010,d);c=mix(c,vec3(1.,.82,.5)*(.55+1.2*sp+.35*ho),br);gl_FragColor=vec4(c,1.)*a*vA;}` }));
    shd.frustumCulled = card.frustumCulled = false; shd.renderOrder = 1; card.renderOrder = 2;
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), smat({ depthTest: false, depthWrite: false, uniforms: { uT: U.uT, uA: U.uA, uO: { value: 0 } }, vertexShader: FSV, fragmentShader: `uniform float uT,uA,uO;varying vec2 vUv;void main(){vec2 p=(vUv*2.-1.)*vec2(uA,1.);float a=atan(p.y,p.x),r=length(p);vec2 q=vec2(a*1.2+uT*.5+1.4/(r+.3),1.6/(r+.25)+uT*1.6);float n=fbm(vec2(cos(a+uT*.4),sin(a+uT*.4))*2.+q.y);vec3 c=mix(vec3(.012,.006,.03),vec3(.32,.13,.5),n*n*exp(-r*.7));c+=vec3(.95,.62,.2)*pow(n,5.)*1.5*exp(-r*1.5);gl_FragColor=vec4(c,1.)*uO;}` })); sky.frustumCulled = false; sky.renderOrder = 0;
    S.add(sky, shd, card);
    const au = makeSparks(420, () => { const a = R(0, 6.28), r = R(.2, 3); const b2 = R(0, 4); return { p: [Math.cos(a) * r, Math.sin(a) * r, R(-3, 0)], v: b2 > 3 ? [dir * R(4, 9), R(-.5, .5), R(0, 1)] : [R(-.4, .4), R(-.4, .4), R(1.5, 4)], b: b2, l: R(.7, 1.8), s: R(.008, .03) }; }, { c1: 0xffd98a, c2: 0xd9a0ff, k: 4, g: 0, drag: .6, stretch: .35, depth: false }); S.add(au);
    const cues = [[0, s => s.whoosh(0, 1.2, .7)], [SW - .3, s => s.whoosh(0, 1.1, 1.2)], [SW, s => s.riffle(0, 18, .025, .8)]]; spots.forEach((_, k) => { if (k % 2 === 0) cues.push([land(k), s => s.slap(0)]); });
    return { S, dur: 4.7, cues, caps: [[.5, 2.9, "Chacun porte une histoire. Laquelle ouvriras-tu ?"]],
      update(t, p, cam) { U.uT.value = au.material.uniforms.uT.value = t; sky.material.uniforms.uO.value = sm(0, .3, t) * (1 - sm(SW + .05, SW + .55, t));
        let j = 0; for (let k = 0; k < n; k += 2) j += hit(t, land(k), .05); j = Math.min(1.6, j) * .008; cam.position.set(Math.sin(t * 83) * j, Math.cos(t * 71) * j, CD - .1 * sm(.6, 3.2, t) + .25 * sm(SW - .35, SW, t)); cam.rotation.z = mix(-.09, .02, eOut(t / 2.6)) - dir * .05 * sm(SW, SW + .8, t);
        p.ca = .003 + j * .7 + .012 * bump(t, SW + .45, .3); p.rb = .22 * (1 - sm(.2, .9, t)); p.db = dir * .07 * bump(t, SW + .5, .28); p.bloom = .55; p.vig = .5 * (1 - sm(SW, SW + .5, t)); } };
  },

  /* Mods : un mur de blocs en vrai 3D, éclairé à la torche ; il se fissure, saute bloc par bloc jusqu'à l'explosion */
  mods(E, o) {
    const { asp, O } = E, S = new THREE.Scene(), px = 16, T = 8, TNT = 2.75;
    const c1 = (r, g, b, v) => { const k = 1 + R(-v, v); return `rgb(${r * k | 0},${g * k | 0},${b * k | 0})`; };
    const at = canvasTex(px * T, px * 2, g => { const tile = (i, j, f) => { for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { g.fillStyle = f(x, y); g.fillRect(i * 16 + x, j * 16 + y, 1, 1); } }; const st = () => c1(120, 120, 124, .15);
      const ore = c => (x, y) => { const P = [[4, 4], [11, 6], [6, 11], [12, 12], [9, 2]]; for (const [a, b] of P) if (Math.abs(x - a) + Math.abs(y - b) < 2) return c1(...c, .15); return st(); };
      tile(0, 0, st); tile(1, 0, () => c1(134, 96, 67, .2)); tile(2, 0, (x, y) => ((x + (y >> 2) * 5) % 8 === 0 || y % 4 === 0) ? c1(70, 70, 74, .1) : c1(135, 135, 140, .14)); tile(3, 0, (x, y) => y < 3 + (x * 7 % 3 ? 0 : 1) ? c1(93, 160, 58, .15) : c1(134, 96, 67, .2)); tile(4, 0, ore([90, 236, 245])); tile(5, 0, ore([255, 215, 60])); tile(6, 0, ore([255, 40, 30])); tile(7, 0, ore([40, 230, 100])); }); at.magFilter = THREE.NearestFilter; at.minFilter = THREE.NearestFilter; at.generateMipmaps = false;
    const ord = []; { const seen = new Set(), pts = [[8, 8]]; while (ord.length < 90) { const [x, y] = pts[Math.floor(Math.pow(Math.random(), .5) * pts.length)], d = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]][Math.floor(R(0, 8))], a = x + d[0], b = y + d[1]; if (a < 0 || b < 0 || a > 15 || b > 15 || seen.has(a + b * 16)) { if (Math.random() < .02) pts.push([Math.floor(R(2, 14)), Math.floor(R(2, 14))]); continue; } seen.add(a + b * 16); ord.push([a, b]); pts.push([a, b]); } }
    const ck = canvasTex(160, 16, g => { g.fillStyle = "#fff"; for (let s = 0; s < 10; s++) ord.slice(0, 9 * (s + 1)).forEach(([x, y]) => g.fillRect(s * 16 + x, y, 1, 1)); }, false); ck.magFilter = THREE.NearestFilter; ck.minFilter = THREE.NearestFilter; ck.generateMipmaps = false;
    const s = asp > 1 ? .29 : .26, nx = Math.ceil((asp + .5) / s) * 2 + 1, ny = Math.ceil(1.4 / s) * 2 + 1, L = []; const far = Math.hypot(asp, 1);
    for (let l = 1; l >= 0; l--) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i - (nx - 1) / 2) * s, y = (j - (ny - 1) / 2) * s, d = Math.hypot(x - O.x, y - O.y), top = j / ny; const r = Math.random();
      L.push({ x, y, z: -l * s - s / 2, d, t: l ? (r < .3 ? 4 + Math.floor(R(0, 4)) : 0) : top > .82 ? (Math.random() < .5 ? 3 : 1) : r < .12 ? 4 + Math.floor(R(0, 4)) : r < .32 ? 2 : r < .42 ? 1 : 0, b: l ? 99 : 1.05 + d / far * 1.5 + R(0, .55) }); }
    const n = L.length, g = new THREE.InstancedBufferGeometry(), bx = new THREE.BoxGeometry(s, s, s); g.index = bx.index; ["position", "normal", "uv"].forEach(k => g.setAttribute(k, bx.attributes[k]));
    const A = new Float32Array(n * 4), B = new Float32Array(n * 4); L.forEach((q, i) => { A.set([q.x, q.y, q.z, q.t], i * 4); B.set([Math.random(), Math.random(), Math.random(), q.b], i * 4); }); g.setAttribute("aP", new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute("aR", new THREE.InstancedBufferAttribute(B, 4)); g.instanceCount = n;
    const U = { uT: { value: 0 }, uO: { value: O }, uAt: { value: at }, uCk: { value: ck }, uL: { value: V3() }, uBoom: { value: 0 } };
    const m = new THREE.Mesh(g, smat({ uniforms: U, side: THREE.FrontSide, transparent: false, vertexShader: `attribute vec4 aP,aR;uniform float uT,uBoom;uniform vec2 uO;varying vec2 vUv;varying vec3 vN,vW;varying float vT,vC,vS;void main(){vUv=uv;vT=aP.w;vec3 l=position,nn=normal,c=aP.xyz;float d=length(c.xy-uO);float fin=clamp((uT-.02-d*.16-aR.x*.12)/.34,0.,1.);float e=1.-pow(1.-fin,3.);c.z+=(1.-e)*-5.;c.xy+=(aR.xy-.5)*(1.-e)*2.;float k=max(0.,uT-aR.w);vC=clamp((uT-aR.w+.5)/.5,0.,1.);vS=0.;
      float b=max(0.,uBoom-d*.05);vec2 dv=c.xy-uO;vec2 dir=normalize(dv+1e-4);float sc=1.;vec3 ax=normalize(aR.xyz-.5);float an=(1.-e)*5.;
      if(k>0.){k=min(k,3.);sc=mix(1.,.34,smoothstep(0.,.12,k));c+=vec3((aR.x-.5)*1.5,1.1+aR.y*.9,1.+aR.z)*k*.8;c.y-=2.6*k*k;an+=k*5.;ax=normalize(vec3(.2,1.,.1));vC=0.;}
      else{vS=sin(uT*70.+aR.x*9.)*.004*vC*step(.01,vC);c.xy+=vS;}
      if(b>0.){float q=1.-exp(-b*2.2);c.xy+=dir*q*(1.6+aR.x*3.);c.z+=q*(1.+aR.y*4.);c.y-=b*b*.8;an+=q*(4.+aR.z*9.);sc*=1.-smoothstep(.7,1.5,b);}
      mat3 M=axr(ax,an);l=M*l*sc;nn=M*nn;vN=nn;vec3 w=c+l;vW=w;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}`,
      fragmentShader: `uniform sampler2D uAt,uCk;uniform vec3 uL;uniform float uT;varying vec2 vUv;varying vec3 vN,vW;varying float vT,vC,vS;void main(){vec2 u=clamp(vUv,.002,.998);vec3 c=texture2D(uAt,vec2((floor(vT+.5)+u.x)/8.,.5+u.y*.5)).rgb;vec3 a=c;vec3 dl=uL-vW;float d=length(dl);vec3 N=normalize(vN);
        vec2 px=(floor(u*16.)+.5)/16.;float ao=smoothstep(0.,.16,min(px.x,min(px.y,min(1.-px.x,1.-px.y))));c*=.55+.45*ao;float lum=max(0.,dot(N,dl/d))*1.7/(1.+d*d*1.3)*(1.+.1*sin(uT*23.)+.07*sin(uT*37.));vec3 q=c*(vec3(.10,.12,.2)+vec3(3.1,1.75,.8)*lum+vec3(.3,.36,.5)*max(0.,dot(N,normalize(vec3(-.4,.8,.5)))));
        if(vT>3.5){float g=max(max(a.r,a.g),a.b)-min(min(a.r,a.g),a.b);q+=a*smoothstep(.12,.5,g)*(1.6+.7*sin(uT*3.+vW.x*4.));}
        if(vC>0.){float st=floor(min(.999,vC)*10.);q*=1.-.8*texture2D(uCk,vec2((st+u.x)/10.,u.y)).a;}gl_FragColor=vec4(q,1.);}` })); m.frustumCulled = false; S.add(m);
    const debris = makeSparks(900, () => { const q = L[Math.floor(R(n / 2, n))], late = Math.random() < .5; return { p: [q.x + R(-.1, .1), q.y + R(-.1, .1), .02], v: late ? [(q.x - O.x) * R(1, 4), (q.y - O.y) * R(1, 4) + 1, R(.5, 5)] : [R(-1, 1), R(.3, 1.8), R(.3, 1.6)], b: late ? TNT + q.d * .05 : q.b, l: R(.5, 1.2), s: R(.015, .04) }; }, { tex: canvasTex(4, 4, x => { x.fillStyle = "#fff"; x.fillRect(0, 0, 4, 4); }, false), c1: 0x8a8a90, c2: 0x7a5230, k: 1, g: -4, drag: 1 }); S.add(debris);
    const emb = makeSparks(300, () => { const a = R(0, 6.28), v = R(1, 7); return { p: [O.x, O.y, .1], v: [Math.cos(a) * v, Math.sin(a) * v + .5, R(0, 4)], b: TNT + R(0, .1), l: R(.4, 1.3), s: R(.01, .035) }; }, { c1: 0xffe08a, c2: 0xff7a1a, k: 6, g: -1.5, drag: 1.8, stretch: .3 }); S.add(emb);
    return { S, dur: 4.6, caps: [[.6, 2.6, "Bloc après bloc, un autre monde s'ouvre."]], cues: [[0, q => q.thud(0, .9)], [.15, q => q.dig(0, 2.4)], [1.15, q => q.pop()], [1.5, q => q.pop()], [1.75, q => q.pop()], [1.95, q => q.pop()], [2.1, q => q.pop()], [2.25, q => q.pop()], [2.4, q => q.pop()], [TNT - .55, q => q.fire(0, .6, .5)], [TNT, q => { q.thud(0, 1.6); q.shatter(.02); q.whoosh(0, 1.2, 1); }]],
      update(t, p, cam) { const b = t - TNT; U.uT.value = debris.material.uniforms.uT.value = emb.material.uniforms.uT.value = t; U.uBoom.value = b < 0 ? 0 : b < .1 ? b * 1.3 : b < .75 ? .13 + (b - .1) * .28 : .312 + (b - .75) * 1.7;
        U.uL.value.set(O.x + Math.sin(t * 1.7) * .55, O.y + Math.cos(t * 1.3) * .4, .55 + .12 * Math.sin(t * 2)); const j = .012 * sm(2, TNT, t) * (t < TNT ? 1 : 0) + .06 * hit(t, TNT, .22) + .02 * hit(t, .4, .1);
        cam.position.set(Math.sin(t * .9) * .2 + Math.sin(t * 97) * j, .05 * Math.cos(t) + Math.cos(t * 79) * j, CD + .12 - sm(.4, TNT, t) * .35); cam.lookAt(O.x * .12, O.y * .12, -.1); cam.rotation.z += Math.sin(t * .7) * .02;
        p.ca = .002 + .04 * hit(t, TNT, .25) + .004 * sm(2, TNT, t); p.rb = .28 * hit(t, TNT, .18); p.flash = 1.1 * hit(t, TNT, .12) + .25 * sm(TNT - .3, TNT, t) * (t < TNT ? .5 + .5 * Math.sin(t * 50) : 0); p.fc = [1, .86, .6]; p.bloom = .6; p.vig = .55 * (1 - sm(TNT, TNT + .3, t)); p.c = O; } };
  },

  /* Rixia : noir et blanc, sceaux gravés qui s'éveillent, chaînes et cadenas en métal ; des orbes effacent la magie */
  rixia(E, o) {
    const { asp } = E, S = new THREE.Scene(), nz = 7, Z = [];
    for (let i = 0; i < nz; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / nz); Z.push({ x: Math.cos(a) * r * asp * .85, y: Math.sin(a) * r * .8, l: 1.9 + i * .16, a0: R(0, 6.28) }); }
    const rune = canvasTex(1024, 1024, (g, w) => { g.translate(w / 2, w / 2); g.strokeStyle = "#fff"; const c = (r, l) => { g.lineWidth = l; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }; c(490, 6); c(470, 2); c(380, 4); c(365, 2); c(200, 4); c(120, 2); const pol = (n, r, s, o2, l) => { g.lineWidth = l; g.beginPath(); for (let i = 0; i <= n; i++) { const a = i * s / n * 6.2832 + o2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); }; pol(7, 365, 3, -1.57, 4); pol(3, 200, 1, -1.57, 3); pol(3, 200, 1, 1.57, 3); pol(12, 380, 1, 0, 2);
      for (let i = 0; i < 28; i++) { g.save(); g.rotate(i / 28 * 6.2832); g.translate(0, -425); g.lineWidth = 5; g.beginPath(); let x = 0, y = -24; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x = R(-17, 17); y += 13; g.lineTo(x, y); } if (Math.random() < .5) { g.moveTo(-14, 0); g.lineTo(14, 0); } g.stroke(); g.restore(); } }, false);
    const U = { uT: { value: 0 }, uA: { value: asp }, uR: { value: rune }, uZ: { value: Z.map(() => new THREE.Vector4()) }, uOp: { value: 0 } };
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), smat({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: FSV, fragmentShader: `uniform float uT,uA,uOp;uniform sampler2D uR;uniform vec4 uZ[${nz}];varying vec2 vUv;float rn(vec2 p,float s,float a){vec2 u=rot(a)*p/s*.5+.5;return (u.x<0.||u.y<0.||u.x>1.||u.y>1.)?0.:texture2D(uR,u).a;}
      void main(){vec2 p=(vUv*2.-1.)*vec2(uA,1.);float er=1.,gl=0.,li=0.;for(int i=0;i<${nz};i++){vec4 z=uZ[i];vec2 q=p-z.xy;float d=length(q);if(z.w>0.){float w=(fbm(q*5.+uT*.6)-.5)*.18;float g=d+w-z.w;er=min(er,smoothstep(-.02,.03,g));gl+=exp(-abs(g)*26.)*1.6*z.z+exp(-abs(g)*7.)*.35*z.z;gl+=rn(q,z.w*1.12+.02,uT*.6)*1.3*z.z;}else{li+=z.z*.016/(d*d+.03);gl+=z.z*exp(-d*d*900.)*5.;}}
      float s=fbm(p*3.),cr=vor(p*3.2).y-vor(p*3.2).x;float r1=rn(p,1.35,uT*.12),r2=rn(p-vec2(uA*.8,.55),.6,-uT*.2),r3=rn(p+vec2(uA*.8,.6),.7,uT*.17);float R0=r1+r2*.7+r3*.7;float c=.012+.05*s*s;c+=li*(.25+s)*.55;c*=.75+.25*smoothstep(0.,.05,cr);c+=R0*(.10+.12*sin(uT*2.-length(p)*4.)+li*1.6);float v=1.-.5*smoothstep(.6,1.6,length(p));c*=v;gl_FragColor=vec4(vec3(c*er)+gl*vec3(1.),er)*uOp+vec4(0.);}` })); bg.frustumCulled = false; bg.renderOrder = 0; S.add(bg);
    const st = new THREE.MeshMatcapMaterial({ matcap: matcap(["#3a3a3e", "#f4f4f4", "#5a5a60", "#15151a", "#b0b0b4"]) }), bd = new THREE.MeshMatcapMaterial({ matcap: matcap(["#8a8a8a", "#ffffff", "#444", "#0c0c0c", "#999"]) }), D = Math.hypot(asp, 1) * 1.25, a1 = Math.atan2(1, asp), dv = (a, k) => V3(Math.cos(a) * D * k, Math.sin(a) * D * k, 0);
    const ch = makeChains([[dv(a1, -1), dv(a1, 1), .15], [dv(-a1, -1), dv(-a1, 1).setZ(.05), .3], [V3(-asp * 1.3, .16, .08), V3(asp * 1.3, -.1, .08), .45]], st, .062); const lk = makeLock(bd, st, .34); lk.position.z = .2; S.add(ch, lk); ch.renderOrder = 4;
    const sp = makeSparks(420, i => { const z = Z[i % nz], a = R(0, 6.28), v = R(.4, 2.6); return { p: [z.x, z.y, .05], v: [Math.cos(a) * v, Math.sin(a) * v, R(0, 2)], b: z.l + R(0, .12), l: R(.5, 1.4), s: R(.008, .025) }; }, { c1: 0xffffff, k: 5, g: 0, drag: 2.2, stretch: .3, depth: false }); S.add(sp);
    const cues = [[0, s => { s.chainLoop(true); s.chains(0, 1.2, 1); }], [.72, s => s.thud(0, 1.4)], [1.05, s => s.crack()], ...Z.map((z, i) => [z.l, s => { s.chime(0, [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7][i]); s.whoosh(0, .5, .3); }]), [3.55, s => s.whoosh(0, 1, .6)]];
    return { S, dur: 4.7, bw: true, cues, caps: [[1.1, 3.4, "Ce qui est scellé attend encore."]],
      update(t, p, cam) { U.uT.value = sp.material.uniforms.uT.value = t; U.uOp.value = sm(0, .25, t); Z.forEach((z, i) => { const v = U.uZ.value[i], k = cl(t / z.l), e = t - z.l; if (e < 0) { const r = (1 - eIO(k)) * 1.5 + .02, a = z.a0 + (1 - k) * 7; v.set(z.x * eIO(k) + Math.cos(a) * r, z.y * eIO(k) + Math.sin(a) * r * .8, sm(.2, .7, t), 0); } else v.set(z.x, z.y, Math.exp(-e * 1.7), .02 + 1.1 * (1 - Math.exp(-e * 1.6)) + Math.max(0, t - 3.3) * 1.8); });
        const out = sm(3.65, 4.4, t); ch.userData.set(t, hit(t, .72, .35)); const ls = eBack((t - .5) / .4); lk.scale.setScalar(Math.max(.0001, .34 * (t < .5 ? 0 : mix(2.4, 1, eIn((t - .5) / .24))))); lk.visible = t > .5; lk.rotation.set(Math.sin(t * 1.3) * .12, Math.sin(t * .9) * .4 * (1 - hit(t, .74, .4)), hit(t, .74, .3) * Math.sin(t * 40) * .1); lk.userData.arc.position.y = .2 * (1 - sm(1, 1.06, t));
        E.fade = 1 - out; const j = .04 * hit(t, .74, .16) + .012 * hit(t, 1.05, .1); cam.position.set(Math.sin(t * .8) * .08 + Math.sin(t * 90) * j, Math.cos(t * 82) * j, CD + .25 - .35 * eOut(t / 3.4) - .7 * out); cam.lookAt(0, 0, 0); p.ca = .0015 + .03 * hit(t, .74, .15); p.rb = .15 * hit(t, .74, .12) + .2 * out; p.flash = .35 * hit(t, .74, .08); p.bloom = .8; p.vig = .5 * (1 - out); } };
  },

  /* Traversée : accélération, tunnel de nébuleuses et de débris, réalités en miroir, éclat, arrivée */
  warp(E, o) {
    const { asp, O } = E, S = new THREE.Scene(), pal = { carte: [0x3a1a8a, 0x3fc8ff, 0xff6ad5], mid: [0x5a1aa8, 0xd8a24a, 0x7f6bff], emus: [0x0c3aa0, 0x48d8ff, 0xff7ac0], dim1: [0x0a5a8a, 0x7fffd0, 0xffe08a], dim2: [0x0f6a3a, 0xa8ff7a, 0x5ad0ff], dim3: [0x8a1a2a, 0xffb04a, 0xff4a7a], pion: [0x0f2a7a, 0xffd890, 0xff5a6a] }[o.kind] || [0x3a1a8a, 0x3fc8ff, 0xff6ad5], fold = { carte: 6, mid: 8, emus: 5, dim1: 3, dim2: 4, dim3: 7, pion: 10 }[o.kind] || 6, col = pal.map(c => new THREE.Color(c)), MID = 2.45;
    const U = { uT: { value: 0 }, uS: { value: 0 }, uA: { value: asp }, uM: { value: 0 }, uK: { value: 0 }, uN: { value: fold }, uOp: { value: 0 }, uIn: { value: 0 }, uOut: { value: 0 }, uO: { value: O }, uC1: { value: col[0] }, uC2: { value: col[1] }, uC3: { value: col[2] }, uSd: { value: Math.random() * 9 } };
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), smat({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: FSV, fragmentShader: `uniform float uT,uS,uA,uM,uK,uN,uOp,uIn,uSd,uOut;uniform vec2 uO;uniform vec3 uC1,uC2,uC3;varying vec2 vUv;
      void main(){vec2 p=(vUv*2.-1.)*vec2(uA,1.);float op=uOp;if(uIn<4.){float g=length(p-uO)-uIn+(fbm(p*4.+uT)-.5)*.5*min(1.,uIn);op*=1.-smoothstep(-.03,.03,g);}vec2 p0=p;p-=vec2(sin(uT*1.3),cos(uT*1.1))*.10;float r=length(p),a=atan(p.y,p.x);
      if(uK>0.){float s=6.2832/uN;float b=mod(a+uT*.5,s);b=abs(b-s*.5);a=mix(a,b*2.,uK);}
      float z=.55/(r+.05);float d=z*1.5+uS;float tw=a+z*.55*sin(uT*.35)+uS*.06;vec2 c=vec2(cos(tw),sin(tw));
      float n=fbm(c*1.7+vec2(d*.8,uSd)),n2=fbm(c*3.6+vec2(uSd,d*1.7)+n*1.6);float rid=1.-abs(2.*n2-1.);
      vec3 col=uC1*(.08+1.1*n*n)+uC2*pow(rid,6.)*1.3+uC3*pow(n2,3.)*1.6;col=col*col*1.9+col*.22;col*=smoothstep(0.02,.75,r);col*=uM;
      float sec=floor(tw*38.),h=h1(vec2(sec,uSd)),h3=h1(vec2(sec,uSd+4.));float zz=fract(h+d*.11*(.5+h3));float len=.06+.5*min(1.,uM+.15);float st=smoothstep(1.-len,1.,zz)*step(zz,.995)*step(.66,h3);st*=smoothstep(.5,.15,abs(fract(tw*38.)-.5));col+=mix(vec3(1.),mix(uC2,uC3,h),.55)*st*smoothstep(.04,.7,r)*(.5+.9*uM);
      col+=mix(uC2,vec3(1.),.6)*exp(-r*r*(30.-8.*uM))*(.4+.9*uM);
      if(uK>0.){float w=sin(a*uN*2.+d*3.)*sin(d*4.-uT*3.);col+=irid(d*.25+a*.3)*pow(abs(w),4.)*uK*.75*smoothstep(.05,.5,r);col=mix(col,col*irid(d*.12+r*.5)*1.9,uK*.6);float ln=exp(-abs(fract(d*.9)-.5)*40.);col+=ln*uK*uC2*.55*smoothstep(.05,.6,r);}
      if(uOut>0.){float g=length(p0)*(1.+.25*(fbm(vec2(a*2.,uT*2.))-.5))-uOut+(fbm(p0*3.5+uT)-.5)*.5*min(1.,uOut*2.);op*=smoothstep(-.02,.02,g);col+=mix(uC2,vec3(1.),.5)*exp(-abs(g)*14.)*3.;}gl_FragColor=vec4(col,1.)*op;}` })); q.frustumCulled = false; q.renderOrder = -1; S.add(q);
    // débris : cristaux, anneaux et éclats de miroir qui défilent
    const deb = new THREE.Group(), mc = [matcap(["#" + col[0].getHexString(), "#ffffff", "#" + col[1].getHexString(), "#0a0618", "#" + col[2].getHexString()]), matcap(["#2a2238", "#ffe9b8", "#a87a30", "#1a0e06", "#ffd98a"], "#fff4d8")].map(m => new THREE.MeshMatcapMaterial({ matcap: m, transparent: true }));
    const gs = [new THREE.OctahedronGeometry(.13), new THREE.TorusGeometry(.2, .035, 8, 30), new THREE.TetrahedronGeometry(.13), new THREE.IcosahedronGeometry(.1), new THREE.TorusKnotGeometry(.1, .028, 60, 8)], it = [];
    for (let i = 0; i < 46; i++) { const m = new THREE.Mesh(gs[i % 5], mc[i % 3 ? 0 : 1]); const a = R(0, 6.28), r = R(.45, 1.7); m.userData = { a, r, z: R(0, 26), s: R(.5, 1.6), v: V3(R(-3, 3), R(-3, 3), R(-3, 3)) }; if (i % 5 === 0) m.scale.set(1, 2, 1); deb.add(m); it.push(m); } S.add(deb);
    const gate = [0, 1, 2].map(i => { const m = new THREE.Mesh(new THREE.TorusGeometry(1.05, .05 - i * .012, 12, 90), mc[1]); S.add(m); const t = new THREE.Mesh(new THREE.TorusGeometry(1.12, .012, 6, 90), new THREE.MeshBasicMaterial({ color: col[1].clone().multiplyScalar(4) })); m.add(t); for (let k = 0; k < 12; k++) { const c = new THREE.Mesh(gs[0], mc[0]); c.scale.setScalar(.45); c.position.set(Math.cos(k / 12 * 6.283) * 1.05, Math.sin(k / 12 * 6.283) * 1.05, 0); m.add(c); } return m; });
    const speed = t => 1.2 * t + 5.5 * Math.pow(Math.max(0, t - .35), 2.1);
    const cap = { carte: "Trois strates. Un seul grand tout.", mid: "Sous le verre, les Humatas tournent encore.", emus: "Emus s'ouvre. Magixia t'attend.", dim1: "Une autre Terre. Un autre ciel.", dim2: "Une autre Terre. Un autre ciel.", dim3: "Une autre Terre. Un autre ciel.", pion: "La voie du pionnier ne dit jamais où elle mène." }[o.kind];
    return { S, dur: 3.7, holdAt: MID, caps: cap ? [[.35, 2.3, cap]] : [], cues: [[0, s => s.whoosh(0, 1.3, .6)], [.75, s => s.whoosh(0, 1.7, 1)], [1.5, s => { s.chime(0, 523.3); s.chime(.1, 784); s.chime(.2, 1046.5); }], [MID - .1, s => { s.thud(0, 1); s.chime(.05, 1568); }], [MID + .15, s => s.whoosh(0, 1, .5)]],
      update(t, p, cam, rt) { const m = sm(.35, 1.2, t); U.uT.value = rt; U.uS.value = speed(t); U.uM.value = m; U.uK.value = sm(1.5, 1.85, t); U.uIn.value = t < .75 ? eIO(t / .7) * 3.6 : 9; U.uOp.value = 1 - sm(MID + .85, MID + 1.2, t); U.uOut.value = t < MID + .05 ? 0 : Math.pow((t - MID - .05) / .95, 1.7) * (asp + 1.6) + .001; const z0 = speed(t) * 1.15;
        it.forEach(x => { const u = x.userData, z = ((u.z + z0) % 26) - 23; x.position.set(Math.cos(u.a + t * .5) * u.r, Math.sin(u.a + t * .5) * u.r, z); x.rotation.set(u.v.x * t, u.v.y * t, u.v.z * t); x.visible = t > .5 && t < MID + .7; }); mc[0].opacity = mc[1].opacity = sm(.5, .8, t) * (1 - sm(MID + .1, MID + .6, t));
        gate.forEach((x, i) => { const z = -14 - i * 3.2 + speed(t) * 1.55 - 2; x.position.z = z; x.rotation.z = t * (i % 2 ? -1.6 : 1.2); x.visible = t > .55 && z < CD && t < MID; });
        const j = .016 * m * (1 - sm(MID, MID + .3, t)); cam.position.set(Math.sin(rt * 63) * j, Math.cos(rt * 57) * j, CD); cam.rotation.z = Math.sin(t * 1.4) * .25 * m; p.ca = .002 + .02 * m * (1 - sm(MID, MID + .9, t)) + .05 * bump(t, MID, .16); p.rb = .10 * m * (1 - sm(MID + .2, MID + .9, t)) + .28 * bump(t, MID - .02, .22); p.flash = 1.35 * (t < MID ? Math.pow(sm(MID - .3, MID, t), 2) : 1 - sm(MID, MID + .32, t)); p.fc = [mix(1, col[1].r, .12), mix(1, col[1].g, .12), 1]; p.glitch = .9 * bump(t, MID + .3, .16) + .5 * bump(t, 1.5, .08); p.bloom = .5; p.vig = .55 * (1 - sm(MID, MID + .3, t)); } };
  },

  /* Espèces du DCU : la carte s'envole, traverse les nuages, se fait aspirer par un quasar qui implose puis explose sur la page */
  quasar(E, o) {
    const { asp, O } = E, S = new THREE.Scene(), im = o.imgs[0], h = 1.1, w = h * .75, BOOM = 3.75, IMP = 3.3, SP = 1.75;
    const tx = canvasTex(675, 900, g => { g.fillStyle = "#111"; g.fillRect(0, 0, 675, 900); if (im) cover(g, im, 0, 0, 675, 900); }), bk = canvasTex(450, 600, g => { g.fillStyle = "#300"; g.fillRect(0, 0, 450, 600); if (o.back) g.drawImage(o.back, 0, 0, 450, 600); });
    const U = { uT: { value: 0 }, uA: { value: asp }, uAlt: { value: 0 }, uQ: { value: 0 }, uP: { value: 1 }, uOp: { value: 0 }, uOut: { value: 0 }, uFeed: { value: 0 }, uSp: { value: 0 } };
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), smat({ depthTest: false, depthWrite: false, uniforms: U, vertexShader: FSV, fragmentShader: `uniform float uT,uA,uAlt,uQ,uP,uOp,uOut,uFeed,uSp;varying vec2 vUv;
      float stars(vec2 p,float s,float d){vec2 g=floor(p*s),f=fract(p*s)-.5;vec2 r=h2(g);float m=step(d,r.x);return m*exp(-dot(f-(r-.5)*.6,f-(r-.5)*.6)*(90.+200.*r.y))*(.55+.45*sin(uT*(1.+r.y*4.)+r.y*40.));}
      vec3 disk(vec2 q,float rs){float r=length(q)/rs;float a=atan(q.y,q.x);float m=smoothstep(1.55,2.05,r)*smoothstep(7.2,2.6,r);if(m<=0.)return vec3(0.);float w=a+uT*7./(.8+r)+uSp*3./r;vec2 c=vec2(cos(w),sin(w));float n=fbm(c*2.2+vec2(r*1.9,-r*.6)),n2=fbm(c*6.+vec2(r*5.,3.));float t=pow(clamp(2.3/r,0.,1.),1.5);
        vec3 k=mix(vec3(1.6,.10,.05),vec3(5.,2.5,.8),t*t);k=mix(k,vec3(6.,5.6,5.2),pow(t,6.));float dop=1.+.62*sin(a+.5);return k*m*(.03+1.15*pow(n,2.6)+.5*pow(n2,3.))*dop*(1.+uFeed*.5)*.8;}
      void main(){vec2 p=(vUv*2.-1.)*vec2(uA,1.),p0=p;float rs=.135*uQ+1e-4;p*=mix(1.,.55,0.);float r=length(p);
        // fond : ciel crépusculaire puis espace ; les étoiles sont courbées par la gravité
        vec2 b=p-p/(r*r+1e-3)*rs*rs*3.2;vec3 sp=vec3(.004,.002,.009)+vec3(.13,.012,.03)*pow(fbm(b*1.3+4.),3.)*2.6+vec3(.03,.02,.14)*pow(fbm(b*1.7-3.),3.)*2.6;sp+=stars(b+vec2(0.,uAlt*.6),9.,.72)*1.3+stars(b+vec2(3.,uAlt*.3),20.,.75)*.8;
        vec3 dusk=mix(vec3(.55,.12,.05),vec3(.035,.02,.09),smoothstep(-1.2,.9,p.y+uAlt*2.2));vec3 c=mix(dusk+stars(p+vec2(0.,uAlt),9.,.8)*.6,sp,smoothstep(.35,.95,uAlt));
        float den=smoothstep(.0,.16,uAlt)*0.+1.-smoothstep(.55,.95,uAlt);if(den>0.){for(int i=0;i<3;i++){float f=float(i),z=1.1+f*.75;vec2 q=p*z+vec2(f*3.1+uT*.05,uAlt*(7.+f*7.));float n=fbm(q*vec2(1.1,1.7)+fbm(q*2.3)*.5),d=smoothstep(.50-.02*f,.78,n)*den;float l=fbm(q*vec2(1.1,1.7)+vec2(.10,.18));vec3 k=mix(vec3(.10,.035,.09),vec3(1.05,.42,.24),clamp((n-l)*4.+.42,0.,1.));c=mix(c,k,d*.88);}
          float str=pow(ns(vec2(p.x*42.,p.y*1.2+uAlt*46.)),9.)*smoothstep(.05,.3,uAlt)*den;c+=vec3(1.,.8,.65)*str*.8;}
        if(uQ>0.){float tl=-.32;vec2 q=rot(tl)*p;float rr=length(q)/rs;vec3 g=vec3(0.);
          g+=disk(vec2(q.x,q.y/.24),rs)*step(0.,q.y)*step(1.,rr);                                    // moitié arrière du disque
          float la=pow(clamp(1.-abs(rr-1.95)/.75,0.,1.),2.)*(.55+.45*smoothstep(-.3,.6,q.y/rs/2.));float an=atan(q.y,q.x);g+=vec3(3.6,1.15,.28)*la*(.10+.85*fbm(vec2(cos(an-uT*2.),sin(an-uT*2.))*3.+rr))*(1.+.5*sin(an+.5))*(1.+uFeed*.6); // arc courbé par la gravité
          g+=vec3(3.4,2.5,1.8)*exp(-abs(rr-1.32)*26.);
          float jy=abs(q.y),jw=rs*(.16+.30*jy/(rs*3.));float jn=fbm(vec2(q.x/jw*.8,jy*5.-uT*7.));float jt=exp(-q.x*q.x/(jw*jw))*smoothstep(rs*.9,rs*1.8,jy)*exp(-jy*(1.5-.8*uFeed*.5))*(.35+1.3*jn*jn*2.);g+=(vec3(.30,.42,2.3)*jt+vec3(1.3,1.5,2.6)*pow(jt,3.))*uP*(.8+uFeed);
          float hole=smoothstep(1.28,1.18,rr);c=mix(c,vec3(0.),hole);c+=g*(1.-hole)*uP;c+=disk(vec2(q.x,q.y/.24),rs)*step(q.y,0.)*uP;
          c+=vec3(1.,.28,.10)*exp(-r*(3.4-uQ*.6))*.22*uP*uQ+vec3(.3,.25,.9)*exp(-r*7.)*.12*uP;}
        float op=uOp;if(uOut>0.){float a=atan(p0.y,p0.x);float g=length(p0)*(1.+.22*(fbm(vec2(cos(a),sin(a))*3.+uT)-.5))-uOut+(fbm(p0*4.+uT*.7)-.5)*.42*min(1.,uOut*2.);op*=smoothstep(-.03,.03,g);
          c*=.6;c+=vec3(5.,1.7,.5)*exp(-abs(g)*13.)+vec3(3.,3.,4.6)*exp(-abs(g)*46.);float ry=pow(ns(vec2(a*16.,uOut*1.5)),5.)*2.;c+=vec3(3.4,1.,.4)*ry*exp(-max(g,0.)*1.7);}
        gl_FragColor=vec4(c,1.)*op;}` })); sky.frustumCulled = false; sky.renderOrder = -1; S.add(sky);
    // la trajectoire de la carte : du point cliqué vers le ciel, puis en spirale jusqu'au trou noir
    const P = t => { const u = eOut(t / 1.5), y0 = O.y, a = { x: mix(O.x, O.x * .25 + asp * .30, u) + Math.sin(t * 2.6) * .10 * u, y: mix(y0, .30, eIO(t / 1.35)) + Math.sin(t * 3.3) * .05 * u }; if (t < SP) return a;
      const s = { x: mix(O.x, O.x * .25 + asp * .30, 1) + Math.sin(SP * 2.6) * .10, y: .30 + Math.sin(SP * 3.3) * .05 }, k = cl((t - SP) / (IMP - .12 - SP)), r0 = Math.hypot(s.x, s.y), a0 = Math.atan2(s.y, s.x), r = r0 * Math.pow(1 - k, .62) + .0, an = a0 + 9.2 * Math.pow(k, 2.1); return { x: Math.cos(an) * r, y: Math.sin(an) * r * mix(1, .72, k), k }; };
    const C = { ...U, uTx: { value: tx }, uBk: { value: bk }, uSz: { value: new THREE.Vector2(w, h) }, uPull: { value: 0 }, uBend: { value: 0 }, uDis: { value: 0 }, uAl: { value: 1 } };
    const card = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 24, 32), smat({ uniforms: C, vertexShader: `uniform float uBend,uPull,uT;varying vec2 vUv,vP;varying vec3 vN,vV;varying float vH;void main(){vUv=uv;vP=position.xy;vec3 l=position;float b=uBend*sin(l.y*5.+uT*9.);l.z+=uBend*(l.x*l.x*1.5-.1)+b*.10;vN=normalize(mat3(modelMatrix)*normalize(vec3(-uBend*3.*l.x,-uBend*.5*cos(l.y*5.+uT*9.),1.)));
        vec3 W=(modelMatrix*vec4(l,1.)).xyz;float r=length(W.xy);vH=0.;if(uPull>0.){float k=uPull*clamp(1.-r/1.35,0.,1.);k=clamp(k*.92+uPull*uPull*uPull*.25,0.,.96);float a=k*k*2.9;W.xy=rot(-a)*W.xy*(1.-k);W.z*=1.-k;vH=k;}vec4 mv=viewMatrix*vec4(W,1.);vV=normalize(cameraPosition-W);gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `uniform sampler2D uTx,uBk;uniform vec2 uSz;uniform float uT,uDis,uAl;varying vec2 vUv,vP;varying vec3 vN,vV;varying float vH;void main(){vec2 q=abs(vP)-uSz*.5+.045;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.045;float a=1.-smoothstep(-.004,.002,d);if(a<.02)discard;float di=fbm(vP*9.+3.)+.25*fbm(vP*30.)-uDis*1.25;if(uDis>0.&&di<0.)discard;
        bool f=gl_FrontFacing;vec3 N=normalize(f?vN:-vN);vec2 u=f?vUv:vec2(1.-vUv.x,vUv.y);vec3 c=f?texture2D(uTx,u).rgb:texture2D(uBk,u).rgb;vec3 r=reflect(-vV,N);float F=pow(1.-max(0.,dot(N,vV)),2.),lum=dot(c,vec3(.33));vec3 ho=irid(dot(r.xy,vec2(1.5,1.1))+u.x*.8+u.y*.5+uT*.15);float band=pow(.5+.5*sin((u.x+u.y*.6)*5.-uT*3.+r.x*5.),14.);
        c*=.42+.7*max(0.,dot(N,normalize(vec3(-.3,.3,.9))));c+=ho*(.05+F*.7+band*.22)*(.3+lum)+.22*pow(max(0.,dot(r,normalize(vec3(-.4,.5,.76)))),40.);float br=smoothstep(-.019,-.013,d);c=mix(c,vec3(1.,.46,.28)*(.6+.8*band+.8*F),br);c=mix(c,c*vec3(1.6,.55,.25)+vec3(1.5,.45,.12)*vH,smoothstep(.15,.85,vH));if(uDis>0.)c+=vec3(8.,2.6,.6)*exp(-di*22.);gl_FragColor=vec4(c,1.)*a*uAl;}` })); card.frustumCulled = false; card.renderOrder = 4; S.add(card);
    const tr = makeSparks(620, () => { const b = R(.15, IMP - .1), q = P(b), k = q.k || 0; return { p: [q.x + R(-.22, .22) * (1 - k), q.y + R(-.32, .25) * (1 - k), R(-.1, .15)], v: b < SP ? [R(-.25, .25), R(-2.2, -.5), R(-.1, .5)] : [-q.x * R(.6, 1.8) + q.y * 1.1, -q.y * R(.6, 1.8) - q.x * 1.1, 0], b, l: R(.35, 1), s: R(.006, .022) }; }, { c1: 0xffd9a0, c2: 0xff4a2a, k: 6, g: 0, drag: 1.2, stretch: .3, depth: false });
    const inf = makeSparks(700, () => { const a = R(0, 6.28), r = R(.7, 2.3), b = R(SP - .2, IMP - .25), l = R(.45, .8), v = r / l * 1.35; return { p: [Math.cos(a) * r, Math.sin(a) * r, R(-.1, .1)], v: [-Math.cos(a + .55) * v, -Math.sin(a + .55) * v, 0], b, l, s: R(.005, .016) }; }, { c1: 0xffb070, c2: 0x8fa8ff, k: 5, g: 0, drag: .9, stretch: .16, depth: false });
    const ex = makeSparks(1100, () => { const a = R(0, 6.28), v = Math.pow(Math.random(), .6) * 9, jet = Math.random() < .25, ja = 1.5708 + .32 + (Math.random() < .5 ? Math.PI : 0) + R(-.09, .09), A = jet ? ja : a; return { p: [Math.cos(A) * .05, Math.sin(A) * .05, 0], v: [Math.cos(A) * v * (jet ? 1.5 : 1), Math.sin(A) * v * (jet ? 1.5 : 1), R(-1, 4)], b: BOOM + R(0, .1), l: R(.5, 1.7), s: R(.008, .034) }; }, { c1: 0xffe3b0, c2: 0xff4a22, k: 7, g: 0, drag: 1.5, stretch: .22, depth: false }); S.add(tr, inf, ex);
    const wave = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), smat({ depthTest: false, depthWrite: false, uniforms: { uR: { value: 0 }, uF: { value: 0 }, uA: U.uA, uSq: { value: i ? .24 : 1 } }, vertexShader: FSV, fragmentShader: `uniform float uR,uF,uA,uSq;varying vec2 vUv;void main(){vec2 p=rot(-.32)*((vUv*2.-1.)*vec2(uA,1.));p.y/=uSq;float g=length(p)-uR;gl_FragColor=vec4((vec3(1.6,1.9,4.)*exp(-abs(g)*30.)+vec3(4.,1.4,.4)*exp(-max(-g,0.)*7.)*step(g,0.)*.5)*uF,0.);}` })); m.frustumCulled = false; m.renderOrder = 8; S.add(m); return m; });
    return { S, dur: 5.2, caps: o.title ? [[.75, 2.75, o.title, "nm"]] : [], cues: [[0, s => { s.card(0, 1.4); s.whoosh(.05, 1.3, .9); }], [.55, s => s.whoosh(0, 1.5, .8)], [SP - .25, s => { s.chime(0, 392); s.chime(.12, 523.3); s.whoosh(0, 1.7, .7); }], [2.45, s => s.fire(0, .9, .6)], [IMP - .1, s => s.whoosh(0, .5, 1.1)], [BOOM, s => { s.thud(0, 1.7); s.shatter(.02); s.fire(0, 1.4, 1); s.whoosh(0, 1.3, 1.1); }]],
      update(t, p, cam) { const alt = eIO((t - .12) / 1.75), q = sm(1.05, 2.1, t), im2 = eIn((t - IMP) / (BOOM - IMP - .04)), k = P(t).k || 0, b = t - BOOM; U.uT.value = t; U.uAlt.value = alt; U.uOp.value = sm(0, .32, t); U.uQ.value = t < BOOM ? q * (1 + .55 * sm(2, IMP, t)) * (1 - .965 * im2) : 0; U.uP.value = 1 + 2.4 * im2; U.uFeed.value = 1.5 * bump(t, IMP - .12, .4); U.uSp.value = Math.pow(Math.max(0, t - SP), 2) * 2; U.uOut.value = b < .05 ? 0 : Math.pow((b - .05) / 1.05, 1.75) * (asp + 1.7) + .001;
        const c = P(t); card.visible = t < IMP; const z0 = .34 / h; card.scale.setScalar(mix(mix(z0, 1, eOut(t / .75)), .72, k) * Math.min(1, 1.25 * asp / w)); card.position.set(c.x, c.y, .02 + .25 * Math.sin(cl(t / SP) * Math.PI)); card.rotation.set(Math.sin(t * 3.1) * .32 * (1 - k) - .25 * bump(t, .6, .4), Math.PI * 2 * eIO((t - .15) / 1.35) + Math.sin(t * 2.3) * .3 + k * k * .8, Math.sin(t * 2.1) * .16 - k * k * 7); C.uBend.value = .55 * bump(t, .75, .55) + .18; C.uPull.value = Math.pow(cl((t - SP - .1) / (IMP - SP - .15)), 1.35); C.uDis.value = sm(SP + 1.05, IMP, t) * .7; C.uAl.value = sm(0, .12, t);
        [tr, inf, ex].forEach(m => m.material.uniforms.uT.value = t); wave.forEach((m, i) => { m.visible = b > 0; m.material.uniforms.uR.value = Math.max(0, b) * (i ? 5.2 : 3.4); m.material.uniforms.uF.value = b > 0 ? Math.exp(-b * 2.6) * 1.4 : 0; });
        const j = .006 * bump(t, .8, .5) + .012 * sm(2.4, BOOM, t) * (t < BOOM ? 1 : 0) + .07 * hit(t, BOOM, .24); cam.position.set(Math.sin(t * 87) * j, Math.cos(t * 73) * j, CD - .12 * sm(SP, IMP, t) + .1 * hit(t, BOOM, .3)); cam.rotation.set(0, 0, .10 * Math.sin(t * .9) * sm(.2, 1, t) * (1 - sm(BOOM, BOOM + .6, t)));
        p.ca = .002 + .008 * bump(t, .85, .4) + .010 * sm(2.2, IMP, t) * (t < BOOM ? 1 : 0) + .05 * hit(t, BOOM, .28); p.rb = .10 * bump(t, .85, .4) + .13 * bump(t, IMP, .32) + .34 * hit(t, BOOM, .2); p.flash = 1.25 * hit(t, BOOM, .13); p.fc = [1, .88, .78]; p.bloom = .5; p.vig = .55 * (1 - sm(BOOM, BOOM + .3, t)); } };
  },

  /* Carte d'un personnage : elle jaillit, tourne avec ses reflets holographiques, fonce sur l'écran et se fait trancher.
     mode « lock » : les moitiés se recollent, enchaînées ; mode « burn » : la carte se consume */
  card(E, o) {
    const { asp } = E, S = new THREE.Scene(), im = o.imgs[0], mode = o.mode || "cut", h = 1.3, w = h * .75, CUT = 2.35, lock = mode === "lock", burn = mode === "burn";
    const tx = canvasTex(900, 1200, g => { g.fillStyle = "#111"; g.fillRect(0, 0, 900, 1200); if (im) cover(g, im, 0, 0, 900, 1200); }), bk = canvasTex(450, 600, g => { g.fillStyle = "#300"; g.fillRect(0, 0, 450, 600); if (o.back) g.drawImage(o.back, 0, 0, 450, 600); });
    const full = Math.max(2 * asp / w, 2 / h) * 1.09, oy = -Math.min(.31 * h * full, Math.max(0, h * full / 2 - 1.05)), sl = R(-.32, .32), nrm = new THREE.Vector2(-Math.sin(sl), Math.cos(sl));
    const U = { uT: { value: 0 }, uTx: { value: tx }, uBk: { value: bk }, uSz: { value: new THREE.Vector2(w, h) }, uN: { value: nrm }, uOf: { value: new THREE.Vector2(0, -oy / full) }, uHeat: { value: 0 }, uDim: { value: 0 }, uBurn: { value: -1 }, uBend: { value: 0 }, uFoil: { value: 1 } };
    const mk = side => { const m = new THREE.Mesh(cardGeo(w, h), smat({ uniforms: { ...U, uSide: { value: side } }, vertexShader: `uniform float uBend;varying vec2 vUv,vP;varying vec3 vN,vV;void main(){vUv=uv;vP=position.xy;vec3 l=position;l.z+=uBend*(l.x*l.x*1.6-.1);vN=normalize(mat3(modelViewMatrix)*normalize(vec3(-uBend*3.2*l.x,0.,1.)));vec4 mv=modelViewMatrix*vec4(l,1.);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `uniform sampler2D uTx,uBk;uniform vec2 uSz,uN,uOf;uniform float uT,uSide,uHeat,uDim,uBurn,uFoil;varying vec2 vUv,vP;varying vec3 vN,vV;
      void main(){vec2 q=abs(vP)-uSz*.5+.05;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.05;float a=1.-smoothstep(-fwidth(d),fwidth(d)*.5,d);if(a<.02)discard;float cut=dot(vP-uOf,uN)*uSide;if(uSide!=0.&&cut<0.)discard;
      float be=1.;if(uBurn>-.5){be=(vP.y/uSz.y+.5)*.8+fbm(vP*5.)*.55-uBurn*1.5;if(be<0.)discard;}
      bool f=gl_FrontFacing;vec3 N=normalize(f?vN:-vN);vec2 u=f?vUv:vec2(1.-vUv.x,vUv.y);vec3 c=f?texture2D(uTx,u).rgb:texture2D(uBk,u).rgb;vec3 r=reflect(-vV,N);float F=pow(1.-max(0.,dot(N,vV)),2.);
      float lum=dot(c,vec3(.33));vec3 ho=irid(dot(r.xy,vec2(1.6,1.1))+u.x*.9+u.y*.5+uT*.12);float band=pow(.5+.5*sin((u.x+u.y*.6)*5.-uT*2.6+r.x*5.),14.);float st=step(.986,h1(floor(u*vec2(150.,200.))))*pow(max(0.,sin(uT*5.+h1(floor(u*vec2(150.,200.))+9.)*40.)),10.);
      c*=mix(1.,.45+.7*max(0.,dot(N,normalize(vec3(-.2,.35,.9)))),uFoil);c+=uFoil*(ho*(.06+F*.8)*(.3+lum)+ho*band*.38*(.3+lum)+st*ho*2.2+pow(max(0.,dot(r,normalize(vec3(-.4,.5,.76)))),30.)*1.2);
      float br=smoothstep(-.020,-.015,d)*uFoil;c=mix(c,vec3(1.,.8,.45)*(.5+.7*band+.8*F+.3*ho),br);c*=1.-uDim;
      if(uSide!=0.)c+=vec3(1.,.93,.8)*exp(-cut*uHeat)*step(.5,uHeat)*4.;
      if(uBurn>-.5){c=mix(c,vec3(.01,.005,.004),smoothstep(.28,.06,be));float v=1.-abs(2.*fbm(vP*14.+uT*.2)-1.);c+=vec3(4.,.8,.1)*pow(v,8.)*smoothstep(.3,.05,be)+vec3(9.,3.2,.6)*exp(-be*42.);}
      gl_FragColor=vec4(c,1.)*a;}` })); m.frustumCulled = false; S.add(m); return m; };
    const whole = mk(0), A = mk(1), B = mk(-1);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), smat({ depthTest: false, depthWrite: false, uniforms: { uT: U.uT, uA: { value: asp }, uO: { value: 0 }, uS: { value: 0 } }, vertexShader: FSV, fragmentShader: `uniform float uT,uA,uO,uS;varying vec2 vUv;void main(){vec2 p=(vUv*2.-1.)*vec2(uA,1.);float r=length(p),a=atan(p.y,p.x);float n=fbm(p*1.6+uT*.15)*fbm(p*3.-uT*.1)*2.;vec3 c=vec3(.008,.005,.02)+vec3(.26,.09,.45)*n*n;float ry=pow(.5+.5*sin(a*9.+uT*.7+sin(a*4.-uT)),4.)*exp(-r*1.3)*smoothstep(.1,.7,r);c+=vec3(.6,.38,.95)*ry*.4;c+=vec3(.75,.5,1.)*exp(-r*r*2.2)*.22;float se=floor(a*46.),h=h1(vec2(se,3.));float s=smoothstep(.75,1.,fract(h+uT*(1.+h)))*smoothstep(.2,1.,r)*step(.5,h);c+=vec3(.8,.75,1.)*s*uS;gl_FragColor=vec4(c,1.)*uO;}` })); sky.frustumCulled = false; sky.renderOrder = -1; S.add(sky);
    const mot = makeSparks(260, () => { const a = R(0, 6.28), r = R(.1, 2.4), b = R(-.6, 2); return { p: [Math.cos(a) * r, Math.sin(a) * r, R(-2.5, .4)], v: [-Math.sin(a) * .5, Math.cos(a) * .5, R(.2, 1.4)], b, l: R(.8, 1.8), s: R(.006, .022) }; }, { c1: 0xffe3a8, c2: 0xc79bff, k: 4, g: .1, drag: .5 }); S.add(mot);
    const cs = Math.cos(sl), sn = Math.sin(sl), sparks = makeSparks(620, () => { const u = R(-1, 1) * (asp + .4), s = Math.random() < .5 ? 1 : -1; return { p: [u * cs, u * sn, .25], v: [cs * R(1, 5) - sn * s * R(.2, 2), sn * R(1, 5) + cs * s * R(.2, 2.4), R(-.3, 1.4)], b: CUT + (u / (2 * asp) + .5) * .07 + R(0, .08), l: R(.35, 1.2), s: R(.008, .028) }; }, { c1: 0xffffff, c2: 0xffc060, k: 7, g: -2.2, drag: 1.7, stretch: .32, depth: false }); sparks.visible = !burn; S.add(sparks);
    const slash = new THREE.Mesh(new THREE.PlaneGeometry(2 * asp + 1.4, .16), smat({ depthTest: false, depthWrite: false, uniforms: { uK: { value: 0 }, uF: { value: 0 } }, vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,.3,1.);}`, fragmentShader: `uniform float uK,uF;varying vec2 vUv;void main(){float y=abs(vUv.y-.5)*2.;float x=step(vUv.x,uK)*smoothstep(uK-.9,uK,vUv.x);float th=.04+.18*x*uF;float c=exp(-pow(y/th,2.));gl_FragColor=vec4(vec3(1.,.95,.85)*c*x*uF*9.+vec3(.7,.5,1.)*exp(-y*4.)*x*uF*1.5*(1.-y),0.);}` })); slash.rotation.z = sl; slash.renderOrder = 15; S.add(slash);
    let ch, lk, emb; if (lock) { const st = new THREE.MeshMatcapMaterial({ matcap: matcap(["#4a4660", "#f6f2ff", "#7a7494", "#17141f", "#c0b8e0"]) }), gd = new THREE.MeshMatcapMaterial({ matcap: matcap(["#b8862c", "#fff0c0", "#c08a2a", "#3a2206", "#ffd880"], "#fff8e0") }), D = Math.hypot(asp, 1) * 1.2, a1 = Math.atan2(1, asp), dv = (a, k, z) => V3(Math.cos(a) * D * k, Math.sin(a) * D * k, z);
      ch = makeChains([[dv(a1, -1, .3), dv(a1, 1, .3), CUT + .98], [dv(-a1, 1, .36), dv(-a1, -1, .36), CUT + 1.08]], st, .062); lk = makeLock(gd, st, .32); lk.position.z = .5; S.add(ch, lk); ch.renderOrder = 6;  }
    if (burn) { emb = makeSparks(420, () => { const b = R(.1, 1.9); return { p: [R(-w / 2, w / 2), -h / 2 + h * b / 1.9, .02], v: [R(-.3, .3), R(.4, 1.5), R(-.2, .9)], b, l: R(.6, 1.6), s: R(.006, .02) }; }, { c1: 0xffb04a, c2: 0xff4a12, k: 7, g: .3, drag: 1.1, swirl: .12, stretch: .4, depth: false }); S.add(emb); }
    const quick = o.start || 0;
    const base = burn ? { dur: 3, cues: [[0, s => s.fire(0, 2.4, .9)]] } : lock ? { dur: 5.6, cues: [] } : { dur: 3.55, cues: [] };
    if (!burn) base.cues.push([0, s => { s.whoosh(0, .7, .6); s.chime(.35, 880); s.chime(.48, 1318.5); }], [.55, s => s.card(0, 1.3)], [1.65, s => s.whoosh(0, .7, 1.2)], [CUT, s => { s.slash(); s.cutBg(0, lock ? .6 : 1); }]);
    if (lock) base.cues.push([CUT + .95, s => { s.thud(0, 1.4); s.chains(0, 1.6, 1); }], [CUT + 1.62, s => { s.thud(0, 1); s.crack(); }]);
    base.caps = o.title && !burn ? [[.45, CUT - .1, o.title, "nm"]] : []; if (lock) base.caps.push([CUT + 1.5, 5.4, "🔒 Avant-première · Premium", "nm lo"]);
    const pose = (m, t) => { const a = eOut(t / .85), f = eIn((t - 1.6) / (CUT - 1.6)), sc = mix(mix(.25, 1, eBack(t / .8)) * Math.min(1, 1.7 * asp / w), full, f); m.scale.setScalar(sc); m.position.set(0, mix(mix(-1.3, .06 + Math.sin(t * 2.2) * .02, a), oy, f), mix(mix(-4, .15, a), 0, f)); m.rotation.set(Math.sin(t * 1.7) * .16 * (1 - f) * a, mix(-Math.PI * 3, 0, eOut(t / 1.25)) + Math.sin(t * 1.9 - 1) * .34 * sm(.7, 1.2, t) * (1 - sm(1.55, CUT, t)) + (f > 0 ? Math.PI * 2 * eIO((t - 1.6) / (CUT - 1.62)) : 0), mix(-.9, 0, a) + f * 0); };
    return { S, ...base, start: quick,
      update(t, p, cam) { U.uT.value = t; mot.material.uniforms.uT.value = burn ? -9 : t; cam.position.set(0, 0, CD); cam.rotation.set(0, 0, 0); p.bloom = .6;
        if (burn) { A.visible = B.visible = slash.visible = false; whole.scale.setScalar(o.scale || .8); U.uBurn.value = .02 + cl((t - .05) / 2.05) * .76; emb.material.uniforms.uT.value = t; whole.rotation.set(-.12 * t, Math.sin(t) * .2, .04 * t); U.uBend.value = .5 * sm(.2, 2, t); sky.material.uniforms.uO.value = 1 - sm(2, 2.8, t); p.ca = .004; p.heat = .004; p.vig = .4 * (1 - sm(2, 2.8, t)); return; }
        const cutting = t >= CUT; whole.visible = !cutting; A.visible = B.visible = cutting; sparks.material.uniforms.uT.value = t; U.uFoil.value = 1 - sm(1.8, CUT, t);
        const so = sky.material.uniforms; so.uO.value = sm(0, .25, t) * (cutting ? 0 : 1); so.uS.value = sm(1.5, 2.1, t); U.uBend.value = .35 * (1 - eOut(t / 1.1)) + .25 * bump(t, 1.85, .25);
        slash.material.uniforms.uK.value = cl((t - CUT + .05) / .1) * 1.9; slash.material.uniforms.uF.value = t < CUT - .05 ? 0 : 1 - sm(CUT + .04, CUT + .42, t);
        if (!cutting) pose(whole, t); else { let k = t - CUT; [[A, 1], [B, -1]].forEach(([m, s]) => { let e, r;
              if (!lock) { const q = k < .1 ? k * .25 : .025 + Math.pow((k - .1) * 1.05, 2) * 1.5 + (k - .1) * .12; e = q * 2.1; r = q * .45; } else { e = .1 * eOut(k / .35) * (1 - eIn((k - .72) / .22)); r = e * .5; }
              m.scale.setScalar(full); m.position.set(nrm.x * s * e + cs * s * e * .15, oy + nrm.y * s * e, (lock ? 0 : e * .35)); m.rotation.set(-s * r * .9, s * r * .4, s * r * .35); });
          U.uHeat.value = 34 + k * 260; }
        const out = lock ? sm(5.1, 5.55, t) : 0; E.fade = 1 - out;
        if (lock) { const k = t - CUT; U.uDim.value = .62 * sm(.7, .95, k); ch.visible = k > .9; ch.userData.set(t, hit(k, 1.62, .4) + hit(k, 1.2, .3)); lk.visible = k > 1.35; lk.scale.setScalar(.32 * mix(3, 1, eIn((k - 1.35) / .26))); lk.rotation.set(Math.sin(t * 1.4) * .1, Math.sin(t * 1.1) * .45 * sm(1.7, 2.6, k), hit(k, 1.62, .35) * Math.sin(t * 38) * .12); lk.userData.arc.position.y = .2 * (1 - sm(1.72, 1.78, k)); }
        const j = .035 * hit(t, CUT, .12) + (lock ? .04 * hit(t, CUT + .94, .13) + .03 * hit(t, CUT + 1.61, .13) : 0); cam.position.x += Math.sin(t * 93) * j; cam.position.y += Math.cos(t * 81) * j; if (!cutting) cam.rotation.z = -.06 * (1 - eOut(t / 1.4));
        p.ca = .0018 + .022 * bump(t, CUT - .1, .2) + .03 * hit(t, CUT, .14) + (lock ? .02 * hit(t, CUT + .94, .12) : 0); p.rb = .2 * bump(t, CUT - .06, .2) + .18 * (1 - sm(0, .4, t)); p.flash = .55 * hit(t, CUT, .05) + (lock ? .3 * hit(t, CUT + 1.61, .08) : 0); p.vig = cutting && !lock ? 0 : .45 * (1 - out); } };
  }
};

/* ============================ MOTEUR ============================ */
export function createFX({ SFX }) {
  const canvas = document.createElement("canvas"); canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  const rd = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "high-performance", stencil: false });
  if (!rd.capabilities.isWebGL2) { rd.dispose(); throw new Error("WebGL2 indisponible"); }
  rd.setClearColor(0, 0); rd.autoClear = false;
  const mobile = matchMedia("(pointer: coarse)").matches; let quality = mobile ? 1.15 : 1.4, W = 1, H = 1, rts = null, cur = null;
  const cam0 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), sq = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; sq.add(quad);
  const pass = (f, u) => new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: u, vertexShader: FSV, fragmentShader: GL + f });
  const mBright = pass(`uniform sampler2D t;uniform vec2 px;varying vec2 vUv;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;c+=min(texture2D(t,vUv+o).rgb,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,1.7,l);gl_FragColor=vec4(c,1.);}`, { t: { value: null }, px: { value: new THREE.Vector2() } });
  const mBlur = pass(`uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, d: { value: new THREE.Vector2() } });
  const mOut = pass(`uniform sampler2D t,b1,b2;uniform vec2 c,rs;uniform vec3 fc;uniform float ca,rb,db,flash,bloom,vig,gli,heat,tm,fade;varying vec2 vUv;
    vec3 sr(vec3 x){return mix(x*12.92,1.055*pow(max(x,vec3(1e-5)),vec3(.41667))-.055,step(.0031308,x));}
    void main(){vec2 u=vUv;if(heat>0.)u+=heat*(vec2(ns(u*vec2(26.,18.)-vec2(0.,tm*5.)),ns(u*vec2(22.,20.)+vec2(9.,-tm*5.)))-.5);if(gli>0.){float y=floor(u.y*26.)+floor(tm*26.)*7.;float g=step(1.-gli*.4,h1(vec2(y,3.)));u.x+=g*(h1(vec2(y,9.))-.5)*.16*gli;}
    vec2 v=u-c;float jt=h1(gl_FragCoord.xy+fract(tm)*61.);vec4 s=vec4(0.);float asp=rs.x/rs.y;float q=length(v*vec2(asp,1.));
    #define N 10
    if(rb+abs(db)>.002||ca>.0035){float n=0.;for(int i=0;i<N;i++){float k=(float(i)+jt)/float(N);float z=1.-rb*k*min(1.,q*1.2);vec2 o=c+v*z+vec2(db*(k-.5),0.);float a=ca*(k*2.-1.)*min(1.6,q*1.5);vec3 w=clamp(vec3(k*2.-.7,1.-abs(k*2.-1.),1.3-k*2.),0.,1.);vec4 e=texture2D(t,c+(o-c)*(1.+a));s.rgb+=min(e.rgb,vec3(24.))*w;s.a+=e.a;}s.rgb*=vec3(1./3.55,1./5.,1./3.55)*1.;s.a/=float(N);}
    else{float a=ca*min(1.6,q*1.5);vec4 e=texture2D(t,u);s=vec4(texture2D(t,c+v*(1.+a)).r,e.g,texture2D(t,c+v*(1.-a)).b,e.a);}
    vec3 bl=texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.75;s.rgb+=bl*bloom;s.rgb+=fc*flash;s.a=max(s.a,min(1.,flash));
    s.rgb*=1.-vig*smoothstep(.55,1.5,q)*s.a;vec3 x=s.rgb;x=mix(x,1.-exp(-(x-.6)/.4)*.4,step(.6,x));x=sr(clamp(x,0.,1.));x+=(jt-.5)*.028*s.a;s.a=max(s.a,max(x.r,max(x.g,x.b)));gl_FragColor=vec4(x,clamp(s.a,0.,1.))*fade;}`,
    { t: { value: null }, b1: { value: null }, b2: { value: null }, c: { value: new THREE.Vector2(.5, .5) }, rs: { value: new THREE.Vector2(1, 1) }, fc: { value: V3(1, 1, 1) }, ca: { value: 0 }, rb: { value: 0 }, db: { value: 0 }, flash: { value: 0 }, bloom: { value: 1 }, vig: { value: 0 }, gli: { value: 0 }, heat: { value: 0 }, tm: { value: 0 }, fade: { value: 1 } });
  const draw = (m, rt) => { quad.material = m; rd.setRenderTarget(rt); rd.render(sq, cam0); };
  const size = (w, h) => { W = w; H = h; const pr = Math.min(devicePixelRatio || 1, quality) * (quality < 1 ? quality : 1); rd.setPixelRatio(pr); rd.setSize(w, h, false); const a = Math.round(w * pr), b = Math.round(h * pr); if (rts) Object.values(rts).forEach(r => r.dispose());
    const mk = (d, s = 0) => new THREE.WebGLRenderTarget(Math.max(2, Math.round(a / d)), Math.max(2, Math.round(b / d)), { type: THREE.HalfFloatType, samples: s, depthBuffer: d === 1 }); rts = { s: mk(1, mobile ? 2 : 4), a: mk(4), b: mk(4), c: mk(12), d: mk(12) }; };
  const render = (sc, cam, p, rt) => { rd.setRenderTarget(rts.s); rd.clear(); rd.render(sc.S, cam); mBright.uniforms.t.value = rts.s.texture; mBright.uniforms.px.value.set(1 / rts.s.width, 1 / rts.s.height); draw(mBright, rts.a);
    const bl = (x, y, k) => { mBlur.uniforms.t.value = x.texture; mBlur.uniforms.d.value.set(k ? 0 : 1 / x.width, k ? 1 / x.height : 0); draw(mBlur, y); }; bl(rts.a, rts.b, 0); bl(rts.b, rts.a, 1); bl(rts.a, rts.c, 0); bl(rts.c, rts.d, 1); bl(rts.d, rts.c, 0); bl(rts.c, rts.d, 1);
    const u = mOut.uniforms; u.t.value = rts.s.texture; u.b1.value = rts.a.texture; u.b2.value = rts.d.texture; u.c.value.set(p.c.x / (W / H) * .5 + .5, p.c.y * .5 + .5); u.rs.value.set(W, H); u.fc.value.set(...p.fc); u.ca.value = p.ca; u.rb.value = p.rb; u.db.value = p.db; u.flash.value = p.flash; u.bloom.value = p.bloom; u.vig.value = p.vig; u.gli.value = p.glitch; u.heat.value = p.heat; u.tm.value = rt; u.fade.value = E.fade; rd.setRenderTarget(null); rd.clear(); draw(mOut, null); };
  const E = { asp: 1, O: new THREE.Vector2(), fade: 1, bake(n, f, un) { const r = new THREE.WebGLRenderTarget(n, n, { type: THREE.HalfFloatType, depthBuffer: false }), m = pass(f, un); draw(m, r); rd.setRenderTarget(null); m.dispose(); (E.trash ||= []).push(r); return r.texture; } };
  const build = (name, o) => { size(o.W, o.H); E.asp = o.W / o.H; E.O.set((o.x / o.W * 2 - 1) * E.asp, 1 - o.y / o.H * 2); E.fade = 1; const sc = SCENES[name](E, o); sc.cam = new THREE.PerspectiveCamera(FOV, E.asp, .05, 60); return sc; };
  const frame = (sc, t, rt) => { const p = { ca: 0, rb: 0, db: 0, flash: 0, bloom: .7, vig: 0, glitch: 0, heat: 0, fc: [1, 1, 1], c: { x: 0, y: 0 } }; sc.update(t, p, sc.cam, rt); render(sc, sc.cam, p, rt); };
  const free = (sc, keep) => { sc.S.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { Object.values(m.uniforms || {}).forEach(u => u.value && u.value.isTexture && u.value.dispose()); if (m.matcap) m.matcap.dispose(); if (!keep) m.dispose(); }); }); (E.trash || []).forEach(r => r.dispose()); E.trash = []; };
  const caps = (host, sc) => { const L = (sc.caps || []).map(([a, b, tx, k]) => { const d = document.createElement("p"); d.className = "fxcap" + (k ? " " + k : ""); tx.split(" ").forEach((w, i) => { const s = document.createElement("span"); s.textContent = w; d.append(s, " "); }); host.appendChild(d); return { a, b, d, sp: [...d.children] }; });
    return t => L.forEach(c => { const o = 1 - sm(c.b - .35, c.b, t); c.d.style.visibility = t < c.a || t > c.b ? "hidden" : "visible"; if (t < c.a || t > c.b) return; c.d.style.opacity = o; c.sp.forEach((s, i) => { const k = eOut((t - c.a - i * .06) / .45); s.style.opacity = k; s.style.transform = `translateY(${(1 - k) * 14}px)`; s.style.filter = k < 1 ? `blur(${(1 - k) * 8}px)` : ""; }); }); };
  const kept = [];
  const api = {
    names: Object.keys(SCENES), loadImg,
    /* joue une scène dans « host » ; o.ready : promesse attendue pendant l'éclat blanc ; o.onMid : appelé au milieu */
    async play(name, host, o) {
      if (cur) cur.stop(); const box = host.getBoundingClientRect(); o = { ...o, W: Math.max(2, box.width | 0), H: Math.max(2, box.height | 0) }; o.x ??= o.W / 2; o.y ??= o.H / 2; const srcs = o.srcs || []; let over = false, raf = 0, endIt; const me = cur = { stop() { if (over) return; over = true; cancelAnimationFrame(raf); canvas.remove(); if (cur === me) cur = null; if (sc) free(sc); endIt && endIt(); } }; let sc = null;
      o.imgs = await Promise.all(srcs.map(s => Promise.race([loadImg(s), new Promise(r => setTimeout(() => r(null), 1600))]))); if (over) return false; if (o.isOver && o.isOver()) { me.stop(); return false; }
      sc = build(name, o); if (o.isOver && o.isOver()) { me.stop(); return false; } host.appendChild(canvas); const cp = caps(host, sc), cues = sc.cues.concat(o.at || []).sort((a, b) => a[0] - b[0]);
      let t = sc.start || 0, rt = 0, last = 0, ci = 0, mid = false, held = false, slowN = 0, n = 0; while (ci < cues.length && cues[ci][0] < t - .02) ci++; frame(sc, t, 0); if (o.onStart) o.onStart();
      return new Promise(res => { endIt = () => res(true); const step = now => { if (over) return; raf = requestAnimationFrame(step); const dt = last ? (now - last) / 1000 : .016; last = now; n++; if (n > 6 && n < 60) { slowN += dt > .036 ? 1 : 0; if (slowN > 14) { slowN = -999; quality *= .68; size(W, H); } } const d = Math.min(dt, .05); rt += d; if (!held) t += d;
          if (sc.holdAt && t >= sc.holdAt && !mid) { mid = true; t = sc.holdAt; held = true; frame(sc, t, rt); setTimeout(() => { let q; try { q = o.onMid && o.onMid(); } catch (e) { console.warn(e); } Promise.race([Promise.resolve(q), new Promise(r => setTimeout(r, 6000))]).catch(() => {}).then(() => requestAnimationFrame(() => { held = false; last = 0; })); }, 30); }
          while (ci < cues.length && cues[ci][0] <= t) { try { cues[ci][1](SFX); } catch (e) {} ci++; }
          frame(sc, t, rt); cp(t); if (t >= sc.dur) me.stop(); }; raf = requestAnimationFrame(step); }); },
    stop() { if (cur) cur.stop(); }, get busy() { return !!cur; },
    /* compile les shaders à l'avance, pour que la première lecture ne saccade pas */
    warm(name) { if (cur) return; const o = { W: 64, H: 64, x: 32, y: 32, imgs: [] }; const q = quality; const sc = build(name, o); for (const k of [.2, .5, .75]) frame(sc, sc.dur * k, 1); free(sc, true); kept.push(sc); quality = q; },
    /* image figée d'une scène à un instant donné (tests) */
    async still(name, o, times) { o.imgs = await Promise.all((o.srcs || []).map(loadImg)); if (o.backSrc) o.back = await loadImg(o.backSrc); const sc = build(name, o), out = []; for (const t of times) { frame(sc, t, t); out.push(canvas.toDataURL("image/png")); } free(sc); return out; }
  };
  return api;
}
