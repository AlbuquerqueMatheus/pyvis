// Gerado por scripts/gerar_ilustracao.py: mude o script e rode de novo, não edite à mão.
//
// A ilustração da tela inicial, em perspectiva isométrica: a linha 3 do programa
// está rodando e vai mudar a caixa "idade", e o "?" é o palpite que o aluno dá
// antes de ver o valor. É decoração (aria-hidden): o texto ao lado diz tudo.
// As cores vêm das classes iso-* em index.css, ligadas às cores do tema.

export function IlustracaoIsometrica({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-191 -12 572 354" className={`ilustracao-iso ${className}`} aria-hidden="true" focusable="false">
      <polygon className="iso-chao-esq" points="-179.3,117.0 189.7,330.0 189.7,316.5 -179.3,103.5" />
      <polygon className="iso-chao-dir" points="368.9,226.5 189.7,330.0 189.7,316.5 368.9,213.0" />
      <polygon className="iso-chao-topo" points="0.0,0.0 368.9,213.0 189.7,316.5 -179.3,103.5" />
      <polygon className="iso-branco-esq" points="-127.3,94.5 33.8,187.5 33.8,179.1 -127.3,86.1" />
      <polygon className="iso-branco-dir" points="163.7,112.5 33.8,187.5 33.8,179.1 163.7,104.1" />
      <polygon className="iso-branco-topo" points="2.6,11.1 163.7,104.1 33.8,179.1 -127.3,86.1" />
      <text className="iso-num" transform="matrix(0.8660 0.5 -0.8660 0.5 -24.7 40.4)">1</text>
      <text className="iso-cod" transform="matrix(0.8660 0.5 -0.8660 0.5 -5.2 51.6)">nome = <tspan className="iso-str">{'"Ana"'}</tspan></text>
      <text className="iso-num" transform="matrix(0.8660 0.5 -0.8660 0.5 -58.5 59.9)">2</text>
      <text className="iso-cod" transform="matrix(0.8660 0.5 -0.8660 0.5 -39.0 71.1)">idade = 12</text>
      <polygon className="iso-faixa" points="-79.2,58.4 81.8,151.3 46.8,171.6 -114.3,78.6" />
      <polygon className="iso-faixa-borda" points="-79.2,58.4 -74.6,61.1 -109.6,81.3 -114.3,78.6" />
      <text className="iso-num" transform="matrix(0.8660 0.5 -0.8660 0.5 -92.2 79.3)">3</text>
      <text className="iso-cod" transform="matrix(0.8660 0.5 -0.8660 0.5 -72.7 90.6)">idade = idade + 1</text>
      <line className="iso-ligacao" x1="70.9" y1="173.6" x2="143.7" y2="215.5" />
      <polygon className="iso-branco-esq" points="239.0,207.0 288.4,235.5 288.4,190.5 239.0,162.0" />
      <polygon className="iso-branco-dir" points="337.7,207.0 288.4,235.5 288.4,190.5 337.7,162.0" />
      <polygon className="iso-branco-topo" points="288.4,133.5 337.7,162.0 288.4,190.5 239.0,162.0" />
      <text className="iso-rotulo" transform="matrix(0.8660 0.5 0 1 245.5 197.2)">nome</text>
      <text className="iso-valor" transform="matrix(0.8660 0.5 -0.8660 0.5 262.4 159.0)">{'"Ana"'}</text>
      <polygon className="iso-destaque-esq" points="114.3,240.0 171.5,273.0 171.5,207.0 114.3,174.0" />
      <polygon className="iso-destaque-dir" points="228.6,240.0 171.5,273.0 171.5,207.0 228.6,174.0" />
      <polygon className="iso-destaque-topo" points="171.5,141.0 228.6,174.0 171.5,207.0 114.3,174.0" />
      <text className="iso-rotulo" transform="matrix(0.8660 0.5 0 1 120.8 225.8)">idade</text>
      <polygon className="iso-sombra" points="171.5,160.5 194.9,174.0 171.5,187.5 148.1,174.0" />
      <g className="iso-flutua">
      <polygon className="iso-branco-esq" points="137.7,147.0 171.5,166.5 171.5,159.0 137.7,139.5" />
      <polygon className="iso-branco-dir" points="205.2,147.0 171.5,166.5 171.5,159.0 205.2,139.5" />
      <polygon className="iso-branco-topo" points="171.5,120.0 205.2,139.5 171.5,159.0 137.7,139.5" />
      <text className="iso-pergunta" transform="matrix(0.8660 0.5 -0.8660 0.5 154.1 143.0)">?</text>
      </g>
    </svg>
  );
}
