<script lang="ts">
  import { cleanTree, hashJoin, hashLeaf } from '../lib/merkle'
  import { getStrings } from '../lib/strings'
  import TreeDiagram from './TreeDiagram.svelte'

  const rootLevel = cleanTree.length - 1

  const { locale }: { locale: string | undefined } = $props()

  const strings = $derived(getStrings(locale))

  let page = $state(2)
  let climbed = $state(0)
  let isFake = $state(false)

  const isFinished = $derived(climbed === rootLevel)
  const verdict = $derived(isFake ? 'no' : 'yes')

  const buildFakeTree = () => {
    const tree = cleanTree.map((hashes) => [...hashes])
    tree[0][page] = hashLeaf('fake page')
    for (let level = 1; level <= rootLevel; level++) {
      const index = page >> level
      tree[level][index] = hashJoin(tree[level - 1][index * 2], tree[level - 1][index * 2 + 1])
    }
    return tree
  }

  const stateOf = (level: number, index: number) => {
    if (index === page >> level && level <= climbed) return isFinished && isFake ? 'bad' : 'ok'
    return level < rootLevel && index === ((page >> level) ^ 1) ? 'need' : 'void'
  }

  const describe = () => {
    if (climbed === 0) return strings.proofIntro(page + 1)
    if (!isFinished) return strings.proofStep(rootLevel - climbed)
    return isFake ? strings.proofInvalid : strings.proofValid(page + 1)
  }

  const choose = (tapped: number) => {
    page = tapped
    climbed = 0
  }

  const toggleFake = () => {
    isFake = !isFake
    climbed = 0
  }
</script>

<div class="figure">
  <TreeDiagram
    {locale}
    tree={isFake ? buildFakeTree() : cleanTree}
    {stateOf}
    isScribbled={(other) => isFake && other === page}
    isPageHidden={(other) => other !== page}
    onTap={choose}
  />
  <p class={['status', isFinished && verdict]} aria-live="polite">{describe()}</p>
  <div class="row">
    <button class="go" onclick={() => (climbed = isFinished ? 0 : climbed + 1)}>
      {isFinished ? strings.climbAgain : strings.climb}
    </button>
    <button aria-pressed={isFake} onclick={toggleFake}>{isFake ? strings.useReal : strings.useFake}</button>
  </div>
</div>
