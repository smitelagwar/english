import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
  pipeline,
  env,
} from "/app/applet/node_modules/@huggingface/transformers/dist/transformers.node.mjs";

const WORK_DIR = "/app/applet/.align-work";
const WAV_DIR = path.join(WORK_DIR, "wav");
const OUT_DIR = path.join(WORK_DIR, "aligned_v2");
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(WAV_DIR, { recursive: true });
fs.mkdirSync(path.join(WORK_DIR, "hf-cache"), { recursive: true });

env.cacheDir = path.join(WORK_DIR, "hf-cache");
env.allowLocalModels = true;

const SLATE = JSON.parse(
  fs.readFileSync(path.join(WORK_DIR, "slate.json"), "utf8")
);
const SLATE_MAP = new Map(SLATE.map((r) => [r[0], r]));

const WORD_TOKEN_SPLIT_RE = /([\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*)/u;
const IS_WORD_RE = /^[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*$/u;

function tokenizeSegmentWords(en) {
  const parts = en.split(WORD_TOKEN_SPLIT_RE).filter((part) => part.length > 0);
  const tokens = [];
  let wordIndex = 0;
  for (const raw of parts) {
    if (IS_WORD_RE.test(raw)) {
      tokens.push({ raw, isWord: true, wordIndex });
      wordIndex += 1;
    } else {
      tokens.push({ raw, isWord: false, wordIndex: -1 });
    }
  }
  return tokens;
}

const US_SPELLING_RULES = [
  [/\bcolour(s|ed|ing)?\b/gi, "color$1"],
  [/\bfavour(s|ed|ing|ite|ites)?\b/gi, "favor$1"],
  [/\bflavour(s|ed|ing)?\b/gi, "flavor$1"],
  [/\bhonour(s|ed|ing|able)?\b/gi, "honor$1"],
  [/\bhumour(s|ed|ing)?\b/gi, "humor$1"],
  [/\blabour(s|ed|ing|er|ers)?\b/gi, "labor$1"],
  [/\bneighbour(s|ed|ing|hood|hoods)?\b/gi, "neighbor$1"],
  [/\bodour(s)?\b/gi, "odor$1"],
  [/\brumour(s|ed)?\b/gi, "rumor$1"],
  [/\bsavour(s|ed|ing)?\b/gi, "savor$1"],
  [/\btumour(s)?\b/gi, "tumor$1"],
  [/\bvapour(s)?\b/gi, "vapor$1"],
  [/\bbehaviour(s|al)?\b/gi, "behavior$1"],
  [/\barmour(ed)?\b/gi, "armor$1"],
  [/\bharbour(s|ed|ing)?\b/gi, "harbor$1"],
  [/\bendeavour(s|ed|ing)?\b/gi, "endeavor$1"],
  [/\bsplendour\b/gi, "splendor"],
  [/\bvigour\b/gi, "vigor"],
  [/\brigour\b/gi, "rigor"],
  [/\bparlour\b/gi, "parlor"],
  [/\bvalour\b/gi, "valor"],
  [/\bclamour\b/gi, "clamor"],
  [/\bcandour\b/gi, "candor"],
  [/\bfervour\b/gi, "fervor"],
  [/\bdemeanour\b/gi, "demeanor"],
  [/\bcentre(s)?\b/gi, "center$1"],
  [/\btheatre(s)?\b/gi, "theater$1"],
  [/\bmetre(s)?\b/gi, "meter$1"],
  [/\blitre(s)?\b/gi, "liter$1"],
  [/\bkilometre(s)?\b/gi, "kilometer$1"],
  [/\bmillimetre(s)?\b/gi, "millimeter$1"],
  [/\bcentimetre(s)?\b/gi, "centimeter$1"],
  [/\bfibre(s)?\b/gi, "fiber$1"],
  [/\bcalibre(s)?\b/gi, "caliber$1"],
  [/\bsombre\b/gi, "somber"],
  [/\bmeagre\b/gi, "meager"],
  [/\blustre\b/gi, "luster"],
  [/\bspectre(s)?\b/gi, "specter$1"],
  [/\brealis(e|es|ed|ing)\b/gi, "realiz$1"],
  [/\borganis(e|es|ed|ing|ation|ations)\b/gi, "organiz$1"],
  [/\brecognis(e|es|ed|ing)\b/gi, "recogniz$1"],
  [/\bapologis(e|es|ed|ing)\b/gi, "apologiz$1"],
  [/\bcriticis(e|es|ed|ing)\b/gi, "criticiz$1"],
  [/\bemphas(ise|ises|ised|ising)\b/gi, (m, suf) => (m[0] === "E" ? "Emphas" : "emphas") + suf.replace(/^is/, "iz")],
  [/\bsummaris(e|es|ed|ing)\b/gi, "summariz$1"],
  [/\bcharacteris(e|es|ed|ing)\b/gi, "characteriz$1"],
  [/\bspecialis(e|es|ed|ing)\b/gi, "specializ$1"],
  [/\bprioritis(e|es|ed|ing)\b/gi, "prioritiz$1"],
  [/\bstabilis(e|es|ed|ing)\b/gi, "stabiliz$1"],
  [/\bmaximis(e|es|ed|ing)\b/gi, "maximiz$1"],
  [/\bminimis(e|es|ed|ing)\b/gi, "minimiz$1"],
  [/\boptimis(e|es|ed|ing)\b/gi, "optimiz$1"],
  [/\bmodernis(e|es|ed|ing)\b/gi, "moderniz$1"],
  [/\bauthoris(e|es|ed|ing)\b/gi, "authoriz$1"],
  [/\bcustomis(e|es|ed|ing)\b/gi, "customiz$1"],
  [/\bcategoris(e|es|ed|ing)\b/gi, "categoriz$1"],
  [/\butilis(e|es|ed|ing)\b/gi, "utiliz$1"],
  [/\bfinalis(e|es|ed|ing)\b/gi, "finaliz$1"],
  [/\bmemorise(d|s)?\b/gi, "memorize$1"],
  [/\bsymbolis(e|es|ed|ing)\b/gi, "symboliz$1"],
  [/\banalys(e|es|ed|ing)\b/gi, "analyz$1"],
  [/\bparalys(e|es|ed|ing)\b/gi, "paralyz$1"],
  [/\btravell(ed|ing|er|ers)\b/gi, "travel$1"],
  [/\bcancell(ed|ing)\b/gi, "cancel$1"],
  [/\blabell(ed|ing)\b/gi, "label$1"],
  [/\bmodell(ed|ing)\b/gi, "model$1"],
  [/\blevell(ed|ing)\b/gi, "level$1"],
  [/\bquarrell(ed|ing)\b/gi, "quarrel$1"],
  [/\bsignall(ed|ing)\b/gi, "signal$1"],
  [/\bmarvell(ed|ing)\b/gi, "marvel$1"],
  [/\bcounsell(ed|ing|or|ors)\b/gi, "counsel$1"],
  [/\bfuell(ed|ing)\b/gi, "fuel$1"],
  [/\bchannell(ed|ing)\b/gi, "channel$1"],
  [/\bjewellery\b/gi, "jewelry"],
  [/\bwoollen\b/gi, "woolen"],
  [/\bfulfil(s|ment)?\b/gi, "fulfill$1"],
  [/\bskilful(ly)?\b/gi, "skillful$1"],
  [/\bwilful(ly)?\b/gi, "willful$1"],
  [/\benrol(s|ment)?\b/gi, "enroll$1"],
  [/\binstil(s)?\b/gi, "instill$1"],
  [/\bgrey(s|er|est|ish)?\b/gi, "gray$1"],
  [/\bcheque(s)?\b/gi, "check$1"],
  [/\btyre(s)?\b/gi, "tire$1"],
  [/\bpyjamas\b/gi, "pajamas"],
  [/\baeroplane(s)?\b/gi, "airplane$1"],
  [/\baluminium\b/gi, "aluminum"],
  [/\bcosy\b/gi, "cozy"],
  [/\bstorey(s)?\b/gi, "story$1"],
  [/\bprogramme(s)?\b/gi, "program$1"],
  [/\btonne(s)?\b/gi, "ton$1"],
  [/\bsulphur(ic)?\b/gi, "sulfur$1"],
  [/\bwhisky\b/gi, "whiskey"],
  [/\byoghurt\b/gi, "yogurt"],
  [/\bomelette(s)?\b/gi, "omelet$1"],
  [/\bmould(s|ed|ing|y)?\b/gi, "mold$1"],
  [/\bsceptic(s|al|ism)?\b/gi, "skeptic$1"],
  [/\bplough(s|ed|ing)?\b/gi, "plow$1"],
  [/\bmanoeuvre(s|d)?\b/gi, "maneuver$1"],
  [/\bcatalogue(s)?\b/gi, "catalog$1"],
  [/\banalogue(s)?\b/gi, "analog$1"],
  [/\btowards\b/gi, "toward"],
  [/\bafterwards\b/gi, "afterward"],
  [/\bbackwards\b/gi, "backward"],
  [/\bforwards\b/gi, "forward"],
  [/\blearnt\b/gi, "learned"],
  [/\bleapt\b/gi, "leaped"],
  [/\bburnt\b/gi, "burned"],
  [/\bspelt\b/gi, "spelled"],
  [/\bspoilt\b/gi, "spoiled"],
  [/\bsmelt\b/gi, "smelled"],
  [/\bdreamt\b/gi, "dreamed"],
  [/\bper cent\b/gi, "percent"],
  [/\benquir(e|es|ed|ing|y|ies)\b/gi, "inquir$1"],
  [/\bspecialit(y|ies)\b/gi, "specialt$1"],
  [/\bdefence(s)?\b/gi, "defense$1"],
  [/\boffence(s)?\b/gi, "offense$1"],
  [/\bpretence(s)?\b/gi, "pretense$1"],
  [/\blicence(s)?\b/gi, "license$1"],
  [/\bpractis(e|es|ed|ing)\b/gi, "practic$1"],
  [/\bmoustache(s)?\b/gi, "mustache$1"],
  [/\bchilli(es)?\b/gi, "chili$1"],
  [/\bageing\b/gi, "aging"],
  [/\bjudgement(s)?\b/gi, "judgment$1"],
  [/\backnowledgement(s)?\b/gi, "acknowledgment$1"],
  [/\bkerb(s)?\b/gi, "curb$1"],
  [/\bgaol(s)?\b/gi, "jail$1"],
  [/\bverandah(s)?\b/gi, "veranda$1"],
  [/\brepellant(s)?\b/gi, "repellent$1"],
  [/\bartefact(s)?\b/gi, "artifact$1"],
  [/\bwhilst\b/gi, "while"],
  [/\bamongst\b/gi, "among"],
  [/\bamidst\b/gi, "amid"],
  [/\bmaths\b/gi, "math"],
];

function preserveCaseReplace(match, repl) {
  if (match === match.toUpperCase() && match.length > 1) return repl.toUpperCase();
  if (match[0] === match[0].toUpperCase()) return repl[0].toUpperCase() + repl.slice(1);
  return repl;
}

function normalizeUsEnglish(text) {
  let out = text;
  for (const [re, repl] of US_SPELLING_RULES) {
    if (typeof repl === "function") {
      out = out.replace(re, repl);
    } else {
      out = out.replace(re, (...args) => {
        const match = args[0];
        let r = repl;
        for (let i = 1; i <= 4; i++) {
          if (typeof args[i] === "string" || args[i] === undefined) {
            r = r.replace(`$${i}`, args[i] ?? "");
          }
        }
        return preserveCaseReplace(match, r);
      });
    }
  }
  return out;
}

function readWav16k(wavPath) {
  const buf = fs.readFileSync(wavPath);
  let offset = 12;
  let dataStart = 44;
  let dataLen = buf.length - 44;
  while (offset + 8 <= buf.length) {
    const id = buf.toString("ascii", offset, offset + 4);
    const sz = buf.readUInt32LE(offset + 4);
    if (id === "data") {
      dataStart = offset + 8;
      dataLen = Math.min(sz, buf.length - dataStart);
      break;
    }
    offset += 8 + sz;
  }
  const numSamples = Math.floor(dataLen / 2);
  const pcm = new Float32Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    pcm[i] = buf.readInt16LE(dataStart + i * 2) / 32768.0;
  }
  return pcm;
}

function makeFilteredWav(inWav, outWav, filterExpr) {
  execFileSync(
    "ffmpeg",
    ["-y", "-v", "error", "-i", inWav, "-af", filterExpr, "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", outWav],
    { stdio: "pipe" }
  );
}

function computeRms10ms(pcm) {
  const hop = 160;
  const frames = Math.floor(pcm.length / hop);
  const rms = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    let sum = 0;
    const base = f * hop;
    for (let j = 0; j < hop; j++) {
      const s = pcm[base + j];
      sum += s * s;
    }
    rms[f] = Math.sqrt(sum / hop);
  }
  return rms;
}

function refineWordBoundary(rms, startSec, endSec) {
  const maxFrames = rms.length;
  if (maxFrames === 0) return [startSec, endSec];
  const f0 = Math.max(0, Math.floor(startSec * 100));
  const f1 = Math.min(maxFrames - 1, Math.ceil(endSec * 100));
  if (f1 <= f0 + 3) return [startSec, endSec];

  let peak = 0;
  let peakIdx = f0;
  for (let f = f0; f <= f1; f++) {
    if (rms[f] > peak) {
      peak = rms[f];
      peakIdx = f;
    }
  }
  if (peak < 0.004) return [startSec, endSec];

  // Localize stretched words (> 2.0s) cleanly around their acoustic peak
  if (endSec - startSec > 2.0) {
    const thresh = Math.max(0.008, peak * 0.25);
    let s = peakIdx;
    while (s > f0 && rms[s] >= thresh && peakIdx - s < 75) s--;
    let e = peakIdx;
    while (e < f1 && rms[e] >= thresh && e - peakIdx < 75) e++;
    const ns = Math.max(startSec, (s - 2) / 100);
    const ne = Math.min(endSec, (e + 4) / 100);
    if (ne - ns >= 0.08) return [ns, ne];
  }

  const thresh = Math.max(0.004, peak * 0.14);
  let s = f0;
  while (s < f1 - 2 && rms[s] < thresh) s++;
  let e = f1;
  while (e > s + 2 && rms[e] < thresh) e--;

  const newStart = Math.max(startSec, Math.min(startSec + 0.14, Math.max(0, (s - 1) / 100)));
  const newEnd = Math.min(endSec, Math.max(endSec - 0.14, (e + 2) / 100));
  if (newEnd - newStart >= 0.04) {
    return [newStart, newEnd];
  }
  return [startSec, endSec];
}

function cleanWordPiece(raw) {
  let t = raw.replace(/\s+/g, " ");
  t = t.replace(/\[[^\]]*\]/g, "").replace(/\([^)]*\)/g, "").replace(/♪+/g, "");
  return t;
}

function cleanSentenceText(raw) {
  let s = raw
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .replace(/([!?])\1+/g, "$1")
    .replace(/(?<!\.)\.\.(?!\.)/g, ".")
    .replace(/^[,\s.;:–—-]+/, "")
    .trim();
  s = normalizeUsEnglish(s);
  if (s.length > 0 && /^[a-z]/.test(s)) {
    s = s[0].toUpperCase() + s.slice(1);
  }
  return s;
}

const SINGLE_WORD_MUSIC_GHOSTS = new Set([
  "the", "a", "an", "to", "of", "in", "on", "at", "it", "is", "i", "i'm", "you", "we", "he", "she", "they", "and", "or", "but", "so", "for", "my", "your", "his", "her", "this", "that", "bye", "bang", "thank", "thanks", "okay", "ok", "um", "uh", "ah", "aah", "aaah", "aaaah", "oh"
]);

function isHallucinationSentence(en, isGapRecovery = false) {
  const low = en.toLowerCase().trim();
  if (!low) return true;
  if (
    /^(thanks? for watching|thank you for watching|please subscribe|subscribe to|like and subscribe|music|applause|laughter|subtitles by|captioned by|www\.|http|transcribed by|amara\.org|the end\.?)$/i.test(
      low
    )
  ) {
    return true;
  }
  const words = tokenizeSegmentWords(en).filter((t) => t.isWord).map((t) => t.raw.toLowerCase());
  if (words.length === 0) return true;
  // Reject screaming/vowel-spam artifacts like "AHHHHHHHHHHHHHHH"
  if (words.some((w) => /(.)\1{4,}/.test(w))) return true;
  // Reject 1-word isolated Whisper music ghosts like "The." / "I'm." / "To." / "Bye!"
  if (words.length === 1 && SINGLE_WORD_MUSIC_GHOSTS.has(words[0])) {
    return true;
  }
  if (isGapRecovery) {
    if (
      /^(thank you\.?|thanks\.?|you\.?|bye\.?|bye-bye\.?|the the\.?|i'm sorry\.?|i'm going to.*|i'm sorry, but.*|the end\.?)$/i.test(
        low
      )
    ) {
      return true;
    }
    if (words.length <= 2 && words.every((w) => SINGLE_WORD_MUSIC_GHOSTS.has(w))) {
      return true;
    }
  }
  if (words.length >= 7) {
    const uniq = new Set(words);
    if (uniq.size <= 2 && words.length >= 8) return true;
  }
  return false;
}

function mapTime(wavSec, srcType) {
  if (srcType === "archive_jobs") {
    return 1.0114 * wavSec + 12.92;
  }
  return wavSec;
}

function chunksToItems(chunks, rms, durationSec, srcType, offsetSec = 0) {
  const items = [];
  for (const ch of chunks) {
    const piece = cleanWordPiece(String(ch.text ?? ""));
    if (!piece.trim()) continue;
    const ts = Array.isArray(ch.timestamp) ? ch.timestamp : [0, 0];
    let s =
      typeof ts[0] === "number" && Number.isFinite(ts[0])
        ? ts[0] + offsetSec
        : items.length
          ? items[items.length - 1].rawEnd
          : offsetSec;
    let e =
      typeof ts[1] === "number" && Number.isFinite(ts[1])
        ? ts[1] + offsetSec
        : s + 0.25;
    if (e < s) e = s + 0.05;
    s = Math.max(0, Math.min(durationSec, s));
    e = Math.max(s + 0.03, Math.min(durationSec, e));
    const [rs, re] = refineWordBoundary(rms, s, e);

    const startsWithSpace = /^\s/.test(piece);
    const trimmed = piece.trim();
    if (!trimmed) continue;

    if (!startsWithSpace && items.length > 0 && rs - items[items.length - 1].rawEnd < 0.35) {
      const prev = items[items.length - 1];
      prev.text += trimmed;
      prev.rawEnd = Math.max(prev.rawEnd, re);
      prev.end = Math.max(prev.end, mapTime(re, srcType));
    } else {
      items.push({
        text: trimmed,
        rawStart: rs,
        rawEnd: re,
        start: mapTime(rs, srcType),
        end: mapTime(re, srcType),
      });
    }
  }
  return items;
}

function findActiveGapSlices(speechRms, gapStart, gapEnd, durationSec) {
  const fStart = Math.max(0, Math.floor(gapStart * 100));
  const fEnd = Math.min(speechRms.length - 1, Math.ceil(gapEnd * 100));
  if (fEnd - fStart < 120) return [];

  let peak = 0;
  for (let f = fStart; f <= fEnd; f++) {
    if (speechRms[f] > peak) peak = speechRms[f];
  }
  if (peak < 0.03) return [];

  const thresh = Math.max(0.025, peak * 0.3);
  const windows = [];
  let inWin = false;
  let wStart = fStart;
  let lastActive = fStart;

  for (let f = fStart; f <= fEnd; f++) {
    if (speechRms[f] >= thresh) {
      if (!inWin) {
        inWin = true;
        wStart = f;
      }
      lastActive = f;
    } else if (inWin && f - lastActive > 150) {
      if (lastActive - wStart >= 25) {
        windows.push([wStart / 100, lastActive / 100]);
      }
      inWin = false;
    }
  }
  if (inWin && lastActive - wStart >= 25) {
    windows.push([wStart / 100, lastActive / 100]);
  }

  const slices = [];
  for (const [ws, we] of windows) {
    let cur = Math.max(gapStart, ws - 0.25);
    const limit = Math.min(durationSec, Math.min(gapEnd, we + 0.25));
    while (cur < limit - 0.5) {
      const end = Math.min(limit, cur + 15.0);
      slices.push([cur, end]);
      if (end >= limit) break;
      cur = end - 0.5;
    }
  }
  return slices;
}

const DANGLING_END_WORDS = new Set([
  "the", "a", "an", "to", "of", "in", "on", "at", "for", "with", "my", "your", "his", "her", "their", "our", "and", "or", "but", "it", "is", "are", "was", "were", "can", "will", "would", "could", "should", "have", "has", "had", "i'm", "we're", "you're", "they're", "he's", "she's", "that's", "don't", "can't", "won't", "no"
]);

function buildSegmentsFromItems(items, srcType) {
  items.sort((a, b) => a.rawStart - b.rawStart);

  const rawGroups = [];
  let cur = [];
  let curWords = 0;

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const prev = cur.length > 0 ? cur[cur.length - 1] : null;
    const gap = prev ? it.start - prev.end : 0;
    const prevClean = prev ? prev.text.toLowerCase().replace(/[^a-z']/g, "") : "";
    const prevDangling = DANGLING_END_WORDS.has(prevClean) && !/[.!?]$/.test(prev?.text ?? "");

    // Split on clear pause (>= 0.9s, or >= 1.9s if previous word was dangling)
    if (prev && ((gap >= (prevDangling ? 1.9 : 0.9) && curWords >= 1) || (gap >= 0.65 && curWords >= 4 && !prevDangling))) {
      rawGroups.push(cur);
      cur = [];
      curWords = 0;
    }

    cur.push(it);
    curWords += tokenizeSegmentWords(it.text).filter((t) => t.isWord).length;

    const endsSentence =
      /[.!?]["'”’]?$/.test(it.text) &&
      !/^(Mr|Mrs|Ms|Dr|St|Jr|Sr|Prof|Capt|Lt|Gen|Inc|vs)\.$/i.test(it.text);
    const nextIt = items[i + 1];
    const nextGap = nextIt ? nextIt.start - it.end : 99;
    const spanSec = cur.length > 0 ? it.end - cur[0].start : 0;

    let shouldBreak = false;
    if (endsSentence && (curWords >= 3 || nextGap >= 0.35 || spanSec >= 1.8 || /[!?]["'”’]?$/.test(it.text))) {
      shouldBreak = true;
    } else if (curWords >= 15 && /[,;:—–-]$/.test(it.text)) {
      shouldBreak = true;
    } else if (curWords >= 21 || spanSec >= 8.5) {
      shouldBreak = true;
    }

    if (shouldBreak) {
      rawGroups.push(cur);
      cur = [];
      curWords = 0;
    }
  }
  if (cur.length > 0) {
    rawGroups.push(cur);
  }

  const segments = [];
  let lastSegEnd = 0;
  let lastNormEn = "";
  let repeatRun = 0;

  for (const grp of rawGroups) {
    if (grp.length === 0) continue;
    const joinedRaw = grp.map((g) => g.text).join(" ");
    const en = cleanSentenceText(joinedRaw);
    const isRecoveredOnly = grp.every((g) => g.recovered);
    if (isHallucinationSentence(en, isRecoveredOnly)) continue;

    const normEn = en.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const wc = normEn.split(/\s+/).filter(Boolean).length;
    if (normEn === lastNormEn && wc >= 2) {
      repeatRun += 1;
      if (repeatRun >= 3) continue;
    } else {
      lastNormEn = normEn;
      repeatRun = 0;
    }

    const finalWordTokens = tokenizeSegmentWords(en).filter((t) => t.isWord);
    if (finalWordTokens.length === 0) continue;

    const pieceWordTimings = [];
    for (const g of grp) {
      const normalizedPiece = normalizeUsEnglish(g.text);
      const subWords = tokenizeSegmentWords(normalizedPiece).filter((t) => t.isWord);
      if (subWords.length === 0) continue;
      const gStart = g.start;
      const gEnd = Math.max(gStart + 0.04, Math.min(gStart + 1.85, g.end));
      if (subWords.length === 1) {
        pieceWordTimings.push([gStart, gEnd]);
      } else {
        const totalChars = subWords.reduce((a, w) => a + Math.max(1, w.raw.length), 0);
        let c = gStart;
        for (let k = 0; k < subWords.length; k++) {
          const frac = Math.max(1, subWords[k].raw.length) / totalChars;
          const nxt = k === subWords.length - 1 ? gEnd : c + (gEnd - gStart) * frac;
          pieceWordTimings.push([c, Math.max(c + 0.03, nxt)]);
          c = nxt;
        }
      }
    }

    let rawPairs;
    if (pieceWordTimings.length === finalWordTokens.length) {
      rawPairs = pieceWordTimings;
    } else {
      const s0 = grp[0].start;
      const e0 = Math.max(s0 + 0.2, grp[grp.length - 1].end);
      const totalChars = finalWordTokens.reduce((a, w) => a + Math.max(1, w.raw.length), 0);
      let c = s0;
      rawPairs = finalWordTokens.map((w, idx) => {
        const frac = Math.max(1, w.raw.length) / totalChars;
        const nxt = idx === finalWordTokens.length - 1 ? e0 : c + (e0 - s0) * frac;
        const pair = [c, Math.max(c + 0.03, nxt)];
        c = nxt;
        return pair;
      });
    }

    const rawSpan = rawPairs[rawPairs.length - 1][1] - rawPairs[0][0];
    if (finalWordTokens.length >= 5 && rawSpan < finalWordTokens.length * 0.025) {
      continue;
    }

    const wordTimings = [];
    let cursor = Math.max(lastSegEnd, rawPairs[0][0]);
    for (let i = 0; i < rawPairs.length; i++) {
      let ws = Math.max(cursor, rawPairs[i][0]);
      let we = rawPairs[i][1];
      if (we < ws + 0.035) we = ws + 0.035;
      if (we - ws > 1.75) we = ws + 1.75;
      if (i + 1 < rawPairs.length && we > rawPairs[i + 1][0] && rawPairs[i + 1][0] > ws + 0.035) {
        we = rawPairs[i + 1][0];
      }
      ws = Number(ws.toFixed(3));
      we = Number(Math.max(ws + 0.03, we).toFixed(3));
      wordTimings.push([ws, we]);
      cursor = we;
    }

    const segStart = wordTimings[0][0];
    const segEnd = wordTimings[wordTimings.length - 1][1];
    if (segEnd <= segStart) continue;

    lastSegEnd = segEnd;
    segments.push({
      id: `s${segments.length + 1}`,
      startSec: Number(segStart.toFixed(3)),
      endSec: Number(segEnd.toFixed(3)),
      en,
      wordTimings,
    });
  }

  return segments;
}

async function processClip(transcriber, clipId, keepWav = false) {
  const row = SLATE_MAP.get(clipId);
  if (!row) {
    console.error(`UNKNOWN_CLIP ${clipId}`);
    return;
  }
  const srcType = row[1];
  const ytId = row[2];
  const wavPath = path.join(WAV_DIR, `${clipId}.wav`);
  const hpWavPath = path.join(WAV_DIR, `${clipId}.hp.wav`);
  const bpWavPath = path.join(WAV_DIR, `${clipId}.bp.wav`);
  const outPath = path.join(OUT_DIR, `${clipId}.json`);

  const t0 = Date.now();
  try {
    execFileSync("python3", [path.join(WORK_DIR, "fetch_wav.py"), clipId], {
      stdio: "pipe",
    });

    makeFilteredWav(wavPath, hpWavPath, "highpass=f=85");
    makeFilteredWav(wavPath, bpWavPath, "highpass=f=220,lowpass=f=3600");

    const pcmHp = readWav16k(hpWavPath);
    const pcmBp = readWav16k(bpWavPath);
    const durationSec = pcmHp.length / 16000;
    const speechRms = computeRms10ms(pcmBp);

    // Pass 1: whisper-small.en_timestamped with 20s chunks & 4s stride (prevents 30s drops!)
    const res1 = await transcriber(pcmHp, {
      chunk_length_s: 20,
      stride_length_s: 4,
      return_timestamps: "word",
      no_repeat_ngram_size: 4,
      max_new_tokens: 136,
    });

    const primaryItems = chunksToItems(
      Array.isArray(res1?.chunks) ? res1.chunks : [],
      speechRms,
      durationSec,
      srcType,
      0
    );

    // Pass 2: Hunt ONLY real large gaps >= 5.0s (strictly non-overlapping, gentle gain <= 1.8x)
    const gaps = [];
    if (primaryItems.length === 0) {
      gaps.push([0, durationSec]);
    } else {
      if (primaryItems[0].rawStart >= 4.5) {
        gaps.push([0, primaryItems[0].rawStart - 0.5]);
      }
      for (let i = 0; i < primaryItems.length - 1; i++) {
        const gs = primaryItems[i].rawEnd + 0.5;
        const ge = primaryItems[i + 1].rawStart - 0.5;
        if (ge - gs >= 5.0) {
          gaps.push([gs, ge]);
        }
      }
      const tailStart = primaryItems[primaryItems.length - 1].rawEnd + 0.5;
      if (durationSec - tailStart >= 5.0) {
        gaps.push([tailStart, durationSec]);
      }
    }

    const recoveredItems = [];
    let gapSlicesRun = 0;
    for (const [gs, ge] of gaps) {
      const slices = findActiveGapSlices(speechRms, gs, ge, durationSec);
      for (const [ss, se] of slices) {
        if (gapSlicesRun >= 10) break;
        const i0 = Math.max(0, Math.floor(ss * 16000));
        const i1 = Math.min(pcmHp.length, Math.ceil(se * 16000));
        if (i1 - i0 < 6400) continue;

        const slice = new Float32Array(i1 - i0);
        let peak = 0;
        for (let k = 0; k < slice.length; k++) {
          const a = Math.abs(pcmHp[i0 + k]);
          if (a > peak) peak = a;
        }
        const gain = peak > 0.02 ? Math.min(1.8, 0.72 / peak) : 1.0;
        for (let k = 0; k < slice.length; k++) {
          slice[k] = Math.max(-1, Math.min(1, pcmHp[i0 + k] * gain));
        }

        gapSlicesRun += 1;
        const resG = await transcriber(slice, {
          return_timestamps: "word",
          no_repeat_ngram_size: 4,
          max_new_tokens: 96,
        });
        const gItems = chunksToItems(
          Array.isArray(resG?.chunks) ? resG.chunks : [],
          speechRms,
          durationSec,
          srcType,
          ss
        ).filter((it) => {
          if (it.rawStart < gs - 0.1 || it.rawEnd > ge + 0.1) return false;
          // Strictly forbid overlap with any primaryItem!
          return !primaryItems.some(
            (p) => Math.abs(p.rawStart - it.rawStart) < 0.45
          );
        });
        for (const it of gItems) {
          it.recovered = true;
          recoveredItems.push(it);
        }
      }
    }

    const allItems = [...primaryItems, ...recoveredItems];
    const segments = buildSegmentsFromItems(allItems, srcType);
    const wordCount = segments.reduce((sum, s) => sum + s.wordTimings.length, 0);

    const firstStart = segments.length > 0 ? segments[0].startSec : 0;
    const clipStartSec =
      firstStart <= 4.0 ? 0 : Number(Math.max(0, firstStart - 0.8).toFixed(2));
    const clipEndSec =
      segments.length > 0
        ? Number(
            Math.max(
              segments[segments.length - 1].endSec + 1.0,
              mapTime(durationSec, srcType)
            ).toFixed(2)
          )
        : Number(mapTime(durationSec, srcType).toFixed(2));

    const payload = {
      id: clipId,
      youtubeId: ytId,
      srcType,
      audioDurationSec: Number(durationSec.toFixed(2)),
      clipStartSec,
      clipEndSec,
      segmentCount: segments.length,
      wordCount,
      recoveredWords: recoveredItems.length,
      gapSlicesRun,
      segments,
    };
    fs.writeFileSync(outPath, JSON.stringify(payload, null, 2));

    const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
    const speechDur = segments.reduce((a, s) => a + (s.endSec - s.startSec), 0);
    const cov = durationSec > 0 ? (speechDur / durationSec) * 100 : 0;
    console.log(
      `DONE ${clipId.padEnd(17)} dur=${durationSec.toFixed(0).padStart(3)}s segs=${String(segments.length).padStart(3)} words=${String(wordCount).padStart(4)} recW=+${String(recoveredItems.length).padStart(3)} (${gapSlicesRun}sl) cov=${cov.toFixed(1).padStart(4)}% st=${firstStart.toFixed(1).padStart(5)}s wall=${elapsed}s | "${(segments[0]?.en ?? "").slice(0, 48)}"`
    );
  } catch (err) {
    console.error(`FAIL ${clipId}:`, err?.message || err);
  } finally {
    for (const p of [hpWavPath, bpWavPath]) {
      if (fs.existsSync(p)) fs.unlinkSync(p);
    }
    if (!keepWav && fs.existsSync(wavPath)) {
      fs.unlinkSync(wavPath);
    }
  }
}

async function main() {
  const forceFlag = process.argv.includes("--force");
  const keepWav = process.argv.includes("--keep-wav");
  const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  if (args.length === 0) {
    console.error("Usage: node align_v2.mjs [--force] [--keep-wav] <id1> <id2> ...");
    process.exit(1);
  }

  const tLoad = Date.now();
  const transcriber = await pipeline(
    "automatic-speech-recognition",
    "onnx-community/whisper-small.en_timestamped",
    {
      dtype: {
        encoder_model: "q8",
        decoder_model_merged: "q8",
      },
    }
  );
  console.log(`SMALL_EN_READY in ${((Date.now() - tLoad) / 1000).toFixed(1)}s`);

  for (const clipId of args) {
    const outPath = path.join(OUT_DIR, `${clipId}.json`);
    if (!forceFlag && fs.existsSync(outPath)) {
      const existing = JSON.parse(fs.readFileSync(outPath, "utf8"));
      if (existing.segments && existing.segments.length >= 5) {
        console.log(`SKIP ${clipId} (v2 already done: ${existing.segments.length} segs)`);
        continue;
      }
    }
    await processClip(transcriber, clipId, keepWav);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
