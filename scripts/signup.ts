#!/usr/bin/env bun
/**
 * Creates ~/.clawpify/.env with placeholder Shopify values.
 * Replace placeholders with your store URL and app credentials.
 */

import { mkdir, access } from "node:fs/promises";
import { constants } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { exit } from "node:process";

const configDir = join(homedir(), ".clawpify");
const envPath = join(configDir, ".env");

const template = `# Shopify (replace with your values)
# Get credentials: Shopify Admin → Settings → Apps → Develop apps
SHOPIFY_STORE_URL=your-store.myshopify.com
SHOPIFY_CLIENT_ID=your-client-id
SHOPIFY_CLIENT_SECRET=your-client-secret
`;

async function main() {
  const force = process.argv.includes("--force");

  await mkdir(configDir, { recursive: true });

  let exists = false;
  try {
    await access(envPath, constants.F_OK);
    exists = true;
  } catch {
    // missing
  }

  if (exists && !force) {
    console.error(
      `Clawpify is already set up: ${envPath}\n` +
        "Edit that file with your Shopify credentials, or run again with --force to replace it."
    );
    exit(0);
  }

  await Bun.write(envPath, template);
  console.error(
    `Created ${envPath}\n\n` +
      "Next: edit the file and set SHOPIFY_STORE_URL, SHOPIFY_CLIENT_ID, and SHOPIFY_CLIENT_SECRET.\n" +
      "Then add the Clawpify MCP server to your client (see README.md).\n\n" +
      "This CLI configures the Shopify MCP tool. For the consignment product at https://clawpify.com, " +
      "sign up in your browser on that site (not here)."
  );
  exit(0);
}

main().catch((err) => {
  console.error(err);
  exit(1);
});
