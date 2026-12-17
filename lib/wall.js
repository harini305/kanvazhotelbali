// The hero photo is a wall of seven stretched canvases. They lift off, turn right round and land as the next photo.
import { program, texture, cover } from './gl';
// x, y, w, h in parts of the screen, from the top left.
const PLANS = [
  [[0, 0, .3, .58], [0, .58, .3, .42], [.3, 0, .26, .34], [.3, .34, .26, .66], [.56, 0, .44, .46], [.56, .46, .2, .54], [.76, .46, .24, .54]],
  [[0, 0, .42, .4], [0, .4, .2, .6], [.2, .4, .22, .6], [.42, 0, .22, .64], [.42, .64, .22, .36], [.64, 0, .36, .34], [.64, .34, .36, .66]],
  [[0, 0, .22, .5], [.22, 0, .3, .5], [0, .5, .52, .5], [.52, 0, .24, .7], [.76, 0, .24, .4], [.76, .4, .24, .6], [.52, .7, .24, .3]],
];
const TALL = [[[0, 0, .55, .3], [.55, 0, .45, .42], [0, .3, .55, .3], [.55, .42, .45, .3], [0, .6, .55, .4], [.55, .72, .45, .28]]];
const VS = `attribute vec3 a;attribute vec3 b;uniform vec4 r;uniform vec3 q;uniform vec2 g;uniform float asp;varying vec3 l;varying vec3 n;varying vec2 v;
void main(){vec2 hs=vec2(r.z*asp,r.w);vec3 p=vec3(a.xy*hs*2.,a.z*.07-.0);v=vec2(r.x+r.z*(a.x+.5),r.y+r.w*(.5-a.y));l=vec3(a.xy*hs*2.,0.);
float c=cos(q.x),s=sin(q.x);n=b;
if(q.z<.5){p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);}
else{p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);}
vec2 m=vec2((r.x+r.z*.5)*2.-1.,1.-(r.y+r.w*.5)*2.);p.xy+=vec2(m.x*asp,m.y);p.z+=q.y;
float w=1.-p.z/4.2;gl_Position=vec4(p.x/asp,p.y,-p.z*.25*w,w);}`;
const FS = `precision highp float;uniform sampler2D A,B;uniform vec2 ca,cb;uniform vec4 z;uniform vec4 r;uniform float asp,mode;varying vec3 l;varying vec3 n;varying vec2 v;uniform vec3 q;uniform vec3 f;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){
if(mode>.5){vec2 e=abs(l.xy)-vec2(r.z*asp,r.w)*.9;float d=length(max(e,0.));gl_FragColor=vec4(0.,.03,.05,.5*z.w*smoothstep(.22,0.,d));return;}
float li=.62+.38*max(0.,dot(normalize(n),normalize(vec3(-.35,.5,.8)))/.79);vec3 c;
if(f.z>.5||abs(f.z)<.5){vec2 u=vec2(v.x,1.-v.y)-.5;
c=z.x>.5?texture2D(B,u*cb/z.z+.5).rgb:texture2D(A,u*ca/z.y+.5).rgb;if(abs(f.z)<.5)c*=.72;}
else{vec2 hs=vec2(r.z*asp,r.w),e=hs-abs(l.xy);float m=min(e.x,e.y);
vec2 w=l.xy*210.;float t=.5+.25*sin(w.x)*sin(w.y)+.12*h(floor(w*.5));c=mix(vec3(.50,.45,.36),vec3(.66,.60,.49),t);
float bar=min(m,abs(hs.x>hs.y?l.x:l.y));float wood=step(m,.085)+step(abs(hs.x>hs.y?l.x:l.y),.04);
if(wood>.5){float g=sin((e.x<e.y?l.x:l.y)*160.+3.*sin((e.x<e.y?l.y:l.x)*4.));c=vec3(.50,.36,.22)*(1.+.07*g);}
else c*=.72+.28*smoothstep(.085,.17,m);}
gl_FragColor=vec4(c*li,1.);}`;
const cube = () => {
  const d = [], q = (n, f) => { for (const [i, j] of [[-.5, -.5], [.5, -.5], [-.5, .5], [-.5, .5], [.5, -.5], [.5, .5]]) d.push(...f(i, j), ...n); };
  q([0, 0, 1], (i, j) => [i, j, 0]); q([0, 0, -1], (i, j) => [i, j, -1]);
  q([1, 0, 0], (i, j) => [.5, i, j - .5]); q([-1, 0, 0], (i, j) => [-.5, i, j - .5]);
  q([0, 1, 0], (i, j) => [i, .5, j - .5]); q([0, -1, 0], (i, j) => [i, -.5, j - .5]);
  return new Float32Array(d);
};
export function wall(canvas, first) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: true }); if (!gl) return null;
  // The face id travels as a varying-free uniform, so each face is its own draw.
  const pr = program(gl, VS, FS); if (!pr) return null; const u = pr.u;
  gl.useProgram(pr.p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, cube(), gl.STATIC_DRAW);
  for (const [n, o] of [['a', 0], ['b', 12]]) { const i = gl.getAttribLocation(pr.p, n); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, o); }
  gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  const made = (img) => ({ tex: texture(gl, img), w: img.naturalWidth, h: img.naturalHeight, born: performance.now() });
  let A = made(first), B = null, turn = null, raf = 0, on = false, round = 0, W = 1, H = 1, mouse = null, plan = PLANS[0], lift = plan.map(() => 0), gone = false;
  const size = () => { const r = canvas.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, r.width < 700 ? 1.5 : 1.25); W = canvas.width = Math.max(2, r.width * k | 0); H = canvas.height = Math.max(2, r.height * k | 0); if (!turn) plan = pick(); };
  const pick = () => { const s = W < H ? TALL : PLANS; const p = s[round % s.length]; lift = p.map(() => 0); return p; };
  const zoom = (p, now) => 1 + .03 * (1 - Math.cos(Math.min(1, (now - p.born) / 9000) * Math.PI)) / 2;
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  function draw(now) {
    raf = on && !gone ? requestAnimationFrame(draw) : 0;
    const asp = W / H; gl.viewport(0, 0, W, H); gl.clearColor(.075, .16, .2, 1); gl.clear(16640);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A.tex); gl.uniform2f(u.ca, ...cover(A.w, A.h, W, H)); gl.uniform1f(u.asp, asp);
    if (B) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B.tex); gl.uniform2f(u.cb, ...cover(B.w, B.h, W, H)); }
    let left = 0;
    const st = plan.map((r, i) => {
      const cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2; let p = 0;
      const over = !turn && mouse && mouse[0] > r[0] && mouse[0] < r[0] + r[2] && mouse[1] > r[1] && mouse[1] < r[1] + r[3];
      lift[i] += ((over ? .14 : 0) - lift[i]) * .12;
      if (turn) { p = Math.min(1, Math.max(0, (now - turn.t0 - Math.hypot((cx - turn.x) * asp, cy - turn.y) * 420) / 1500)); if (p < 1) left++; }
      const ax = r[2] * asp < r[3] ? 0 : 1, reach = ax ? r[3] : r[2] * asp;
      return { r, p, ax, a: turn ? ease(p) * Math.PI * 2 * turn.dir : 0, z: lift[i] + Math.sin(Math.PI * Math.min(1, p)) ** .7 * (reach + .12) };
    });
    const set = (s, mode) => {
      gl.uniform1f(u.mode, mode); gl.uniform4f(u.r, ...s.r);
      gl.uniform3f(u.q, mode ? 0 : s.a, mode ? .0 : s.z, s.ax); gl.uniform4f(u.z, s.p >= .5 ? 1 : 0, zoom(A, now), B ? zoom(B, now) : 1, Math.min(1, s.z * 1.6));
    };
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.uniform3f(u.f, 0, 0, 1);
    for (const s of st) if (s.z > .01) { set({ ...s, r: [s.r[0] + s.z * .012, s.r[1] + s.z * .03, s.r[2], s.r[3]] }, 1); gl.drawArrays(gl.TRIANGLES, 0, 6); }
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
    for (const s of st) { set(s, 0); gl.drawArrays(gl.TRIANGLES, 0, 6); if (s.z > .004) { gl.uniform3f(u.f, 0, 0, -1); gl.drawArrays(gl.TRIANGLES, 6, 6); gl.uniform3f(u.f, 0, 0, 0); gl.drawArrays(gl.TRIANGLES, 12, 24); gl.uniform3f(u.f, 0, 0, 1); } }
    if (turn && !left) { gl.deleteTexture(A.tex); A = B; B = null; const t = turn; turn = null; round++; plan = pick(); t.done(); }
  }
  const ro = new ResizeObserver(size); ro.observe(canvas); size();
  return {
    run(v) { on = v; if (v && !raf) raf = requestAnimationFrame(draw); },
    to(img, x = .8, y = .4) { if (turn) return Promise.resolve(); B = made(img); return new Promise((done) => { turn = { t0: performance.now(), x, y, dir: round % 2 ? -1 : 1, done }; }); },
    point(m) { mouse = m; }, busy: () => !!turn,
    end() { gone = true; cancelAnimationFrame(raf); ro.disconnect(); },
  };
}
