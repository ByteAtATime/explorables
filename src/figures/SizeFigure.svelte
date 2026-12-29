<script lang="ts">
  import { getStrings } from '../lib/strings'

  const hashBytes = 32

  const { locale }: { locale: string | undefined } = $props()

  const strings = $derived(getStrings(locale))

  let proofLength = $state(10)
  const pageCount = $derived(2 ** proofLength)
  const formattedPageCount = $derived(strings.number(pageCount))
</script>

<div class="figure">
  <label for="size-exponent">{strings.fileSize}</label>
  <input type="range" id="size-exponent" min="1" max="30" aria-valuetext={formattedPageCount} bind:value={proofLength} />
  <div class="big">{formattedPageCount}</div>
  <div class="bar"></div>
  <div>{strings.proofSize}</div>
  <div class="big">{proofLength}</div>
  <div class="bar proof" style:width="{Math.min(100, (proofLength / pageCount) * 100)}%"></div>
  <p class="status" aria-live="polite">{strings.proofBytes(proofLength * hashBytes)}</p>
</div>

<style>
  .big {
    font: 700 clamp(30px, 6vw, 46px) / 1.1 var(--font-heading);
    font-variant-numeric: tabular-nums;
  }

  .bar {
    height: 20px;
    border-radius: 6px;
    background: var(--bad);
    margin: 4px 0 18px;
  }

  .proof {
    background: var(--blue);
    min-width: 3px;
  }
</style>
