<script lang="ts">
  import { buildTree } from '../lib/merkle'
  import { getStrings } from '../lib/strings'
  import TreeDiagram from './TreeDiagram.svelte'

  const lastStep = 3

  const { locale }: { locale: string | undefined } = $props()

  const strings = $derived(getStrings(locale))

  let step = $state(lastStep)
  let timer: ReturnType<typeof setInterval> | undefined

  const stop = () => clearInterval(timer)

  const goTo = (target: number) => {
    stop()
    step = target
  }

  const play = () => {
    goTo(0)
    timer = setInterval(() => {
      step++
      if (step === lastStep) stop()
    }, 1300)
  }
</script>

<div class="figure">
  <TreeDiagram
    {locale}
    tree={buildTree(strings.pages)}
    stateOf={(level) => {
      if (level >= step) return 'void'
      return level === step - 1 ? 'ok' : ''
    }}
  />
  <p class="status" aria-live="polite">{strings.buildSteps[step]}</p>
  <div class="row">
    <button class="go" onclick={play}>{strings.play}</button>
    <button disabled={step === 0} onclick={() => goTo(step - 1)}>{strings.back}</button>
    <button disabled={step === lastStep} onclick={() => goTo(step + 1)}>{strings.next}</button>
  </div>
</div>
