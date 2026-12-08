"""Gera src/componentes/IlustracaoIsometrica.tsx, a ilustração da tela inicial.

Projeção isométrica: x e y ficam no chão e z aponta para cima. Um ponto (x, y, z)
vai para a tela em
    tela_x = (x - y) * cos(30°) * U
    tela_y = (x + y) * sen(30°) * U - z * U
Cada caixa mostra três faces: o topo, a frente da esquerda (y máximo) e a frente
da direita (x máximo). As peças são desenhadas de trás para a frente, então a da
frente cobre a de trás. O texto deitado numa face usa uma matriz que leva os
eixos do texto para os eixos daquela face.

Uso (na pasta frontend):  python3 scripts/gerar_ilustracao.py
"""

import math
from pathlib import Path

U = 30.0  # tamanho de uma unidade do chão, em pixels
C = math.cos(math.radians(30))
SAIDA = Path(__file__).resolve().parent.parent / "src" / "componentes" / "IlustracaoIsometrica.tsx"


def iso(x, y, z):
    return ((x - y) * C * U, (x + y) * 0.5 * U - z * U)


class Cena:
    def __init__(self):
        self.elementos = []
        self.pontos = []

    def poligono(self, pontos3, classe):
        pontos = [iso(*p) for p in pontos3]
        self.pontos.extend(pontos)
        texto = " ".join(f"{a:.1f},{b:.1f}" for a, b in pontos)
        self.elementos.append(f'<polygon className="{classe}" points="{texto}" />')

    def caixa(self, x0, x1, y0, y1, z0, z1, tom):
        self.poligono([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)], f"iso-{tom}-esq")
        self.poligono([(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)], f"iso-{tom}-dir")
        self.poligono([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], f"iso-{tom}-topo")

    def texto_no_topo(self, conteudo, x, y, z, classe):
        e, f = iso(x, y, z)
        self.elementos.append(f'<text className="{classe}" transform="matrix({C:.4f} 0.5 {-C:.4f} 0.5 {e:.1f} {f:.1f})">{conteudo}</text>')

    def texto_na_frente(self, conteudo, x, y, z, classe):
        e, f = iso(x, y, z)
        self.elementos.append(f'<text className="{classe}" transform="matrix({C:.4f} 0.5 0 1 {e:.1f} {f:.1f})">{conteudo}</text>')

    def tracejado(self, a, b, classe):
        (x1, y1), (x2, y2) = iso(*a), iso(*b)
        self.elementos.append(f'<line className="{classe}" x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" />')


def montar():
    cena = Cena()
    # A plataforma onde tudo fica.
    cena.caixa(0, 14.2, 0, 6.9, -0.45, 0, "chao")

    # A folha com o programa; a linha 3 é a que está rodando.
    x0, x1, y0, y1, topo = 0.7, 6.9, 0.6, 5.6, 0.28
    cena.caixa(x0, x1, y0, y1, 0, topo, "branco")
    linhas = ['nome = <tspan className="iso-str">{\'"Ana"\'}</tspan>', "idade = 12", "idade = idade + 1"]
    for i, codigo in enumerate(linhas):
        base = y0 + 1.5 + i * 1.3
        if i == 2:
            cena.poligono([(x0, base - 0.95, topo), (x1, base - 0.95, topo), (x1, base + 0.4, topo), (x0, base + 0.4, topo)], "iso-faixa")
            cena.poligono([(x0, base - 0.95, topo), (x0 + 0.18, base - 0.95, topo), (x0 + 0.18, base + 0.4, topo), (x0, base + 0.4, topo)], "iso-faixa-borda")
        cena.texto_no_topo(str(i + 1), x0 + 0.45, base, topo, "iso-num")
        cena.texto_no_topo(codigo, x0 + 1.2, base, topo, "iso-cod")

    # O tracejado liga a linha que roda à caixa que ela vai mudar.
    meio_da_linha = y0 + 1.5 + 2 * 1.3 - 0.28
    cena.tracejado((x1 + 0.25, meio_da_linha, 0), (9.95, meio_da_linha, 0), "iso-ligacao")

    # A caixa "nome", atrás e à direita.
    cena.caixa(11.5, 13.4, 0.4, 2.3, 0, 1.5, "branco")
    cena.texto_na_frente("nome", 11.75, 2.3, 0.45, "iso-rotulo")
    cena.texto_no_topo("{'\"Ana\"'}", 11.85, 1.75, 1.5, "iso-valor")

    # A caixa "idade", na cor de destaque: é a variável que a linha 3 muda.
    cena.caixa(10.2, 12.4, 3.6, 5.8, 0, 2.2, "destaque")
    cena.texto_na_frente("idade", 10.45, 5.8, 0.6, "iso-rotulo")
    cena.poligono([(10.85, 4.25, 2.2), (11.75, 4.25, 2.2), (11.75, 5.15, 2.2), (10.85, 5.15, 2.2)], "iso-sombra")

    # O palpite flutuando sobre a caixa: o valor novo ainda não apareceu.
    cena.elementos.append('<g className="iso-flutua">')
    cena.caixa(10.65, 11.95, 4.05, 5.35, 3.1, 3.35, "branco")
    cena.texto_no_topo("?", 11.08, 5.15, 3.35, "iso-pergunta")
    cena.elementos.append("</g>")
    return cena


def tsx(cena):
    xs = [p[0] for p in cena.pontos]
    ys = [p[1] for p in cena.pontos]
    margem = 12
    caixa = f"{min(xs) - margem:.0f} {min(ys) - margem:.0f} {max(xs) - min(xs) + 2 * margem:.0f} {max(ys) - min(ys) + 2 * margem:.0f}"
    corpo = "\n".join(f"      {e}" for e in cena.elementos)
    return f"""// Gerado por scripts/gerar_ilustracao.py: mude o script e rode de novo, não edite à mão.
//
// A ilustração da tela inicial, em perspectiva isométrica: a linha 3 do programa
// está rodando e vai mudar a caixa "idade", e o "?" é o palpite que o aluno dá
// antes de ver o valor. É decoração (aria-hidden): o texto ao lado diz tudo.
// As cores vêm das classes iso-* em index.css, ligadas às cores do tema.

export function IlustracaoIsometrica({{ className = "" }}: {{ className?: string }}) {{
  return (
    <svg viewBox="{caixa}" className={{`ilustracao-iso ${{className}}`}} aria-hidden="true" focusable="false">
{corpo}
    </svg>
  );
}}
"""


if __name__ == "__main__":
    SAIDA.write_text(tsx(montar()), encoding="utf-8")
    print(f"Escrito: {SAIDA}")
