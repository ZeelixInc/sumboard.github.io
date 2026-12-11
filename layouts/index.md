# Introduction

A dashboard is shown in different places: on a desktop screen, in a PDF export, and on a phone. Layouts let you control how it looks in each of them.

Sumboard has two layouts you edit, and one that is automatic:

- [Screen view](/layouts/desktop/): the layout viewers see on a desktop screen, in share links and embeds.
- [PDF view](/layouts/pdf/): the layout used for PDF exports and scheduled PDF reports.
- [Mobile](/layouts/mobile/): built automatically from the Screen view on small screens.

Switch between **Screen view** and **PDF view** with the view switcher in the top bar of the editor.

## How layouts relate to each other

- The charts themselves are shared. A change to a chart's query or configuration applies to every layout, and deleting a chart removes it everywhere.
- Position, size and visibility belong to a layout. You can hide a chart on the screen but keep it in the PDF, or the other way round.
- The PDF view follows the Screen view until you change it. See [PDF view](/layouts/pdf/#in-sync-or-out-of-sync).

## Hidden charts

Each chart has **Display options** in the **Style** tab of its sidebar: **Hide on desktop** and **Hide on PDF**. Hidden charts are listed in the hidden charts menu at the top of the dashboard, where you can open their settings and show them again.

![Hidden charts](hidden.jpg)

Tables also have **Hide when empty**, which hides the table for viewers when its query returns no rows.
