# Table

![Table chart](table.jpg)

The Table shows your query result as rows and columns. Viewers can sort it by clicking a column header.

## Data tab

- **Visible columns**: drag to reorder columns, and use the switch to hide one. Hidden columns are listed under **Hidden columns**.
- **Create group**: puts several columns under one shared header. Give the group a name and an alignment, then drag columns into it.
- For each column: **Display name**, **Column Type**, **Format**, **Alignment** and **Skip compare**. See [column types and formats](/charts/#column-types-and-formats).

Numbers are right-aligned by default, and each data type gets a sensible default format.

## Style tab

- **Chart title** and **Hide border**.
- **Default sort**: the column the table is sorted by when it loads. A viewer's own sort replaces it.
- **Column totals**: adds a totals row. In the table footer, choose the total for each column (**Sum**, **Average**, **Min**, **Max**, **Count** or **Count distinct**) and a **Total Label**.
- **Stripe rows**: shades every other row.
- **Auto-fit height to rows**: the table is only as tall as its rows. **Allow table to expand** lets it grow past the size it has on the dashboard.
- **Nothing if 0**: shows an empty cell instead of 0.
- **Row loading mode**: **Pagination** or **Infinite scroll**. With pagination, **Default rows per page** is 25, 50 or 100, and the page controls only appear when there is more than one page.
- **Freeze columns**: keeps the first columns in place while viewers scroll sideways.
- **Search**: **Off**, **Simple** (one search box) or **Advanced** (a filter for each column).
- **Reset column widths**: returns all columns to automatic width.
- **Conditional formatting**: see below.
- **Hide when empty**: hides the table on the dashboard when the query returns no rows.

## Column widths

Column widths are automatic by default. To set a width yourself, drag the edge of a column header, or type a width in pixels.

## Conditional formatting

Conditional formatting colours cells based on their value. It works on number, currency, percentage and duration columns.

Click **Add column** and choose a column. Then use either of these, or both:

- **Dynamic shading**: shades each cell by how large its value is, in the **Shading color** you choose.
- **Rules**: set a **Background color** and a **Text color** for cells that match a condition. The conditions are **Greater than**, **Greater than or equal to**, **Less than**, **Less than or equal to**, **Equal to**, **Not equal to** and **Between**.

Type rule values the way they are shown in the table: 25 means 25% in a percentage column. Durations are entered in seconds.

When totals are on, **Include totals** applies the formatting to the totals as well.

## Exporting a table

Viewers can export a table to Excel, CSV or an image from the chart's menu. See [Exports and reports](/customer-facing/reports/).
