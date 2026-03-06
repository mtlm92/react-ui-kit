# React UI Kit

An accessible, fully-typed component library built with **React**, **TypeScript**, and **Tailwind CSS**.

Includes a live demo page showcasing every component in all its states.

## Components

| Component | Highlights |
|-----------|-----------|
| **Button** | 4 variants, 3 sizes, loading spinner, `forwardRef`, disabled state |
| **Card** | Composable (`Card`, `CardHeader`, `CardTitle`, `CardDescription`) |
| **Input** | Label, hint, error states, `aria-invalid` + `aria-describedby` |
| **Badge** | 5 tones for status |
| **Modal** | Focus trap, Escape + backdrop close, body scroll lock |

All components:
- Are written in TypeScript with exported prop types
- Forward refs and spread native HTML props
- Follow WAI-ARIA patterns for accessibility
- Are tree-shakeable via a barrel export

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 to see the live demo.

## Build

```bash
npm run build      # type-check + build to dist/
npm run preview
```

## Usage

```tsx
import { Button, Input, Card } from './components/ui'

function Form() {
  return (
    <Card>
      <Input label="Email" type="email" placeholder="you@example.com" />
      <Button>Subscribe</Button>
    </Card>
  )
}
```

## Structure

```
src/
├── components/ui/   # Button, Card, Input, Badge, Modal + index barrel
├── App.tsx          # Live demo / showcase page
└── index.css        # Tailwind import + brand theme tokens
```

## License

MIT
