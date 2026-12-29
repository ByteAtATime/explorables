<script lang="ts">
  import { buildTree, isSameHash, toHex, type Tree } from '../lib/merkle'
  import { getStrings } from '../lib/strings'
  import TreeDiagram from './TreeDiagram.svelte'

  const { locale }: { locale: string | undefined } = $props()

  const strings = $derived(getStrings(locale))
  const trustedTree = $derived(buildTree(strings.pages))

  let pages = $derived(strings.pages)
  const tree = $derived(buildTree(pages))
  const changed = $derived(pages.flatMap((page, index) => (page === strings.pages[index] ? [] : [index + 1])))
  const verdict = $derived(changed.length ? 'no' : 'yes')

  const describeRoot = (tree: Tree) => `${toHex(tree[tree.length - 1][0]).slice(0, 24)}…`
</script>

<div class="figure">
  <TreeDiagram
    {locale}
    {tree}
    stateOf={(level, index) => (isSameHash(tree[level][index], trustedTree[level][index]) ? '' : 'bad')}
    isScribbled={(page) => pages[page] !== strings.pages[page]}
  />
  <div class="fields">
    {#each pages as page, index}
      <div>
        <label for="edit-page-{index}">{strings.pageLabel(index + 1)}</label>
        <input
          type="text"
          id="edit-page-{index}"
          maxlength="120"
          autocomplete="off"
          bind:value={() => page, (value) => (pages = pages.with(index, value))}
        />
      </div>
    {/each}
  </div>
  <div class="roots">
    <span>{strings.trustedRoot}</span>
    <span class="mono">{describeRoot(trustedTree)}</span>
    <span>{strings.yourRoot}</span>
    <span class="mono {verdict}">{describeRoot(tree)}</span>
  </div>
  <p class="status {verdict}" aria-live="polite">
    {changed.length ? strings.rootsDiffer(changed) : strings.rootsMatch}
  </p>
  <div class="row">
    <button onclick={() => (pages = strings.pages)}>{strings.restore}</button>
  </div>
</div>

<style>
  .fields {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-top: 20px;
  }

  .roots {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 4px 16px;
    margin-top: 20px;
  }

  @media (max-width: 480px) {
    .fields {
      grid-template-columns: 1fr;
    }
  }
</style>
