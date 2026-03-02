<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { useCases } from '$lib/data/openclaw';

  const cardColors = ['bg-primary', 'bg-secondary', 'bg-purple', 'bg-pink', 'bg-accent', 'bg-electric'];
</script>

<section class="border-b-3 border-dark py-16">
  <div class="mx-auto max-w-7xl px-7">
    <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
      Real Use Cases
    </span>
    <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
      How Business Owners Actually Use This
    </h2>
    <p use:reveal class="mb-9 max-w-[620px] text-base leading-relaxed text-[#666]">
      These aren't hypothetical. These are real workflows we build. Which one sounds like your biggest headache?
    </p>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {#each useCases as useCase, i}
        <div
          use:reveal={{ delay: ((i % 3) + 1) * 0.1 }}
          class="relative overflow-hidden rounded-brutal border-3 border-dark bg-white p-7 shadow-brutal-md transition-all hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg"
        >
          <div class="absolute left-0 right-0 top-0 h-2 {cardColors[i % cardColors.length]}"></div>
          <span class="mb-4 block text-4xl">{useCase.icon}</span>
          <h3 class="mb-3 text-xl text-dark">{useCase.title}</h3>
          <p class="text-sm leading-relaxed text-[#555]">{useCase.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
