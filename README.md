# Physics Toast

Zero-dependency spring-physics Dynamic Island toast library. No framework required.

Inspired by [Sileo](https://github.com/hiaaryan/sileo).

---

## Install

### CDN

```html
<script src="https://cdn.jsdelivr.net/gh/J0S3HDZ/physics-toast@main/dist/physics-toast.umd.js"></script>
```

CSS is injected automatically. No extra files needed.

### Local

Download `physics-toast.umd.js` from [`dist/`](./dist/) and include it:

```html
<script src="./physics-toast.umd.js"></script>
```

### ESM

```js
import toast from './physics-toast.esm.js'
```

---

## Basic usage

```js
physicsToast.success('Saved', 'Your changes were saved successfully.')
physicsToast.error('Error', 'Something went wrong.')
physicsToast.warning('Warning', 'Check your configuration.')
physicsToast.info('Update available', 'A new version is ready.')
```

---

## API

### `configure(defaults)`

Set global defaults applied to every toast.

```js
physicsToast.configure({
  position: 'top-right',
  duration: 4000,
  theme: 'system',
  pauseOnHover: true,
  maxVisible: 1,
})
```

### `success / error / warning / info`

```js
physicsToast.success(title, description?, options?)
```

Returns the toast `id` (number).

### `promise(title, asyncFn, messages, options?)`

Shows a loading toast while the promise runs, then transitions to success or error.

```js
physicsToast.promise(
  'Uploading...',
  () => fetch('/api/upload', { method: 'POST', body: file }),
  {
    success: { title: 'Done', description: 'File uploaded successfully.' },
    error:   { title: 'Failed', description: 'Could not upload the file.' },
  }
)
```

### `action(title, description, buttonTitle, callback, options?)`

Toast with an inline action button.

```js
physicsToast.action(
  'Item deleted',
  'This action can be undone.',
  'Undo',
  () => restoreItem(),
)
```

### Control

```js
const id = physicsToast.info('Loading...')

physicsToast.dismiss(id)       // dismiss one
physicsToast.dismissAll()      // dismiss all
physicsToast.pause(id)         // pause the auto-dismiss timer
physicsToast.resume(id)        // resume the timer
```

---

## Options

| Option | Type | Default | Description |
|---|---|---|---|
| `position` | `string` | `'top-center'` | `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right` |
| `duration` | `number` | `6000` | Auto-dismiss delay in ms. `0` = never auto-dismiss. |
| `theme` | `string` | `'system'` | `'light'`, `'dark'`, `'system'` (follows `data-theme` attribute) |
| `color` | `string` | — | Hex color that overrides the state color. E.g. `'#f97316'` |
| `icon` | `string` | — | Custom icon HTML. Accepts SVG strings, FontAwesome, Boxicons, emoji, etc. |
| `pauseOnHover` | `boolean` | `true` | Pauses auto-dismiss while hovering |
| `maxVisible` | `number` | `1` | Max simultaneous toasts per position. Oldest is dismissed when exceeded. |
| `role` | `string` | `'status'` | ARIA role. Use `'alert'` for critical errors. |
| `onShow` | `function` | — | Called when the toast appears. Receives `{ id }`. |
| `onDismiss` | `function` | — | Called when dismissed for any reason. Receives `{ id, reason }`. |
| `onExpire` | `function` | — | Called when dismissed by timeout. Receives `{ id }`. |

---

## Custom icon

Accepts any HTML string. The icon inherits the state color via `currentColor`.

```js
// SVG
physicsToast.success('Done', null, {
  icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>',
})

// FontAwesome (requires FA loaded on the page)
physicsToast.info('Message', null, {
  icon: '<i class="fas fa-envelope"></i>',
})

// Boxicons
physicsToast.warning('Alert', null, {
  icon: '<i class="bx bx-bell"></i>',
})

// Emoji
physicsToast.success('Deployed', null, { icon: '🚀' })
```

---

## Custom color

Overrides the accent color used for the badge, title, and shadow.

```js
physicsToast.success('Custom', 'Description', { color: '#8b5cf6' })
```

---

## Callbacks

```js
physicsToast.success('Saved', 'Your file was saved.', {
  onShow:    ({ id }) => console.log('shown', id),
  onDismiss: ({ id, reason }) => console.log('dismissed', id, reason),
  onExpire:  ({ id }) => console.log('expired', id),
})
```

`reason` values: `'expire'` | `'manual'` | `'replaced'`

---

## Build from source

```bash
npm install
npm run build   # outputs to dist/
npm run dev     # watch mode
```

---

## License

MIT — [José Hernández](https://github.com/J0S3HDZ)
