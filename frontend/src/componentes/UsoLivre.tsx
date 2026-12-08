import { useState } from "react";
import { EXEMPLOS } from "../exemplos";
import type { Formato, Modo } from "../motor/tipos";
import type { CriarCanal } from "../motor/ponte";
import { useMotor } from "../motor/useMotor";
import { Cabecalho } from "./Cabecalho";
import { Escolha, type Opcao } from "./Escolha";
import { Palco } from "./Palco";

const MODOS: Opcao<Modo>[] = [
  { valor: "assistir", rotulo: "Assistir" },
  { valor: "prever", rotulo: "Prever" },
];
const FORMATOS: Opcao<Formato>[] = [
  { valor: "alternativas", rotulo: "Alternativas" },
  { valor: "livre", rotulo: "Resposta livre" },
];

/**
 * O uso livre do PyVis (#/livre, fora de um link de atividade): o aluno escolhe o
 * programa e o modo. Nada é guardado. As outras páginas ficam na tela inicial.
 */
export function UsoLivre({ criarCanal }: { criarCanal?: CriarCanal }) {
  const motor = useMotor(criarCanal);
  const [codigo, setCodigo] = useState(EXEMPLOS[0].codigo);
  const [entradas, setEntradas] = useState(EXEMPLOS[0].entradas ?? "");
  // Prever é o coração do PyVis, então a página já abre nele; Assistir fica a um clique.
  const [modo, setModo] = useState<Modo>("prever");
  const [formato, setFormato] = useState<Formato>("alternativas");

  function escolherExemplo(indice: number) {
    setCodigo(EXEMPLOS[indice].codigo);
    setEntradas(EXEMPLOS[indice].entradas ?? "");
  }

  const barra = (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="exemplos" className="text-sm font-medium text-gray-600">
          Exemplos:
        </label>
        <select
          id="exemplos"
          className="min-h-11 min-w-0 max-w-full rounded-full border border-gray-300 bg-white px-3 py-1.5 font-medium text-primaria"
          onChange={(e) => escolherExemplo(Number(e.target.value))}
        >
          {EXEMPLOS.map((exemplo, i) => (
            <option key={exemplo.titulo} value={i}>
              {exemplo.titulo}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Escolha legenda="Modo:" opcoes={MODOS} valor={modo} aoMudar={setModo} />
        {modo === "prever" && <Escolha legenda="Perguntas:" opcoes={FORMATOS} valor={formato} aoMudar={setFormato} />}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <Cabecalho estado={motor.estado} linkParaInicio />
      <main>
        <Palco
          motor={motor}
          codigo={codigo}
          aoMudarCodigo={setCodigo}
          entradas={entradas}
          aoMudarEntradas={setEntradas}
          modo={modo}
          formato={formato}
          barra={barra}
        />
      </main>
    </div>
  );
}
