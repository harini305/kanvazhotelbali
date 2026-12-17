// Seven real deckchairs: two wooden frames on one pivot and a canvas sling between them.
import { program } from './gl';
const VS = `attribute vec3 a;attribute vec3 b;attribute vec3 u;uniform vec2 s;varying vec3 n;varying vec3 v;varying float y;
void main(){n=b;v=u;y=a.y;float c=.966,d=.259;vec3 p=vec3(a.x,a.y*c-a.z*d,a.y*d+a.z*c);gl_Position=vec4(p.x*s.x-1.,p.y*s.y-.74,-p.z*.12,1.);}`;
const FS = `precision mediump float;varying vec3 n;varying vec3 v;varying float y;
void main(){if(v.z>2.5){float d=length(v.xy);gl_FragColor=vec4(0.,.03,.05,.5*smoothstep(1.,.1,d));return;}
vec3 k=normalize(n);if(!gl_FrontFacing)k=-k;float l=.5+.62*max(0.,dot(k,normalize(vec3(-.4,.75,.55))));vec3 c;
if(v.z>.5){float z=abs(fract(v.x*3.)-.5)*.5;float st=step(.5,fract(v.y*6.5+z));float w=.96+.04*sin(v.x*330.)*sin(v.y*700.);
c=mix(vec3(.96,.94,.88),vec3(.95,.75,.16),st)*w;}else c=vec3(.93,.90,.83)*(.95+.05*sin(v.y*40.));
gl_FragColor=vec4(c*l,1.);}`;
const HALF = .34, L1 = 1.5, P1 = .62, P2 = .6, UP2 = .26, LC = 1.22;
export function chairs(canvas, n, open) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false }); if (!gl) return null;
  const pr = program(gl, VS, FS); if (!pr) return null; gl.useProgram(pr.p);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  ['a', 'b', 'u'].forEach((k, i) => { const l = gl.getAttribLocation(pr.p, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 36, i * 12); });
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const now = Array.from({ length: n }, (_, i) => i === open ? 1 : 0), want = now.slice(), vel = now.map(() => 0);
  const kept = now.map(() => null); let W = 2, H = 2, raf = 0, seen = false, last = 0, col = 1.3;
  function build(list, i, o) {
    const x0 = (i + .5) * col, yaw = -.62, cy = Math.cos(yaw), sy = Math.sin(yaw);
    const put = (p, nn, uv) => { const X = (q) => [q[0] * cy + q[2] * sy, q[1], -q[0] * sy + q[2] * cy]; const a = X(p); list.push(x0 + a[0], a[1], a[2], ...X(nn), ...uv); };
    const a1 = .07 + o * .78, a2 = Math.acos(Math.min(1, P1 * Math.cos(a1) / P2)), py = P1 * Math.cos(a1);
    // z runs towards the viewer, so the headrest leans to us and the seat faces the screen.
    const d1 = [0, Math.cos(a1), Math.sin(a1)], d2 = [0, Math.cos(a2), -Math.sin(a2)], at = (d, k) => [0, py + d[1] * k, d[2] * k];
    const bar = (A, B, r) => {
      const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], len = Math.hypot(...d), e = d.map((q) => q / len);
      const s = Math.abs(e[0]) > .9 ? [0, 1, 0] : [1, 0, 0], t = [e[1] * s[2] - e[2] * s[1], e[2] * s[0] - e[0] * s[2], e[0] * s[1] - e[1] * s[0]];
      for (const [m, k] of [[s, t], [t, s], [s.map((q) => -q), t], [t.map((q) => -q), s]])
        for (const [g, h] of [[-1, 0], [1, 0], [-1, 1], [-1, 1], [1, 0], [1, 1]]) put([0, 1, 2].map((c) => A[c] + d[c] * h + m[c] * r + k[c] * g * r), m, [0, h * len, 0]);
    };
    const T = at(d1, L1 - P1), S = at(d2, UP2), F = at(d1, -P1), G = at(d2, -P2);
    for (const s of [-1, 1]) { const q = (p, w) => [s * w, p[1], p[2]]; bar(q(F, HALF), q(T, HALF), .026); bar(q(G, HALF - .06), q(S, HALF - .06), .024); }
    const across = (p, w) => bar([-w, p[1], p[2]], [w, p[1], p[2]], .026); across(T, HALF + .02); across(S, HALF - .04); across(G, HALF - .06); across([0, F[1] + .1 * d1[1], F[2] + .1 * d1[2]], HALF);
    const dy = S[1] - T[1], dz = S[2] - T[2], ch = Math.hypot(dy, dz), sag = Math.sqrt(Math.max(0, .375 * ch * (LC - ch)));
    const sn = [dz / ch, -dy / ch], slack = 1 - o, N = 12, M = 3, hw = HALF - .075; // normal of the chord, turned to hang down
    const cloth = (s, w) => { const b = 4 * s * (1 - s) * sag, rip = slack * .035 * Math.sin(w * 7 + s * 9) * Math.sin(Math.PI * s); return [(w - .5) * 2 * hw * (1 - slack * .08 * Math.sin(Math.PI * s)), T[1] + dy * s + sn[0] * b * .9 + rip, T[2] + dz * s + sn[1] * b * (slack > .5 ? .6 : 1) * .5 + rip]; };
    for (let a = 0; a < N; a++) for (let b = 0; b < M; b++) for (const [g, h] of [[0, 0], [0, 1], [1, 0], [1, 0], [0, 1], [1, 1]]) {
      const s = (a + g) / N, w = (b + h) / M, p = cloth(s, w), q = cloth(s + .02, w), r = cloth(s, w + .05);
      const e = [0, 1, 2].map((c) => q[c] - p[c]), f = [0, 1, 2].map((c) => r[c] - p[c]);
      const nn = [f[1] * e[2] - f[2] * e[1], f[2] * e[0] - f[0] * e[2], f[0] * e[1] - f[1] * e[0]], l = Math.hypot(...nn) || 1; put(p, nn.map((c) => c / l), [w, s, 1]);
    }
  }
  function frame(t) {
    const dt = Math.min(.033, (t - last) / 1000 || .016); last = t; let move = false;
    for (let i = 0; i < n; i++) { vel[i] += ((want[i] - now[i]) * 130 - vel[i] * 17) * dt; now[i] += vel[i] * dt; if (Math.abs(vel[i]) > .002 || Math.abs(want[i] - now[i]) > .002) move = true; }
    const sh = [];
    for (let i = 0; i < n; i++) { const x = (i + .5) * col, o = now[i]; for (const [g, h] of [[-1, -1], [1, -1], [-1, 1], [-1, 1], [1, -1], [1, 1]]) sh.push(x + g * .52, 0, h * (.28 + .5 * Math.max(0, o)), 0, 1, 0, g, h, 3); const c = kept[i]; if (!c || c.col !== col || Math.abs(c.o - o) > .0005) { const l = []; build(l, i, Math.max(-.03, o)); kept[i] = { o, col, data: new Float32Array(l) }; } }
    gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(16640); gl.uniform2f(pr.u.s, 2 / (n * col), 2 * W / H / (n * col));
    gl.enable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sh), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, sh.length / 9);
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); for (const c of kept) { gl.bufferData(gl.ARRAY_BUFFER, c.data, gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, c.data.length / 9); }
    raf = move && seen ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!raf && seen) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { const r = canvas.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5); W = canvas.width = Math.max(2, r.width * k | 0); H = canvas.height = Math.max(2, r.height * k | 0);
    col = Math.max(1.06, 1.72 * W / H / n); wake(); }); ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }, { rootMargin: '60px' }); io.observe(canvas);
  return {
    set(i, v) { want[i] = v; wake(); }, only(i) { want.fill(0); want[i] = 1; wake(); },
    end() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); },
  };
}
