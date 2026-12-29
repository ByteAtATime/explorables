<script lang="ts">
  import { hashText, toHex, type Hash } from '../lib/merkle'
  import { getStrings } from '../lib/strings'

  const { locale }: { locale: string | undefined } = $props()

  const strings = $derived(getStrings(locale))

  let text = $derived(strings.sampleText)

  const hash = $derived(hashText(text))
  const sampleHash = $derived(hashText(strings.sampleText))
  const bits = $derived(
    Array.from({ length: 256 }, (_, index) => ({
      on: bitAt(hash, index) === 1,
      flipped: bitAt(sampleHash, index) !== bitAt(hash, index),
    })),
  )

  const bitAt = (hash: Hash, index: number) => (hash[index >> 3] >> (7 - (index % 8))) & 1
  const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)]

  const changeOneLetter = () => {
    const characters = [...text]
    const letterIndexes = characters.flatMap((character, index) => (/\p{L}/u.test(character) ? [index] : []))
    if (!letterIndexes.length) {
      text += 'a'
      return
    }
    const index = pick(letterIndexes)
    const letter = pick([...strings.alphabet].filter((other) => other !== characters[index]))
    text = characters.with(index, letter).join('')
  }
</script>

<div class="figure">
  <label for="hash-input">{strings.hashInput}</label>
  <input type="text" id="hash-input" maxlength="200" autocomplete="off" bind:value={text} />
  <div class="bits" aria-hidden="true">
    {#each bits as bit}
      <i class={bit}></i>
    {/each}
  </div>
  <div class="mono">{toHex(hash)}</div>
  <p class="status" aria-live="polite">
    {strings.flipStatus(text === strings.sampleText ? null : bits.filter((bit) => bit.flipped).length)}
  </p>
  <div class="row">
    <button class="go" onclick={changeOneLetter}>{strings.changeLetter}</button>
  </div>
</div>

<style>
  .bits {
    display: grid;
    grid-template-columns: repeat(32, 1fr);
    gap: 2px;
    margin: 18px 0 12px;
  }

  i {
    aspect-ratio: 1;
    border-radius: 2px;
    --color: light-dark(#fff, #3a3866);
    background: var(--color);
  }

  .on {
    --color: var(--ink);
  }

  .flipped {
    background: color-mix(in srgb, var(--color), var(--bad) 35%);
    box-shadow: 0 0 0 2px var(--bad);
  }

  @media (max-width: 480px) {
    .bits {
      grid-template-columns: repeat(16, 1fr);
    }

    i {
      aspect-ratio: 2;
    }
  }
</style>
