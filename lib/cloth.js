// A photo arrives as loose canvas and is pulled tight from its corners.
// One shared WebGL canvas draws every photo, then copies the picture into that photo's own 2D canvas.
import { program, texture, cover } from './gl';
const NX = 34, NY = 24;
const VS = `attribute vec2 a;uniform vec4 t;uniform vec2 o;uniform float s;varying vec2 v;varying vec3 n;
float ten(vec2 p){return mix(mix(t.x,t.y,p.x),mix(t.z,t.w,p.x),p.y);}
vec3 at(vec2 p){float k=ten(p),l=1.-k;vec2 q=mix(mix(o,vec2(.5),.55)+(p-.5)*.3,p,k);
q+=l*.05*vec2(sin(p.y*11.+s),cos(p.x*10.+s));
float z=.5*sin(p.x*9.+p.y*5.+s)+.34*sin(p.y*14.-p.x*7.+s*2.)+.2*sin((p.x+p.y)*23.+s);
return vec3(q,z*l*.11);}
void main(){vec3 p=at(a),x=at(a+vec2(.01,0.))-p,y=at(a+vec2(0.,.01))-p;n=normalize(cross(x,y));v=a;gl_Position=vec4(p.xy*2.-1.,-p.z*2.,1.);}`;
const FS = `precision mediump float;uniform sampler2D m;uniform vec2 c;varying vec2 v;varying vec3 n;
void main(){vec3 k=normalize(n);float d=dot(k,normalize(vec3(-.45,.6,.75)))-.707;
gl_FragColor=vec4(texture2D(m,(v-.5)*c+.5).rgb*clamp(1.+d*1.25,.3,1.6),1.);}`;
let cv, gl, pr, buf, count, dead, raf = 0; const jobs = new Set();
function start() {
  if (gl || dead) return;
  cv = document.createElement('canvas'); gl = cv.getContext('webgl', { alpha: true, antialias: true, preserveDrawingBuffer: true });
  pr = gl && program(gl, VS, FS); if (!pr) { dead = true; gl = null; return; }
  cv.addEventListener('webglcontextlost', () => { dead = true; gl = null; jobs.forEach((j) => j.end()); jobs.clear(); });
  const d = [];
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) d.push((x + i) / NX, (y + j) / NY);
  count = d.length / 2; buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr.p, 0, 'a'); gl.linkProgram(pr.p);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.useProgram(pr.p); gl.enable(gl.DEPTH_TEST);
  for (const k of ['t', 'o', 's', 'c', 'm']) pr.u[k] = gl.getUniformLocation(pr.p, k);
}
const back = (x) => { x = Math.min(1, Math.max(0, x)); const c = 1.1; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
function frame(now) {
  raf = 0;
  for (const j of jobs) {
    j.t0 ||= now; const t = (now - j.t0) / j.ms;
    const { w, h } = j; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(16640); gl.bindTexture(gl.TEXTURE_2D, j.tex);
    const o = [[0, 0], [1, 0], [0, 1], [1, 1]][j.corner];
    const k = [0, 1, 2, 3].map((i) => { const far = (i % 2 !== o[0]) + ((i >> 1) !== o[1]); return back((t - far * 0.14) / 0.72); });
    gl.uniform4f(pr.u.t, ...k); gl.uniform2f(pr.u.o, ...o); gl.uniform1f(pr.u.s, j.corner * 1.7 + 1); gl.uniform2f(pr.u.c, ...j.c);
    gl.drawArrays(gl.TRIANGLES, 0, count);
    j.ctx.clearRect(0, 0, w, h); j.ctx.drawImage(cv, 0, 0);
    if (t >= 1) { gl.deleteTexture(j.tex); jobs.delete(j); j.end(); }
  }
  if (jobs.size) raf = requestAnimationFrame(frame);
}
export function pull(canvas, img, corner = 0, ms = 1150) {
  start(); const r = canvas.getBoundingClientRect();
  if (!gl || r.width < 4) return Promise.resolve();
  const k = Math.min(1, 1100 / r.width), w = canvas.width = Math.round(r.width * k), h = canvas.height = Math.round(r.height * k);
  return new Promise((end) => {
    jobs.add({ tex: texture(gl, img), w, h, corner, ms, end, ctx: canvas.getContext('2d'), c: cover(img.naturalWidth, img.naturalHeight, w, h) });
    raf ||= requestAnimationFrame(frame);
  });
}
