# Line charts

![Line chart](line.jpg)

Line charts show how values change over time. Sumboard has two line chart types, and you can switch between them from the **Type** select in the chart sidebar:

- **Line Chart**: one line per measure.
- **Grouped Line**: one line per value of a second dimension.

## Data tab

- **X-axis**: the column with the dates or categories.
- **Y-axis**: the column with the values. Use **Add axis** to show more than one measure.
- **Group by**: the column that splits the data into separate lines. Choosing a **Group by** column on a Line Chart turns it into a Grouped Line; clearing it turns it back.

For each column you can set a **Display name**, the **Column Type** and its format. See [column types and formats](/charts/#column-types-and-formats).

**Skip compare** excludes a column from the comparison period when viewers use [Compare with](/customer-facing/compare/).

## Style tab

- **Chart title** and **Hide border**.
- **Area fill**: fills the area under the lines.
  - **None**: plain lines.
  - **Absolute**: each line is filled down to the axis.
  - **Cumulative**: the areas are stacked on top of each other.
  - **100% normalised**: the areas are stacked and shown as a share of 100%.
- **Default sort**: the column to sort by and the order, **Ascending** or **Descending**.
- **Data labels**: show the value at each point, with a **Position** and a **Background**.
- **Grid lines**: both directions, horizontal only, or none.
- **Legend position** (**Top**, **Bottom**, **Left**, **Right**) and **Legend alignment**.
- **Show totals**: shows a total for each series in the legend. Choose the **Aggregation** (**Sum**, **Avg** or **Count**) and the **Total chip size** (**Small** or **Large**).

## Aggregation

Grouped Line charts have an **Aggregation** dropdown on the chart card: **None**, **Sum**, **Average**, **Min**, **Max**, **Count** or **Count distinct**. It controls how values are combined when several rows fall on the same point.
