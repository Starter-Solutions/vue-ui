# @starter-solutions/vue-ui

Public, open-source Vue 3 components based on the official `shadcn-vue`
registry. Registry components live in `src/components/base`; project-specific
components composed from base components live in `src/components/custom`.

## Install

```bash
npm install @starter-solutions/vue-ui
```

Load the compiled Tailwind and theme styles once:

```ts
import '@starter-solutions/vue-ui/styles.css'
```

If your app already has a Tailwind CSS v4 theme with shadcn-vue tokens, import
the Tailwind integration in your app stylesheet instead:

```css
@import "tailwindcss";
@import "@starter-solutions/vue-ui/tailwind.css";
```

This registers the component classes and animation utilities with your
existing Tailwind build.

## Imports

Use the root barrel when convenience is more important than import locality:

```ts
import { Button, Card, ThemeSwitch, useDisclosure } from '@starter-solutions/vue-ui'
```

Use section barrels:

```ts
import { Button, Card } from '@starter-solutions/vue-ui/base'
import { ThemeSwitch } from '@starter-solutions/vue-ui/custom'
```

Or import a component group explicitly:

```ts
import { Button } from '@starter-solutions/vue-ui/base/button'
import { ThemeSwitch } from '@starter-solutions/vue-ui/custom/theme-switch'
```

Use `Notice` for colored status messages. It takes a `tone` (`info`, `success`, `warning` or `danger`) and the `AlertTitle` and `AlertDescription` parts. It has `role="status"` by default and `role="alert"` for `danger`; pass `role` to change it:

```vue
<Notice tone="warning">
    <AlertDescription>The payment is disputed.</AlertDescription>
</Notice>
```

`DescriptionList` and `DescriptionItem` show label and value pairs, with the label muted on the left and the value on the right. Pass `divided` for lines between the rows, `hint` for a line under the label and `value-class` to style the value:

```vue
<DescriptionList>
    <DescriptionItem label="Total" value-class="tabular-nums">58,00 €</DescriptionItem>
</DescriptionList>
```

`StatGroup` and `StatTile` show key figures as tiles in a valid description list:

```vue
<StatGroup>
    <StatTile label="Tickets sold" :value="10" />
</StatGroup>
```

`ColorField` pairs a color swatch with a hex input and a reset button. `null` means no color of its own, and the swatch then shows `fallback`:

```vue
<ColorField id="primary" v-model="primary" fallback="#0b3d91" label="Primary color" reset-label="Reset" />
```

For a flash-free initial theme, initialize it before mounting the Vue app:

```ts
import { initializeTheme } from '@starter-solutions/vue-ui'

initializeTheme()
```

## Adding shadcn-vue components

`components.json` maps the shadcn `ui` alias to `@/components/base`, so CLI
additions and updates never create a `ui` directory:

```bash
npx shadcn-vue@latest add button
```

Do not place custom components in `base`: registry updates may overwrite them.
Build custom components from base primitives under `src/components/custom/<name>`
and export them from `src/components/custom/index.ts`.

## Development

```bash
npm install
npm run typecheck
npm run build
```

## Publishing

Publishing runs automatically when `package.json` changes on `main`. The
workflow validates the package and checks npm before publishing, so reruns are
safe. A new version is published with provenance, tagged as `v<version>`, and
gets a GitHub Release with generated notes.

The workflow publishes through npm trusted publishing, so it needs no npm token.
The package's settings on npmjs.com name this repository and `publish.yml` as
its trusted publisher. npm adds the provenance statement automatically.

## License

[MIT](LICENSE.md)
