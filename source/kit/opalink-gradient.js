/* Opalink gradients. The website's own shader, packaged for any page.
   Use: <canvas data-opalink="night"></canvas> and load this file.
   Names: rise, panel, night, air, bloom.
   One hidden WebGL canvas draws them all, so any number can sit on a page.
   Pauses off screen, and holds still when a person asks for less motion. */
(() => {
const FRAG = "precision highp float;uniform vec2 r,m;uniform float t,v,h,d,kind,seed,sc,gt0,fl;\nfloat q(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}\nfloat n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(q(i),q(i+vec2(1,0)),f.x),mix(q(i+vec2(0,1)),q(i+1.),f.x),f.y);}\nfloat film(vec2 p,float k){p+=vec2(mod(k*37.,193.),mod(k*71.,227.));return (q(p)+q(p+37.7)+q(p+91.1)+q(p+153.3))*.5-1.;}\n#define C1 vec3(0.8784,0.8588,0.8863)\n#define C2 vec3(0.6549,0.6078,0.6902)\n#define C3 vec3(0.3569,0.2471,0.4549)\n#define C4 vec3(0.1686,0.0706,0.2196)\n#define C5 vec3(0.3333,0.2510,0.3725)\n#define C6 vec3(0.8118,0.7647,0.8314)\n#define FA vec3(0.5373,0.4667,0.5608)\n#define FB vec3(0.8627,0.8275,0.8784)\nvec3 pal(float x,vec3 base){\nvec3 c=mix(base,C1,smoothstep(0.,.18,x));\nc=mix(c,C2,smoothstep(.14,.36,x));c=mix(c,C3,smoothstep(.31,.5,x));c=mix(c,C4,smoothstep(.46,.64,x));\nc=mix(c,C5,smoothstep(.64,.82,x));return mix(c,C6,smoothstep(.78,1.05,x));}\nvec3 split(float x,float k,vec3 b){k*=smoothstep(.12,.45,x);return vec3(pal(x+k,b).r,pal(x,b).g,pal(x-k,b).b);}\nvoid main(){vec2 f=gl_FragCoord.xy;float s=min(r.x,r.y);vec2 u=f/r,a=(f-.5*r)/s,M=(m-.5*r)/s;vec3 c;float amt=1.;\n\nif(abs(fl)>.0005){float k=fl*(kind>2.5&&kind<3.5?smoothstep(0.,.25,1.-u.y):1.);u+=k*vec2(.05*(n(vec2(u.y*2.3+seed,t*.3))-.5),.03+.15*(n(vec2(u.x*2.6+seed*3.1,t*.35))-.5));}\nfloat near=h*exp(-dot(a-M,a-M)*5.);\nif(kind<.5){vec2 p=a;p+=(p-M)*near*-.35;\nfloat w=n(p*1.1+vec2(t*.05,-t*.035)),e=n(p*1.5+vec2(w*1.7-t*.03,w*1.2+3.));\nfloat x=smoothstep(.42,.95,e*.75+w*.35)*.34+near*.12;\nx*=smoothstep(1.5,.3,length(a*vec2(min(r.y/r.x,1.)*1.5,1.2)));\nc=mix(vec3(1),vec3(.70,.735,.785),x*v*2.1);amt=smoothstep(0.,.12,x*v);}\nelse if(kind<1.5){float y=u.y,W=u.x;\nfloat w=.16*sin(W*3.1+t*.4+seed)+.12*(n(vec2(W*2.2+seed,t*.22))-.5)*2.;w=w*smoothstep(1.,.35,y)*.8+near*.1;\nfloat x=v*(1.+w)-pow(clamp(y,.0001,1.1),.8)*1.04-.05*(1.-v);x=max(x,.1*v*(1.-y*.6))*smoothstep(0.,.12,v);\nc=split(clamp(x,0.,1.05),.03,vec3(.957,.949,.961));amt=smoothstep(0.,.2,x);}\nelse if(kind<2.5){vec2 p=vec2((u.x-.5)*min(r.x/r.y,1.7),1.-u.y);p.x+=.06*sin(t*.3);\nfloat R=.78+v*.45,l=smoothstep(R*1.25,0.,length(p*vec2(.8,1.)+vec2(0,.12))+(n(p*2.5+t*.12)-.5)*.16);l+=near*.1;\nvec3 warm=mix(C5*.8,C6*.86,smoothstep(.35,1.,l));vec3 cool=mix(C4*1.3,C2*.8,smoothstep(.45,1.1,l));\nc=mix(C4*.72,mix(cool,warm,smoothstep(.1,.8,l)),l*l*(1.25-.35*l));}\nelse if(kind<3.5){float A=r.x/r.y,y=1.-u.y,X=u.x*max(A,.75);X+=near*(X-m.x/r.x*max(A,.75))*-.5;\nfloat w=n(vec2(X*1.5+t*.035,y*.8-t*.03)),z=n(vec2(X*3.2+w*1.6-t*.05,y*.55+4.));\nfloat melt=smoothstep(-.02,.36,y+((w-.5)*.3+(z-.5)*.16)*smoothstep(0.,.16,y)*.7)*smoothstep(0.,.05,y);\nc=split(melt*.62,.02,vec3(1));\n\nfloat wide=smoothstep(.9,1.4,A),b=u.x,line=mix(.40+.05*sin(b*3.4+t*.12)-.06*b,.385+.045*sin(b*4.+t*.1)+.62*smoothstep(.56,1.08,b),wide)+(w-.5)*.12-near*.05;\nfloat D=(y-line)/mix(1.,1.+2.2*smoothstep(.56,.8,b)*smoothstep(1.25,.9,b),wide);\nvec3 e=vec3(D-.004,D,D+.004),L=exp(-max(-e,0.)*mix(9.,7.5,wide))*exp(-max(e,0.)*mix(19.,15.,wide));L*=smoothstep(.1,.34,y)*smoothstep(.96,.8,y)*mix(1.,smoothstep(.22,.8,b),wide);\nvec3 tint=mix(FA,FB,smoothstep(.35,.95,b+D*1.6+(z-.5)*.5));\nvec3 K=L*mix(.72,.9,wide)*smoothstep(.3,.62,melt),lit=mix(c,tint,K);\n\nfloat deep=y+(w-.5)*.12;vec3 night=mix(c,vec3(.098,.043,.133),smoothstep(.2,.42,deep));night=mix(night,vec3(.066,.031,.092),smoothstep(.34,.6,deep));night=mix(night,vec3(.042,.021,.058),smoothstep(.5,.85,deep));\nfloat glow=smoothstep(.015,.3,dot(K,vec3(.333)));c=mix(mix(night,tint,K),lit,glow);amt=smoothstep(.02,.3,melt)*mix(1.,.6,smoothstep(.35,.7,deep)*(1.-glow));}\nelse if(kind>4.5){\nfloat w=n(vec2(u.x*1.6-t*.12,u.y*.7+t*.05)),s1=u.x*5.2-t*.62;\nfloat line=.50+.19*sin(s1)+.055*sin(s1*.53+1.3)+(w-.5)*.12+near*.10,D=u.y-line;\nvec3 above=mix(vec3(.545,.445,.800),vec3(.610,.520,.825),smoothstep(.02,.5,D)),below=mix(vec3(.415,.300,.710),vec3(.315,.190,.570),smoothstep(0.,.55,-D));\nc=mix(below,above,smoothstep(-.13,.12,D));\nc=mix(c,vec3(.690,.480,.785),exp(-D*D/.0075)*.72);}\nelse{\n\nfloat E=kind>4.2?.25:0.,A=r.x/r.y/(1.-E),wide=smoothstep(.8,2.,A),y=max(0.,(u.y-E)/(1.-E)),X=u.x*max(A,1.),mx=m.x/r.x*max(A,1.);X+=near*(X-mx)*-.45;float b=X/max(A,1.);\nfloat w=n(vec2(X*1.3+t*.05+sc*.35,y*.9-t*.03)),z=n(vec2(X*2.6+w*1.5-t*.045,y*.7+4.-sc*.2));\nfloat c0=.42+.2*sin(sc*1.1),side=pow(clamp(abs(b-c0)/max(c0,1.-c0),0.,1.),2.2);\nfloat H=(mix(.38,.27,wide)+mix(.10,.36,wide)*side+(w-.5)*.34+(z-.5)*.10+near*.16)*v;\nfloat x=.60*smoothstep(0.,1.,(H-y)/max(H+.12,.05))*smoothstep(.0,.35,v)*mix(.72,1.,v)*smoothstep(1.,.7,y);\nc=split(x,.022,vec3(1));\n\nfloat line=H*(.37+.09*sin(b*4.2+t*.13+sc)+(z-.5)*.22)+near*.03,D=(y-line)/(1.+1.1*smoothstep(.62,.95,b));\nvec3 e=vec3(D-.008,D,D+.008),L=exp(-max(e,0.)*30.)*exp(-max(-e,0.)*11.);\nc=mix(c,mix(FB,vec3(1.,.955,.93),.55),L*smoothstep(.1,.4,x)*mix(.62,.9,smoothstep(.2,.8,b)));\namt=smoothstep(.0,.2,x);}\n\n\nfloat gt=gt0*7.,gk=floor(gt),gm=smoothstep(0.,1.,fract(gt));\nfloat g=(film(f+seed,gk)*(1.-gm)+film(f+seed,gk+1.)*gm)/sqrt(gm*gm+(1.-gm)*(1.-gm));\nfloat lum=dot(c,vec3(.3,.59,.11));c+=g*amt*(.048+.135*sqrt(clamp(lum*(1.-lum),0.,.25)));\nc+=(q(f+211.)-.5)/255.;gl_FragColor=vec4(c,1);}";
const KIND = { rise: 1, panel: 2, night: 3, air: 4, bloom: 5 };
const still = matchMedia("(prefers-reduced-motion:reduce)");
let gl, U, surface;
function start() {
  if (gl !== undefined) return gl;
  surface = document.createElement("canvas");
  gl = surface.getContext("webgl", { alpha: false, antialias: false, preserveDrawingBuffer: true }) || null;
  if (!gl) return null;
  const P = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"], [gl.FRAGMENT_SHADER, FRAG]]) {
    const x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); gl.attachShader(P, x);
  }
  gl.linkProgram(P);
  if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return (gl = null);
  gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(P, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  U = {}; for (const k of ["r", "m", "t", "v", "h", "d", "kind", "seed", "sc", "gt0", "fl"]) U[k] = gl.getUniformLocation(P, k);
  return gl;
}
/* Draw one frame and return the WebGL canvas. o: name,w,h,t,grain,v,hover,mx,my,seed */
function draw(o) {
  if (!start()) return null;
  const { name = "night", w, h, t = 16, grain = 0, v = 1, hover = 0, mx = w / 2, my = h / 2, seed = 0.8 } = o;
  if (surface.width !== w || surface.height !== h) { surface.width = w; surface.height = h; }
  gl.viewport(0, 0, w, h);
  gl.uniform2f(U.r, w, h); gl.uniform2f(U.m, mx, h - my);
  const f = { t, v, h: hover, d: 2, kind: KIND[name], seed, sc: 0, gt0: grain, fl: 0 };
  for (const k in f) gl.uniform1f(U[k], f[k]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  return surface;
}
const items = new Set(); let ticking = false, last = 0;
function paint(it, now) {
  const c = it.el, d = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d);
  if (!w || !h) return;
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  it.v += (it.to - it.v) * 0.07; it.h += (it.over - it.h) * 0.06;
  const g = draw({ name: it.name, w, h, t: it.seed * 9 + now / 1000, grain: now / 1000, v: it.v, hover: it.h, mx: it.mx * d, my: it.my * d, seed: it.seed });
  if (g) c.getContext("2d").drawImage(g, 0, 0);
}
function loop(now) {
  let busy = false;
  if (now - last > 32) { last = now;
    for (const it of items) if (it.seen) { if (it.to || it.v > 0.004) paint(it, now); } }
  for (const it of items) if (it.seen && (it.to || it.v > 0.004)) busy = true;
  if (busy && !still.matches && !document.hidden) requestAnimationFrame(loop); else ticking = false;
}
const wake = () => {
  if (still.matches) { for (const it of items) if (it.seen) { it.v = it.to; paint(it, 16000); } return; }
  if (!ticking) { ticking = true; requestAnimationFrame(loop); }
};
const eye = new IntersectionObserver(es => { for (const e of es) { e.target._op.seen = e.isIntersecting; } wake(); });
function add(el) {
  if (el._op || !start()) return;
  const onHover = el.dataset.on === "hover", box = el.parentElement;
  const it = (el._op = { el, name: el.dataset.opalink, seed: 0.3 + (items.size * 0.37) % 2, v: onHover ? 0 : 1, to: onHover ? 0 : 1, h: 0, over: 0, mx: 0, my: 0, seen: false });
  items.add(it); eye.observe(el);
  box.addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; const r = el.getBoundingClientRect(); it.mx = e.clientX - r.left; it.my = e.clientY - r.top; it.over = 1; });
  box.addEventListener("pointerleave", () => { it.over = 0; if (onHover) it.to = 0; wake(); });
  if (onHover) { box.addEventListener("pointerenter", () => { it.to = 1; wake(); }); box.addEventListener("focusin", () => { it.to = 1; wake(); }); box.addEventListener("focusout", () => { it.to = 0; wake(); }); }
}
const scan = (root = document) => { root.querySelectorAll("canvas[data-opalink]").forEach(add); wake(); };
document.addEventListener("visibilitychange", wake);
window.OpalinkGradient = { draw, scan };
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => scan()) : scan();
})();
