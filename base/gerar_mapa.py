#!/usr/bin/env python3
"""Gera src/mapa-europa.json a partir do Natural Earth 1:50m (domínio público).
Projeção azimutal equivalente de Lambert centrada em 10° E, 52° N (a habitual nos mapas da Europa).
Recorta o retângulo da Europa, simplifica as linhas e põe os Açores num quadro à parte."""
import json, math, sys

FONTE = sys.argv[1]
DESTINO = sys.argv[2]
L0, P0 = math.radians(10), math.radians(52)
R = 6371.0


def proj(lon, lat):
    l, p = math.radians(lon), math.radians(lat)
    c = 1 + math.sin(P0) * math.sin(p) + math.cos(P0) * math.cos(p) * math.cos(l - L0)
    k = math.sqrt(2 / c)
    x = R * k * math.cos(p) * math.sin(l - L0)
    y = R * k * (math.cos(P0) * math.sin(p) - math.sin(P0) * math.cos(p) * math.cos(l - L0))
    return x, -y


# quadro: de Portugal/Irlanda/Islândia até à Ucrânia, do Norte da Noruega até à Madeira/Creta
pts = [proj(*q) for q in [(-24.5, 66.6), (-10.6, 52), (-13.5, 36.0), (-9.5, 36.5), (30, 71.3), (41, 47), (35, 35), (24, 34.8), (44, 60)]]
xs, ys = [p[0] for p in pts], [p[1] for p in pts]
X0, X1, Y0, Y1 = min(xs) - 60, max(xs) + 40, min(ys) - 50, max(ys) + 40
W = 1000.0
ESC = W / (X1 - X0)
H = (Y1 - Y0) * ESC
print(f"quadro {W:.0f} x {H:.0f} · {1/ESC:.1f} km por unidade")


def tela(lon, lat):
    x, y = proj(lon, lat)
    return ((x - X0) * ESC, (y - Y0) * ESC)


# Açores: deslocados para um quadro no Atlântico (canto inferior esquerdo, acima da Madeira)
AZ_DESL = None


def clip(ring, xmin, ymin, xmax, ymax):
    def corta(pol, dentro, inter):
        out = []
        for i in range(len(pol)):
            a, b = pol[i - 1], pol[i]
            if dentro(b):
                if not dentro(a):
                    out.append(inter(a, b))
                out.append(b)
            elif dentro(a):
                out.append(inter(a, b))
        return out
    def ix(x0):
        return lambda a, b: (x0, a[1] + (b[1] - a[1]) * (x0 - a[0]) / (b[0] - a[0]))
    def iy(y0):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (y0 - a[1]) / (b[1] - a[1]), y0)
    pol = ring
    for dentro, inter in [(lambda p: p[0] >= xmin, ix(xmin)), (lambda p: p[0] <= xmax, ix(xmax)),
                          (lambda p: p[1] >= ymin, iy(ymin)), (lambda p: p[1] <= ymax, iy(ymax))]:
        if not pol:
            break
        pol = corta(pol, dentro, inter)
    return pol


def dp(pts, tol):
    if len(pts) < 3:
        return pts
    a, b = pts[0], pts[-1]
    dmax, idx = 0, 0
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = math.hypot(dx, dy) or 1e-9
    for i in range(1, len(pts) - 1):
        p = pts[i]
        d = abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / n if (dx or dy) else math.hypot(p[0] - a[0], p[1] - a[1])
        if d > dmax:
            dmax, idx = d, i
    if dmax > tol:
        return dp(pts[:idx + 1], tol)[:-1] + dp(pts[idx:], tol)
    return [a, b]


def simplificar(ring, tol):
    if len(ring) < 4:
        return ring
    # dividir o anel em duas metades para o DP funcionar com anéis fechados
    m = len(ring) // 2
    s = dp(ring[:m + 1], tol)[:-1] + dp(ring[m:] + [ring[0]], tol)[:-1]
    return s


def area(r):
    return 0.5 * sum(r[i - 1][0] * r[i][1] - r[i][0] * r[i - 1][1] for i in range(len(r)))


def centroide(r):
    a = area(r) or 1e-9
    cx = sum((r[i - 1][0] + r[i][0]) * (r[i - 1][0] * r[i][1] - r[i][0] * r[i - 1][1]) for i in range(len(r))) / (6 * a)
    cy = sum((r[i - 1][1] + r[i][1]) * (r[i - 1][0] * r[i][1] - r[i][0] * r[i - 1][1]) for i in range(len(r))) / (6 * a)
    return cx, cy


def caminho(aneis):
    partes = []
    for r in aneis:
        partes.append("M" + "L".join(f"{x:.1f},{y:.1f}".replace(".0,", ",").rstrip("0").rstrip(".") if False else f"{round(x,1):g},{round(y,1):g}" for x, y in r) + "Z")
    return "".join(partes)


JUNTAR = {"AX": "FI", "JE": "GB", "GG": "GB", "IM": "GB", "FO": "DK"}
NOMES = {  # nome com artigo, como aparece nas mensagens («Isso é a França.»)
    "PT": "Portugal", "ES": "a Espanha", "FR": "a França", "IT": "a Itália", "DE": "a Alemanha", "GB": "o Reino Unido",
    "IE": "a Irlanda", "NL": "os Países Baixos", "BE": "a Bélgica", "LU": "o Luxemburgo", "CH": "a Suíça", "AT": "a Áustria",
    "PL": "a Polónia", "CZ": "a Chéquia", "SK": "a Eslováquia", "HU": "a Hungria", "SI": "a Eslovénia", "HR": "a Croácia",
    "BA": "a Bósnia e Herzegovina", "RS": "a Sérvia", "ME": "o Montenegro", "XK": "o Kosovo", "AL": "a Albânia",
    "MK": "a Macedónia do Norte", "GR": "a Grécia", "BG": "a Bulgária", "RO": "a Roménia", "MD": "a Moldávia",
    "UA": "a Ucrânia", "BY": "a Bielorrússia", "LT": "a Lituânia", "LV": "a Letónia", "EE": "a Estónia", "FI": "a Finlândia",
    "SE": "a Suécia", "NO": "a Noruega", "DK": "a Dinamarca", "IS": "a Islândia", "RU": "a Rússia", "TR": "a Turquia",
    "CY": "o Chipre", "MT": "Malta", "AD": "Andorra", "MC": "o Mónaco", "SM": "São Marinho", "VA": "o Vaticano", "LI": "o Listenstaine",
    "MA": "Marrocos", "DZ": "a Argélia", "TN": "a Tunísia", "LY": "a Líbia", "EG": "o Egito", "GE": "a Geórgia", "AM": "a Arménia",
    "AZ": "o Azerbaijão", "KZ": "o Cazaquistão", "SY": "a Síria", "IQ": "o Iraque", "IR": "o Irão", "LB": "o Líbano", "IL": "Israel",
    "PS": "a Palestina", "JO": "a Jordânia", "SA": "a Arábia Saudita",
}
FORA = {"MA", "DZ", "TN", "LY", "EG", "GE", "AM", "AZ", "KZ", "SY", "IQ", "IR", "LB", "IL", "PS", "JO", "SA"}
# posição dos nomes (em graus), onde o centro geométrico não fica bem
ROTULO = {"NO": (9.5, 61.5), "SE": (15.5, 62.5), "FI": (26, 63), "GB": (-1.8, 52.8), "GR": (22, 39.6), "HR": (16.0, 45.3),
          "IT": (12.6, 42.8), "FR": (2.4, 46.8), "DK": (9.3, 56.2), "RU": (38, 56), "PT": (-8.0, 39.8), "ES": (-3.7, 40.2),
          "NL": (5.6, 52.3), "BE": (4.6, 50.6), "IE": (-8, 53.2), "DE": (10.3, 51.1), "PL": (19.2, 52.1), "UA": (31.5, 49.0),
          "AT": (14.3, 47.6), "CH": (8.2, 46.8), "IS": (-18.6, 64.9), "CZ": (15.4, 49.8), "TR": (33, 39.3), "HU": (19.3, 47.1),
          "RO": (24.9, 45.9), "BG": (25.3, 42.7)}

g = json.load(open(FONTE, encoding="utf-8"))
paises = {}
TOL = 0.55
for f in g["features"]:
    q = f["properties"]
    cod = q["ISO_A2_EH"]
    cod = JUNTAR.get(cod, cod)
    if cod not in NOMES:
        continue
    geom = f["geometry"]
    polis = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
    for pol in polis:
        for k, anel in enumerate(pol):
            lon0 = sum(p[0] for p in anel) / len(anel)
            lat0 = sum(p[1] for p in anel) / len(anel)
            acores = cod == "PT" and lon0 < -24
            madeira = cod == "PT" and -24 <= lon0 < -15
            r = [tela(lon, lat) for lon, lat in anel]
            ilha = acores or madeira
            r = simplificar(r, TOL if not ilha else 0.2)
            if not ilha:
                r = clip(r, -2, -2, W + 2, H + 2)
            if len(r) < 3:
                continue
            a = abs(area(r))
            if a < (0.08 if ilha else 2.2) and k == 0:
                continue
            if k > 0 and a < 2.2:
                continue
            d = paises.setdefault(cod, {"aneis": [], "acores": [], "madeira": []})
            (d["acores"] if acores else d["madeira"] if madeira else d["aneis"]).append(r)

# Regiões autónomas: dois quadros no Atlântico, no canto inferior esquerdo (escala 1,6)
def quadro(aneis, x0, y0, esc, margem=14, topo=26):
    mx = min(x for r in aneis for x, y in r); my = min(y for r in aneis for x, y in r)
    novos = [[(x0 + margem + (x - mx) * esc, y0 + topo + (y - my) * esc) for x, y in r] for r in aneis]
    Mx = max(x for r in novos for x, y in r); My = max(y for r in novos for x, y in r)
    return novos, [round(x0, 1), round(y0, 1), round(max(Mx + margem, x0 + 78), 1), round(My + 12, 1)]
ESC_I = 1.1
pt = paises["PT"]
az, box_az = quadro(pt["acores"], 8, 300, ESC_I)
md, box_md = quadro(pt["madeira"], 8, box_az[3] + 10, 1.6)
pt["aneis"] += az + md
saida = {"versao": 1, "fonte": "Natural Earth 1:50m (domínio público), projeção de Lambert", "largura": round(W), "altura": round(H),
         "quadros": [["Açores"] + box_az, ["Madeira"] + box_md], "paises": {}}
for cod, d in paises.items():
    aneis = d["aneis"]
    if not aneis:
        continue
    maior = max(aneis, key=lambda r: abs(area(r)))
    if cod in ROTULO:
        lx, ly = tela(*ROTULO[cod])
    else:
        lx, ly = centroide(maior)
    saida["paises"][cod] = {"nome": NOMES[cod], "d": caminho(aneis), "x": round(lx, 1), "y": round(ly, 1)}
    if cod in FORA:
        saida["paises"][cod]["fora"] = True
json.dump(saida, open(DESTINO, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(len(saida["paises"]), "países ·", round(len(json.dumps(saida, ensure_ascii=False)) / 1024), "KB")
