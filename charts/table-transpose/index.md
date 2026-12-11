# Transpose table

![Transpose table chart](transpose-table.jpg)

The Transpose Table swaps rows and columns: each column of your query result becomes a row. It works well for a small number of records with many fields, such as a side-by-side summary.

## Data tab

- **Visible columns**: drag to reorder, and use the switch to hide a column. Hidden columns are listed under **Hidden columns**.
- For each column: **Display name**, **Column Type**, **Format**, **Alignment**, **Calculate Totals** (with a **Total Label**) and **Skip compare**. See [column types and formats](/charts/#column-types-and-formats).

## Style tab

- **Chart title** and **Hide border**.
- **Row totals**: adds a total for each row. **Highlight row totals** makes the totals stand out.
- **Stripe rows**: shades every other row.
- **Auto-fit height to rows**: the table is only as tall as its rows. **Allow table to expand** lets it grow past the size it has on the dashboard.
- **Nothing if 0**: shows an empty cell instead of 0.
- **Row loading mode**: **Pagination** or **Infinite scroll**, with **Default rows per page** for pagination.
- **Conditional formatting**: colours cells based on their value. It works the same way as in the [Table](/charts/table/#conditional-formatting).
- **Hide when empty**: hides the table on the dashboard when the query returns no rows.
