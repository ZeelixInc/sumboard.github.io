# Export settings

The **Export** page sets how exported files and scheduled reports look for the whole workspace: their names, the Excel template and the PDF format.

![Export settings](export-settings.jpg)

## File name

The file name pattern applies to all exports. Build it from text and these variables:

| Variable | Replaced with |
|---|---|
| <code v-pre>{{dashboardName}}</code> | The name of the dashboard |
| <code v-pre>{{chartName}}</code> | The name of the chart, for chart exports |
| <code v-pre>{{dashboardName&#124;chartName}}</code> | The chart name for a chart export, otherwise the dashboard name |
| <code v-pre>{{generatedDate}}</code> | The date and time of the export |
| <code v-pre>{{filters.time_range}}</code> | The selected time range. Any filter works: use <code v-pre>{{filters.KEY}}</code> with the filter's key |

There are three presets:

- **Name only**: <code v-pre>{{dashboardName|chartName}}</code>
- **Name + date**: <code v-pre>{{dashboardName}}_{{generatedDate}}</code> (the default)
- **Name + time range**: <code v-pre>{{dashboardName}}_{{filters.time_range}}</code>

## Excel template

By default, Excel exports use Sumboard's template. To use your own styling and logo, upload an Excel file (`.xlsx`, up to 1 MB) with one worksheet. Sumboard copies this worksheet for every chart and fills in the data. You can download the Sumboard template from this page as a starting point.

In the worksheet, set the styles and images you want and place these variables in cells:

```
{{dashboardName}}  The name of the dashboard. The same on every worksheet.
{{chartName}}      The name of the chart on this worksheet.
{{columnsName}}    Where the column headers start. They expand to the right, and
                   downwards for grouped headers. Cells take the style of this cell.
{{columnsValue}}   Where the data starts. It expands to the right and downwards.
                   Cells take the style of this cell.
{{filterCount}}    The number of applied filters.
{{generatedDate}}  The date the file was generated.
{{allFilters}}     All filter values, separated by commas.
{{filters.*}}      The value of one filter. Replace * with the filter's key.
```

Here is an example of an Excel template:

![alt text](excel-template-demo.png)

## PDF settings

These settings apply to PDF exports and scheduled PDF reports:

- **Logo**: your logo (PNG or JPEG), shown in the PDF header.
- **Orientation**: Portrait or Landscape.
- **Paper size**: A0 to A4.
- **Font size**: Extra Small, Small, Base, Large or Extra Large.
- **Display filters**: shows the applied filters on every page.

Each dashboard can override these in its [dashboard settings](/dashboard-editor/configuration/#pdf-layout), and arrange its charts for paper in the [PDF view](/layouts/pdf/).
