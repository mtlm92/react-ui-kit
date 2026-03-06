import { useState } from 'react'
import { Button, Card, CardHeader, CardTitle, CardDescription, Input, Badge, Modal } from './components/ui'

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </Card>
  )
}

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string | undefined>(undefined)

  const validateEmail = (value: string) => {
    if (!value) return undefined
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? undefined : 'Enter a valid email'
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-6 py-8">
          <Badge tone="brand">v1.0</Badge>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            React UI Kit
          </h1>
          <p className="mt-2 text-slate-500">
            An accessible, typed component library — Button, Card, Input, Badge,
            and Modal. Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <Section title="Buttons" description="Variants, sizes, and a loading state.">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button isLoading>Loading</Button>
          <Button disabled>Disabled</Button>
        </Section>

        <Section title="Badges" description="Five tones for status and labels.">
          <Badge tone="gray">Default</Badge>
          <Badge tone="brand">Featured</Badge>
          <Badge tone="green">Active</Badge>
          <Badge tone="amber">Pending</Badge>
          <Badge tone="red">Failed</Badge>
        </Section>

        <Section title="Inputs" description="With label, hint, and error states.">
          <div className="grid w-full gap-4 sm:grid-cols-2">
            <Input label="Name" placeholder="Jane Doe" hint="Shown on your profile" />
            <Input
              label="Email"
              type="email"
              placeholder="jane@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setEmailError(validateEmail(e.target.value))
              }}
              error={emailError}
            />
          </div>
        </Section>

        <Section title="Modal" description="Focus-trapped dialog with Escape + backdrop close.">
          <Button onClick={() => setModalOpen(true)}>Open modal</Button>
        </Section>
      </main>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Hello there">
        <p className="text-slate-600">
          This modal closes on Escape or by clicking the backdrop. Body scroll
          is locked while it's open.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setModalOpen(false)}>Confirm</Button>
        </div>
      </Modal>
    </div>
  )
}

export default App
