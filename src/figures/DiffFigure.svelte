<script lang="ts">
  import { buildEightPageTree } from '../lib/merkle'
  import { getStrings } from '../lib/strings'
  import TreeDiagram from './TreeDiagram.svelte'

  const { locale }: { locale: string | undefined } = $props()

  const strings = $derived(getStrings(locale))

  let badPage = $state(5)
  let comparisons = $state(0)

  const order = $derived([
    { level: 3, index: 0 },
    ...[2, 1, 0].flatMap((level) => {
      const left = (badPage >> (level + 1)) * 2
      return [
        { level, index: left },
        { level, index: left + 1 },
      ]
    }),
  ])
  const compared = $derived(order.slice(0, comparisons))
  const isFinished = $derived(comparisons === order.length)

  const isBad = (level: number, index: number) => index === badPage >> level

  const describe = () => {
    const latest = compared.at(-1)
    if (!latest) return strings.diffIntro
    if (isFinished) return strings.diffFound(badPage + 1, comparisons)
    return strings.diffStep(comparisons, !isBad(latest.level, latest.index))
  }

  const spoil = (page: number) => {
    badPage = page
    comparisons = 0
  }
</script>

<div class="figure">
  <TreeDiagram
    {locale}
    tree={buildEightPageTree([badPage])}
    stateOf={(level, index) => {
      if (!compared.some((node) => node.level === level && node.index === index)) return 'off'
      return isBad(level, index) ? 'bad' : 'ok'
    }}
    isScribbled={(page) => page === badPage}
    onTap={spoil}
  />
  <p class="status" aria-live="polite">{describe()}</p>
  <div class="row">
    <button class="go" onclick={() => (comparisons = isFinished ? 0 : comparisons + 1)}>
      {isFinished ? strings.startOver : strings.compareNext}
    </button>
    <span>{strings.spoilHint}</span>
  </div>
</div>
