import type { ReactNode } from 'react'
import { ExportActionsPanel } from '@/components/product/export-actions-panel'
import {
  PlaylistPreview,
  playlistToPreviewTracks,
} from '@/components/product/playlist-preview'
import type { PlaylistPreviewTrack } from '@/components/product/playlist-preview'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import { Text } from '@/components/ui/typography'
import type { ExportActionGroup } from '@/components/product/export-actions-panel'
import type {
  GeneratedPlaylist,
  SavedPlaylist,
} from '@/models/playlists/models'
import type { StreamingProvider } from '@/models/streaming/models'

export interface PlaylistReviewConfig {
  playlist: GeneratedPlaylist | SavedPlaylist | null
  title: string
  subtitle: string
  emptyTitle?: string
  emptyMessage?: string
  actions?: ReactNode
  renderTrackAction?: (track: PlaylistPreviewTrack) => ReactNode
  isLoading?: boolean
  loadingMessage?: string
  errorMessage?: string | null
}

export interface PlaylistExportConfig {
  groups: Array<ExportActionGroup>
  selectedProvider: StreamingProvider | null
  onProviderChange: (provider: StreamingProvider) => void
  fallback?: ReactNode
}

export function PlaylistReviewExportSection({
  review,
  exports,
  topContent,
}: {
  review: PlaylistReviewConfig
  exports: PlaylistExportConfig
  topContent?: ReactNode
}) {
  const {
    playlist,
    title,
    subtitle,
    emptyTitle,
    emptyMessage = 'Select an artist to build a confidence-ranked preview.',
    actions,
    renderTrackAction,
    isLoading = false,
    loadingMessage = 'Loading playlist',
    errorMessage,
  } = review

  return (
    <section className="grid grid-cols-1 gap-6 pt-6 sm:gap-8 sm:pt-8 lg:grid-cols-5">
      <div className="col-span-1 flex flex-col gap-6 sm:gap-8 lg:col-span-3 lg:gap-0 lg:divide-y">
        {topContent}

        <section
          className={`flex min-h-0 flex-1 flex-col${topContent ? ' lg:pt-8' : ''}`}
        >
          {!playlist && emptyTitle ? (
            <div className="grid min-h-70 flex-1">
              <Empty variant="card">
                <EmptyHeader>
                  <EmptyTitle>{emptyTitle}</EmptyTitle>
                  <EmptyDescription>{emptyMessage}</EmptyDescription>
                </EmptyHeader>
              </Empty>
            </div>
          ) : (
            <PlaylistPreview
              title={title}
              subtitle={playlist ? subtitle : emptyMessage}
              tracks={playlist ? playlistToPreviewTracks({ playlist }) : []}
              actions={actions}
              showConfidenceEvidence={Boolean(playlist)}
              renderTrackAction={renderTrackAction}
            />
          )}

          {errorMessage ? (
            <div className="mt-3">
              <Text size="sm" tone="danger">
                {errorMessage}
              </Text>
            </div>
          ) : null}

          {isLoading ? (
            <div className="mt-4">
              <Text size="sm" tone="muted">
                {loadingMessage}
              </Text>
            </div>
          ) : null}
        </section>
      </div>

      <div className="col-span-1 min-w-0 border-t border-border pt-6 sm:pt-8 lg:col-span-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        {exports.fallback ?? (
          <ExportActionsPanel
            groups={exports.groups}
            selectedProvider={exports.selectedProvider}
            onProviderChange={exports.onProviderChange}
          />
        )}
      </div>
    </section>
  )
}
