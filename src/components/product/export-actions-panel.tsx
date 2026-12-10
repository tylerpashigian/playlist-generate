import { Button, ButtonLink } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Heading4, Text } from '@/components/ui/typography'
import { cn } from '@/lib/utils'
import type { PlaylistTrack, SavedPlaylist } from '@/models/playlists/models'
import type {
  PlaylistExportResult,
  StreamingProvider,
  TrackMatch,
} from '@/models/streaming/models'

export interface ExportReadinessMetricCounts {
  matchedCount: number
  reviewCount: number
  skippedCount: number
  excludedCount: number
}

export function getExportReadinessMetrics(
  matches: Array<
    Pick<TrackMatch, 'status'> & Partial<Pick<TrackMatch, 'playlistTrackId'>>
  >,
  tracks: Array<PlaylistTrack> = [],
): ExportReadinessMetricCounts {
  if (tracks.length) {
    const matchesByTrackId = new Map(
      matches.map((match) => [match.playlistTrackId, match]),
    )

    return tracks.reduce(
      (metrics, track) => {
        if (!track.isIncluded) {
          metrics.excludedCount += 1
          return metrics
        }

        const match = track.id ? matchesByTrackId.get(track.id) : undefined

        if (
          match?.status === 'MATCHED' ||
          match?.status === 'MANUALLY_MATCHED'
        ) {
          metrics.matchedCount += 1
        } else if (match?.status === 'SKIPPED') {
          metrics.skippedCount += 1
        } else {
          metrics.reviewCount += 1
        }

        return metrics
      },
      { matchedCount: 0, reviewCount: 0, skippedCount: 0, excludedCount: 0 },
    )
  }

  return matches.reduce(
    (metrics, match) => {
      if (match.status === 'MATCHED' || match.status === 'MANUALLY_MATCHED') {
        metrics.matchedCount += 1
      } else if (match.status === 'SKIPPED') {
        metrics.skippedCount += 1
      } else {
        metrics.reviewCount += 1
      }

      return metrics
    },
    { matchedCount: 0, reviewCount: 0, skippedCount: 0, excludedCount: 0 },
  )
}

export function ExportReadinessMetrics({
  matchedCount,
  reviewCount,
  skippedCount = 0,
  excludedCount = 0,
  showResolutionCounts = false,
  className,
}: Pick<ExportReadinessMetricCounts, 'matchedCount' | 'reviewCount'> &
  Partial<
    Pick<ExportReadinessMetricCounts, 'skippedCount' | 'excludedCount'>
  > & {
    className?: string
    showResolutionCounts?: boolean
  }) {
  return (
    <div className={className}>
      <div className="grid gap-3 sm:grid-cols-2">
        <MetricCard value={matchedCount} label="Matched" />
        <MetricCard value={reviewCount} label="Needs review" tone="review" />
        {showResolutionCounts ? (
          <>
            <MetricCard value={skippedCount} label="Skipped" />
            <MetricCard value={excludedCount} label="Excluded" />
          </>
        ) : null}
      </div>
    </div>
  )
}

function MetricCard({
  value,
  label,
  tone = 'default',
}: {
  value: number
  label: string
  tone?: 'default' | 'review'
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <Text
        as="div"
        size="lg"
        weight="semibold"
        tone={tone === 'review' ? 'review' : 'default'}
      >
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

export interface ExportActionGroup {
  provider: StreamingProvider
  label?: string
  isConnected: boolean
  selectedPlaylist: SavedPlaylist | null
  matches: Array<TrackMatch>
  exportResult: PlaylistExportResult | null
  isMatching: boolean
  isExporting: boolean
  errorMessage: string | null
  onMatchTracks: () => Promise<void>
  onExport: () => Promise<void>
  onManageMatches?: () => void
}

export function ExportActionsPanel({
  groups,
  selectedProvider,
  onProviderChange,
  className,
}: {
  groups: Array<ExportActionGroup>
  selectedProvider: StreamingProvider | null
  onProviderChange: (provider: StreamingProvider) => void
  className?: string
}) {
  const orderedGroups = [...groups].sort(compareGroupsByConnection)
  const selectedGroup =
    groups.find((group) => group.provider === selectedProvider) ??
    orderedGroups.at(0)

  return (
    <section className={cn('min-w-0 text-card-foreground', className)}>
      <Text size="xs" weight="semibold" variant="label" tone="muted">
        Exports
      </Text>
      <div className="mt-1">
        <Heading4 tone="default">Streaming exports</Heading4>
      </div>
      <div className="mt-1">
        <Text size="sm" tone="muted">
          Review service-specific matches before exporting to connected
          services.
        </Text>
      </div>

      {selectedGroup ? (
        <>
          <div className="mt-5 grid gap-2">
            <Label htmlFor="export-streaming-service">Streaming service</Label>
            <Select<StreamingProvider>
              value={selectedGroup.provider}
              onValueChange={(provider) => {
                if (provider) {
                  onProviderChange(provider)
                }
              }}
            >
              <SelectTrigger id="export-streaming-service" fullWidth>
                <SelectValue>
                  {selectedGroup.label ??
                    formatProviderName(selectedGroup.provider)}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {orderedGroups.map((group) => (
                  <SelectItem key={group.provider} value={group.provider}>
                    {group.label ?? formatProviderName(group.provider)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <ExportActionProviderGroup group={selectedGroup} />
        </>
      ) : (
        <div className="mt-5">
          <Text size="sm" tone="muted">
            No streaming services are available.
          </Text>
        </div>
      )}
    </section>
  )
}

function ExportActionProviderGroup({ group }: { group: ExportActionGroup }) {
  const {
    provider,
    label,
    selectedPlaylist,
    matches,
    exportResult,
    isMatching,
    isExporting,
    errorMessage,
    onMatchTracks,
    onExport,
    onManageMatches,
  } = group
  const metrics = getExportReadinessMetrics(matches, selectedPlaylist?.tracks)
  const providerName = label ?? formatProviderName(provider)

  if (group.isConnected === false) {
    return <ConnectionRequiredNotice providerName={providerName} />
  }

  return (
    <section className="pt-5">
      <Text size="sm" tone="muted">
        Automatically match tracks, review decisions, and export to{' '}
        {providerName}.
      </Text>

      {errorMessage ? (
        <div className="mt-3">
          <Text size="sm" tone="danger">
            {errorMessage}
          </Text>
        </div>
      ) : null}

      {selectedPlaylist || matches.length ? (
        <ExportReadinessMetrics
          className="mt-5"
          matchedCount={metrics.matchedCount}
          reviewCount={metrics.reviewCount}
          skippedCount={metrics.skippedCount}
          excludedCount={metrics.excludedCount}
          showResolutionCounts
        />
      ) : null}

      <div className="mt-5 flex flex-col gap-2">
        <Button
          type="button"
          disabled={!selectedPlaylist || isMatching || isExporting}
          variant="outline"
          onClick={() => {
            void onMatchTracks()
          }}
        >
          {isMatching ? 'Matching' : 'Auto-match tracks'}
        </Button>
        {onManageMatches ? (
          <Button
            type="button"
            variant="outline"
            disabled={!selectedPlaylist || isMatching || isExporting}
            onClick={onManageMatches}
          >
            Manage matches
          </Button>
        ) : null}
        <Button
          type="button"
          disabled={
            !selectedPlaylist ||
            isMatching ||
            isExporting ||
            metrics.reviewCount > 0
          }
          onClick={() => {
            void onExport()
          }}
        >
          {isExporting ? 'Exporting' : 'Export'}
        </Button>
      </div>

      {exportResult ? (
        <div className="mt-4">
          <Text size="sm" tone="muted">
            Exported {exportResult.exportedTrackCount} tracks
            {exportResult.externalUrl ? (
              <>
                {' '}
                to{' '}
                <a
                  href={exportResult.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary"
                >
                  <Text as="span" size="sm" weight="semibold">
                    {formatProviderName(exportResult.provider)}
                  </Text>
                </a>
              </>
            ) : null}
            .
          </Text>
        </div>
      ) : null}
    </section>
  )
}

function ConnectionRequiredNotice({ providerName }: { providerName: string }) {
  return (
    <section className="border-y border-border py-5">
      <Text size="sm" weight="semibold" tone="default">
        Connect {providerName} to export
      </Text>
      <div className="mt-1">
        <Text size="sm" tone="muted">
          Connect your account from Profile to match tracks and export this
          playlist.
        </Text>
      </div>
      <div className="mt-3">
        <ButtonLink size="sm" variant="outline" href="/profile">
          Manage connections
        </ButtonLink>
      </div>
    </section>
  )
}

function compareGroupsByConnection(
  left: ExportActionGroup,
  right: ExportActionGroup,
) {
  if (left.isConnected !== right.isConnected) {
    return left.isConnected ? -1 : 1
  }

  return compareProviderNames(left.provider, right.provider)
}

function compareProviderNames(
  left: StreamingProvider,
  right: StreamingProvider,
) {
  if (left === right) {
    return 0
  }

  if (left === 'APPLE_MUSIC') {
    return -1
  }

  if (right === 'APPLE_MUSIC') {
    return 1
  }

  return left.localeCompare(right)
}

function formatProviderName(provider: StreamingProvider) {
  return provider
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
