import { useEffect, useRef, useState } from 'react'
import { Button, ButtonLink } from '@/components/ui/button'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Heading4, Text } from '@/components/ui/typography'
import { useBreakpointValue } from '@/hooks/use-breakpoint-value'
import { useDebouncedValue } from '@/hooks/use-debounced-value'
import type {
  StreamingTrackReviewFilter,
  StreamingTrackReviewRow,
  StreamingTrackReviewSaveStatus,
  StreamingTrackReviewStatus,
} from '@/hooks/use-streaming-track-review'
import { cn } from '@/lib/utils'
import type { PlaylistTrack } from '@/models/playlists/models'
import type {
  StreamingProvider,
  StreamingTrackCandidate,
  TrackMatch,
} from '@/models/streaming/models'

interface ProviderOption {
  provider: StreamingProvider
  label: string
  isConnected: boolean
}

const matchManagerSurface = {
  base: 'drawer',
  lg: 'dialog',
} as const

interface StreamingMatchManagerDialogProps {
  open: boolean
  track: PlaylistTrack | null
  trackRows: Array<StreamingTrackReviewRow>
  trackCount: number
  selectedTrackStatus: StreamingTrackReviewStatus | null
  providers: Array<ProviderOption>
  selectedProvider: StreamingProvider | null
  filter: StreamingTrackReviewFilter
  trackQuery: string
  mobileView: 'tracks' | 'match'
  currentMatch: TrackMatch | null
  candidates: Array<StreamingTrackCandidate>
  isSearching: boolean
  isSaving: boolean
  saveStatus: StreamingTrackReviewSaveStatus
  saveMessage: string | null
  searchErrorMessage: string | null
  saveErrorMessage: string | null
  unresolvedCount: number
  matchedCount: number
  skippedCount: number
  resolvedCount: number
  isReviewComplete: boolean
  nextLabel: string
  onOpenChange: (open: boolean) => void
  onProviderChange: (provider: StreamingProvider | null) => void
  onTrackChange: (trackId: string) => void
  onFilterChange: (filter: StreamingTrackReviewFilter) => void
  onTrackQueryChange: (query: string) => void
  onMobileViewChange: (view: 'tracks' | 'match') => void
  onClearCandidates: () => void
  onSearch: (query: string) => Promise<void>
  onSelect: (candidate: StreamingTrackCandidate) => Promise<void>
  onConfirm: () => Promise<void>
  onSkip: () => Promise<void>
  onRetrySave: () => Promise<void>
  onNext: () => void
}

export function StreamingMatchManagerDialog(
  props: StreamingMatchManagerDialogProps,
) {
  const surface = useBreakpointValue(matchManagerSurface)

  if (surface === 'drawer') {
    return <MobileMatchManagerDrawer {...props} />
  }

  return <DesktopMatchManagerDialog {...props} />
}

function DesktopMatchManagerDialog({
  open,
  track,
  trackRows,
  trackCount,
  selectedTrackStatus,
  providers,
  selectedProvider,
  filter,
  trackQuery,
  currentMatch,
  candidates,
  isSearching,
  isSaving,
  saveStatus,
  saveMessage,
  searchErrorMessage,
  saveErrorMessage,
  unresolvedCount,
  resolvedCount,
  isReviewComplete,
  nextLabel,
  onOpenChange,
  onProviderChange,
  onTrackChange,
  onFilterChange,
  onTrackQueryChange,
  onClearCandidates,
  onSearch,
  onSelect,
  onConfirm,
  onSkip,
  onRetrySave,
  onNext,
}: StreamingMatchManagerDialogProps) {
  const providerName =
    providers.find((option) => option.provider === selectedProvider)?.label ??
    null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="xl" showCloseButton layout="scrollable">
        <div className="relative flex shrink-0 flex-col gap-2 border-b border-border px-5 py-4 pr-14 sm:px-6 sm:py-5 sm:pr-16">
          <DialogTitle>Manage track matches</DialogTitle>
          <DialogDescription>
            Resolve uncertain recordings before exporting your playlist.
          </DialogDescription>
        </div>

        <div
          className="flex min-h-0 flex-1"
          data-testid="desktop-match-manager"
        >
          <div className="flex w-[38%] min-w-88 max-w-120 shrink-0 border-r border-border">
            <TrackBrowser
              trackRows={trackRows}
              trackCount={trackCount}
              selectedTrackId={track?.id ?? null}
              filter={filter}
              query={trackQuery}
              unresolvedCount={unresolvedCount}
              resolvedCount={resolvedCount}
              isReviewComplete={isReviewComplete}
              onFilterChange={onFilterChange}
              onQueryChange={onTrackQueryChange}
              onTrackChange={onTrackChange}
            />
          </div>
          <div className="flex min-w-0 flex-1">
            <MatchEditor
              key={`desktop:${track?.id ?? 'none'}:${selectedProvider ?? 'none'}`}
              inputId="desktop-streaming-track-search"
              selectId="desktop-streaming-service"
              track={track}
              status={selectedTrackStatus}
              providers={providers}
              selectedProvider={selectedProvider}
              providerName={providerName}
              currentMatch={currentMatch}
              candidates={candidates}
              isSearching={isSearching}
              isSaving={isSaving}
              saveStatus={saveStatus}
              saveMessage={saveMessage}
              searchErrorMessage={searchErrorMessage}
              saveErrorMessage={saveErrorMessage}
              nextLabel={nextLabel}
              onProviderChange={onProviderChange}
              onClearCandidates={onClearCandidates}
              onSearch={onSearch}
              onSelect={onSelect}
              onConfirm={onConfirm}
              onSkip={onSkip}
              onRetrySave={onRetrySave}
              onNext={onNext}
              onCancel={() => onOpenChange(false)}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function MobileMatchManagerDrawer({
  open,
  track,
  trackRows,
  trackCount,
  selectedTrackStatus,
  providers,
  selectedProvider,
  filter,
  trackQuery,
  mobileView,
  currentMatch,
  candidates,
  isSearching,
  isSaving,
  saveStatus,
  saveMessage,
  searchErrorMessage,
  saveErrorMessage,
  unresolvedCount,
  resolvedCount,
  isReviewComplete,
  nextLabel,
  onOpenChange,
  onProviderChange,
  onTrackChange,
  onFilterChange,
  onTrackQueryChange,
  onMobileViewChange,
  onClearCandidates,
  onSearch,
  onSelect,
  onConfirm,
  onSkip,
  onRetrySave,
  onNext,
}: StreamingMatchManagerDialogProps) {
  const providerName =
    providers.find((option) => option.provider === selectedProvider)?.label ??
    null

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      showSwipeHandle
      swipeDirection="down"
    >
      <DrawerContent size="screen">
        <div className="shrink-0 border-b border-border p-4 text-left">
          <div>
            <DrawerTitle size="lg">Manage track matches</DrawerTitle>
            <DrawerDescription>
              Resolve uncertain recordings before exporting your playlist.
            </DrawerDescription>
          </div>
        </div>

        <Tabs
          value={mobileView}
          onValueChange={(value) =>
            onMobileViewChange(value as 'tracks' | 'match')
          }
          layout="fill"
          data-testid="mobile-match-manager"
        >
          <div className="mx-5 mt-4 shrink-0">
            <TabsList fullWidth>
              <TabsTrigger value="tracks">
                Tracks · {unresolvedCount} remaining
              </TabsTrigger>
              <TabsTrigger value="match">Match</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="tracks" keepMounted layout="fill">
            <TrackBrowser
              trackRows={trackRows}
              trackCount={trackCount}
              selectedTrackId={track?.id ?? null}
              filter={filter}
              query={trackQuery}
              unresolvedCount={unresolvedCount}
              resolvedCount={resolvedCount}
              isReviewComplete={isReviewComplete}
              onFilterChange={onFilterChange}
              onQueryChange={onTrackQueryChange}
              onTrackChange={onTrackChange}
            />
          </TabsContent>

          <TabsContent value="match" keepMounted layout="fill">
            <MatchEditor
              key={`mobile:${track?.id ?? 'none'}:${selectedProvider ?? 'none'}`}
              inputId="mobile-streaming-track-search"
              selectId="mobile-streaming-service"
              track={track}
              status={selectedTrackStatus}
              providers={providers}
              selectedProvider={selectedProvider}
              providerName={providerName}
              currentMatch={currentMatch}
              candidates={candidates}
              isSearching={isSearching}
              isSaving={isSaving}
              saveStatus={saveStatus}
              saveMessage={saveMessage}
              searchErrorMessage={searchErrorMessage}
              saveErrorMessage={saveErrorMessage}
              nextLabel={nextLabel}
              onProviderChange={onProviderChange}
              onClearCandidates={onClearCandidates}
              onSearch={onSearch}
              onSelect={onSelect}
              onConfirm={onConfirm}
              onSkip={onSkip}
              onRetrySave={onRetrySave}
              onNext={onNext}
              onCancel={() => onOpenChange(false)}
            />
          </TabsContent>
        </Tabs>
      </DrawerContent>
    </Drawer>
  )
}

function TrackBrowser({
  trackRows,
  trackCount,
  selectedTrackId,
  filter,
  query,
  unresolvedCount,
  resolvedCount,
  isReviewComplete,
  onFilterChange,
  onQueryChange,
  onTrackChange,
}: {
  trackRows: Array<StreamingTrackReviewRow>
  trackCount: number
  selectedTrackId: string | null
  filter: StreamingTrackReviewFilter
  query: string
  unresolvedCount: number
  resolvedCount: number
  isReviewComplete: boolean
  onFilterChange: (filter: StreamingTrackReviewFilter) => void
  onQueryChange: (query: string) => void
  onTrackChange: (trackId: string) => void
}) {
  return (
    <section className="flex min-h-0 w-full flex-col">
      <div className="grid shrink-0 gap-3 border-b border-border p-4">
        <div className="flex items-center justify-between gap-3">
          <Text size="sm" weight="semibold">
            Playlist tracks
          </Text>
          <div className="text-right">
            <Text size="xs" weight="semibold" tone="default">
              {isReviewComplete
                ? 'Ready to export'
                : `${unresolvedCount} remaining`}
            </Text>
            <Text size="xs" tone="muted">
              {resolvedCount} of {trackCount} resolved
            </Text>
          </div>
        </div>
        <Input
          type="search"
          value={query}
          aria-label="Find a playlist track"
          placeholder="Find a track"
          onChange={(event) => onQueryChange(event.currentTarget.value)}
        />
        <div className="flex gap-1 overflow-x-auto pb-1">
          {trackFilters.map((option) => (
            <Button
              key={option.value}
              type="button"
              size="sm"
              variant={filter === option.value ? 'default' : 'outline'}
              aria-pressed={filter === option.value}

              onClick={() => onFilterChange(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {trackRows.length ? (
          <ol>
            {trackRows.map((row) => (
              <TrackBrowserRow
                key={row.track.id}
                row={row}
                selected={row.track.id === selectedTrackId}
                onSelect={onTrackChange}
              />
            ))}
          </ol>
        ) : (
          <TrackBrowserEmptyState
            filter={filter}
            query={query}
            isReviewComplete={isReviewComplete}
            onFilterChange={onFilterChange}
            onQueryChange={onQueryChange}
          />
        )}
      </div>
    </section>
  )
}

function TrackBrowserEmptyState({
  filter,
  query,
  isReviewComplete,
  onFilterChange,
  onQueryChange,
}: {
  filter: StreamingTrackReviewFilter
  query: string
  isReviewComplete: boolean
  onFilterChange: (filter: StreamingTrackReviewFilter) => void
  onQueryChange: (query: string) => void
}) {
  return (
    <div className="grid justify-items-center gap-3 p-6 text-center">
      <div>
        <Text size="sm" weight="semibold" tone="default">
          {isReviewComplete
            ? 'Every included track is resolved.'
            : 'No tracks match this view.'}
        </Text>
        <div className="mt-1">
          <Text size="xs" tone="muted">
            {isReviewComplete
              ? 'Review another status or return to export.'
              : 'Clear the search or change the status filter.'}
          </Text>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {query ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onQueryChange('')}
          >
            Clear search
          </Button>
        ) : null}
        {filter !== 'all' ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onFilterChange('all')}
          >
            Show all tracks
          </Button>
        ) : null}
      </div>
    </div>
  )
}

function TrackBrowserRow({
  row,
  selected,
  onSelect,
}: {
  row: StreamingTrackReviewRow
  selected: boolean
  onSelect: (trackId: string) => void
}) {
  const trackId = row.track.id

  if (!trackId) {
    return null
  }

  return (
    <li className="border-b border-border last:border-b-0">
      <button
        type="button"
        className={cn(
          'grid w-full grid-cols-[2rem_minmax(0,1fr)_5.5rem] items-center gap-2 px-4 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring/50',
          selected ? 'bg-accent' : 'bg-background',
        )}
        aria-current={selected ? 'true' : undefined}
        onClick={() => onSelect(trackId)}
      >
        <Text as="span" size="xs" tone="muted">
          {String(row.track.position).padStart(2, '0')}
        </Text>
        <span className="grid min-w-0 gap-1">
          <Text as="span" size="sm" weight="semibold" wrap="truncate">
            {row.track.title}
          </Text>
          <Text as="span" size="xs" wrap="truncate" tone="muted">
            {getTrackMatchDetail(row)}
          </Text>
        </span>
        <span
          className={cn(
            'flex items-center justify-end gap-2 text-right',
            getStatusTextClass(row.status),
          )}
        >
          <span
            aria-hidden
            className={cn(
              'size-1.5 rounded-full',
              getStatusDotClass(row.status),
            )}
          />
          <Text as="span" size="xs">
            {getStatusLabel(row.status)}
          </Text>
        </span>
      </button>
    </li>
  )
}

function MatchEditor({
  inputId,
  selectId,
  track,
  status,
  providers,
  selectedProvider,
  providerName,
  currentMatch,
  candidates,
  isSearching,
  isSaving,
  saveStatus,
  saveMessage,
  searchErrorMessage,
  saveErrorMessage,
  nextLabel,
  onProviderChange,
  onClearCandidates,
  onSearch,
  onSelect,
  onConfirm,
  onSkip,
  onRetrySave,
  onNext,
  onCancel,
}: {
  inputId: string
  selectId: string
  track: PlaylistTrack | null
  status: StreamingTrackReviewStatus | null
  providers: Array<ProviderOption>
  selectedProvider: StreamingProvider | null
  providerName: string | null
  currentMatch: TrackMatch | null
  candidates: Array<StreamingTrackCandidate>
  isSearching: boolean
  isSaving: boolean
  saveStatus: StreamingTrackReviewSaveStatus
  saveMessage: string | null
  searchErrorMessage: string | null
  saveErrorMessage: string | null
  nextLabel: string
  onProviderChange: (provider: StreamingProvider | null) => void
  onClearCandidates: () => void
  onSearch: (query: string) => Promise<void>
  onSelect: (candidate: StreamingTrackCandidate) => Promise<void>
  onConfirm: () => Promise<void>
  onSkip: () => Promise<void>
  onRetrySave: () => Promise<void>
  onNext: () => void
  onCancel: () => void
}) {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query, 300)
  const searchRef = useRef(onSearch)
  const selectedProviderOption = providers.find(
    (provider) => provider.provider === selectedProvider,
  )
  const isSelectedProviderConnected = Boolean(
    selectedProviderOption?.isConnected,
  )
  const isConnectionRequired = Boolean(
    selectedProvider && !isSelectedProviderConnected,
  )
  const orderedProviders = [...providers].sort(compareProvidersByConnection)

  useEffect(() => {
    searchRef.current = onSearch
  }, [onSearch])

  useEffect(() => {
    if (
      !track ||
      !selectedProvider ||
      !isSelectedProviderConnected ||
      debouncedQuery.trim().length < 2
    ) {
      return
    }

    void searchRef.current(debouncedQuery.trim()).catch(() => undefined)
  }, [debouncedQuery, isSelectedProviderConnected, selectedProvider, track])

  if (!track) {
    return (
      <div className="flex flex-1 items-center justify-center p-4 text-center sm:p-6">
        <Text size="sm" tone="muted">
          Select a track to manage its streaming match.
        </Text>
      </div>
    )
  }

  const context =
    track.isCover && track.originalArtistName
      ? `Performed as a cover of ${track.originalArtistName}.`
      : null
  const hasProposedMatch =
    currentMatch?.status === 'LOW_CONFIDENCE' &&
    Boolean(currentMatch.providerTrackId)
  return (
    <section className="flex min-h-0 w-full flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="grid gap-4 p-4 sm:p-6">
          <div className="border-b border-border pb-4">
            <Text size="xs" weight="semibold" tone="muted">
              Playlist track
            </Text>
            <div className="mt-1">
              <Heading4 tone="default">{track.title}</Heading4>
            </div>
            {context ? (
              <div className="mt-1">
                <Text size="sm" tone="muted">
                  {context}
                </Text>
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:grid-cols-[minmax(0,1fr)_12rem] sm:gap-4">
            <div className="grid gap-2">
              <Label htmlFor={selectId}>Streaming service</Label>
              <Select<StreamingProvider>
                value={selectedProvider}
                onValueChange={onProviderChange}
                disabled={isSaving}
              >
                <SelectTrigger id={selectId} fullWidth>
                  <SelectValue placeholder="Select a streaming service">
                    {providerName}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {orderedProviders.map((provider) => (
                    <SelectItem
                      key={provider.provider}
                      value={provider.provider}
                    >
                      {provider.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {status ? <CurrentStatus status={status} /> : null}
          </div>

          {!isConnectionRequired ? (
            <>
              <CurrentMatchSummary
                providerName={providerName}
                currentMatch={currentMatch}
              />

              <div className="sticky top-0 z-10 grid gap-2 bg-background py-2">
                <Label htmlFor={inputId}>
                  {currentMatch?.trackName
                    ? `Change the ${providerName ?? 'streaming'} match`
                    : providerName
                      ? `Search ${providerName}`
                      : 'Search tracks'}
                </Label>
                <Combobox<StreamingTrackCandidate>
                  items={candidates}
                  filteredItems={candidates}
                  filter={null}
                  inputValue={query}
                  onInputValueChange={(nextQuery) => {
                    setQuery(nextQuery)

                    if (nextQuery.trim().length < 2) {
                      onClearCandidates()
                    }
                  }}
                  value={null}
                  onValueChange={(candidate) => {
                    if (candidate) {
                      void onSelect(candidate).catch(() => undefined)
                    }
                  }}
                  itemToStringLabel={(candidate) => candidate.title}
                  itemToStringValue={(candidate) => candidate.providerTrackId}
                  isItemEqualToValue={(item, value) =>
                    item.providerTrackId === value.providerTrackId
                  }
                >
                  <ComboboxInput
                    id={inputId}
                    fullWidth
                    aria-label={
                      providerName ? `Search ${providerName}` : 'Search tracks'
                    }
                    placeholder={
                      providerName
                        ? 'Track title, artist, or album'
                        : 'Select a streaming service first'
                    }
                    disabled={!selectedProvider || isSaving}
                    showClear
                  />
                  <ComboboxContent>
                    <ComboboxEmpty>
                      {isSearching
                        ? `Searching ${providerName ?? 'tracks'}`
                        : query.trim().length < 2
                          ? 'Type at least 2 characters.'
                          : `No ${providerName ?? 'streaming'} tracks found.`}
                    </ComboboxEmpty>
                    <ComboboxList>
                      {(candidate) => (
                        <ComboboxItem
                          key={`${candidate.provider}:${candidate.providerTrackId}`}
                          value={candidate}
                          disabled={isSaving}
                        >
                          <StreamingTrackCandidateResult
                            candidate={candidate}
                          />
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </div>

              {searchErrorMessage ? (
                <InlineOperationError
                  message={searchErrorMessage}
                  actionLabel="Retry search"
                  onRetry={() => {
                    const trimmedQuery = query.trim()
                    if (trimmedQuery.length >= 2) {
                      void onSearch(trimmedQuery).catch(() => undefined)
                    }
                  }}
                />
              ) : null}

              {saveStatus !== 'idle' &&
              saveStatus !== 'error' &&
              saveMessage ? (
                <OperationFeedback status={saveStatus} message={saveMessage} />
              ) : null}
            </>
          ) : (
            <ConnectionRequiredNotice providerName={providerName} />
          )}

          <TrackMatchEvidence track={track} />
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-border p-5 sm:flex sm:justify-end sm:p-6">
        {!isConnectionRequired && saveErrorMessage ? (
          <div className="col-span-2 mb-2 sm:mb-0 sm:mr-auto">
            <InlineOperationError
              message={saveErrorMessage}
              actionLabel="Retry save"
              onRetry={() => void onRetrySave().catch(() => undefined)}
              compact
            />
          </div>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="touch-responsive"
          onClick={onCancel}
        >
          Done
        </Button>
        {!isConnectionRequired ? (
          <>
            <Button
              type="button"
              variant="outline"
              size="touch-responsive"
              disabled={!selectedProvider || isSaving}
              onClick={() => void onSkip().catch(() => undefined)}
            >
              {providerName ? `Skip on ${providerName}` : 'Skip export'}
            </Button>
            <div className="col-span-2 grid">
              <Button
                type="button"
                variant="outline"
                size="touch-responsive"
                disabled={!selectedProvider || isSaving}
                onClick={onNext}
              >
                {nextLabel}
              </Button>
            </div>
          </>
        ) : null}
        {!isConnectionRequired && hasProposedMatch ? (
          <div className="col-span-2 grid">
            <Button
              type="button"
              size="touch-responsive"
              disabled={!selectedProvider || isSaving}
              onClick={() => void onConfirm().catch(() => undefined)}
            >
              Confirm match
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function ConnectionRequiredNotice({
  providerName,
}: {
  providerName: string | null
}) {
  const serviceName = providerName ?? 'this streaming service'

  return (
    <div className="border-y border-border py-4">
      <Text size="sm" weight="semibold" tone="default">
        Connect {serviceName} to match tracks
      </Text>
      <div className="mt-1">
        <Text size="sm" tone="muted">
          Manage your streaming connections from your profile before matching or
          exporting.
        </Text>
      </div>
      <div className="mt-3">
        <ButtonLink size="sm" variant="outline" href="/profile">
          Manage connections
        </ButtonLink>
      </div>
    </div>
  )
}

function compareProvidersByConnection(
  left: ProviderOption,
  right: ProviderOption,
) {
  if (left.isConnected !== right.isConnected) {
    return left.isConnected ? -1 : 1
  }

  if (left.provider === right.provider) {
    return 0
  }

  if (left.provider === 'APPLE_MUSIC') {
    return -1
  }

  if (right.provider === 'APPLE_MUSIC') {
    return 1
  }

  return left.provider.localeCompare(right.provider)
}

function TrackMatchEvidence({ track }: { track: PlaylistTrack }) {
  const lastPlayedLabel = track.lastPlayedAt
    ? evidenceDateFormatter.format(track.lastPlayedAt)
    : 'Not available'

  return (
    <dl className="grid grid-cols-2 gap-x-4 border-y border-border py-3 sm:py-4">
      <EvidenceFact
        label="Setlist appearances"
        value={`${track.appearanceCount} across ${track.totalSetlistsConsidered}`}
      />
      <EvidenceFact label="Most recent appearance" value={lastPlayedLabel} />
    </dl>
  )
}

function EvidenceFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt>
        <Text as="span" size="xs" tone="muted">
          {label}
        </Text>
      </dt>
      <dd className="mt-1 truncate">
        <Text as="span" size="sm" weight="semibold" tone="default">
          {value}
        </Text>
      </dd>
    </div>
  )
}

function CurrentMatchSummary({
  providerName,
  currentMatch,
}: {
  providerName: string | null
  currentMatch: TrackMatch | null
}) {
  const serviceName = providerName ?? 'streaming service'
  const hasProposedMatch = currentMatch?.status === 'LOW_CONFIDENCE'
  const matchConfidence =
    currentMatch?.matchConfidenceScore == null
      ? null
      : `${Math.round(currentMatch.matchConfidenceScore)}% automatic confidence`

  return (
    <div className="min-w-0 border-b border-border pb-4">
      <Text size="xs" weight="semibold" tone="muted">
        {hasProposedMatch ? 'Suggested' : 'Current'} {serviceName} recording
      </Text>
      {currentMatch?.trackName ? (
        <>
          <div className="mt-1">
            <Text size="md" weight="semibold" wrap="truncate" tone="default">
              {currentMatch.trackName}
            </Text>
          </div>
          <div className="mt-1">
            <Text size="sm" tone="muted">
              {formatMatchMetadata(currentMatch)}
            </Text>
          </div>
          {hasProposedMatch && matchConfidence ? (
            <div className="mt-2">
              <Text size="xs" tone="muted">
                {matchConfidence} · Review before confirming.
              </Text>
            </div>
          ) : null}
          {currentMatch.externalUrl ? (
            <a
              href={currentMatch.externalUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex text-foreground underline underline-offset-3"
            >
              <Text as="span" size="xs" weight="semibold">
                Open in {serviceName}
              </Text>
            </a>
          ) : null}
        </>
      ) : (
        <div className="mt-1">
          <Text size="sm" tone="muted">
            No provider recording is saved yet.
          </Text>
        </div>
      )}
    </div>
  )
}

function OperationFeedback({
  status,
  message,
}: {
  status: StreamingTrackReviewSaveStatus
  message: string
}) {
  return (
    <div
      className={cn(
        'border px-3 py-2',
        status === 'error'
          ? 'border-destructive/30 bg-destructive/5'
          : 'border-border bg-muted/50',
      )}
    >
      <Text
        as="div"
        role={status === 'error' ? 'alert' : 'status'}
        aria-live={status === 'error' ? 'assertive' : 'polite'}
        tone={status === 'error' ? 'danger' : 'default'}
      >
        {message}
      </Text>
    </div>
  )
}

function InlineOperationError({
  message,
  actionLabel,
  onRetry,
  compact = false,
}: {
  message: string
  actionLabel: string
  onRetry: () => void
  compact?: boolean
}) {
  return (
    <div
      role="alert"
      className={cn(
        'mt-3 flex flex-col gap-2 border border-destructive/30 bg-destructive/5 p-3 text-destructive sm:flex-row sm:items-center sm:justify-between',
        compact ? 'mt-0' : '',
      )}
    >
      <Text size="xs">{message}</Text>
      <Button
        type="button"

        size="touch-responsive-sm"
        variant="outline-destructive"
        onClick={onRetry}
      >
        {actionLabel}
      </Button>
    </div>
  )
}

function CurrentStatus({ status }: { status: StreamingTrackReviewStatus }) {
  return (
    <div className="grid content-start gap-2 self-end sm:self-auto">
      <div className="sr-only sm:not-sr-only">
        <Text size="sm" weight="semibold">
          Current status
        </Text>
      </div>
      <div
        className={cn(
          'flex h-9 items-center gap-2 rounded-md bg-muted px-3',
          getStatusTextClass(status),
        )}
      >
        <span
          aria-hidden
          className={cn('size-2 rounded-full', getStatusDotClass(status))}
        />
        <Text as="span" size="sm" weight="medium">
          {getStatusLabel(status)}
        </Text>
      </div>
    </div>
  )
}

function StreamingTrackCandidateResult({
  candidate,
}: {
  candidate: StreamingTrackCandidate
}) {
  return (
    <span className="grid min-w-0 flex-1 gap-1">
      <Text as="span" size="sm" weight="semibold" wrap="truncate">
        {candidate.title}
      </Text>
      <Text as="span" size="xs" wrap="truncate" tone="muted">
        {candidate.artistName} · {candidate.albumName}
      </Text>
      <Text as="span" size="xs" tone="muted">
        {formatDuration(candidate.durationMs)}
      </Text>
    </span>
  )
}

function getTrackMatchDetail(row: StreamingTrackReviewRow) {
  if (row.status === 'skipped') {
    return 'Not included in this provider export'
  }

  if (!row.match?.trackName) {
    return 'No confident match'
  }

  return [row.match.trackName, row.match.artistName].filter(Boolean).join(' · ')
}

function getStatusLabel(status: StreamingTrackReviewStatus) {
  switch (status) {
    case 'matched':
      return 'Matched'
    case 'skipped':
      return 'Skipped'
    default:
      return 'Needs review'
  }
}

function getStatusTextClass(status: StreamingTrackReviewStatus) {
  return status === 'skipped' ? 'text-muted-foreground' : 'text-foreground'
}

function getStatusDotClass(status: StreamingTrackReviewStatus) {
  switch (status) {
    case 'matched':
      return 'bg-success'
    case 'skipped':
      return 'bg-muted-foreground'
    default:
      return 'bg-review'
  }
}

function formatDuration(durationMs: number) {
  const seconds = Math.round(durationMs / 1000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

function formatMatchMetadata(match: TrackMatch) {
  return [
    match.artistName,
    match.albumName,
    match.durationMs == null ? null : formatDuration(match.durationMs),
  ]
    .filter(Boolean)
    .join(' · ')
}

const evidenceDateFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const trackFilters: Array<{
  value: StreamingTrackReviewFilter
  label: string
}> = [
  { value: 'all', label: 'All' },
  { value: 'review', label: 'Needs review' },
  { value: 'matched', label: 'Matched' },
  { value: 'skipped', label: 'Skipped' },
]
