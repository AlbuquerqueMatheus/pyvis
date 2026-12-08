import type { ReactNode } from "react";
import type { EstadoDoMotor } from "../motor/useMotor";

export const STATUS: Record<EstadoDoMotor, string> = {
  carregando: "Preparando o Python...",
  pronto: "Python pronto!",
  ocupado: "Executando...",
  falhou: "Não foi possível carregar o Python. Recarregue a página.",
};

/** O símbolo do PyVis: um cubo em perspectiva isométrica, como as caixas das variáveis. */
export function Simbolo({ tamanho = 28 }: { tamanho?: number }) {
  return (
    <svg viewBox="0 0 28 28" width={tamanho} height={tamanho} aria-hidden="true" focusable="false" className="shrink-0">
      <polygon points="14,2 25,8.5 14,15 3,8.5" className="fill-[#f7845c]" />
      <polygon points="3,8.5 14,15 14,27 3,20.5" className="fill-destaque" />
      <polygon points="25,8.5 14,15 14,27 25,20.5" className="fill-destaque-escuro" />
    </svg>
  );
}

/** O símbolo e o nome, usados no cabeçalho e na tela inicial. */
export function Marca({ subtitulo }: { subtitulo?: string }) {
  return (
    <>
      <Simbolo />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-xl font-bold tracking-tight text-primaria">PyVis</span>
        {subtitulo && <span className="text-sm text-gray-500">{subtitulo}</span>}
      </span>
    </>
  );
}

type Props = {
  /** O estado do Python; sem ele (telas que não rodam código), o cabeçalho não mostra status. */
  estado?: EstadoDoMotor;
  subtitulo?: string;
  /** A marca leva à tela inicial. Numa atividade ela não é link: um toque não tira o aluno da aula. */
  linkParaInicio?: boolean;
  /** Uma segunda linha (o apelido e os botões da sala). */
  children?: ReactNode;
  /** Preso no alto da tela grande ('Sair e apagar' sempre à vista). No celular a tela é curta e ele rola. */
  fixo?: boolean;
};

export function Cabecalho({ estado, subtitulo, linkParaInicio = false, children, fixo = false }: Props) {
  return (
    // z-[55]: acima do balão de palpite preso ao código (50), abaixo das janelas (60).
    <header className={`border-b border-linha bg-fundo px-4 py-3 ${fixo ? "lg:sticky lg:top-0 lg:z-[55]" : ""}`}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <h1 className="m-0 font-sans">
          {linkParaInicio ? (
            <a href="#" className="flex items-center gap-2.5 rounded-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-destaque" aria-label="PyVis: ir para o início">
              <Marca subtitulo={subtitulo} />
            </a>
          ) : (
            <span className="flex items-center gap-2.5">
              <Marca subtitulo={subtitulo} />
            </span>
          )}
        </h1>
        {estado && (
          <span className="text-right text-sm text-gray-500" aria-live="polite">
            {STATUS[estado]}
          </span>
        )}
      </div>
      {children && <div className="mx-auto mt-2 flex max-w-7xl flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}
