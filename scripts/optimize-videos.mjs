import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const videosDir = path.join(root, "public", "videos");
const optimizedDir = path.join(videosDir, "optimized");
const postersDir = path.join(videosDir, "posters");

function hasCommand(command) {
  const result = spawnSync(command, ["-version"], { encoding: "utf8" });
  return result.status === 0;
}

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit" });

  if (result.status !== 0) {
    throw new Error(`${command} failed`);
  }
}

function getMetadata(file) {
  const result = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height",
      "-of",
      "json",
      file,
    ],
    { encoding: "utf8" }
  );

  if (result.status !== 0) {
    throw new Error(`ffprobe failed for ${file}`);
  }

  return JSON.parse(result.stdout).streams[0];
}

if (!hasCommand("ffmpeg") || !hasCommand("ffprobe")) {
  throw new Error("Install ffmpeg and ffprobe before optimizing videos.");
}

fs.mkdirSync(optimizedDir, { recursive: true });
fs.mkdirSync(postersDir, { recursive: true });

const files = fs
  .readdirSync(videosDir)
  .filter((file) => path.extname(file).toLowerCase() === ".mp4")
  .sort((a, b) => a.localeCompare(b, "ru"));

const report = [];

for (const file of files) {
  const input = path.join(videosDir, file);
  const output = path.join(optimizedDir, file);
  const poster = path.join(postersDir, `${path.parse(file).name}.webp`);
  const metadata = getMetadata(input);
  const isVertical = metadata.height > metadata.width;
  const scale = isVertical
    ? "scale='min(720,iw)':-2"
    : "scale='min(1280,iw)':-2";
  const bitrate = isVertical ? "1500k" : "1900k";
  const bufferSize = isVertical ? "3000k" : "3800k";

  run("ffmpeg", [
    "-y",
    "-i",
    input,
    "-vf",
    scale,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-profile:v",
    "main",
    "-pix_fmt",
    "yuv420p",
    "-b:v",
    bitrate,
    "-maxrate",
    bitrate,
    "-bufsize",
    bufferSize,
    "-movflags",
    "+faststart",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-ac",
    "2",
    output,
  ]);

  run("ffmpeg", [
    "-y",
    "-ss",
    "00:00:01",
    "-i",
    input,
    "-frames:v",
    "1",
    "-vf",
    scale,
    "-quality",
    "82",
    poster,
  ]);

  report.push({
    source: file,
    optimized: `optimized/${file}`,
    poster: `posters/${path.parse(file).name}.webp`,
    sourceBytes: fs.statSync(input).size,
    optimizedBytes: fs.statSync(output).size,
    posterBytes: fs.statSync(poster).size,
  });
}

fs.writeFileSync(
  path.join(videosDir, "optimization-report.json"),
  JSON.stringify(report, null, 2)
);

console.log(JSON.stringify(report, null, 2));
