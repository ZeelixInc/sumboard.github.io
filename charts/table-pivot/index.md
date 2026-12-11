# Pivot table

![Pivot table chart](/charts/table/table.jpg)

The pivot table (**Table Pivot** in the **Add chart** menu) summarises your data by turning the values of one column into column headers. For example: one row per product, one column per month, and the revenue in each cell.

## Data tab

The Data tab has three sections, each with an **Add** button:

- **Rows**: the columns whose values become rows.
- **Columns**: the columns whose values become column headers.
- **Values**: the numeric columns shown in the cells.

For each field: **Display name**, **Column Type**, **Format**, **Alignment** and **Skip compare**. See [column types and formats](/charts/#column-types-and-formats). Value fields also have **Calculate column Totals** and **Calculate row Totals**.

## Style tab

- **Chart title** and **Hide border**.
- **Default sort**: the column the table is sorted by when it loads.
- **Column totals**: adds a totals row at the bottom.
- **Row totals**: adds a total for each row. **Highlight row totals** makes the totals stand out.
- **Stripe rows** and **Stripe columns**: shade every other row or column.
- **Auto-fit height to rows**: the table is only as tall as its rows. **Allow table to expand** lets it grow past the size it has on the dashboard.
- **Dynamic width**: sizes the columns to fit their content.
- **Nothing if 0**: shows an empty cell instead of 0.
- **Row loading mode**: **Pagination** or **Infinite scroll**, with **Default rows per page** for pagination.
- **Freeze columns**: keeps the row headers in place while viewers scroll sideways.
- **Conditional formatting**: colours cells based on their value. It works the same way as in the [Table](/charts/table/#conditional-formatting).
- **Hide when empty**: hides the table on the dashboard when the query returns no rows.

:::info
On pivot tables with a very large number of columns, automatic column sizing is turned off to keep the table responsive.
:::
