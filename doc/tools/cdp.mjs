// Pruebas en Chrome headless (Node >= 22). Uso, desde la raíz:
//   node doc/tools/cdp.mjs <archivo.html> figs   [claro|oscuro] [prefijo]        diagramas en estado final, 6 por captura, y textos encimados
//   node doc/tools/cdp.mjs <archivo.html> scroll 1400 900 [id:px ...] [prefijo=x] recorre toda la página: errores de JS, desborde, scrollies; capturas opcionales
//   node doc/tools/cdp.mjs <archivo.html> tablet                                 820×1180, achica 60 px el alto: la última sección se mueve 0 px
// Las capturas van a doc/tools/out/.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const [file, modo, ...args] = process.argv.slice(2);
const out = join(dirname(fileURLToPath(import.meta.url)), "out"); mkdirSync(out, { recursive: true });
const port = 9400 + Math.floor(Math.random() * 500), prof = mkdtempSync(join(tmpdir(), "cdp-"));
const chrome = spawn("google-chrome", ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
  `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, "about:blank"], { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let page;
for (let i = 0; i < 80 && !page; i++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === "page"); } catch {} if (!page) await sleep(250); }
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener("open", r));
let id = 0; const pend = new Map(), logs = [];
ws.addEventListener("message", ev => { const m = JSON.parse(ev.data);
  if (pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
  if (m.method === "Runtime.exceptionThrown") logs.push("EXC " + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") logs.push("ERR " + JSON.stringify(m.params.args.map(a => a.value))); });
const send = (method, params = {}) => new Promise(r => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async e => { const r = await send("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) logs.push("EVAL " + r.result.exceptionDetails.exception?.description); return r.result.result.value; };
const size = (w, h) => send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: w <= 900 });
const shot = async n => { const r = await send("Page.captureScreenshot", { format: "png" }); writeFileSync(join(out, n + ".png"), Buffer.from(r.result.data, "base64")); console.log("doc/tools/out/" + n + ".png"); };
await send("Runtime.enable"); await send("Page.enable");
let mal = false;
const abrir = async (w, h) => { await size(w, h); await send("Page.navigate", { url: "file://" + resolve(file) }); await sleep(2500); await ev("document.fonts.ready.then(()=>1)"); };

if (modo === "figs") {
  await abrir(1400, 1000);
  const antes = logs.length; // lo que falle después de desarmar la página es efecto de la prueba
  const pref = args[1] || "figs", osc = args[0] === "oscuro";
  const n = await ev(`(()=>{const v=[...document.querySelectorAll("svg[aria-label]")];
    document.documentElement.dataset.theme="${osc ? "oscuro" : "claro"}"==="oscuro"?"dark":"light";
    document.body.innerHTML='<div id=G style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px;background:var(--card)"></div>'+document.querySelector("svg[aria-hidden]").outerHTML;
    v.forEach((s,i)=>{const d=document.createElement("div");d.innerHTML="<b style='font:11px sans-serif'>#"+i+" "+s.getAttribute("aria-label").slice(0,70)+"</b>";d.append(s);d.style.border="1px solid var(--line)";G.append(d);
      s.querySelectorAll("[data-s]").forEach(e=>e.classList.add("on"));s.querySelectorAll(".draw").forEach(e=>{e.style.strokeDasharray="none"});s.style.maxHeight="none"});return v.length})()`);
  await sleep(1500);
  // textos: fuera del lienzo, encimados con otro texto, cortados por el borde de una caja o cruzados por una línea
  const r = await ev(`(()=>{const R=[];document.querySelectorAll("#G svg").forEach((s,i)=>{
    const m=s.getScreenCTM().inverse(),vb=s.viewBox.baseVal,q=e=>{const b=e.getBoundingClientRect();const a=new DOMPoint(b.left,b.top).matrixTransform(m),z=new DOMPoint(b.right,b.bottom).matrixTransform(m);return{l:a.x,t:a.y,r:z.x,b:z.y}};
    const T=[...s.querySelectorAll("text")].filter(e=>e.textContent.trim()).map(e=>{const b=q(e),h=b.b-b.t;return{e,s:e.textContent.trim().slice(0,38),l:b.l,r:b.r,t:b.t+h*.2,b:b.b-h*.2}});
    const D=[...s.querySelectorAll("rect,circle,ellipse,polygon")].filter(e=>e.getBoundingClientRect().width>14);
    const L=[...s.querySelectorAll("path,line,polyline")];
    T.forEach((a,j)=>{const p=x=>R.push("#"+i+" «"+a.s+"» "+x);
      if(a.l<vb.x+2||a.r>vb.x+vb.width-2||a.t<vb.y||a.b>vb.y+vb.height)p("se sale del lienzo");
      T.slice(j+1).forEach(b=>{if(Math.min(a.r,b.r)-Math.max(a.l,b.l)>2&&Math.min(a.b,b.b)-Math.max(a.t,b.t)>2)p("se encima con «"+b.s+"»")});
      D.forEach(d=>{const b=q(d);const x=Math.min(a.r,b.r)-Math.max(a.l,b.l),y=Math.min(a.b,b.b)-Math.max(a.t,b.t);if(x<=1||y<=1)return;
        if(d.tagName==="rect"){if(!(a.l>=b.l+1&&a.r<=b.r-1&&a.t>=b.t&&a.b<=b.b)&&!(b.l>a.l&&b.r<a.r&&b.t>=a.t&&b.b<=a.b))p("cruza el borde de una caja")}
        else if(d.tagName!=="polygon"){const cx=(b.l+b.r)/2,cy=(b.t+b.b)/2,rx=(b.r-b.l)/2,ry=(b.b-b.t)/2;const v=[[a.l,a.t],[a.r,a.t],[a.l,a.b],[a.r,a.b]].map(k=>((k[0]-cx)/rx)**2+((k[1]-cy)/ry)**2<=1);
          if(v.some(Boolean)&&!v.every(Boolean))p("cruza el borde de un círculo")}});
      L.forEach(l=>{const n=l.getTotalLength(),c=l.getScreenCTM();if(!n)return;for(let k=0;k<=80;k++){const o=l.getPointAtLength(n*k/80),w=new DOMPoint(o.x,o.y).matrixTransform(c).matrixTransform(m);
        if(w.x>a.l+1&&w.x<a.r-1&&w.y>a.t+1&&w.y<a.b-1){p("lo cruza una línea");break}}})})});return R})()`);
  console.log(n + " diagramas"); console.log(r.length ? r.join("\n") : "sin textos encimados"); mal = r.length > 0;
  const filas = await ev(`[...document.querySelectorAll("#G>div")].map(d=>[d.offsetTop,d.offsetHeight])`);
  for (let i = 0, k = 0; i < n; i += 6, k++) { const f = filas.slice(i, i + 6), y0 = f[0][0], y1 = Math.max(...f.map(x => x[0] + x[1])); await size(1400, y1 - y0 + 10); await ev(`scrollTo({top:${y0 - 4},behavior:"instant"})`); await sleep(250); await shot(`${pref}_${osc ? "osc_" : ""}${k}`); await size(1400, 1000); }
  logs.length = antes;
} else if (modo === "scroll") {
  const [w, h] = args.map(Number), pref = (args.find(a => a.startsWith("prefijo=")) || "prefijo=s" + w).slice(8), pts = args.slice(2).filter(a => /:/.test(a));
  await abrir(w, h); await ev('document.documentElement.style.scrollBehavior="auto"');
  const r = await ev(`(async()=>{const V=new Map(),S=[...document.querySelectorAll(".scrolly")];const paso=${Math.round(h * .45)};
    for(let y=0;y<document.documentElement.scrollHeight;y+=paso){scrollTo(0,y);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      S.forEach(s=>{const b=s.getBoundingClientRect();if(b.top<innerHeight&&b.bottom>0){const n=[...s.querySelectorAll(".step")].findIndex(x=>x.classList.contains("active"))+1;V.set(s,Math.max(V.get(s)||0,n))}})}
    const inc=S.filter(s=>V.get(s)!==s.querySelectorAll(".step").length).map(s=>s.querySelector("svg").getAttribute("aria-label"));
    const ancho=[...document.querySelectorAll("main *")].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&!e.closest(".tablewrap,svg")).slice(0,5).map(e=>e.tagName+"."+e.className);
    return{scrollWidth:document.documentElement.scrollWidth,innerWidth,scrollies:S.length,incompletos:inc,desbordan:ancho,alto:document.documentElement.scrollHeight}})()`);
  console.log(JSON.stringify(r)); mal = r.scrollWidth > r.innerWidth || r.incompletos.length || r.desbordan.length;
  for (const p of pts) { const [i, o] = p.split(":"); await ev(`scrollTo(0,document.getElementById("${i}").getBoundingClientRect().top+scrollY+${+o})`); await sleep(1500); await shot(`${pref}_${i}_${o}`); }
} else if (modo === "tablet") {
  await abrir(820, 1180);
  const top = () => ev(`(()=>{const s=[...document.querySelectorAll("[data-title]")].pop();return s.getBoundingClientRect().top+scrollY})()`);
  const a = await top(); await size(820, 1120); await sleep(800); const b = await top();
  console.log(`820×1180 → 820×1120: la última sección se movió ${b - a} px`); mal = a !== b;
}
console.log(logs.length ? logs.join("\n") : "sin errores de JS");
ws.close(); chrome.kill(); await sleep(300); rmSync(prof, { recursive: true, force: true, maxRetries: 5 });
process.exit(mal || logs.length ? 1 : 0);
