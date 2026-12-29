# AI in Sumboard

Sumboard uses AI in three places, and your customers can also connect their own AI app. In all of them, AI works inside the rules you have set: it uses your safeguards and your published queries, and it never gets around them.

## Ask: questions in plain language, for your customers

In an [Analytics portal](/customer-facing/portals/), your customers can type a question and get a chart back, without writing SQL and without waiting for your team. They can keep the chart on a dashboard of their own.

You decide which data sources the AI may use, and whether it may only build on published queries from your [Query library](/query-library/).

See [Analytics portals](/customer-facing/portals/#ask-questions-in-plain-language).

## Your customers' own AI apps

The users of a portal can connect Claude, ChatGPT or another AI app through MCP, ask questions about their data there and save charts to their own dashboards. See [Connect Claude or ChatGPT to a portal](/customer-facing/mcp/).

## AI assistant in the query editor

The **Ask AI** button in the [query editor](/dashboard-editor/query-editor/) and in the Query library opens an assistant that helps you write and refine SQL. Describe what you need, and insert its suggestion into the editor with **Insert to editor**. You stay in control: nothing runs or is saved until you do it.

## Custom view: design a dashboard by chatting

In the **Custom view** of a dashboard, you describe how the page should look and behave, and AI builds it on top of the dashboard's charts and filters:

- **Restyle**: ask for different colours, layout or typography and see the result in a live preview.
- **Add functionality**: ask for other filters, interactive controls or new ways to explore the data.
- **Fine-tune in code**: a built-in editor for the page's HTML, CSS and JavaScript is there when you want precise control.
- **Themes**: keep a design as a theme and use it on other pages.

A dashboard can have several custom pages. On a share link or an embed, **What viewers see** sets whether viewers get the standard dashboard or one of its custom pages. A custom page can be exported as an image or a PDF.

:::info Availability
The AI assistant in the query editor and the Custom view are being rolled out gradually. If you do not see **Ask AI** or **Custom view** in your workspace and would like to use them, write to support@sumboard.io.
:::

## How AI is kept in check

- **Safeguards apply to AI too.** A query written by AI is checked before it runs: one read-only `SELECT`, with the customer's tenant filter added by Sumboard on the server, never by the AI model. See [Safeguards](/data-sources/safeguards/).
- **Published queries only, if you choose.** With **Use only reusable queries**, AI can only reference queries your team has reviewed and published. It never queries your tables directly.
- **Your own AI provider.** By default Sumboard's AI is used. You can use your own OpenAI or Anthropic key instead. See [AI settings](/administration/ai/).
