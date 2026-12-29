#!/usr/bin/env node
// Fills the real Cloudflare D1 database id into the wrangler config that
// `vinext build` generates at dist/server/wrangler.json (it ships with the
// ChatGPT Sites placeholder id, since this app was built from that template).
// Run this after `npx vinext build` and before `wrangler deploy`.
import { readFile, writeFile } from "node:fs/promises";

const CONFIG_PATH = "dist/server/wrangler.json";
const databaseId = process.env.CF_D1_DATABASE_ID;

if (!databaseId) {
  console.error(
    "Missing CF_D1_DATABASE_ID. Set it to the D1 database id shown by `wrangler d1 create polaris-overseas-education`."
  );
  process.exit(1);
}

const raw = await readFile(CONFIG_PATH, "utf8");
const config = JSON.parse(raw);

if (!config.d1_databases?.length) {
  console.error(`No d1_databases entry found in ${CONFIG_PATH}.`);
  process.exit(1);
}

config.d1_databases[0].database_id = databaseId;
config.d1_databases[0].database_name = "polaris-overseas-education";

await writeFile(CONFIG_PATH, JSON.stringify(config, null, 2) + "\n");
console.log(`Patched ${CONFIG_PATH} with database_id ${databaseId}`);
