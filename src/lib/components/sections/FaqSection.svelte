<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import type { FaqItem } from '$lib/types';

  let { faqs }: { faqs: FaqItem[] } = $props();
  let openIndex = $state<number | null>(null);

  function toggle(index: number) {
    openIndex = openIndex === index ? null : index;
  }
</script>

<section id="faq" class="py-16">
  <div class="mx-auto max-w-7xl px-7">
    <div class="text-center">
      <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
        Straight Answers
      </span>
      <h2 use:reveal class="mb-4 text-center text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
        Everything You Want to Know
      </h2>
      <p use:reveal class="mx-auto mb-9 max-w-[620px] text-center text-base leading-relaxed text-[#666]">
        No jargon. No runaround. Just the facts.
      </p>
    </div>

    <div class="mx-auto max-w-[760px] space-y-3.5">
      {#each faqs as faq, i}
        <div
          use:reveal
          class="overflow-hidden rounded-brutal border-3 border-dark bg-white shadow-brutal-sm"
        >
          <button
            onclick={() => toggle(i)}
            class="flex w-full items-center justify-between border-none bg-transparent px-5 py-4 text-left font-head text-base font-bold transition-colors hover:bg-[#f9f7f2]"
          >
            {faq.question}
            <span
              class="ml-4 shrink-0 text-2xl transition-transform duration-300"
              class:rotate-45={openIndex === i}
            >
              +
            </span>
          </button>
          <div class="faq-answer" class:open={openIndex === i}>
            <div>
              <p class="px-5 pb-4 text-sm leading-relaxed text-[#555]">{faq.answer}</p>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
