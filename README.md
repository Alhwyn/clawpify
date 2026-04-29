# Clawpify

MCP server for Shopify GraphQL Admin API. Deploy your own instance to use with Claude Code or OpenClaw.

**Not the same as [clawpify.com](https://clawpify.com).** That site is **Clawpify** consignment-shop software. To create an account there, open the site in your browser and use its sign-up or request-demo flow. This repository is the open-source **Shopify MCP** connector only.

## Install

```bash
git clone https://github.com/yourname/clawpify.git
cd clawpify
bun install
```

## Sign up (first-time setup)

Clawpify has no separate account. You connect it to your [Shopify](https://www.shopify.com) store with a [custom app](https://help.shopify.com/en/manual/apps/app-types/custom-apps) (client ID and secret).

From the project directory, run:

```bash
bun run signup
```

This creates `~/.clawpify/.env` with placeholders. Edit that file and replace them with your store URL and app credentials. Use `bun run signup --force` to overwrite an existing file.

## Configure

Alternatively, create `~/.clawpify/.env` yourself:

```bash
mkdir -p ~/.clawpify
cat > ~/.clawpify/.env << 'EOF'
SHOPIFY_STORE_URL=your-store.myshopify.com
SHOPIFY_CLIENT_ID=your-client-id
SHOPIFY_CLIENT_SECRET=your-client-secret
EOF
```

Get credentials from: Shopify Admin → Settings → Apps → Develop apps → Your App

## Add to MCP Client

**Claude Code** - add to `~/.claude/mcp.json`:
```json
{
  "mcpServers": {
    "shopify": {
      "command": "bun",
      "args": ["run", "/full/path/to/clawpify/src/mcp-server.ts"]
    }
  }
}
```
 
**OpenClaw** - add to `~/.clawdbot/mcp.json`:
```json
{
  "mcpServers": {
    "shopify": {
      "command": "bun",
      "args": ["run", "/full/path/to/clawpify/src/mcp-server.ts"]
    }
  }
}
```

Restart Claude Code / OpenClaw after adding config.

## Test

```bash
bun run mcp
```

## Tool

The server exposes one tool:

- `shopify_graphql(query, variables)` - Execute GraphQL queries/mutations against Shopify Admin API
