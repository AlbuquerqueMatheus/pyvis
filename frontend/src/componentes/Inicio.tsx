import { useRef, useState } from "react";
import { codificarAtividade, lerArquivoDaAtividade } from "../sala/link";
import { Marca } from "./Cabecalho";
import { IlustracaoIsometrica } from "./IlustracaoIsometrica";

const foco = "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-destaque";
const link = `inline-flex min-h-11 items-center rounded px-1 underline-offset-4 hover:underline ${foco}`;
const linkDiscreto = `${link} text-gray-600 hover:text-primaria`;
const linkForte = `${link} font-semibold text-primaria`;

/** A atividade que veio num arquivo (quando o link não coube no chat) vira o link de sempre. */
function AbrirArquivo() {
  const campo = useRef<HTMLInputElement>(null);
  const [erro, setErro] = useState<string | null>(null);

  async function abrir(arquivo: File | undefined) {
    if (!arquivo) return;
    const lido = lerArquivoDaAtividade(await arquivo.text());
    if (campo.current) campo.current.value = "";
    if (lido.tipo !== "atividade") {
      setErro("Esse arquivo não é de uma atividade do PyVis.");
      return;
    }
    setErro(null);
    window.location.hash = codificarAtividade(lido.atividade);
  }

  return (
    <span className="inline-flex flex-col">
      <label className={`${linkDiscreto} cursor-pointer has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-destaque`}>
        <input ref={campo} type="file" accept=".json,application/json" className="sr-only" onChange={(e) => abrir(e.target.files?.[0])} />
        Abrir atividade de um arquivo
      </label>
      {erro && (
        <span role="alert" className="px-1 font-semibold text-red-800">
          {erro}
        </span>
      )}
    </span>
  );
}

/**
 * A tela inicial: uma frase, um botão e a ilustração. O resto (pais, arquivo de
 * atividade) fica no rodapé, para a primeira tela ter pouca coisa e muito espaço.
 */
export function Inicio() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <span className="flex items-center gap-2.5">
          <Marca />
        </span>
        <nav aria-label="Outras páginas">
          <a href="#/criar" className={`${linkForte} text-sm`}>
            Para professores
          </a>
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-x-8 gap-y-12 px-5 py-10 sm:px-8 lg:grid-cols-[5fr_7fr]">
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-primaria sm:text-6xl lg:text-7xl">Veja o Python pensar.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-gray-600 sm:text-xl">
            Antes de cada passo, dê o seu palpite. Depois confira o que o programa fez, linha por linha.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#/livre"
              className={`inline-flex min-h-12 items-center rounded-full bg-destaque px-7 text-lg font-bold text-primaria transition hover:bg-primaria hover:text-white ${foco}`}
            >
              Começar a programar
            </a>
            <a href="#/praticar" className={linkForte}>
              Praticar com exercícios <span aria-hidden="true">&nbsp;→</span>
            </a>
          </div>
        </div>
        <IlustracaoIsometrica className="mx-auto w-full max-w-2xl" />
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-start gap-x-6 gap-y-1 px-5 py-6 text-sm sm:px-8">
        <a href="#/pais" className={linkDiscreto}>
          Para pais e responsáveis
        </a>
        <AbrirArquivo />
      </footer>
    </div>
  );
}
