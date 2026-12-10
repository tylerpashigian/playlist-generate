import { Text } from '@/components/ui/typography'

export function StatusPanel({ message }: { message: string }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm">
      <Text as="div" size="sm" tone="muted">
        {message}
      </Text>
    </div>
  )
}
