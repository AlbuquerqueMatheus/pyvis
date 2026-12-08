// A aparência do código no editor. Quase tudo fica na cor da tinta: palavras do
// Python em negrito, textos entre aspas num marrom acinzentado e comentários em
// cinza. O laranja (a cor de destaque) fica só para a linha que o Python está
// rodando, então ele nunca disputa a atenção com o resto do código.

import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorView } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";

const TINTA = "#16171b";

const cores = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.definitionKeyword, t.operatorKeyword, t.moduleKeyword, t.self], color: TINTA, fontWeight: "700" },
  { tag: [t.string, t.special(t.string)], color: "#7d5f36" }, // 5,9:1 no branco; 4,9:1 na linha atual
  { tag: [t.number, t.bool, t.null], color: TINTA, fontWeight: "600" },
  { tag: [t.comment, t.lineComment], color: "#716e67", fontStyle: "italic" },
  { tag: [t.variableName, t.propertyName, t.function(t.variableName), t.operator, t.punctuation], color: TINTA },
]);

const aparencia = EditorView.theme({
  ".cm-scroller": { fontFamily: "var(--font-mono)" },
  ".cm-gutters": { backgroundColor: "transparent", border: "none", color: "#a9a59c" },
});

export const TEMA_DO_EDITOR = [syntaxHighlighting(cores), aparencia];
