<script lang="ts">
  import { toHex, type Hash, type Tree } from '../lib/merkle'
  import { getStrings } from '../lib/strings'

  type NodeState = '' | 'bad' | 'ok' | 'need' | 'off' | 'void'

  type Props = {
    locale: string | undefined
    tree: Tree
    stateOf: (level: number, index: number) => NodeState
    isScribbled?: (page: number) => boolean
    isPageHidden?: (page: number) => boolean
    onTap?: (page: number) => void
  }

  const palette = ['#ffd23f', '#7cc7ff', '#8fe3b4', '#c9a7ff', '#ffb27a', '#f3f1fa']

  const { locale, tree, stateOf, isScribbled, isPageHidden, onTap }: Props = $props()

  const strings = $derived(getStrings(locale))

  let width = $state(640)
  const pageCount = $derived(tree[0].length)
  const slot = $derived(width / pageCount)
  const size = $derived(Math.min(44, slot * 0.76))
  const gap = $derived(Math.min(82, size + 38))

  const xOf = (level: number, index: number) => ((index + 0.5) * width) / (pageCount >> level)
  const yOf = (level: number) => size / 2 + 4 + (tree.length - 1 - level) * gap

  const pageTop = $derived(yOf(0) + size / 2 + 14)
  const pageWidth = $derived(size * 0.84)
  const pageHeight = $derived(size * 1.2)
  const height = $derived(pageTop + pageHeight + 24)

  const edgeState = (child: NodeState, parent: NodeState) => {
    if (parent === 'void' || child === 'void' || child === 'off') return 'off'
    return child === parent && (child === 'bad' || child === 'ok') ? child : ''
  }

  const edgePath = (level: number, index: number) => {
    const x = xOf(level, index)
    const y = yOf(level)
    const parentX = xOf(level + 1, index >> 1)
    const middle = y - gap / 2
    return `M${x} ${y - size / 2}C${x} ${middle} ${parentX} ${middle} ${parentX} ${yOf(level + 1) + size / 2}`
  }

  const linesPath = (left: number) => {
    const line = pageHeight / 6
    const start = left + 6
    return `M${start} ${pageTop + line * 1.5}h${pageWidth - 12}M${start} ${pageTop + line * 3}h${pageWidth - 12}M${start} ${pageTop + line * 4.5}h${pageWidth * 0.45}`
  }

  const scribblePath = (left: number) => {
    const right = left + pageWidth
    const line = pageHeight / 6
    const points = [
      [left + 5, 1],
      [right - 6, 2],
      [left + 6, 2.7],
      [right - 5, 3.6],
      [left + 7, 4.4],
      [right - 8, 5],
    ]
    return `M${points.map(([x, row]) => `${x} ${pageTop + line * row}`).join('L')}`
  }

  const filledCells = (hash: Hash) =>
    Array.from({ length: 15 }, (_, i) => ({ row: Math.floor(i / 3), column: i % 3 }))
      .filter((_, i) => hash[i + 1] & 1)
      .flatMap(({ row, column }) => (column === 2 ? [{ row, column }] : [{ row, column }, { row, column: 4 - column }]))

  const handleKey = (event: KeyboardEvent, page: number) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onTap?.(page)
  }
</script>

{#snippet node(level: number, index: number)}
  {const state = $derived(stateOf(level, index))}
  {const hash = $derived(tree[level][index])}
  {const x = $derived(xOf(level, index))}
  {const y = $derived(yOf(level))}
  {const box = $derived({ x: x - size / 2, y: y - size / 2, width: size, height: size, rx: size * 0.16 })}
  {#if state === 'void'}
    <rect class="void" {...box} />
  {:else}
    <g class={state}>
      <rect class="tile" {...box} style:--color={palette[hash[0] % 6]} />
      {#each filledCells(hash) as { row, column }}
        <rect
          x={box.x + (size / 7) * (column + 1)}
          y={box.y + (size / 7) * (row + 1)}
          width={size / 7 + 0.3}
          height={size / 7 + 0.3}
          fill="#1d1a2b"
        />
      {/each}
      {#if level > 0}
        <text x={x + size / 2 + 8} y={y + 5}>{toHex(hash).slice(0, 4)}</text>
      {/if}
    </g>
  {/if}
{/snippet}

{#snippet leaf(page: number)}
  {const state = $derived(stateOf(0, page))}
  {const x = $derived(xOf(0, page))}
  {const left = $derived(x - pageWidth / 2)}
  <path class={['edge', (state === 'void' || state === 'off') && 'off']} d="M{x} {yOf(0) + size / 2}V{pageTop}" />
  {@render node(0, page)}
  <g class={{ off: isPageHidden?.(page) }}>
    <rect class="paper" x={left} y={pageTop} width={pageWidth} height={pageHeight} rx="3" />
    <path class="lines" d={linesPath(left)} />
    {#if isScribbled?.(page)}
      <path class="scribble" d={scribblePath(left)} />
    {/if}
  </g>
  <text {x} y={pageTop + pageHeight + 17} text-anchor="middle">{page + 1}</text>
{/snippet}

<div bind:clientWidth={width}>
  <svg role="group" viewBox="0 0 {width} {height}" aria-label={strings.treeLabel}>
    {#each tree.slice(0, -1) as hashes, level}
      {#each hashes as _, index}
        <path
          class={['edge', edgeState(stateOf(level, index), stateOf(level + 1, index >> 1))]}
          d={edgePath(level, index)}
        />
      {/each}
    {/each}
    {#each tree[0] as _, page}
      {#if onTap}
        <g
          role="button"
          tabindex="0"
          aria-label={strings.pageLabel(page + 1)}
          onclick={() => onTap(page)}
          onkeydown={(event) => handleKey(event, page)}
        >
          <rect
            x={page * slot}
            y={yOf(0) - size / 2}
            width={slot}
            height={height - yOf(0) + size / 2}
            fill="transparent"
          />
          {@render leaf(page)}
        </g>
      {:else}
        {@render leaf(page)}
      {/if}
    {/each}
    {#each tree.slice(1) as hashes, parentLevel}
      {#each hashes as _, index}
        {@render node(parentLevel + 1, index)}
      {/each}
    {/each}
  </svg>
</div>

<style>
  svg {
    display: block;
    width: 100%;
    overflow: visible;
  }

  .edge {
    stroke: var(--line);
    stroke-width: 2;
    fill: none;
  }

  .edge.bad {
    stroke: var(--bad);
    stroke-width: 4;
  }

  .edge.ok {
    stroke: var(--blue);
    stroke-width: 4;
  }

  .off {
    opacity: 0.22;
  }

  .edge.off {
    opacity: 0.25;
  }

  .tile {
    fill: var(--color);
    stroke: #1d1a2b;
    stroke-width: 2;
  }

  .bad .tile {
    --state: var(--bad);
  }

  .ok .tile,
  .need .tile {
    --state: var(--blue);
  }

  :is(.bad, .ok, .need) .tile {
    fill: color-mix(in srgb, var(--color) 15%, color-mix(in srgb, var(--state), #fff));
    stroke: var(--state);
    stroke-width: 5;
  }

  .need .tile {
    stroke-dasharray: 6 4;
  }

  .void {
    fill: none;
    stroke: var(--line);
    stroke-width: 2;
    stroke-dasharray: 4 5;
    opacity: 0.5;
  }

  text {
    fill: var(--ink);
    font: 600 13px var(--font-mono);
  }

  .bad text {
    fill: var(--bad);
  }

  .paper {
    fill: #fff;
    stroke: #1d1a2b;
    stroke-width: 2;
  }

  .lines {
    stroke: #8d88a3;
    stroke-width: 2;
    fill: none;
  }

  .scribble {
    stroke: #d3154a;
    stroke-width: 3;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  [role='button'] {
    cursor: pointer;
  }

  [role='button']:hover .paper {
    fill: #dfe5ff;
  }

  [role='button']:focus-visible {
    outline: none;
  }

  [role='button']:focus-visible .paper {
    stroke: #2340d9;
    stroke-width: 5;
  }
</style>
