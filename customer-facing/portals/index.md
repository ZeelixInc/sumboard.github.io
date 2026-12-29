# Analytics portals

An Analytics portal bundles several dashboards into one analytics area that you embed in your product. Your customers get a sidebar with the dashboards you publish for them, can build dashboards of their own, and, if you turn it on, can ask questions about their data in plain language.

## Build a portal

Open **Portals** in the top navigation and click **New portal**. Give it a name, for example the product area or customer segment it is for.

In the portal:

- **Add sections** to group dashboards, and rename, reorder or remove them.
- **Add dashboards** to a section. Drag a dashboard to reorder it or to move it to another section.
- **Translate** the section names into the languages your dashboards use.

Removing a dashboard from a portal, or deleting the portal, does not delete the dashboard.

## Settings

- **Customization**: lets viewers change how charts look on the dashboards they created themselves. With **Create charts** also on, they can build new charts. See [Chart builder](/customer-facing/chart-builder/).
- **AI Ask Bar**: lets viewers ask questions about their data. See [Ask](#ask-questions-in-plain-language).
- **External AI apps**: lets viewers connect their own AI app, such as Claude or ChatGPT. See [Connect Claude or ChatGPT to a portal](/customer-facing/mcp/).

## Publish and embed

A portal has its own draft and published state, separate from its dashboards. Click **Publish** to make your changes live. Sumboard warns you if some of the portal's dashboards are not published yet.

Click **Embed** to get the portal's shared token, then follow [Embed a portal](/embedding/portal/). **Allow schedules** in the embed dialog lets viewers [schedule email reports](/customer-facing/schedules/).

The portal list shows each portal's status, its number of sections and dashboards, and whether the AI Ask Bar is on.

## What your customers can do

### Browse

The sidebar lists the portal's sections and dashboards, with a search box. Opening a dashboard works as in any embed: filters, [exports](/customer-facing/reports/) and schedules.

### Build their own dashboards

Under **My dashboards**, a viewer sees the dashboards they created. On their own dashboards they can:

- rename and delete the dashboard
- build new charts by drag and drop, if **Create charts** is on for the portal. See [Chart builder](/customer-facing/chart-builder/)
- move, hide and remove charts
- change how a chart looks (legend, aggregation, table and chart options), if **Customization** is on for the portal

Viewers cannot change the dashboards you published. For a viewer to own dashboards, the embed token has to say who they are; see [Embed a portal](/embedding/portal/).

You see the dashboards your customers created in the Editor, under **Dashboards > Created by users**, with the tenant each one belongs to.

### Ask questions in plain language

With the **AI Ask Bar** on, viewers can type a question such as "Which products sold best last month?" and get the answer as a chart.

- They can switch between the chart and the underlying data, and download the data as CSV.
- **Add to dashboard** saves the chart to one of their own dashboards, or to a new one.
- They can ask follow-up questions about a chart, and find earlier conversations under **History**.

### Setting up the AI Ask Bar

Turn on **AI Ask Bar** in the portal and choose:

- **Data sources**: which data sources the AI may use. PostgreSQL, MySQL and Microsoft SQL Server are supported.
- **Use only reusable queries**: the AI answers only from published queries in your [Query library](/query-library/) and never reads your tables directly. A chart made by AI is then built on the same definitions as the charts your team makes.
- **Heading**, **input placeholder** and **helper text**: the texts viewers see.
- **Suggested questions**: up to six example questions.

### How the data stays safe

- AI can only build charts on data sources with at least one mandatory [safeguard](/data-sources/safeguards/).
- Every query the AI writes is checked before it runs: it has to be a single read-only `SELECT`.
- The customer's tenant filter is added by Sumboard on the server, from the values in the token. The AI model never decides whose data is read.

By default the Ask Bar uses Sumboard's AI. To use your own OpenAI or Anthropic key instead, see [AI settings](/administration/ai/).
