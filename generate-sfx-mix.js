const { execSync } = require("child_process");
const path = require("path");

const FFMPEG = path.join(
  __dirname,
  "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
);
const SFX_DIR = path.join(__dirname, "public/sfx");
const OUTPUT = path.join(__dirname, "public/sfx_mix.mp3");
const FPS = 30;

// Scene start offsets (absolute frames, 1-frame fade transitions)
// 60-1=59, +90-1=148, +90-1=237, +210-1=446, +150-1=595, +180-1=774,
// +180-1=953, +240-1=1192, +150-1=1341, +180-1=1520, +75-1=1594,
// +185-1=1778, +120-1=1897
const S = {
  searchAgent: 237,
  multiSource: 446,
  agentReasoning: 595,
  candidatesFlood: 774,
  candidateProfile: 953,
  myAgents: 1192,
  myJobs: 1341,
  theResult: 1520,
  topMatches: 1594,
  outcomeText: 1778,
  logoOutro: 1897,
};

// [file, absFrame, volume]
const events = [
  // 04 SearchAgentScene
  ["sfx-whoosh-new.mp3",  S.searchAgent + 2,   0.28],
  ["sfx-click.wav",        S.searchAgent + 28,  0.45],
  ["sfx-typing-loop.mp3",  S.searchAgent + 34,  0.30],
  ["Confirmation CLik.mp3", S.searchAgent + 191, 1.28],
  // 05 MultiSourceScene
  ["sfx-recounting-faded.mp3", S.multiSource + 4, 1.0],
  ...Array.from({ length: 8 }, (_, i) => ["AI_agent_data_ingest_#3-1780330524094.mp3", S.multiSource + 28 + i * 9, 0.32]),
  // 06 AgentReasoningScene
  ["sfx-msg-out.wav", S.agentReasoning + 5,   0.38],
  ["sfx-msg-in.wav",  S.agentReasoning + 28,  0.32],
  ["sfx-msg-in.wav",  S.agentReasoning + 56,  0.32],
  ["sfx-msg-in.wav",  S.agentReasoning + 82,  0.32],
  ["sfx-msg-in.wav",  S.agentReasoning + 108, 0.32],
  ["sfx-msg-in.wav",  S.agentReasoning + 133, 0.32],
  ["sfx-success.wav", S.agentReasoning + 154, 0.48],
  // 07 CandidatesFloodScene
  ["sfx-scroll-accel.mp3", S.candidatesFlood + 16, 1.0],
  // 08 CandidateProfileScene
  ...([0, 10, 20, 30, 40, 50].map((d) => ["sfx-card.wav", S.candidateProfile + d + 2, 0.28])),
  ["Confirmation CLik.mp3", S.candidateProfile + 70, 1.28],
  // 10 MyJobsScene — popup per job row (rowDelay = 8 + i*14)
  ...Array.from({ length: 6 }, (_, i) => ["sfx-card.wav", S.myJobs + 8 + i * 14, 0.35]),
  // 09 MyAgentsScene — counters animating
  ["sfx-recounting-faded.mp3", S.myAgents + 8, 1.0],
  // 11 TheResultScene
  ["sfx-tension.wav", S.theResult, 0.38],
  // 12 TopMatchesScene
  ["sfx-impact.wav",  S.topMatches, 0.44],
  // 13 OutcomeTextScene
  ["sfx-achieve.wav", S.outcomeText + 4, 0.46],
  // 14 LogoOutroScene2
  ["sfx-ring.wav",    S.logoOutro + 0,  0.28],
  ["sfx-ring.wav",    S.logoOutro + 10, 0.20],
  ["sfx-ring.wav",    S.logoOutro + 20, 0.14],
  ["sfx-achieve.wav", S.logoOutro + 34, 0.42],
];

// Pre-process: Recounting numbers looped + fade-out (frames 112→149 relative to scene)
// Sound starts at scene rel frame 4 → fade starts at (112-4)/30=3.6s, ends at (149-4)/30=4.83s
const RECOUNTING_FADED = path.join(SFX_DIR, "sfx-recounting-faded.mp3");
console.log("Pre-processing recounting loop + fade...");
execSync(
  `"${FFMPEG}" -y ` +
  `-stream_loop 5 -i "${path.join(SFX_DIR, "Recounting numbers.mp3")}" ` +
  `-stream_loop 5 -i "${path.join(SFX_DIR, "Recounting numbers.mp3")}" ` +
  `-stream_loop 5 -i "${path.join(SFX_DIR, "Recounting numbers.mp3")}" ` +
  `-stream_loop 5 -i "${path.join(SFX_DIR, "Recounting numbers.mp3")}" ` +
  `-filter_complex ` +
  `"[0]atrim=end=3.6,volume=0.45,aformat=channel_layouts=stereo[p1];` +
  `[1]atrim=start=3.6:end=4.0,volume=0.34,aformat=channel_layouts=stereo[p2];` +
  `[2]atrim=start=4.0:end=4.43,volume=0.22,aformat=channel_layouts=stereo[p3];` +
  `[3]atrim=start=4.43:end=4.83,volume=0.11,aformat=channel_layouts=stereo[p4];` +
  `[p1][p2][p3][p4]concat=n=4:v=0:a=1[out]" ` +
  `-map "[out]" -ar 44100 -b:a 192k "${RECOUNTING_FADED}"`,
  { stdio: "inherit" }
);

// Pre-process: continuous swell — sine sweep 100Hz→350Hz, 5.4s
// Build-up 0.06→0.60, then fade-out from segment 21 onward to match scene exit (frames 160→179)
const SCROLL_ACCEL = path.join(SFX_DIR, "sfx-scroll-accel.mp3");
console.log("Pre-processing scroll swell...");
const N_SEG = 27;
const SEG_DUR = 0.2;
const FADE_FROM = 21;
const fadeSteps = [1, 0.80, 0.58, 0.38, 0.20, 0.07, 0.01];
const swellSegs = Array.from({ length: N_SEG }, (_, i) => {
  const t = i / (N_SEG - 1);
  const freq = Math.round(100 * Math.pow(350 / 100, t));
  const buildVol = 0.06 + t * 0.54;
  const fade = i >= FADE_FROM ? fadeSteps[i - FADE_FROM] : 1;
  return { freq, vol: (buildVol * fade).toFixed(3) };
});
const swellInputs = swellSegs.map(s =>
  `-f lavfi -i "sine=frequency=${s.freq}:duration=${SEG_DUR}"`
).join(" ");
const swellFilters = swellSegs.map((s, i) =>
  `[${i}]volume=${s.vol},aformat=channel_layouts=stereo[seg${i}]`
).join("; ");
const swellConcat = swellSegs.map((_, i) => `[seg${i}]`).join("") +
  `concat=n=${N_SEG}:v=0:a=1[out]`;
execSync(
  `"${FFMPEG}" -y ${swellInputs} -filter_complex "${swellFilters}; ${swellConcat}" -map "[out]" -ar 44100 -b:a 192k "${SCROLL_ACCEL}"`,
  { stdio: "inherit" }
);

// Pre-process: loop typing-new to 5 seconds
const TYPING_LOOP = path.join(SFX_DIR, "sfx-typing-loop.mp3");
console.log("Pre-processing typing loop...");
execSync(
  `"${FFMPEG}" -y -stream_loop 10 -i "${path.join(SFX_DIR, "sfx-typing-new.mp3")}" -t 5 -ac 2 -ar 44100 -b:a 192k "${TYPING_LOOP}"`,
  { stdio: "inherit" }
);

console.log(`Mixing ${events.length} SFX events...`);

const inputs = events
  .map(([file]) => `-i "${path.join(SFX_DIR, file)}"`)
  .join(" ");

const filters = events
  .map(([, absFrame, vol], i) => {
    const ms = Math.round((absFrame / FPS) * 1000);
    return `[${i}]volume=${vol},aformat=channel_layouts=stereo,adelay=${ms}|${ms}[a${i}]`;
  })
  .join("; ");

const mixInputs = events.map((_, i) => `[a${i}]`).join("");
const amix = `${mixInputs}amix=inputs=${events.length}:duration=longest:normalize=0[mix]`;

const cmd = `"${FFMPEG}" -y ${inputs} -filter_complex "${filters}; ${amix}" -map "[mix]" -ac 2 -ar 44100 -b:a 192k "${OUTPUT}"`;

try {
  execSync(cmd, { stdio: "inherit" });
  console.log("\nDone! Created: " + OUTPUT);
} catch (e) {
  console.error("Error:", e.message);
  process.exit(1);
}
