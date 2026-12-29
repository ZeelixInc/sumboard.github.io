import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

const SITE_URL = "https://docs.sumboard.io";

function canonicalUrl(relativePath: string) {
  const route = relativePath
    .replace(/(^|\/)index\.md$/, "$1")
    .replace(/\.md$/, ".html");

  return new URL(route, `${SITE_URL}/`).href;
}

// https://vitepress.dev/reference/site-config
const config = defineConfig({
  title: "Sumboard docs",
  description: "Documentation for Sumboard, embedded analytics for B2B SaaS products: connect your data, build dashboards and embed them in your application.",
  base: "/",
  // README.md holds notes for people working on this repository, not a docs page.
  srcExclude: ["README.md"],
  sitemap: {
    hostname: SITE_URL,
  },
  transformHead: ({ pageData }) => {
    if (pageData.isNotFound) return [];

    return [
      ["link", { rel: "canonical", href: canonicalUrl(pageData.relativePath) }],
    ];
  },
  locales: {
    root: {
      label: "English",
      lang: "en",
    }
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Go to Sumboard", link: "https://www.sumboard.io/" },
      { text: "Changelog", link: "/changelog/" },
    ],

    sidebar: [
      {
        text: "Getting started",
        items: [
          { text: "What is Sumboard", link: "/" },
          { text: "Connect your data", link: "/getting-started/connect-your-data/" },
          { text: "Create a dashboard", link: "/getting-started/create-dashboard/" },
          { text: "Build your dashboard", link: "/getting-started/work-with-data/" },
          { text: "Share or embed", link: "/getting-started/share-embed/" },
        ],
      },
      {
        text: "Data connections",
        items: [
          { text: "Introduction", link: "/data-sources/" },
          { text: "Database security", link: "/data-sources/database-security/" },
          { text: "Allow connections from Sumboard IP addresses", link: "/data-sources/allow-sumboard/" },
          { text: "API data source connection", link: "/data-sources/api-connection/" },
          { text: "Safeguards", link: "/data-sources/safeguards/" },
        ],
      },
      {
        text: "Query library",
        items: [
          { text: "Reusable queries", link: "/query-library/" },
        ],
      },
      {
        text: "Dashboard editor",
        items: [
          { text: "Introduction", link: "/dashboard-editor/" },
          { text: "Query editor", link: "/dashboard-editor/query-editor/" },
          { text: "Chart configuration", link: "/dashboard-editor/chart-configs/" },
          { text: "Filters", link: "/dashboard-editor/filters/" },
          { text: "Localization", link: "/dashboard-editor/localization/" },
          { text: "Dashboard settings", link: "/dashboard-editor/configuration/" },
          { text: "Caching", link: "/dashboard-editor/caching/" },
          { text: "Sharing and embedding", link: "/dashboard-editor/sharing/" },
        ],
      },
      {
        text: "Layouts",
        items: [
          { text: "Introduction", link: "/layouts/" },
          { text: "Screen view", link: "/layouts/desktop/" },
          { text: "PDF view", link: "/layouts/pdf/" },
          { text: "Mobile layout", link: "/layouts/mobile/" },
        ],
      },
      {
        text: "Customer-facing features",
        items: [
          { text: "Introduction", link: "/customer-facing/" },
          { text: "Compare", link: "/customer-facing/compare/" },
          { text: "Exports and reports", link: "/customer-facing/reports/" },
          { text: "Scheduling", link: "/customer-facing/schedules/" },
          { text: "Analytics portals", link: "/customer-facing/portals/" },
          { text: "Chart builder", link: "/customer-facing/chart-builder/" },
          { text: "Connect Claude or ChatGPT (MCP)", link: "/customer-facing/mcp/" },
        ],
      },
      {
        text: "Filtering",
        items: [
          { text: "Introduction", link: "/filters/" },
          { text: "Default filters", link: "/filters/default/" },
          { text: "Custom filters", link: "/filters/custom/" },
          { text: "External and token filters", link: "/filters/external/" },
        ],
      },
      {
        text: "Embedding",
        items: [
          { text: "Installation", link: "/embedding/" },
          { text: "Back-end setup", link: "/embedding/backend/" },
          { text: "Simple embed", link: "/embedding/simple/" },
          { text: "Embed with static token parameter", link: "/embedding/static-token/" },
          { text: "Embed with your app filters", link: "/embedding/app-filters/" },
          { text: "Dashboard localization", link: "/embedding/localization/" },
          { text: "Embed a portal", link: "/embedding/portal/" },
        ],
      },
      {
        text: "Charts",
        items: [
          { text: "Introduction", link: "/charts/" },
          { text: "Bar, grouped and stacked bar", link: "/charts/bar/" },
          { text: "Line and grouped line", link: "/charts/line/" },
          { text: "Pie", link: "/charts/pie/" },
          { text: "Doughnut", link: "/charts/doughnut/" },
          { text: "Text", link: "/charts/text/" },
          { text: "Number", link: "/charts/number/" },
          { text: "Table", link: "/charts/table/" },
          { text: "Transpose table", link: "/charts/table-transpose/" },
          { text: "Pivot table", link: "/charts/table-pivot/" },
        ],
      },
      {
        text: "Versioning",
        items: [
          { text: "Drafts, publishing and history", link: "/versioning/" },
        ],
      },
      {
        text: "AI",
        items: [
          { text: "AI in Sumboard", link: "/ai/" },
        ],
      },
      {
        text: "Administration",
        items: [
          { text: "Workspace settings", link: "/administration/" },
          { text: "Users", link: "/administration/users/" },
          { text: "Dashboard themes", link: "/administration/customization/" },
          { text: "Notifications", link: "/administration/notifications/" },
          { text: "Export settings", link: "/administration/export/" },
          { text: "Schedule settings", link: "/administration/schedule/" },
          { text: "AI settings", link: "/administration/ai/" },
          { text: "Profile settings", link: "/administration/profile/" },
        ],
      },
      {
        text: "Trust & Security",
        items: [
          { text: "Data privacy and security FAQ", link: "/trust-security/" },
          { text: "Privacy Policy", link: "https://www.sumboard.io/privacy-policy/" },
        ],
      },
      {
        text: "Legal",
        items: [
          { text: "Terms and conditions", link: "https://www.sumboard.io/terms-of-use/" },
        ],
      },
    ],

    socialLinks: [],
  },
});

export default withMermaid({
  ...config,
  mermaid: {
    startOnLoad: true,
  },
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]]
});
