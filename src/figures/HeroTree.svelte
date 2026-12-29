<script lang="ts">
  import { buildEightPageTree, cleanTree, isSameHash } from '../lib/merkle'
  import { getStrings } from '../lib/strings'
  import TreeDiagram from './TreeDiagram.svelte'

  const { locale }: { locale: string | undefined } = $props()

  const strings = $derived(getStrings(locale))

  let scribbled = $state([2])
  const tree = $derived(buildEightPageTree(scribbled))
  const isChanged = (level: number, index: number) => !isSameHash(tree[level][index], cleanTree[level][index])
  const changed = $derived(
    tree.flatMap((hashes, level) => hashes.filter((_, index) => isChanged(level, index))).length,
  )

  const toggle = (page: number) => {
    scribbled = scribbled.includes(page) ? scribbled.filter((other) => other !== page) : [...scribbled, page]
  }
</script>

<TreeDiagram
  {locale}
  {tree}
  stateOf={(level, index) => (isChanged(level, index) ? 'bad' : '')}
  isScribbled={(page) => scribbled.includes(page)}
  onTap={toggle}
/>
<p aria-live="polite">{strings.heroStatus(changed, scribbled.length)}</p>

<style>
  p {
    margin: 6px 0 0;
    text-align: center;
    font-weight: 700;
  }
</style>
