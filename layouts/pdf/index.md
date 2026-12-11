# PDF view

The PDF view is the layout used when a dashboard is exported as a PDF or sent as a scheduled PDF report. It lets you arrange the charts for paper without changing what viewers see on screen.

![PDF layout](layout.jpg)

## Open the PDF view

1. Open a dashboard in the editor.
2. Choose **PDF view** in the view switcher in the top bar.

The page shows the PDF header (title, description, logo and the "Generated at" date), the applied filters, and the charts.

## In sync or out of sync

A new dashboard's PDF view is **In sync** with the Screen view: it mirrors the screen layout, and new charts are added to it automatically.

As soon as you move, resize or hide a chart in the PDF view, it becomes **Out of sync** and keeps its own layout from then on. To go back, click **Sync**. This overwrites the PDF layout (chart order, sizes and hidden charts) with the current Screen view.

## Arrange charts for PDF

- Drag charts to reposition them and use the resize handles to change their size. This does not affect the Screen view.
- To leave a chart out of the PDF, select it and turn on **Hide on PDF** under **Display options**. Hidden charts are listed in the hidden charts menu, where you can show them again.

:::warning
Deleting a chart removes it from every layout, not only from the PDF. To keep it on screen, hide it instead.
:::

Changes to a chart's query or configuration apply to all layouts.

## Filters in the PDF

The PDF lists the filters that were applied when it was generated. In the PDF view you can hide individual filters from the export and edit the "Applied filters" title.

## PDF settings

The defaults for all dashboards are set in **Settings > Export**, see [Export settings](/administration/export/):

![PDF Settings](pdf_settings.jpg)

To change them for one dashboard, open its [dashboard settings](/dashboard-editor/configuration/#pdf-layout) and click **Override** on a setting under **PDF layout**:

- **Orientation**: Portrait or Landscape.
- **Paper size**: A0 to A4.
- **Font size**: Extra Small, Small, Base, Large or Extra Large.
- **Show filters in PDF export**

The logo in the PDF header is set for the whole workspace in the export settings.

## Tips

1. Build the Screen view first, then adjust the PDF view where paper needs something different.
2. Hide charts that only make sense interactively, such as long tables with search.
3. Export a PDF after layout changes to check the page breaks.

:::info
Whether the PDF layout builder is available depends on your plan.
:::
