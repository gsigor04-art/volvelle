/**
 * Memory-association layers per ring (outer → inner).
 * Ring index 0 = outer = LETTER, then AGENT, ACTION, OBJECT.
 */
export const RING_LAYERS = [
  { ring: 1, layer: "letter", field: "word" },
  { ring: 2, layer: "agent", field: "agent" },
  { ring: 3, layer: "action", field: "action" },
  { ring: 4, layer: "object", field: "object" },
];

export const PLACEHOLDER = "No association yet";

/** Portuguese memory associations for A–Z (word = wordHook). */
export const LETTER_ASSOCIATIONS = {
  A: {
    agent: "avô",
    action: "abraçar",
    object: "anel",
    word: "amar",
  },
  B: {
    agent: "bombeiro",
    action: "beber",
    object: "bola",
    word: "brincar",
  },
  C: {
    agent: "colega",
    action: "correr",
    object: "copo",
    word: "conhecer",
  },
  D: {
    agent: "Drácula",
    action: "dançar",
    object: "dado",
    word: "dormir",
  },
  E: {
    agent: "elefante",
    action: "empurrar",
    object: "escova",
    word: "entrar",
  },
  F: {
    agent: "fada",
    action: "flutuar",
    object: "fogo",
    word: "fugir",
  },
  G: {
    agent: "gorila",
    action: "girar",
    object: "garfo",
    word: "gritar",
  },
  H: {
    agent: "hipopótamo",
    action: "pular",
    object: "chapéu",
    word: "hoje",
  },
  I: {
    agent: "índio",
    action: "imitar",
    object: "ilha",
    word: "ir",
  },
  J: {
    agent: "jardineiro",
    action: "jogar",
    object: "janela",
    word: "jantar",
  },
  K: {
    agent: "karateca",
    action: "kickar",
    object: "kilo",
    word: "koala",
  },
  L: {
    agent: "leão",
    action: "lançar",
    object: "lata",
    word: "ligar",
  },
  M: {
    agent: "mamãe",
    action: "morder",
    object: "maçã",
    word: "mirar",
  },
  N: {
    agent: "nadador",
    action: "navegar",
    object: "navio",
    word: "nome",
  },
  O: {
    agent: "ogro",
    action: "olhar",
    object: "ovo",
    word: "ouvir",
  },
  P: {
    agent: "padeiro",
    action: "puxar",
    object: "pão",
    word: "pedir",
  },
  Q: {
    agent: "químico",
    action: "quicar",
    object: "queijo",
    word: "quebrar",
  },
  R: {
    agent: "rato",
    action: "rolar",
    object: "rosa",
    word: "rir",
  },
  S: {
    agent: "sapo",
    action: "saltar",
    object: "sapato",
    word: "sonhar",
  },
  T: {
    agent: "tigre",
    action: "tocar",
    object: "taco",
    word: "tirar",
  },
  U: {
    agent: "urso",
    action: "uivar",
    object: "uva",
    word: "usar",
  },
  V: {
    agent: "vampiro",
    action: "voar",
    object: "vela",
    word: "ver",
  },
  W: {
    agent: "Walter",
    action: "acenar",
    object: "windsurf",
    word: "whisky",
  },
  X: {
    agent: "xerife",
    action: "xingar",
    object: "xícara",
    word: "xadrez",
  },
  Y: {
    agent: "Yasmin",
    action: "yoga",
    object: "iate",
    word: "iogurte",
  },
  Z: {
    agent: "zebra",
    action: "ziguezaguear",
    object: "zoológico",
    word: "zumbir",
  },
};

/** Look up one association field for a letter. */
export function getAssociationForLetter(letter, field) {
  const entry = LETTER_ASSOCIATIONS[letter?.toUpperCase()];
  if (!entry) return null;
  const value = entry[field];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

/**
 * Build calm readout lines from aligned letters (outer ring first).
 * Each ring uses its layer field from the letter aligned on that ring.
 */
export function getMemoryAssociationLines(alignedLetters) {
  return RING_LAYERS.map((meta, index) => {
    const letter = alignedLetters[index] ?? "";
    const text = getAssociationForLetter(letter, meta.field);

    return {
      ring: meta.ring,
      layer: meta.layer,
      letter,
      text: text ?? PLACEHOLDER,
      hasAssociation: Boolean(text),
    };
  });
}
