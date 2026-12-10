import { RouterButton } from '@/components/router-button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { Heading2, Text } from '@/components/ui/typography'

export function NotFoundPage() {
  return (
    <main className="page-wrap flex min-h-[60vh] items-center px-4 py-16">
      <div className="mx-auto w-full min-w-0 max-w-2xl rounded-lg shadow-sm">
        <Empty variant="card">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Text as="span" size="sm" weight="semibold">
                404
              </Text>
            </EmptyMedia>
            <EmptyTitle>
              <Heading2 tone="default">Page not found</Heading2>
            </EmptyTitle>
            <EmptyDescription>
              This page does not exist or may have moved. You can return home or
              open the playlist builder.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent layout="row">
            <RouterButton to="/app">Open app</RouterButton>
            <RouterButton variant="outline" to="/">
              Go home
            </RouterButton>
          </EmptyContent>
        </Empty>
      </div>
    </main>
  )
}
