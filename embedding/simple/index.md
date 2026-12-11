# Simple dashboard embedding

This is the shortest way to show a Sumboard dashboard in your application. It displays the dashboard as you built it in the Editor.

## 1. Add a container

Add an element with the id `sumboard` where the dashboard should appear. The dashboard fills this element, so give it a size:

```html
<div id="sumboard" style="width: 100%; height: 800px;"></div>
```

## 2. Initialise the SDK

Fetch a token from [your back-end](/embedding/backend/) and pass it to `init` together with the ID of the dashboard:

```js
import { Sumboard } from '@sumboard/sdk';

const sumboard = new Sumboard();

fetch('https://your-backend.com/api/token')
  .then((response) => response.json())
  .then(({ token }) => sumboard.init({ token, dashboardId: '<DASHBOARD_ID>' }));
```

Replace `https://your-backend.com/api/token` with your token endpoint and `<DASHBOARD_ID>` with the ID of the dashboard. You find the ID in the address bar when the dashboard is open in the Editor: it is the part after `/dashboards/`.

The container element has to exist on the page before you call `init`.

## Options

`init` accepts these options:

| Option | Required | Description |
|---|---|---|
| `token` | Yes | The token signed by your back-end. |
| `dashboardId` | Yes | The dashboard to show. To embed a portal, pass `portalId` instead. See [Embed a portal](/embedding/portal/). |
| `filters` | No | Filter values to start with. See [Embed with your application filters](/embedding/app-filters/). |
| `maxWidth` | No | Maximum width of the dashboard inside the container, as a CSS value such as `'1440px'`. Defaults to `'100%'`. |
| `padding` | No | Space around the dashboard, as a CSS value such as `'16px'`. Defaults to `'0px'`. |

## Methods

- `init(config)`: loads the dashboard. Returns a promise that resolves when the frame has loaded.
- `changeFilters(filters)`: changes filter values on the loaded dashboard. See [Embed with your application filters](/embedding/app-filters/).
- `destroy()`: removes the SDK's event listener. Call it when your page or component is removed, for example when a single-page application navigates away.

## Using a framework

The SDK is one plain JavaScript package and works with React, Vue, Angular or no framework at all:

- Render the container element, then call `init` once, after the element is on the page (for example in `useEffect`, `onMounted` or `ngAfterViewInit`).
- Call `destroy` when the component is removed.
- `init` adds the dashboard's frame to the container and `destroy` does not remove it. If you call `init` again in the same container, empty the container first.

## What viewers can do

What viewers can do inside the embedded dashboard depends on the embed's settings in the Editor: **Allow filters** shows the filter bar, and **Allow schedules** lets them schedule email reports. Viewers can also export the dashboard and individual charts. See [Customer-facing features](/customer-facing/).
