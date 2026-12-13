// Paramind dispatcher game: makes the crew radio clips with ElevenLabs.
//
// Normally run from GitHub: Actions > "Make dispatcher voices" > Run workflow.
//   test -> 6 clips, one per voice, so you can listen first
//   all  -> all 174 clips (any already made are skipped)
//
// Clips are saved in assets/audio/dispatch/<vehicle>/<line>.mp3
// The ElevenLabs key comes from the GitHub secret ELEVENLABS_API_KEY.
// It can also be run on a computer:  node tools/dispatch/make-dispatch-voices.cjs test

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const MODEL = "eleven_turbo_v2_5"; // same model the Paramind site already uses
const SETTINGS = { stability: 0.5, similarity_boost: 0.75, style: 0.3, use_speaker_boost: true };

// Which voice plays which vehicle. Names must match your ElevenLabs "My Voices" list.
const UNITS = [
  { id: "a1", say: "Alpha One",   type: "ambulance", voice: "Christopher" },
  { id: "a2", say: "Alpha Two",   type: "ambulance", voice: "Amelia" },
  { id: "a3", say: "Alpha Three", type: "ambulance", voice: "Archer", full: "Archer - Conversational" },
  { id: "a4", say: "Alpha Four",  type: "ambulance", voice: "Samara X" },
  { id: "r1", say: "Romeo One",   type: "car",       voice: "Alexander Kensington" },
  { id: "r2", say: "Romeo Two",   type: "car",       voice: "Lucy" },
];

const PLACES = [
  ["harbour", "Harbour"], ["old-town", "Old Town"], ["northfield", "Northfield"],
  ["riverside", "Riverside"], ["hilltop", "Hilltop"], ["marsh-end", "Marsh End"],
];

function linesFor(u) {
  const out = [];
  for (const [slug, name] of PLACES) {
    out.push([`mobile-${slug}`, `${u.say}. Roger, mobile to ${name}.`]);
    out.push([`divert-${slug}`, `${u.say}. Roger, diverting to ${name}.`]);
    out.push([`scene-${slug}`, `${u.say}, on scene, ${name}.`]);
    out.push([`clear-${slug}`, `${u.say}, clear at ${name}, available.`]);
    if (u.type === "car") out.push([`request-${slug}`, `${u.say}, on scene ${name}, requesting an ambulance to convey.`]);
  }
  out.push(["stood-down", `${u.say}, stood down, available.`]);
  if (u.type === "ambulance") {
    out.push(["leaving", `${u.say}, leaving scene, conveying to hospital.`]);
    out.push(["hospital", `${u.say}, at hospital, handing over.`]);
    out.push(["hospital-queue", `${u.say}, at hospital, queueing to hand over.`]);
  }
  return out;
}

function ask(q) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((res) => rl.question(q, (a) => { rl.close(); res(a.trim()); }));
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Plain-English result shown on the GitHub run page.
function note(line) {
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY) { try { fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, line + "\n\n"); } catch (e) {} }
}

async function main() {
  if (typeof fetch !== "function") {
    note("Node is too old for this script. Tell Claude: \"Node is too old\".");
    process.exit(1);
  }
  const test = process.argv[2] === "test";
  let key = (process.env.ELEVENLABS_API_KEY || "").trim();
  if (!key && process.stdin.isTTY) key = await ask("\nPaste your ElevenLabs API key and press Enter: ");
  if (!key) {
    note("STOPPED: the ElevenLabs key is not saved in GitHub yet. Add a repository secret called ELEVENLABS_API_KEY, then run this again. No characters were used.");
    process.exit(1);
  }

  // 1. Find each voice in your ElevenLabs account by name.
  const vr = await fetch("https://api.elevenlabs.io/v1/voices", { headers: { "xi-api-key": key } });
  if (!vr.ok) {
    note(`STOPPED: ElevenLabs refused the key (error ${vr.status}). Check the whole key was copied into the ELEVENLABS_API_KEY secret, and that the key is allowed to read voices and use text to speech. No characters were used.`);
    process.exit(1);
  }
  const mine = (await vr.json()).voices || [];
  const missing = [], unclear = [];
  const matchIn = (list, want) => {
    let hits = list.filter((v) => (v.name || "").toLowerCase() === want);
    if (!hits.length) hits = list.filter((v) => (v.name || "").toLowerCase().startsWith(want));
    if (!hits.length) hits = list.filter((v) => (v.name || "").toLowerCase().includes(want));
    return hits;
  };
  // Saved (bookmarked) library voices are not always in the first list, so look in three more places by name.
  const problems = [];
  async function getList(url, label) {
    const found = [];
    let token = null;
    for (let page = 0; page < 5; page++) {
      const r = await fetch(url + (token ? "&next_page_token=" + encodeURIComponent(token) : ""), { headers: { "xi-api-key": key } });
      if (!r.ok) { problems.push(`${label} search returned error ${r.status}`); break; }
      const d = await r.json();
      (d.voices || []).forEach((v) => found.push(v));
      if (!d.has_more || !d.next_page_token) break;
      token = d.next_page_token;
    }
    return found;
  }
  async function lookFurther(u) {
    const q = encodeURIComponent(u.voice);
    const wants = [(u.full || u.voice).toLowerCase(), u.voice.toLowerCase()];
    const routes = [
      ["saved", "https://api.elevenlabs.io/v2/voices?page_size=100&voice_type=saved&search=" + q],
      ["account", "https://api.elevenlabs.io/v2/voices?page_size=100&search=" + q],
    ];
    for (const [label, url] of routes) {
      const list = await getList(url, label);
      for (const w of wants) { const hits = matchIn(list, w); if (hits.length) return { hits, label }; }
    }
    // Last place: the public Voice Library. Only an exact name match counts here, because many voices share a first name.
    const lib = await getList("https://api.elevenlabs.io/v1/shared-voices?page_size=100&search=" + q, "library");
    const exact = lib.filter((v) => (v.name || "").toLowerCase() === wants[0]);
    return { hits: exact, label: "library" };
  }
  for (const u of UNITS) {
    let hits = matchIn(mine, (u.full || u.voice).toLowerCase());
    if (!hits.length) hits = matchIn(mine, u.voice.toLowerCase());
    let where = "your voices";
    if (!hits.length) {
      try { const r = await lookFurther(u); hits = r.hits; where = r.label + " search"; } catch (e) { problems.push("search failed: " + e.message); }
    }
    const ids = [...new Set(hits.map((v) => v.voice_id))];
    if (!ids.length) missing.push(u.full || u.voice);
    else if (ids.length > 1) unclear.push(`${u.voice}: ${hits.map((v) => `"${v.name}" (${v.voice_id})`).join(", ")}`);
    else { u.voiceId = hits[0].voice_id; u.voiceName = hits[0].name + (where === "your voices" ? "" : `  (found by ${where})`); }
  }
  if (missing.length || unclear.length) {
    if (missing.length) note("STOPPED: I could not find these voices in your account or the Voice Library: " + missing.join(", ") + ". In ElevenLabs, open the voice, copy its voice ID, and send the ID to Claude.");
    if (problems.length) note("Extra detail for Claude: " + problems.join("; "));
    if (unclear.length) note("STOPPED: more than one of your voices matches these names. Copy this to Claude: " + unclear.join(" ; "));
    if (missing.length) note("Voices I can see in your account: " + mine.map((v) => v.name).sort().join(" | "));
    note("Nothing was generated and no characters were used.");
    process.exit(1);
  }
  console.log("\nVoices found:");
  UNITS.forEach((u) => console.log(`  ${u.id.toUpperCase()}  ->  ${u.voiceName}`));

  // 2. Build the job list.
  const root = path.join(__dirname, "..", "..");
  const outDir = path.join(root, "assets", "audio", "dispatch");
  let jobs = [];
  for (const u of UNITS) {
    const all = linesFor(u);
    const pick = test ? [all[0]] : all;
    for (const [name, text] of pick) jobs.push({ u, text, file: path.join(outDir, u.id, name + ".mp3") });
  }
  const todo = jobs.filter((j) => !fs.existsSync(j.file));
  const chars = todo.reduce((n, j) => n + j.text.length, 0);
  console.log(`\n${test ? "TEST RUN. " : ""}${todo.length} clips to make (${jobs.length - todo.length} already done), about ${chars} characters.\n`);

  // 3. Make the clips, one at a time.
  let done = 0, failed = 0;
  for (const j of todo) {
    fs.mkdirSync(path.dirname(j.file), { recursive: true });
    let ok = false;
    for (let attempt = 1; attempt <= 4 && !ok; attempt++) {
      try {
        const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${j.u.voiceId}`, {
          method: "POST",
          headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
          body: JSON.stringify({ text: j.text, model_id: MODEL, voice_settings: SETTINGS }),
        });
        if (r.ok) {
          fs.writeFileSync(j.file, Buffer.from(await r.arrayBuffer()));
          ok = true;
        } else if (r.status === 429 || r.status >= 500) {
          await sleep(3000 * attempt); // busy: wait and try again
        } else {
          console.log(`  PROBLEM (${r.status}) on "${j.text}": ${(await r.text()).slice(0, 200)}`);
          break;
        }
      } catch (e) {
        await sleep(3000 * attempt);
      }
    }
    if (ok) { done++; console.log(`  ${done}/${todo.length}  ${path.relative(root, j.file)}`); }
    else { failed++; console.log(`  FAILED: ${path.relative(root, j.file)}`); }
    await sleep(400);
  }

  note(`${test ? "TEST RUN. " : ""}Finished: ${done} clips made, ${failed} failed, ${jobs.length - todo.length} were already there. About ${chars} characters used.`);
  if (failed) note("Run it again to retry the failed ones. Clips already made are skipped.");
  if (test) note("Listen to the 6 test clips. If you are happy, run it again and choose \"all\".");
  if (failed) process.exit(2);
}

main().catch((e) => { note("Something went wrong: " + e.message + " (copy this message to Claude)"); process.exit(1); });
