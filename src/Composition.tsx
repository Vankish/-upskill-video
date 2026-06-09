import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
} from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

const BLUE = "#0073FF";
const DARK = "#1A1A2E";
const GRAY = "#64748b";
const GREEN = "#22C55E";

// ── Background: 4-corner blobs (persistent in every scene) ───────────────────
const BlobBackground = () => (
  <AbsoluteFill style={{ background: "#ffffff" }}>
    {/* top-left — sky blue */}
    <div style={{ position: "absolute", top: -180, left: -180, width: 560, height: 560, borderRadius: "50%", background: "radial-gradient(circle, rgba(96,165,250,0.40) 0%, transparent 70%)", filter: "blur(60px)" }} />
    {/* top-right — royal blue */}
    <div style={{ position: "absolute", top: -140, right: -140, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,115,255,0.30) 0%, transparent 70%)", filter: "blur(65px)" }} />
    {/* bottom-left — indigo/purple */}
    <div style={{ position: "absolute", bottom: -180, left: -100, width: 580, height: 580, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.34) 0%, transparent 70%)", filter: "blur(70px)" }} />
    {/* bottom-right — light blue */}
    <div style={{ position: "absolute", bottom: -150, right: -150, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(147,197,253,0.30) 0%, transparent 70%)", filter: "blur(60px)" }} />
  </AbsoluteFill>
);

// ── Shared animation helpers ──────────────────────────────────────────────────
const spring = (frame: number, from: number, delay = 0, dur = 22) =>
  interpolate(frame, [delay, delay + dur], [from, 0], {
    easing: Easing.out(Easing.back(1.6)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const fadeIn = (frame: number, delay = 0, dur = 14) =>
  interpolate(frame, [delay, delay + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const scaleIn = (frame: number, from = 0.88, delay = 0, dur = 22) =>
  interpolate(frame, [delay, delay + dur], [from, 1], {
    easing: Easing.out(Easing.back(1.6)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// Row entrance: slide up from below with spring bounce
const rowStyle = (frame: number, delay: number) => ({
  opacity: fadeIn(frame, delay, 12),
  transform: `translateY(${spring(frame, 48, delay, 18)}px)`,
});

// Floating card wrapper styles
const cardStyle = (frame: number) => ({
  opacity: fadeIn(frame, 0, 12),
  transform: `translateY(${spring(frame, 55, 0, 24)}px) scale(${scaleIn(frame, 0.91, 0, 24)})`,
  background: "white",
  borderRadius: 24,
  boxShadow: "0 28px 90px rgba(0,115,255,0.13), 0 4px 24px rgba(0,0,0,0.06)",
  border: "1px solid rgba(0,115,255,0.10)",
  overflow: "hidden",
});

// ── SCENE 1: Impact text — "Sourcing. Broken." ────────────────────────────────
const IntroTextScene = () => {
  const frame = useCurrentFrame();

  const line1Op = fadeIn(frame, 0, 16);
  const line1Y  = spring(frame, 60, 0, 22);
  const line2Op = fadeIn(frame, 18, 16);
  const line2Y  = spring(frame, 60, 18, 22);

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ opacity: line1Op, transform: `translateY(${line1Y}px)`, fontSize: 130, fontWeight: 800, color: DARK, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-5px", lineHeight: 1 }}>
          Sourcing.
        </div>
        <div style={{ opacity: line2Op, transform: `translateY(${line2Y}px)`, fontSize: 130, fontWeight: 800, color: BLUE, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-5px", lineHeight: 1.05 }}>
          Broken.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 2: Pivot text — "What if sourcing ran itself?" ──────────────────────
const PivotTextScene = () => {
  const frame = useCurrentFrame();

  const line1Op = fadeIn(frame, 0, 14);
  const line1Y  = spring(frame, 55, 0, 20);
  const line2Op = fadeIn(frame, 14, 14);
  const line2Y  = spring(frame, 55, 14, 20);

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", padding: "0 120px" }}>
        <div style={{ opacity: line1Op, transform: `translateY(${line1Y}px)`, fontSize: 96, fontWeight: 800, color: DARK, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-3px", lineHeight: 1.1 }}>
          What if sourcing
        </div>
        <div style={{ opacity: line2Op, transform: `translateY(${line2Y}px)`, fontSize: 96, fontWeight: 800, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-3px", lineHeight: 1.1 }}>
          <span style={{ color: BLUE }}>ran</span>
          <span style={{ color: DARK }}> itself?</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 3: Search card ──────────────────────────────────────────────────────
const SEARCH_QUERY = "Senior backend engineer, fintech, NYC, TypeScript";

const SearchCardScene = () => {
  const frame = useCurrentFrame();

  const TYPE_START  = 28;
  const TYPE_END    = 130;
  const GLOW_START  = 142;
  const CLICK       = 158;
  const FLASH_START = 170;
  const FLASH_PEAK  = 210;
  const WHITE_END   = 240;

  const chars = Math.floor(interpolate(frame, [TYPE_START, TYPE_END], [0, SEARCH_QUERY.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const typedText = SEARCH_QUERY.slice(0, chars);
  const showCursor = frame >= TYPE_START && frame < CLICK;
  const cursorBlink = Math.floor(frame / 12) % 2 === 0;

  const buttonGlow   = interpolate(frame, [GLOW_START, CLICK], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const isSearching  = frame >= CLICK;
  const dotCount     = isSearching ? Math.floor(((frame - CLICK) / 9) % 4) : 0;
  const clickGlow    = frame >= CLICK ? interpolate(frame, [CLICK, FLASH_START], [1, 0], { easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const totalGlow    = buttonGlow + clickGlow * 1.5;

  const flashOpacity = interpolate(frame, [FLASH_START, FLASH_START + 10], [0, 1], { easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flashScale   = interpolate(frame, [FLASH_START, FLASH_PEAK], [0.05, 6], { easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const whiteOpacity = interpolate(frame, [FLASH_PEAK, WHITE_END], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Header text fades out before the zoom
  const headerOp = interpolate(frame, [TYPE_START - 10, TYPE_START + 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...cardStyle(frame), width: 1000 }}>
          {/* Card header */}
          <div style={{ padding: "48px 56px 28px", borderBottom: "1px solid #F1F5F9", opacity: headerOp }}>
            <div style={{ fontSize: 56, fontWeight: 800, color: DARK, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-2px", marginBottom: 10 }}>
              AI Talent Agent
            </div>
            <div style={{ fontSize: 20, color: GRAY, fontFamily: "Inter, system-ui, sans-serif", lineHeight: 1.5 }}>
              Describe who you're looking for — your agent does the rest.
            </div>
          </div>

          {/* Search input */}
          <div style={{ padding: "28px 56px 48px" }}>
            <div style={{
              borderRadius: 14,
              border: `2px solid rgba(0,115,255,${0.2 + totalGlow * 0.8})`,
              overflow: "hidden",
              boxShadow: `0 4px 28px rgba(0,115,255,${0.06 + totalGlow * 0.18}), 0 0 ${clickGlow * 80}px rgba(0,115,255,${clickGlow * 0.22})`,
            }}>
              <div style={{ padding: "18px 24px", minHeight: 60, display: "flex", alignItems: "center", background: "white" }}>
                <span style={{ fontSize: 21, fontFamily: "Inter, system-ui, sans-serif", color: typedText ? DARK : "#94a3b8", flex: 1 }}>
                  {typedText || "Senior backend engineer, fintech, NYC, TypeScript"}
                </span>
                {showCursor && <span style={{ opacity: cursorBlink ? 1 : 0, color: BLUE, fontSize: 24, fontWeight: 300 }}>|</span>}
              </div>
              <div style={{ background: "linear-gradient(90deg, #2563EB 0%, #7C3AED 100%)", color: "white", padding: "16px 24px", fontSize: 20, fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif", textAlign: "center" }}>
                {isSearching ? `Searching${".".repeat(dotCount)}` : "Start Search"}
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Flash */}
      <div style={{ position: "absolute", top: "50%", left: "50%", width: 2400, height: 2400, marginLeft: -1200, marginTop: -1200, borderRadius: "50%", background: "radial-gradient(circle, #ffffff 0%, rgba(0,115,255,0.35) 28%, rgba(0,115,255,0.8) 60%, #0073FF 100%)", opacity: flashOpacity, transform: `scale(${flashScale})`, pointerEvents: "none" }} />
      <div style={{ position: "absolute", inset: 0, background: "#ffffff", opacity: whiteOpacity, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

// ── SCENE 4: Slot-machine counter ─────────────────────────────────────────────
const CounterScene = () => {
  const frame = useCurrentFrame();
  const SETTLE = 80;

  const raw = interpolate(frame, [5, SETTLE], [0, 200000000], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const fmt = (n: number) => {
    if (n >= 1000000) return `${Math.floor(n / 1000000)}M`;
    if (n >= 1000) return `${Math.floor(n / 1000)}K`;
    return Math.floor(n).toString();
  };

  const velocity = interpolate(frame, [5, SETTLE], [200000000 / SETTLE, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const blur  = Math.min(velocity / 7000000, 14);
  const ghost = Math.min(blur * 2.5, 28);

  const cardOp    = fadeIn(frame, 0, 12);
  const cardScale = scaleIn(frame, 0.88, 0, 22);
  const subOp     = fadeIn(frame, SETTLE, 14);
  const subY      = spring(frame, 20, SETTLE, 16);

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ opacity: cardOp, transform: `scale(${cardScale})`, background: "white", borderRadius: 28, padding: "60px 100px", boxShadow: "0 28px 90px rgba(0,115,255,0.16), 0 4px 24px rgba(0,0,0,0.06)", border: "1px solid rgba(0,115,255,0.10)", textAlign: "center" }}>
        {/* Slot number */}
        <div style={{ position: "relative", height: 140, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          {blur > 1 && (
            <div style={{ position: "absolute", top: -ghost, left: 0, right: 0, textAlign: "center", opacity: blur / 14 * 0.45, filter: `blur(${blur * 0.5}px)`, fontSize: 110, fontWeight: 800, color: BLUE, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-4px" }}>
              {fmt(Math.max(0, raw - 8000000))}+
            </div>
          )}
          <div style={{ fontSize: 110, fontWeight: 800, color: BLUE, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-4px", lineHeight: 1, filter: blur > 4 ? `blur(${blur * 0.12}px)` : "none" }}>
            {fmt(raw)}+
          </div>
          {blur > 1 && (
            <div style={{ position: "absolute", bottom: -ghost, left: 0, right: 0, textAlign: "center", opacity: blur / 14 * 0.45, filter: `blur(${blur * 0.5}px)`, fontSize: 110, fontWeight: 800, color: BLUE, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-4px" }}>
              {fmt(Math.min(200000000, raw + 8000000))}+
            </div>
          )}
        </div>
        <div style={{ opacity: subOp, transform: `translateY(${subY}px)`, fontSize: 26, color: GRAY, fontFamily: "Inter, system-ui, sans-serif", marginTop: 12 }}>
          profiles indexed and ranked
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 5: Candidates floating card ────────────────────────────────────────
const CANDIDATES = [
  { name: "Alex Chen", title: "Senior Software Engineer", company: "Stripe", location: "New York, NY", matched: "3/3", initials: "AC", c1: "#6366F1", c2: "#4F46E5" },
  { name: "Sarah Kim", title: "Backend Engineer", company: "Coinbase", location: "San Francisco, CA", matched: "3/3", initials: "SK", c1: "#0073FF", c2: "#1D4ED8" },
  { name: "Jordan Patel", title: "Full Stack Engineer", company: "Plaid", location: "Austin, TX", matched: "2/3", initials: "JP", c1: "#EC4899", c2: "#BE185D" },
];

const CandidatesScene = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...cardStyle(frame), width: 1100 }}>
        {/* Header */}
        <div style={{ padding: "40px 52px 24px", borderBottom: "1px solid #F1F5F9", ...rowStyle(frame, 0) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 38, fontWeight: 800, color: DARK, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-1.5px" }}>
              Senior Backend Engineer
            </div>
            <div style={{ background: "#DCFCE7", color: "#16A34A", fontSize: 14, fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif", padding: "5px 14px", borderRadius: 100, border: "1.5px solid #86EFAC", flexShrink: 0 }}>
              Agent active
            </div>
          </div>
          <div style={{ fontSize: 16, color: GRAY, fontFamily: "Inter, system-ui, sans-serif", marginTop: 4 }}>
            3 top candidates found
          </div>
        </div>

        {/* Candidate rows */}
        <div style={{ padding: "16px 52px 40px" }}>
          {CANDIDATES.map((c, i) => {
            const delay = 14 + i * 20;
            return (
              <div key={i} style={{
                ...rowStyle(frame, delay),
                display: "flex", alignItems: "center", gap: 20,
                padding: "18px 0",
                borderBottom: i < 2 ? "1px solid #F8FAFF" : "none",
              }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg, ${c.c1}, ${c.c2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: "white", fontFamily: "Inter, system-ui, sans-serif", flexShrink: 0 }}>
                  {c.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: DARK, fontFamily: "Inter, system-ui, sans-serif" }}>{c.name}</div>
                  <div style={{ fontSize: 15, color: GRAY, fontFamily: "Inter, system-ui, sans-serif" }}>{c.title} · {c.company} · 📍{c.location}</div>
                </div>
                <div style={{ background: c.matched === "3/3" ? "#DCFCE7" : "#FEF9C3", color: c.matched === "3/3" ? "#16A34A" : "#CA8A04", fontSize: 16, fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif", padding: "8px 20px", borderRadius: 100, border: `1.5px solid ${c.matched === "3/3" ? "#86EFAC" : "#FDE68A"}`, flexShrink: 0 }}>
                  Matched {c.matched}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 6: Profile card with scroll ────────────────────────────────────────
const PROFILE_CRITERIA = [
  { title: "Located in NYC or open to remote", text: "Alex Chen's LinkedIn lists New York, NY. They have worked remotely for 2+ years and are open to hybrid across US time zones." },
  { title: "5+ years backend engineering experience", text: "Alex has 8 years of professional backend experience at Stripe (4y), Braintree (2y), and early-stage fintech startups. Expert in distributed systems." },
  { title: "Fintech or payments domain background", text: "Entire career in fintech. At Stripe, Alex led payment infrastructure processing $1B+ in daily volume — directly satisfying this criterion." },
];

const ProfileScene = () => {
  const frame = useCurrentFrame();

  const SCROLL_START = 50;
  const SCROLL_END   = 210;

  const scrollY = interpolate(frame, [SCROLL_START, SCROLL_END], [0, -540], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...cardStyle(frame), width: 900, height: 780 }}>
        <div style={{ transform: `translateY(${scrollY}px)` }}>
          {/* Header */}
          <div style={{ padding: "36px 48px 28px", borderBottom: "1px solid #F1F5F9" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
              <div style={{ width: 68, height: 68, borderRadius: "50%", background: "linear-gradient(135deg, #6366F1, #4F46E5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, color: "white", fontFamily: "Inter, system-ui, sans-serif", flexShrink: 0 }}>AC</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: DARK, fontFamily: "Inter, system-ui, sans-serif" }}>Alex Chen</div>
                <div style={{ fontSize: 16, color: GRAY, fontFamily: "Inter, system-ui, sans-serif" }}>Senior Software Engineer · Stripe</div>
              </div>
              <div style={{ background: "#DCFCE7", color: "#16A34A", fontSize: 15, fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif", padding: "7px 16px", borderRadius: 100, border: "1.5px solid #86EFAC" }}>Matched 3/3</div>
            </div>
            <p style={{ fontSize: 15, color: "#334155", fontFamily: "Inter, system-ui, sans-serif", lineHeight: 1.7, margin: 0 }}>
              Senior backend engineer, 8 years in fintech. Led Stripe's payments infrastructure team handling $1B+ daily volume. Columbia CS graduate, expert in distributed systems, TypeScript and Go.
            </p>
          </div>

          {/* Criteria */}
          <div style={{ padding: "28px 48px 40px" }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: DARK, fontFamily: "Inter, system-ui, sans-serif", marginBottom: 18, paddingBottom: 12, borderBottom: "2px solid #F1F5F9" }}>Criteria Evaluation</div>
            {PROFILE_CRITERIA.map((c, i) => (
              <div key={i} style={{ marginBottom: 16, background: "#F8FAFF", borderRadius: 14, padding: "18px 22px", border: "1px solid #E0E8FF" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#DCFCE7", border: "2px solid #86EFAC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#16A34A", fontSize: 14, fontWeight: 700 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 15, fontWeight: 700, color: DARK, fontFamily: "Inter, system-ui, sans-serif" }}>{c.title}</span>
                </div>
                <p style={{ fontSize: 13, color: GRAY, fontFamily: "Inter, system-ui, sans-serif", lineHeight: 1.65, margin: "0 0 0 36px" }}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll masks */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, background: "linear-gradient(to bottom, rgba(255,255,255,1), rgba(255,255,255,0))", pointerEvents: "none", opacity: interpolate(frame, [SCROLL_START, SCROLL_START + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 70, background: "linear-gradient(to top, rgba(255,255,255,1), rgba(255,255,255,0))", pointerEvents: "none" }} />
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 7: Agents card ──────────────────────────────────────────────────────
const AGENTS = [
  { name: "Senior Backend Engineer, Fintech", found: 230, analyzed: 4260, next: "2 hours", job: null },
  { name: "Staff React Developer, NYC", found: 67, analyzed: 4448, next: "1 hour", job: "REACT ENGINEER @ SERIES B STARTUPS" },
  { name: "ML Engineer, San Francisco", found: 364, analyzed: 1666, next: "4 hours", job: "MACHINE LEARNING @ CITADEL" },
];

const AgentsScene = () => {
  const frame = useCurrentFrame();

  const totalFound    = Math.floor(interpolate(frame, [10, 90], [0, 1845], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const totalAnalyzed = Math.floor(interpolate(frame, [10, 110], [0, 29583], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...cardStyle(frame), width: 1100 }}>
        {/* Header */}
        <div style={{ padding: "36px 52px 24px", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between", alignItems: "center", ...rowStyle(frame, 0) }}>
          <div>
            <div style={{ fontSize: 38, fontWeight: 800, color: DARK, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-1.5px" }}>My Agents</div>
            <div style={{ display: "flex", gap: 18, fontSize: 16, fontFamily: "Inter, system-ui, sans-serif", marginTop: 4 }}>
              <span style={{ color: BLUE, fontWeight: 700 }}>{totalFound.toLocaleString()} found</span>
              <span style={{ color: "#CBD5E1" }}>·</span>
              <span style={{ color: GREEN, fontWeight: 700 }}>{totalAnalyzed.toLocaleString()} analyzed</span>
            </div>
          </div>
          <div style={{ padding: "12px 24px", background: "linear-gradient(90deg, #2563EB, #7C3AED)", color: "white", borderRadius: 100, fontSize: 16, fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif", boxShadow: "0 4px 18px rgba(0,115,255,0.3)" }}>
            + New Agent
          </div>
        </div>

        {/* Agent rows */}
        <div style={{ padding: "12px 52px 36px" }}>
          {AGENTS.map((agent, i) => {
            const delay = 14 + i * 22;
            const foundVal    = Math.floor(interpolate(frame, [delay + 6, delay + 55], [0, agent.found], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
            const analyzedVal = Math.floor(interpolate(frame, [delay + 6, delay + 68], [0, agent.analyzed], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
            const progressW   = interpolate(frame, [delay + 8, delay + 55], [0, 76], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const pulse = (Math.sin(((frame - delay) / 12) * Math.PI) + 1) / 2;

            return (
              <div key={i} style={{ ...rowStyle(frame, delay), padding: "18px 0", borderBottom: i < 2 ? "1px solid #F8FAFF" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 19, fontWeight: 700, color: DARK, fontFamily: "Inter, system-ui, sans-serif" }}>{agent.name}</div>
                    {agent.job && <div style={{ fontSize: 13, color: "#94a3b8", fontFamily: "Inter, system-ui, sans-serif", marginTop: 2 }}>🔗 {agent.job}</div>}
                  </div>
                  <div style={{ textAlign: "center", minWidth: 70 }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: BLUE, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-1px" }}>{foundVal}</div>
                    <div style={{ fontSize: 10, color: "#94a3b8", fontFamily: "Inter, system-ui, sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>FOUND</div>
                  </div>
                  <div style={{ textAlign: "center", minWidth: 70 }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: GREEN, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-1px" }}>{analyzedVal}</div>
                    <div style={{ fontSize: 10, color: "#94a3b8", fontFamily: "Inter, system-ui, sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>ANALYZED</div>
                  </div>
                  <div style={{ width: 48, height: 26, borderRadius: 100, background: BLUE, position: "relative" }}>
                    <div style={{ position: "absolute", right: 3, top: 3, width: 20, height: 20, borderRadius: "50%", background: "white", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: BLUE, opacity: 0.4 + pulse * 0.6, flexShrink: 0 }} />
                  <span style={{ fontSize: 11, color: BLUE, fontFamily: "Inter, system-ui, sans-serif", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", flexShrink: 0 }}>
                    NEXT RUN IN ABOUT {agent.next.toUpperCase()}
                  </span>
                  <div style={{ flex: 1, height: 4, background: "#E0E8FF", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ width: `${progressW}%`, height: "100%", background: "linear-gradient(90deg, #2563EB, #7C3AED)", borderRadius: 2 }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 8: Pipeline card with drag ─────────────────────────────────────────
const PCard = ({ name, initials, color, highlight = false }: { name: string; initials: string; color: string; highlight?: boolean }) => (
  <div style={{ background: highlight ? "#EFF6FF" : "white", borderRadius: 10, padding: "11px 14px", border: highlight ? `2px solid ${BLUE}` : "1px solid #E8EEFF", display: "flex", alignItems: "center", gap: 10 }}>
    <div style={{ width: 34, height: 34, borderRadius: "50%", background: color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "white", fontFamily: "Inter, system-ui, sans-serif", flexShrink: 0 }}>{initials}</div>
    <div>
      <div style={{ fontSize: 14, fontWeight: 600, color: DARK, fontFamily: "Inter, system-ui, sans-serif" }}>{name}</div>
      <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "Inter, system-ui, sans-serif" }}>Added by David Díaz</div>
    </div>
  </div>
);

const INTERESTED_CARDS = [
  { name: "James Park", initials: "JP", color: "#2563EB" },
  { name: "Priya Sharma", initials: "PS", color: "#7C3AED" },
  { name: "Tom Bradley", initials: "TB", color: "#EC4899" },
  { name: "Maria Santos", initials: "MS", color: "#F59E0B" },
];

const PipelineScene = () => {
  const frame = useCurrentFrame();

  const DRAG_START  = 45;
  const DRAG_END    = 125;
  const FLASH_START = 130;
  const FLASH_END   = 150;

  const dragX = interpolate(frame, [DRAG_START, DRAG_END], [0, 292], { easing: Easing.inOut(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dragY = interpolate(frame, [DRAG_START, (DRAG_START + DRAG_END) / 2, DRAG_END], [0, -14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dragRot    = interpolate(frame, [DRAG_START, DRAG_END], [0, 4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const dragShadow = interpolate(frame, [DRAG_START, DRAG_START + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flashOp    = frame >= FLASH_START ? interpolate(frame, [FLASH_START, FLASH_START + 6, FLASH_END], [0, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const showDrop   = frame >= DRAG_END;
  const dropOp     = interpolate(frame, [DRAG_END, DRAG_END + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const cols = [
    { label: "Matched", color: BLUE, bg: "#EFF6FF", border: "#BFDBFE", count: 1 },
    { label: "Interested", color: "#7C3AED", bg: "#F5F3FF", border: "#DDD6FE", count: 66 },
    { label: "Screening", color: GRAY, bg: "white", border: "#E2E8F0", count: 0 },
    { label: "Qualified", color: "#16A34A", bg: "#F0FDF4", border: "#BBF7D0", count: 0 },
  ];

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: `rgba(0,115,255,${flashOp})`, pointerEvents: "none", zIndex: 100 }} />
      <div style={{ ...cardStyle(frame), width: 1140 }}>
        {/* Header */}
        <div style={{ padding: "32px 40px 20px", borderBottom: "1px solid #F1F5F9", ...rowStyle(frame, 0) }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: DARK, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-1.5px" }}>Senior React Developer</div>
          <div style={{ fontSize: 15, color: GRAY, fontFamily: "Inter, system-ui, sans-serif" }}>Published: May 22nd 2026 · David Díaz</div>
        </div>

        {/* Kanban */}
        <div style={{ display: "flex", gap: 14, padding: "20px 24px 32px" }}>
          {cols.map((col, ci) => (
            <div key={ci} style={{ flex: 1, background: col.bg, borderRadius: 12, border: `1.5px solid ${col.border}`, padding: "14px 12px", minHeight: 380 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 15, fontWeight: 700, color: col.color, fontFamily: "Inter, system-ui, sans-serif" }}>{col.label}</span>
                <span style={{ background: "white", color: col.color, border: `1px solid ${col.border}`, borderRadius: 100, fontSize: 12, fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif", padding: "2px 9px" }}>{col.count}</span>
              </div>

              {ci === 0 && (
                <div style={{ transform: `translate(${dragX}px, ${dragY}px) rotate(${dragRot}deg)`, zIndex: 10, position: "relative", borderRadius: 10, boxShadow: dragShadow > 0.1 ? `0 ${8 + dragShadow * 16}px ${20 + dragShadow * 28}px rgba(0,115,255,${0.1 + dragShadow * 0.22})` : "none", opacity: showDrop ? 0 : 1 }}>
                  <PCard name="Alex Chen" initials="AC" color="#6366F1" />
                </div>
              )}
              {ci === 1 && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {showDrop && <div style={{ opacity: dropOp }}><PCard name="Alex Chen" initials="AC" color="#6366F1" highlight /></div>}
                  {INTERESTED_CARDS.map(c => <PCard key={c.name} name={c.name} initials={c.initials} color={c.color} />)}
                </div>
              )}
              {ci >= 2 && <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 60 }}><span style={{ fontSize: 14, color: "#CBD5E1", fontFamily: "Inter, system-ui, sans-serif" }}>No candidates</span></div>}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 9: Outro ────────────────────────────────────────────────────────────
const OutroScene = () => {
  const frame = useCurrentFrame();

  const logoOp    = fadeIn(frame, 0, 20);
  const logoScale = scaleIn(frame, 0.82, 0, 30);
  const tagOp     = fadeIn(frame, 40, 16);
  const tagY      = spring(frame, 18, 40, 18);
  const ctaOp     = fadeIn(frame, 60, 16);
  const ctaY      = spring(frame, 20, 60, 18);

  return (
    <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ opacity: logoOp, transform: `scale(${logoScale})`, marginBottom: 20 }}>
          <Img src={staticFile("Logo upskill.png")} style={{ height: 130 }} />
        </div>
        <p style={{ opacity: tagOp, transform: `translateY(${tagY}px)`, fontSize: 28, color: GRAY, fontFamily: "Inter, system-ui, sans-serif", fontWeight: 400, margin: "0 0 44px 0" }}>
          The sourcing platform for modern recruiters.
        </p>
        <div style={{ opacity: ctaOp, transform: `translateY(${ctaY}px)`, padding: "22px 68px", background: "linear-gradient(90deg, #2563EB, #7C3AED)", color: "white", borderRadius: 100, fontSize: 26, fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.3px", boxShadow: "0 8px 40px rgba(0,115,255,0.35)" }}>
          Try for Free →
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Main composition — ~44s / 1328 frames ─────────────────────────────────────
export const MyComposition = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile("bg_music.mp3")} volume={0.35} />
      <BlobBackground />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={90}>
          <IntroTextScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={90}>
          <PivotTextScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={180}>
          <SearchCardScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={120}>
          <CounterScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={180}>
          <CandidatesScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={180}>
          <ProfileScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={150}>
          <AgentsScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={180}>
          <PipelineScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: 1 })} />

        <TransitionSeries.Sequence durationInFrames={150}>
          <OutroScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
