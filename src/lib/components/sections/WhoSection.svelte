<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { audiences } from '$lib/data/homepage';

  const shadowColors = ['shadow-[4px_4px_0_var(--color-primary)]', 'shadow-[4px_4px_0_var(--color-secondary)]', 'shadow-[4px_4px_0_var(--color-purple)]', 'shadow-[4px_4px_0_var(--color-pink)]'];

  function getShadow(i: number): string {
    if (i % 4 === 3) return shadowColors[3];
    if (i % 3 === 2) return shadowColors[2];
    if (i % 2 === 1) return shadowColors[1];
    return shadowColors[0];
  }
</script>

<section class="border-y-3 border-dark bg-[#F0FDFA] py-16">
  <div class="mx-auto max-w-7xl px-7 text-center">
    <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
      Is This You?
    </span>
    <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
      Built for Small Businesses Ready to Scale
    </h2>
    <p use:reveal class="mx-auto mb-8 max-w-[620px] text-base leading-relaxed text-[#555]">
      If you're making $20k+ per month and drowning in work you shouldn't be doing, you're exactly who we built this for. We work across industries. The common thread? Business owners who are ready to stop trading time for money.
    </p>

    <div class="flex flex-wrap justify-center gap-3">
      {#each audiences as tag, i}
        <span
          use:reveal
          class="cursor-default rounded-full border-3 border-dark bg-white px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-[3px] hover:-rotate-2 {getShadow(i)}"
        >
          {tag.icon} {tag.name}
        </span>
      {/each}
    </div>
  </div>
</section>
