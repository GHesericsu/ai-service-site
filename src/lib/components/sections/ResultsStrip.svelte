<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { results } from '$lib/data/homepage';

  const colorMap = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    purple: 'text-purple',
    pink: 'text-pink'
  };
</script>

<section class="border-b-3 border-dark bg-bg py-16">
  <div class="mx-auto max-w-7xl px-7">
    <div class="mb-10 text-center">
      <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
        The Numbers Don't Lie
      </span>
      <h2 use:reveal class="text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
        What Happens When AI Actually Works For You
      </h2>
    </div>

    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {#each results as result, i}
        <div
          use:reveal={{ delay: (i + 1) * 0.1 }}
          class="rounded-brutal border-3 border-dark bg-white p-8 text-center shadow-brutal-md transition-all hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[10px_10px_0_#2C2C2C]"
        >
          <div class="font-head text-5xl font-bold leading-none {colorMap[result.color]}">
            {result.number}
          </div>
          <h4 class="mt-2 mb-1.5 text-base">{result.title}</h4>
          <p class="text-sm leading-relaxed text-[#888]">{result.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
