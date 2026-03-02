<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { growthMetrics } from '$lib/data/openclaw';

  const accentColors = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    purple: 'bg-purple'
  };
</script>

<section class="border-b-3 border-dark bg-gradient-to-br from-[#FFFBEB] to-[#F0FDFA] py-16">
  <div class="mx-auto max-w-7xl px-7">
    <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
      This Changes Everything
    </span>
    <h2 use:reveal class="mb-4 text-center text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
      This Isn't a Static Tool. It's a Machine That Gets Better Every Week.
    </h2>
    <p use:reveal class="mx-auto mb-10 max-w-[620px] text-center text-base leading-relaxed text-[#666]">
      You're not buying software. You're installing a system that learns your business, spots opportunities you miss, and compounds results over time.
    </p>

    <div class="grid grid-cols-1 gap-7 lg:grid-cols-3">
      {#each growthMetrics as metric, i}
        <div
          use:reveal={{ delay: (i + 1) * 0.1 }}
          class="relative overflow-hidden rounded-brutal border-3 border-dark bg-white p-8 shadow-brutal-lg transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_#2C2C2C]"
        >
          <div class="absolute left-0 right-0 top-0 h-2 {accentColors[metric.accentColor]}"></div>
          <span class="mb-5 block text-5xl">{metric.icon}</span>
          <h3 class="mb-3 text-xl text-dark">{metric.title}</h3>
          <p class="text-sm leading-relaxed text-[#555]">{metric.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
