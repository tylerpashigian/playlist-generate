import { Button } from '@/components/ui/button'
import { Heading4, Text } from '@/components/ui/typography'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useState } from 'react'
import type { StreamingConnection } from '@/models/streaming/models'

export function ConnectionPanel({
  providerName,
  connection,
  isLoading,
  isConnecting,
  isDisconnecting,
  errorMessage,
  onConnect,
  onDisconnect,
  onDisconnectEverywhere,
  isDisconnectingEverywhere = false,
  description,
  layout = 'card',
}: {
  providerName: string
  connection: StreamingConnection | null
  isLoading: boolean
  isConnecting: boolean
  isDisconnecting: boolean
  errorMessage: string | null
  onConnect: () => Promise<boolean>
  onDisconnect: () => Promise<StreamingConnection>
  onDisconnectEverywhere?: () => Promise<unknown>
  isDisconnectingEverywhere?: boolean
  description?: string
  layout?: 'card' | 'row'
}) {
  const [
    isDisconnectEverywhereDialogOpen,
    setIsDisconnectEverywhereDialogOpen,
  ] = useState(false)
  const connected = Boolean(connection?.connected)
  const disconnectDisabledReason = connected
    ? connection?.disconnectDisabledReason
    : null
  const disableAction =
    isLoading ||
    isConnecting ||
    isDisconnecting ||
    (connected && !connection?.canDisconnect)

  return (
    <section
      className={
        layout === 'row'
          ? 'py-5 text-card-foreground'
          : 'rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-5'
      }
    >
      <div
        className={
          layout === 'row'
            ? 'flex flex-col gap-4'
            : 'flex items-start justify-between gap-3'
        }
      >
        <div className="min-w-0">
          <Text size="sm" weight="semibold" tone="muted">
            Streaming service
          </Text>
          <div className="mt-1">
            <Heading4 tone="default">{providerName}</Heading4>
          </div>
          <div className="mt-1">
            <Text size="sm" tone="muted">
              {isLoading
                ? 'Checking connection'
                : connected
                  ? connection?.displayName ||
                    connection?.providerAccountId ||
                    'Connected'
                  : 'Not connected'}
            </Text>
          </div>
          {description ? (
            <div className="mt-2 max-w-90">
              <Text size="sm" tone="muted">
                {description}
              </Text>
            </div>
          ) : null}
          {errorMessage ? (
            <div className="mt-3">
              <Text size="sm" tone="danger">
                {errorMessage}
              </Text>
            </div>
          ) : null}

          {disconnectDisabledReason ? (
            <div className="mt-3">
              <Text size="sm" tone="muted">
                {disconnectDisabledReason}
              </Text>
            </div>
          ) : null}
        </div>
        {layout === 'card' ? (
          <span className="rounded-full border border-border bg-background px-3 py-1">
            <Text as="span" size="xs" weight="medium" tone="muted">
              {connected ? 'Connected' : 'Disconnected'}
            </Text>
          </span>
        ) : null}
        <div className={layout === 'row' ? 'grid gap-2' : 'contents'}>
          <div className={layout === 'row' ? undefined : 'mt-4'}>
            <Button
              type="button"
              disabled={disableAction}
              variant={connected ? 'outline' : 'default'}
              fullWidth
              onClick={() => {
                if (connected && connection?.canDisconnect) {
                  void onDisconnect()
                } else {
                  void onConnect()
                }
              }}
            >
              {connected
                ? isDisconnecting
                  ? 'Disconnecting'
                  : `Disconnect ${providerName}`
                : isConnecting
                  ? 'Connecting'
                  : `Connect ${providerName}`}
            </Button>
          </div>
          {onDisconnectEverywhere ? (
            <div className={layout === 'row' ? undefined : 'mt-2'}>
              <Button
                type="button"
                variant="ghost"
                fullWidth
                wrap={layout === 'row'}
                disabled={
                  isLoading || isDisconnecting || isDisconnectingEverywhere
                }
                onClick={() => setIsDisconnectEverywhereDialogOpen(true)}
              >
                {isDisconnectingEverywhere
                  ? `Disconnecting ${providerName} everywhere`
                  : `Disconnect ${providerName} everywhere`}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
      {onDisconnectEverywhere ? (
        <>
          <AlertDialog
            open={isDisconnectEverywhereDialogOpen}
            onOpenChange={setIsDisconnectEverywhereDialogOpen}
          >
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Disconnect {providerName} on all devices?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This removes Encore’s access to Apple Music from every browser
                  where you connected it. You will need to authorize Apple Music
                  again before exporting.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isDisconnectingEverywhere}>
                  Cancel
                </AlertDialogCancel>
                <AlertDialogAction
                  disabled={isDisconnectingEverywhere}
                  onClick={() => {
                    void onDisconnectEverywhere()
                      .then(() => setIsDisconnectEverywhereDialogOpen(false))
                      .catch(() => undefined)
                  }}
                >
                  Disconnect everywhere
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </>
      ) : null}
    </section>
  )
}
