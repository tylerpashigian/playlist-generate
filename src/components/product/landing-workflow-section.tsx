import { Heading2, Heading4, Text } from '@/components/ui/typography'

const workflowSteps = [
  {
    title: 'Find the artist',
    description:
      'Encore pulls recent public setlist history instead of starting with streams, charts, or taste profiles.',
    note: 'Recent live history',
  },
  {
    title: 'Weight the evidence',
    description:
      'Repeated songs rise through the list, while newer shows contribute more to each confidence score.',
    note: 'Recency weighted',
  },
  {
    title: 'Make it yours',
    description:
      'Review likely songs, remove the misses, check uncertain matches, and export when the playlist feels right.',
    note: 'Human reviewed',
  },
] as const

export function LandingWorkflowSection() {
  return (
    <section className="border-y border-border">
      <div className="mx-auto grid w-full max-w-295 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="border-b border-border py-16 lg:border-r lg:border-b-0 lg:py-24 lg:pr-16">
          <Text as="span" size="xs" weight="semibold" tone="muted">
            From search to show
          </Text>
          <div className="mt-4 max-w-125">
            <Heading2 wrap="balance">
              A shorter path to feeling prepared.
            </Heading2>
          </div>
          <div className="mt-5 max-w-110">
            <Text tone="muted">
              Encore keeps the machinery visible and the decisions yours. No
              mystery mix, no provider lock-in.
            </Text>
          </div>
        </div>

        <div className="lg:pl-16">
          {workflowSteps.map((step, index) => (
            <article
              key={step.title}
              className="grid gap-5 border-b border-border py-9 last:border-b-0 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-start lg:py-11"
            >
              <Text as="span" size="sm" weight="semibold" tone="muted">
                {String(index + 1).padStart(2, '0')}
              </Text>
              <div>
                <Heading4>{step.title}</Heading4>
                <div className="mt-2 max-w-120">
                  <Text size="sm" tone="muted">
                    {step.description}
                  </Text>
                </div>
              </div>
              <span className="w-fit rounded-full border border-border px-3 py-1.5">
                <Text as="span" size="xs" weight="semibold" tone="muted">
                  {step.note}
                </Text>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
