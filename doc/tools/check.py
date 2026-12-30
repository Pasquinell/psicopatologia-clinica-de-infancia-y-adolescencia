"""Chequeos estáticos.  Uso, desde la raíz:  python3 -I doc/tools/check.py [archivo.html]

HTML: balance de etiquetas, ids duplicados, enlaces # rotos (fuera de <script>), imágenes ausentes, vh crudo.
Scrollies: el data-s máximo no supera la cantidad de pasos y todos los pasos suman algo.
Bloques: anatomía completa, ficha en los bloques con data-cuadro, consignas del banco cubiertas (Q01-Q38).
Texto de los diagramas: ningún tamaño por debajo de 13 px.
Pendientes: coinciden los comentarios, los data-pendiente y la tabla de doc/README.md.
Texto prohibido: se busca en todo lo que se publica (la lista está fuera de git).
Con un archivo parcial como argumento se omiten el banco completo, los pendientes y los enlaces a otros bloques.
"""
import glob, os, re, sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PARCIAL = len(sys.argv) > 1
FILE = sys.argv[1] if PARCIAL else os.path.join(ROOT, "index.html")
src = open(FILE, encoding="utf-8").read()
VOID = set("area base br col embed hr img input link meta source track wbr path circle rect line ellipse polygon polyline stop use".split())
problems = []


class P(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []

    def handle_starttag(self, tag, attrs):
        if tag not in VOID:
            self.stack.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if self.stack and self.stack[-1][0] == tag:
            self.stack.pop()
            return
        problems.append("línea %d: </%s> no coincide con %s" % (self.getpos()[0], tag, self.stack[-1:]))
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break


p = P()
p.feed(src)
problems += ["sin cerrar: <%s> línea %d" % s for s in p.stack]
doc = re.sub(r"<script>.*?</script>", "", src, flags=re.S)
linea = lambda i: src.count("\n", 0, i) + 1

# scrollies
sc = re.split(r'(?=<div class="scrolly)', doc)[1:]
for c in sc:
    izq, _, der = c.partition('<div class="fig">')
    svg = der.split("</svg>", 1)[0]
    lab = (re.search(r'aria-label="([^"]+)"', svg) or [0, "?"])[1]
    pasos = izq.count('<div class="step"')
    ss = {int(x) for x in re.findall(r'data-(?:s|off)="(\d+)"', svg)}
    if not ss or max(ss) > pasos:
        problems.append("scrolly «%s»: data-s máx %s, %d pasos" % (lab, max(ss, default=0), pasos))
    falta = set(range(1, pasos + 1)) - ss
    if falta:
        problems.append("scrolly «%s»: los pasos %s no cambian el diagrama" % (lab, sorted(falta)))

# ids, enlaces, imágenes, vh
ids = re.findall(r'\sid="([^"]+)"', doc)
for x in sorted({x for x in ids if ids.count(x) > 1}):
    problems.append("id duplicado: " + x)
for r in sorted(set(re.findall(r'href="#([^"]+)"', doc)) - set(ids)):
    if not (PARCIAL and re.fullmatch(r"[bru]\d+|c|taller|simulacro|glosario|bibliografia", r)):
        problems.append("enlace roto: #" + r)
for i in sorted(set(re.findall(r'src="(img/[^"]+)"', doc))):
    if not os.path.exists(os.path.join(ROOT, i)):
        problems.append("imagen ausente: " + i)
if [x for x in re.findall(r"[\d.]+vh\b", src) if x != "1vh"]:
    problems.append("vh crudo: usar calc(var(--vh,1vh)*N)")

for x in re.findall(r'<text[^>]*font-size[:=]"?\s*([\d.]+)', doc):
    if float(x) < 13:
        problems.append("texto de diagrama a %s px (mínimo 13)" % x)

# anatomía
bloques = re.findall(r'<section class="bloque" id="([^"]+)"([^>]*)>(.*?)(?=<section class="(?:bloque|repaso|sec)"|<header class="tema-h|</main>)', doc, flags=re.S)
for bid, at, c in bloques:
    for need in ('class="bnum"', 'class="card ctx"', 'class="card prob"', 'class="scrolly', 'class="call caso"', 'class="tri"',
                 'class="errores"', 'class="practica"', '<details class="preg"', 'class="fuentes"', 'class="fte"', 'class="chip cla"'):
        if need not in c:
            problems.append("%s: falta %s" % (bid, need))
    if "icticio" not in c:
        problems.append(bid + ": el caso no dice que es ficticio")
    if "data-cuadro" in at and 'class="ficha"' not in c:
        problems.append(bid + ": falta la ficha")
for f in re.findall(r'<div class="ficha">(.*?)</dl>', doc, flags=re.S):
    dt = re.findall(r"<dt>([^<]+)</dt>", f)
    if dt != ["Cómo se presenta", "Edad y evolución", "Cómo se entiende", "Con qué se confunde", "Qué mirar en el entorno"]:
        problems.append("ficha con otros campos: %s" % dt)
for m in re.finditer(r'<details class="preg"[^>]*>(.*?)</details>', doc, flags=re.S):
    if 'class="def"' not in m[1]:
        problems.append("respuesta sin definición inicial (p.def): " + re.sub(r"<[^>]+>", " ", m[1]).split("?")[0].strip()[:80])
banco = set(re.findall(r"Q\d\d", " ".join(re.findall(r'data-q="([^"]+)"', doc))))

if not PARCIAL:
    for q in ["Q%02d" % i for i in range(1, 39)]:
        if q not in banco:
            problems.append("consigna del banco sin responder: " + q)
    # pendientes
    rd = open(os.path.join(ROOT, "doc", "README.md"), encoding="utf-8").read()
    sec = rd.partition("\n## Material pendiente\n")[2].split("\n## ", 1)[0]
    s = {"INICIO": set(re.findall(r"PENDIENTE:INICIO ([\w-]+) \|", src)), "FIN": set(re.findall(r"PENDIENTE:FIN ([\w-]+) -->", src)),
         "data-pendiente": set(re.findall(r'data-pendiente="([^"]+)"', src)), "doc/README.md": set(re.findall(r"^\| `([\w-]+)` \|", sec, flags=re.M))}
    if len({frozenset(v) for v in s.values()}) > 1:
        problems.append("pendientes que no coinciden: %s" % {k: sorted(v) for k, v in s.items()})
    for x in sorted(s["INICIO"]):
        print("pendiente %s: index.html línea %d" % (x, linea(src.index("PENDIENTE:INICIO " + x))))

# texto prohibido
pf = os.path.join(ROOT, "trabajo", "prohibido.txt")
if os.path.exists(pf):
    BAD = [x.strip() for x in open(pf, encoding="utf-8") if x.strip() and not x.startswith("#")]
    pub = [FILE] if PARCIAL else [FILE] + [os.path.join(ROOT, x) for x in ("README.md", "CLAUDE.md", ".gitignore")] + \
        [x for x in glob.glob(os.path.join(ROOT, "doc", "**", "*"), recursive=True) if os.path.isfile(x) and os.sep + "out" + os.sep not in x]
    for f in pub:
        if not os.path.exists(f):
            problems.append("falta el archivo " + os.path.relpath(f, ROOT))
            continue
        t = open(f, encoding="utf-8").read()
        for b in BAD:
            m = re.search(b[3:] if b.startswith("re:") else re.escape(b), t, flags=re.I)
            if m:
                problems.append("texto prohibido en %s línea %d: %r" % (os.path.relpath(f, ROOT), t.count("\n", 0, m.start()) + 1, m[0]))
else:
    print("aviso: no está la lista de texto prohibido; ese control se omite")

print("%d bloques, %d scrollies, %d preguntas, %d consignas del banco, %d KB" % (
    len(bloques), len(sc), doc.count('<details class="preg"'), len(banco), len(src.encode()) // 1024))
print("\n".join(problems) if problems else "OK: sin problemas")
sys.exit(bool(problems))
