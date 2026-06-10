// slot-wheel.jsx — mobile slot-machine letter wheel
// 4 vertical columns, drag-to-snap, wrap-around A-Z

const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// Sample Portuguese mnemonics. In real app these come from a dictionary
// keyed by current letter. Here we hand-tune the four shown columns.
const MNEMONICS = {
  // first column (E → entrar etc.)
  0: { A: "amar", B: "bater", C: "cantar", D: "descer", E: "entrar", F: "falar", G: "gostar", H: "haver", I: "ir", J: "jogar", K: "kafta", L: "ler", M: "morar", N: "nadar", O: "olhar", P: "partir", Q: "querer", R: "rir", S: "saber", T: "ter", U: "usar", V: "ver", W: "whisky", X: "xingar", Y: "yôga", Z: "zangar" },
  // second column (P → padeiro)
  1: { A: "açúcar", B: "bolo", C: "café", D: "doce", E: "esfiha", F: "farinha", G: "gelo", H: "hortelã", I: "iogurte", J: "jiló", K: "kiwi", L: "leite", M: "manteiga", N: "noz", O: "ovo", P: "padeiro", Q: "queijo", R: "ricota", S: "sal", T: "trigo", U: "uva", V: "vinagre", W: "waffle", X: "xícara", Y: "yakult", Z: "zimbro" },
  // third column (S → saltar)
  2: { A: "andar", B: "boxe", C: "correr", D: "dançar", E: "escalar", F: "flexão", G: "girar", H: "halterofilismo", I: "iate", J: "judô", K: "karatê", L: "lutar", M: "marchar", N: "nadar", O: "ondular", P: "pular", Q: "quadra", R: "remar", S: "saltar", T: "trotar", U: "ultrapassar", V: "voar", W: "windsurf", X: "xadrez", Y: "yoga", Z: "ziguezague" },
  // fourth column (P → pão)
  3: { A: "arroz", B: "batata", C: "carne", D: "doce", E: "ervilha", F: "feijão", G: "guisado", H: "harissa", I: "iscas", J: "jaca", K: "kibe", L: "linguiça", M: "milho", N: "nabo", O: "óleo", P: "pão", Q: "quiabo", R: "rabanete", S: "sopa", T: "tomate", U: "uva", V: "vagem", W: "wasabi", X: "xinxim", Y: "yam", Z: "zucchini" },
};

const mod = (n, m) => ((n % m) + m) % m;

// ─────────────────────────────────────────────────────────────
// One slot column — drag vertically, snap to nearest letter
// ─────────────────────────────────────────────────────────────
function SlotColumn({ colIdx, index, onChange, letterHeight = 56, pillColor, accent }) {
  const [drag, setDrag] = React.useState(null); // {startY, baseIndex}
  const [offset, setOffset] = React.useState(0); // px offset during drag
  const [snapping, setSnapping] = React.useState(false);
  const ref = React.useRef(null);
  const lastSnapAtRef = React.useRef(index);

  // Visible letter (during drag we show a fractional preview)
  const fractional = index - offset / letterHeight;
  const center = Math.round(fractional);
  const above = center - 1;
  const below = center + 1;
  const aboveTwo = center - 2;
  const belowTwo = center + 2;

  // Haptic on snap-line cross during drag
  React.useEffect(() => {
    if (drag && lastSnapAtRef.current !== center) {
      lastSnapAtRef.current = center;
      if (navigator.vibrate) navigator.vibrate(8);
    }
  }, [center, drag]);

  const onPointerDown = (e) => {
    e.preventDefault();
    ref.current.setPointerCapture(e.pointerId);
    setSnapping(false);
    setDrag({ startY: e.clientY, baseIndex: index, pointerId: e.pointerId });
  };
  const onPointerMove = (e) => {
    if (!drag) return;
    setOffset(drag.startY - e.clientY);
  };
  const onPointerUp = (e) => {
    if (!drag) return;
    const delta = (drag.startY - e.clientY) / letterHeight;
    const next = mod(Math.round(drag.baseIndex + delta), 26);
    setDrag(null);
    setOffset(0);
    setSnapping(true);
    if (navigator.vibrate) navigator.vibrate(12);
    onChange(next);
    setTimeout(() => setSnapping(false), 280);
  };

  // Render the column. Show 5 letters around center (2 above, center, 2 below)
  // with opacity falloff so it feels like a reel.
  const letters = [aboveTwo, above, center, below, belowTwo].map((i, k) => {
    const realI = mod(i, 26);
    const dist = k - 2; // -2..2
    const dragFrac = drag ? (offset / letterHeight - Math.round(offset / letterHeight)) : 0;
    // Position is letterHeight * (-dist) + drag micro-offset
    const y = -dist * letterHeight + dragFrac * letterHeight;
    const isCenter = dist === 0;
    const op = isCenter ? 1 : Math.abs(dist) === 1 ? 0.28 : 0.1;
    const size = isCenter ? 1 : Math.abs(dist) === 1 ? 0.72 : 0.56;
    return (
      <div
        key={`${k}-${realI}`}
        style={{
          position: "absolute",
          top: "50%",
          left: 0, right: 0,
          transform: `translateY(calc(-50% + ${y}px))`,
          textAlign: "center",
          opacity: op,
          fontSize: 32 * size,
          lineHeight: 1,
          fontFamily: 'var(--font-serif)',
          fontWeight: 400,
          color: "var(--ink)",
          letterSpacing: "0.01em",
          pointerEvents: "none",
          transition: drag ? "none" : "transform 320ms cubic-bezier(0.34, 1.3, 0.64, 1), opacity 200ms",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {ALPHA[realI]}
      </div>
    );
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* The column reel */}
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          position: "relative",
          width: 56,
          height: letterHeight * 3,
          touchAction: "none",
          cursor: drag ? "grabbing" : "grab",
          userSelect: "none",
        }}
      >
        {/* The selected pill */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: -4, right: -4,
            height: letterHeight - 4,
            transform: `translateY(-50%) scale(${snapping ? 1.04 : 1})`,
            background: pillColor,
            borderRadius: 14,
            border: "1px solid var(--pill-border)",
            transition: "transform 280ms cubic-bezier(0.34, 1.56, 0.64, 1), background 200ms",
            zIndex: 0,
          }}
        />
        {/* Letters layer */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1, overflow: "hidden" }}>
          {/* Top/bottom fade masks */}
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {letters}
          </div>
        </div>
        {/* Subtle reel masks — fade upper/lower edges */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: letterHeight * 0.6,
          background: "linear-gradient(to bottom, var(--paper) 10%, transparent)",
          pointerEvents: "none", zIndex: 2,
        }} />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: letterHeight * 0.6,
          background: "linear-gradient(to top, var(--paper) 10%, transparent)",
          pointerEvents: "none", zIndex: 2,
        }} />
      </div>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// The whole panel
// ─────────────────────────────────────────────────────────────
function SlotWheel({ tweaks = {} }) {
  // 4 letter indices — default to "EPSP"
  const [indices, setIndices] = React.useState([4, 15, 18, 15]);
  const [word, setWord] = React.useState("");

  const setAt = (i, v) => setIndices(arr => {
    const copy = arr.slice();
    copy[i] = v;
    return copy;
  });

  // If user types a word, drive the columns from its first 4 letters
  React.useEffect(() => {
    if (!word) return;
    const upper = word.toUpperCase().replace(/[^A-Z]/g, "");
    const next = [];
    for (let i = 0; i < 4; i++) {
      const ch = upper[i];
      if (ch) next.push(ch.charCodeAt(0) - 65);
      else next.push(indices[i]);
    }
    setIndices(next);
    // eslint-disable-next-line
  }, [word]);

  const assembled = indices.map(i => ALPHA[i]).join("");

  const pillColor = tweaks.pillColor || "var(--tan)";
  const colSpacing = tweaks.spacing ?? 18;

  return (
    <div style={{
      width: "100%",
      minHeight: "100%",
      background: "var(--paper)",
      paddingTop: 80,
      paddingBottom: 24,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: "var(--font-sans)",
      color: "var(--ink)",
    }}>
      {/* tiny header label */}
      <div style={{
        fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase",
        color: "var(--ink-mute)", fontWeight: 500,
        marginBottom: 20, whiteSpace: "nowrap",
      }}>
        letter wheel
      </div>

      {/* Assembled live word readout */}
      <div style={{
        fontFamily: "var(--font-serif)",
        fontSize: 44, lineHeight: 1, fontWeight: 400,
        letterSpacing: "0.18em",
        marginBottom: 4,
        color: "var(--ink)",
        display: "flex", gap: 18,
      }}>
        {assembled.split("").map((c, i) => (
          <span key={i} style={{ display: "inline-block", minWidth: 28, textAlign: "center" }}>{c}</span>
        ))}
      </div>

      {/* hairline under readout */}
      <div style={{
        width: 200, height: 1, background: "var(--rule)",
        margin: "18px 0 20px",
      }} />

      {/* Pointer triangle above columns */}
      <div style={{
        width: "100%", display: "flex", justifyContent: "center",
        marginBottom: 10,
      }}>
        <div style={{ display: "flex", gap: colSpacing }}>
          {indices.map((_, i) => (
            <div key={i} style={{ width: 56, display: "flex", justifyContent: "center" }}>
              <div style={{
                width: 0, height: 0,
                borderLeft: "5px solid transparent",
                borderRight: "5px solid transparent",
                borderTop: "6px solid var(--ink-mute)",
              }} />
            </div>
          ))}
        </div>
      </div>

      {/* The 4 columns + mnemonic under each */}
      <div style={{ display: "flex", gap: colSpacing, alignItems: "flex-start" }}>
        {indices.map((idx, i) => {
          const letter = ALPHA[idx];
          const wordForLetter = MNEMONICS[i]?.[letter] || "—";
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <SlotColumn
                colIdx={i}
                index={idx}
                onChange={(v) => setAt(i, v)}
                pillColor={pillColor}
              />
              <div style={{
                marginTop: 18,
                width: 56, textAlign: "center",
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                color: "var(--ink-mute)",
                fontStyle: "italic",
                lineHeight: 1.3,
                wordBreak: "break-word",
                minHeight: 18,
              }}>
                {wordForLetter}
              </div>
            </div>
          );
        })}
      </div>

      {/* hairline divider */}
      <div style={{
        width: 200, height: 1, background: "var(--rule)",
        margin: "22px 0 18px",
      }} />

      {/* Word-to-remember input */}
      <div style={{ width: "calc(100% - 48px)", maxWidth: 340 }}>
        <label style={{
          display: "block",
          fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase",
          color: "var(--ink-mute)", fontWeight: 500,
          textAlign: "center", marginBottom: 12,
        }}>
          word to remember
        </label>
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="type a word"
          style={{
            width: "100%", boxSizing: "border-box",
            padding: "14px 16px",
            fontFamily: "var(--font-serif)",
            fontSize: 16,
            textAlign: "center",
            color: "var(--ink)",
            background: "transparent",
            border: "1px solid var(--rule)",
            borderRadius: 10,
            outline: "none",
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = "var(--ink-mute)"}
          onBlur={(e) => e.currentTarget.style.borderColor = "var(--rule)"}
        />
      </div>

      {/* footnote */}
      <div style={{
        marginTop: 22,
        fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase",
        color: "var(--ink-faint)", fontWeight: 500,
        display: "flex", gap: 10, alignItems: "center",
      }}>
        <span>drag</span>
        <span style={{ width: 10, height: 1, background: "var(--rule)" }} />
        <span>to rotate</span>
      </div>
    </div>
  );
}

Object.assign(window, { SlotWheel, SlotColumn, ALPHA, MNEMONICS });
