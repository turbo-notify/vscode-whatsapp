# WhatsApp by Turbo Notify

Send and read WhatsApp messages from your own number, right in VS Code agent chat. Ask the agent to answer a customer, send a reminder, read a group or check whether a message was delivered. It works on the WhatsApp number you link to your [Turbo Notify](https://turbonotify.com) account.

**No API key.** You sign in with your account in the browser. VS Code keeps the connection while you use it, and after 90 days without use you sign in again. Messages leave from your own number, not from a shared bot.

## Get started

1. **Install this extension.** The server `WhatsApp by Turbo Notify` appears in your MCP server list (`MCP: List Servers`, or the **MCP Servers** section of the Extensions view).
2. **Sign in.** The first time the agent uses it, VS Code opens the Turbo Notify sign-in in your browser. Sign in or create an account at [dashboard.turbonotify.com](https://dashboard.turbonotify.com), then approve access. Only an owner or an admin of the organization can approve the connection: a member asks one of them to connect.
3. **Link your WhatsApp number**, if you have not yet. In the dashboard open **Numbers**, then **Connect main number**, and follow the steps on your phone (WhatsApp, Linked devices).
4. **Try it.** Open the chat in Agent mode and ask: "List my WhatsApp numbers on Turbo Notify." This only reads.

You need VS Code 1.101 or newer and a Turbo Notify account with a connected number ([quickstart](https://docs.turbonotify.com/en/guides/quickstart/)).

Status: the extension installs, registers the server in VS Code, the browser sign-in completes and VS Code receives the tool list of the server. A `list_numbers` call from the agent chat was not run yet.

## What the agent can do

- Send text, pictures, documents, locations, reactions and replies.
- Read conversations and groups, and see delivery and read status.
- Edit or delete a message you sent, and send calendar events.

Each action is a tool the agent asks permission for in the chat, and sends only what you ask. Sending counts against the message quota of your plan.

## Other agents and editors

The same server can be added to other agents and editors. See the [setup pages](https://docs.turbonotify.com/en/agents/overview/).

## Privacy

The extension has no settings, collects nothing and makes no network call of its own. It only tells VS Code the address of the server, `https://mcp.turbonotify.com`. What the server keeps is described in the [privacy page](https://turbonotify.com/en/legal/privacy-policy).

## About

Turbo Notify is an independent service. It is not affiliated with, endorsed by or sponsored by WhatsApp or Meta, and WhatsApp may restrict numbers that break its terms. Source code: [github.com/turbo-notify/vscode-whatsapp](https://github.com/turbo-notify/vscode-whatsapp), MIT license.
Published as `turbo-notify.whatsapp`: the publisher `turbo-notify` on the Visual Studio Marketplace and the namespace `turbo-notify` on Open VSX, both from this repository by the release workflow.
