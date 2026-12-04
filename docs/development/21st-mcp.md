# 21st.dev MCP setup

LYBRY's project-level MCP configuration is stored in `.mcp.json`. It connects an MCP-compatible development client to the 21st.dev component library over Streamable HTTP.

## Configure the API key

1. Create or rotate a 21st.dev API key in your 21st.dev account.
2. Set the environment variable `API_KEY_21ST` in the environment used to launch your MCP client.
3. Restart or reload the MCP client so it inherits the variable and reloads the project configuration.
4. Confirm the client discovers the 21st.dev tools, including `search` and `get_component`.

The project configuration deliberately references the environment variable rather than storing a credential in source control:

```json
{
  "mcpServers": {
    "21st": {
      "url": "https://21st.dev/api/mcp",
      "headers": {
        "x-api-key": "${API_KEY_21ST}"
      }
    }
  }
}
```

## Security

- Never paste an API key into `.mcp.json`, source files, issue comments, or pull requests.
- Do not commit local environment files containing the key.
- If a key has been exposed, revoke it and create a replacement before using the integration.
- Only enable this MCP server in a client and workspace you trust.

## Using 21st.dev in LYBRY

Use the server to discover and retrieve components when implementing LYBRY interfaces. Treat retrieved components as starting points: adapt their structure, accessibility, responsive behavior, performance, and styling to LYBRY's editorial-cinematic design system. Do not import a component unchanged if it conflicts with established product patterns.
