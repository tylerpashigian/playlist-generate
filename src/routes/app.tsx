import { createFileRoute } from '@tanstack/react-router'
import { NavbarOffset, WithNavbar } from '@/components/product/product-navbar'
import { PlaylistWorkflow } from '@/components/product/playlist-workflow'
import { Heading2, Text } from '@/components/ui/typography'

export const Route = createFileRoute('/app')({
  head: () => ({ meta: [{ name: 'robots', content: 'noindex, nofollow' }] }),
  component: AppRoute,
})

function AppRoute() {
  return (
    <WithNavbar>
      <main className="min-h-dvh bg-primary-foreground">
        <NavbarOffset>
          <div className="mx-auto max-w-280 px-5 pb-16 pt-8 sm:px-8 sm:pt-14">
            <section className="flex flex-col items-start justify-start gap-6 border-b border-border pb-6 md:flex-row md:items-end md:justify-between md:gap-8 md:pb-8">
              <div>
                <Text size="xs" weight="semibold" variant="label" tone="muted">
                  Playlist builder
                </Text>
                <div className="mt-4 max-w-150">
                  <Heading2 tone="default">
                    Build from the set they are actually playing.
                  </Heading2>
                </div>
              </div>
              <div className="max-w-80">
                <Text size="sm" tone="muted">
                  Search an artist, review confidence from recent setlists, then
                  export a clean playlist to any connected service.
                </Text>
              </div>
            </section>

            <PlaylistWorkflow />
          </div>
        </NavbarOffset>
      </main>
    </WithNavbar>
  )
}
