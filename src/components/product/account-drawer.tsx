import { RouterButton } from '@/components/router-button'
import { Link, useNavigate, useRouterState } from '@tanstack/react-router'
import {
  Home01Icon,
  InformationCircleIcon,
  Menu01Icon,
  MusicNote01Icon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Heading4, Text } from '@/components/ui/typography'
import { useAuthSession } from '@/hooks/use-auth-session'
import { useBreakpointValue } from '@/hooks/use-breakpoint-value'
import { useSavedPlaylists } from '@/hooks/use-saved-playlists'
import { useStreamingConnections } from '@/hooks/use-streaming-connections'
import { cn } from '@/lib/utils'

const mobileNavItems = [
  { label: 'Home', to: '/', icon: Home01Icon },
  { label: 'Build a playlist', to: '/app', icon: MusicNote01Icon },
  { label: 'About Encore', to: '/about', icon: InformationCircleIcon },
] as const
const authenticatedRouteId = '/_authenticated'
const drawerSwipeDirection = { base: 'down', md: 'right' } as const
const drawerSwipeHandleVisibility = { base: true, md: false } as const

export function AccountDrawer() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const isOnAuthenticatedRoute = useRouterState({
    select: (state) =>
      state.matches.some((match) => match.routeId === authenticatedRouteId),
  })
  const swipeDirection = useBreakpointValue(drawerSwipeDirection)
  const showSwipeHandle = useBreakpointValue(drawerSwipeHandleVisibility)
  const auth = useAuthSession()
  const streamingConnections = useStreamingConnections({
    enabled: auth.isAuthenticated,
  })
  const savedPlaylists = useSavedPlaylists({ enabled: auth.isAuthenticated })

  const connectedServiceCount = streamingConnections.connections.filter(
    (connection) => connection.available && connection.connected,
  ).length
  const handleSignOut = () => {
    void (async () => {
      await auth.signOut()
      setOpen(false)
      if (isOnAuthenticatedRoute) {
        await navigate({ to: '/auth', replace: true })
      }
    })()
  }

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      swipeDirection={swipeDirection}
      showSwipeHandle={showSwipeHandle}
    >
      <AccountDrawerTriggers auth={auth} />
      <DrawerContent variant="inset">
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="hidden shrink-0 border-b border-border pb-4 md:block md:p-8 md:pb-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <DrawerTitle size="lg">Account</DrawerTitle>
                <div className="mt-2 max-w-80">
                  <DrawerDescription>
                    Manage connected services and account activity.
                  </DrawerDescription>
                </div>
              </div>
              <DrawerClose variant="outline" size="sm">
                Close
              </DrawerClose>
            </div>
          </div>

          <MobileDrawerBody
            auth={auth}
            isSpotifyAvailable={streamingConnections.isSpotifyAvailable}
            isSpotifyConnected={streamingConnections.isSpotifyConnected}
            isAppleMusicConnected={streamingConnections.isAppleMusicConnected}
            onNavigate={() => setOpen(false)}
            onSignOut={handleSignOut}
          />

          <div className="hidden flex-1 flex-col gap-6 p-8 pt-6 md:flex">
            {auth.isSignedIn && auth.user ? (
              <>
                <AccountIdentity
                  name={auth.user.name}
                  email={auth.user.email}
                />
                {!auth.isAuthenticated ? (
                  <Text size="sm" tone="muted">
                    Verify your email before saving playlists, managing
                    connected services, or exporting to streaming providers.
                  </Text>
                ) : null}
                {auth.isAuthenticated ? (
                  <>
                    <AccountMetrics
                      playlistCount={savedPlaylists.playlists.length}
                      serviceCount={connectedServiceCount}
                    />
                    <ConnectedServices
                      isSpotifyAvailable={
                        streamingConnections.isSpotifyAvailable
                      }
                      isSpotifyConnected={
                        streamingConnections.isSpotifyConnected
                      }
                      isAppleMusicConnected={
                        streamingConnections.isAppleMusicConnected
                      }
                    />
                  </>
                ) : null}
              </>
            ) : (
              <Text size="sm" tone="muted">
                Sign in to save playlists, manage connected services, and export
                to streaming providers.
              </Text>
            )}
          </div>

          <MobileDrawerFooter auth={auth} onNavigate={() => setOpen(false)} />

          <div className="mt-auto hidden shrink-0 flex-col gap-2 border-t border-border p-8 pt-4 md:flex">
            {auth.isSignedIn ? (
              <>
                {auth.isAuthenticated ? (
                  <RouterButton onClick={() => setOpen(false)} to="/profile">
                    Manage profile
                  </RouterButton>
                ) : (
                  <RouterButton
                    onClick={() => setOpen(false)}
                    to="/auth"
                    search={{ redirect: '/app', verificationRequired: true }}
                  >
                    Verify email
                  </RouterButton>
                )}
                <Button
                  type="button"
                  variant="outline"
                  disabled={auth.isAuthenticating}
                  onClick={handleSignOut}
                >
                  Log out
                </Button>
              </>
            ) : (
              <RouterButton onClick={() => setOpen(false)} to="/auth">
                Login
              </RouterButton>
            )}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

function AccountDrawerTriggers({
  auth,
}: {
  auth: ReturnType<typeof useAuthSession>
}) {
  if (!auth.isSignedIn && !auth.isSessionLoading) {
    return (
      <>
        <div className="md:hidden">
          <DrawerTrigger
            variant="outline"
            size="icon-sm"
            aria-label="Open navigation menu"
          >
            <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
          </DrawerTrigger>
        </div>
        <div className="hidden md:block">
          <DrawerTrigger variant="outline" size="sm">
            Login
          </DrawerTrigger>
        </div>
      </>
    )
  }

  return (
    <DrawerTrigger
      variant="outline"
      size="icon-sm"
      aria-label="Open account drawer"
    >
      <HugeiconsIcon icon={UserIcon} strokeWidth={2} />
    </DrawerTrigger>
  )
}

function AccountIdentity({
  name,
  email,
  compact = false,
}: {
  name: string
  email: string
  compact?: boolean
}) {
  return (
    <section
      className={cn('flex min-w-0 items-center gap-4', compact && 'gap-3')}
    >
      <div
        className={cn(
          'grid size-14 shrink-0 place-items-center rounded-2xl bg-foreground text-background',
          compact && 'size-10 rounded-xl',
        )}
      >
        <Text as="span" size="sm" weight="semibold">
          {getInitials(name)}
        </Text>
      </div>
      <div className="min-w-0">
        {compact ? (
          <Text
            as="div"
            size="sm"
            weight="semibold"
            wrap="truncate"
            tone="default"
          >
            {name}
          </Text>
        ) : (
          <Heading4 wrap="truncate" tone="default">
            {name}
          </Heading4>
        )}
        <Text size="sm" wrap="truncate" tone="muted">
          {email}
        </Text>
      </div>
    </section>
  )
}

function MobileNavigation({ onNavigate }: { onNavigate: () => void }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  return (
    <nav aria-label="Explore Encore" className="flex flex-col gap-1.5">
      <div className="px-2 pb-1">
        <Heading4 tone="default">Explore</Heading4>
      </div>
      {mobileNavItems.map((item) => {
        const isCurrent = pathname === item.to

        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={cn(
              'flex min-h-12 items-center gap-4 rounded-xl px-3 text-foreground no-underline transition hover:bg-muted',
              isCurrent && 'bg-muted text-foreground',
            )}
          >
            <HugeiconsIcon
              aria-hidden="true"
              icon={item.icon}
              strokeWidth={1.8}
              className="size-5 shrink-0 text-muted-foreground"
            />
            <Text as="span" size="sm" weight="semibold">
              {item.label}
            </Text>
          </Link>
        )
      })}
    </nav>
  )
}

function MobileDrawerBody({
  auth,
  isSpotifyAvailable,
  isSpotifyConnected,
  isAppleMusicConnected,
  onNavigate,
  onSignOut,
}: {
  auth: ReturnType<typeof useAuthSession>
  isSpotifyAvailable: boolean
  isSpotifyConnected: boolean
  isAppleMusicConnected: boolean
  onNavigate: () => void
  onSignOut: () => void
}) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 pb-4 pt-5 md:hidden">
      <MobileNavigation onNavigate={onNavigate} />
      <section className="border-t border-border pt-5">
        <Heading4 tone="default">Account</Heading4>
        {auth.isSignedIn && auth.user ? (
          <>
            <div className="mt-3 flex min-w-0 items-center justify-between gap-3">
              <AccountIdentity
                compact
                name={auth.user.name}
                email={auth.user.email}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={auth.isAuthenticating}
                onClick={onSignOut}
              >
                Log out
              </Button>
            </div>
            {auth.isAuthenticated ? (
              <MobileConnections
                isSpotifyAvailable={isSpotifyAvailable}
                isSpotifyConnected={isSpotifyConnected}
                isAppleMusicConnected={isAppleMusicConnected}
              />
            ) : (
              <div className="mt-3">
                <Text size="sm" tone="muted">
                  Verify your email to manage connections and export playlists.
                </Text>
              </div>
            )}
          </>
        ) : (
          <div className="mt-2 max-w-80">
            <Text size="sm" tone="muted">
              Sign in to save playlists and export them to a listening service.
            </Text>
          </div>
        )}
      </section>
    </div>
  )
}

function MobileDrawerFooter({
  auth,
  onNavigate,
}: {
  auth: ReturnType<typeof useAuthSession>
  onNavigate: () => void
}) {
  return (
    <div className="mt-auto flex shrink-0 flex-col gap-2 border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      {auth.isSignedIn ? (
        auth.isAuthenticated ? (
          <RouterButton size="sm" onClick={onNavigate} to="/profile">
            Manage account
          </RouterButton>
        ) : (
          <RouterButton
            size="sm"
            onClick={onNavigate}
            to="/auth"
            search={{ redirect: '/app', verificationRequired: true }}
          >
            Verify email
          </RouterButton>
        )
      ) : (
        <RouterButton size="sm" onClick={onNavigate} to="/auth">
          Login
        </RouterButton>
      )}
    </div>
  )
}

function MobileConnections({
  isSpotifyAvailable,
  isSpotifyConnected,
  isAppleMusicConnected,
}: {
  isSpotifyAvailable: boolean
  isSpotifyConnected: boolean
  isAppleMusicConnected: boolean
}) {
  const services = [
    {
      name: 'Apple Music',
      status: isAppleMusicConnected ? 'Connected' : 'Not connected',
    },
    ...(isSpotifyAvailable
      ? [
          {
            name: 'Spotify',
            status: isSpotifyConnected ? 'Connected' : 'Not connected',
          },
        ]
      : []),
  ]

  return (
    <section className="mt-5 border-t border-border pt-4">
      <Text as="span" size="xs" weight="semibold" variant="label" tone="muted">
        Connections
      </Text>
      <div className="mt-2 divide-y divide-border">
        {services.map((service) => (
          <div
            key={service.name}
            className="flex min-h-10 items-center justify-between gap-4 py-2"
          >
            <Text as="span" size="sm" weight="medium">
              {service.name}
            </Text>
            <span className="shrink-0">
              <Text as="span" size="xs" tone="muted">
                {service.status}
              </Text>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function AccountMetrics({
  playlistCount,
  serviceCount,
}: {
  playlistCount: number
  serviceCount: number
}) {
  return (
    <section className="grid grid-cols-2 gap-3">
      <MetricTile value={playlistCount} label="Playlists" />
      <MetricTile value={serviceCount} label="Services" />
    </section>
  )
}

function MetricTile({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <Text as="div" size="lg" weight="semibold" tone="default">
        {value}
      </Text>
      <div className="mt-1">
        <Text size="sm" tone="muted">
          {label}
        </Text>
      </div>
    </div>
  )
}

function ConnectedServices({
  isSpotifyAvailable,
  isSpotifyConnected,
  isAppleMusicConnected,
}: {
  isSpotifyAvailable: boolean
  isSpotifyConnected: boolean
  isAppleMusicConnected: boolean
}) {
  return (
    <section className="flex flex-col gap-3">
      <Text size="xs" weight="semibold" variant="label" tone="muted">
        Connected services
      </Text>
      {isSpotifyAvailable ? (
        <ServiceRow
          name="Spotify"
          description={
            isSpotifyConnected
              ? 'Default export service'
              : 'Manage this connection from your profile'
          }
          status={isSpotifyConnected ? 'Connected' : 'Not connected'}
        />
      ) : null}
      <ServiceRow
        name="Apple Music"
        description={
          isAppleMusicConnected
            ? 'Ready for export'
            : 'Manage this connection from your profile'
        }
        status={isAppleMusicConnected ? 'Connected' : 'Not connected'}
      />
    </section>
  )
}

function ServiceRow({
  name,
  description,
  status,
  disabled = false,
}: {
  name: string
  description: string
  status: string
  disabled?: boolean
}) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-4 rounded-xl bg-muted p-4',
        disabled && 'opacity-70',
      )}
    >
      <div className="min-w-0">
        <Text size="sm" weight="semibold" wrap="truncate" tone="default">
          {name}
        </Text>
        <Text size="sm" wrap="truncate" tone="muted">
          {description}
        </Text>
      </div>
      <span className="shrink-0">
        <Text as="span" size="sm" weight="medium">
          {status}
        </Text>
      </span>
    </div>
  )
}

function getInitials(name: string) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

  return initials || 'U'
}
