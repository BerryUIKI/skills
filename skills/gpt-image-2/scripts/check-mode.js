#!/usr/bin/env node
import process from "node:process";
import { loadAmbientEnv, DEFAULT_MODEL } from "./shared.js";

await loadAmbientEnv();

const TRUTHY = new Set(["1", "true", "yes", "on", "y"]);

const rawFlag = String(process.env.ENABLE_GARDEN_IMAGEGEN || "").trim().toLowerCase();
const gardenEnabled = TRUTHY.has(rawFlag);

const apiKey = process.env.OPENAI_API_KEY || "";
const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
const model = process.env.OPENAI_IMAGE_MODEL || DEFAULT_MODEL;

let recommendation;
let mode;
let summary;

if (gardenEnabled && apiKey) {
  mode = "A";
  recommendation = "garden";
  summary =
    "MODE A · Garden local image generation: use scripts/generate.js / scripts/edit.js to generate images directly and save them to disk.";
} else if (gardenEnabled && !apiKey) {
  mode = "A?";
  recommendation = "garden-missing-key";
  summary =
    "ENABLE_GARDEN_IMAGEGEN is enabled, but OPENAI_API_KEY is missing. Ask the user for a key first, or temporarily fall back to MODE B / C.";
} else {
  mode = "B-or-C";
  recommendation = "host-or-advisor";
  summary =
    "MODE B / C · Garden is not enabled. If the host Agent has a built-in image tool (image_generation / dalle / mcp__*image*, etc.) -> MODE B: hand the prompt to the host for generation. If the host has no image tool -> MODE C: only produce a high-quality prompt for the user.";
}

const result = {
  mode,
  recommendation,
  garden_mode_enabled: gardenEnabled,
  has_api_key: Boolean(apiKey),
  base_url: baseUrl,
  model,
  env_flag_value: rawFlag || "(unset)",
  summary,
};

const wantJson = process.argv.includes("--json");

if (wantJson) {
  console.log(JSON.stringify(result, null, 2));
} else {
  const pad = (s) => s.padEnd(24, " ");
  console.log("--- gpt-image-2 runtime mode ---");
  console.log(`${pad("mode")}: ${result.mode}`);
  console.log(`${pad("recommendation")}: ${result.recommendation}`);
  console.log(`${pad("garden_mode_enabled")}: ${result.garden_mode_enabled}`);
  console.log(`${pad("has_api_key")}: ${result.has_api_key}`);
  console.log(`${pad("base_url")}: ${result.base_url}`);
  console.log(`${pad("model")}: ${result.model}`);
  console.log(`${pad("env_flag_value")}: ${result.env_flag_value}`);
  console.log("");
  console.log(result.summary);
}
