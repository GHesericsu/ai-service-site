<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { journeySteps, stepBadges, stepHighlights } from '$lib/data/openclaw';

  const accentColors = {
    primary: { accent: 'bg-primary', bullet: 'text-primary' },
    secondary: { accent: 'bg-secondary', bullet: 'text-secondary' },
    purple: { accent: 'bg-purple', bullet: 'text-purple' }
  };
</script>

<section id="how-it-works" class="border-b-3 border-dark bg-gradient-to-br from-[#F0F9FF] to-[#FFF5F5] py-16">
  <div class="mx-auto max-w-7xl px-7">
    <div class="text-center">
      <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
        Zero Risk. Clear Process.
      </span>
      <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
        Three Steps. That's It. From "Drowning in Busywork" to "Why Didn't I Do This Sooner?"
      </h2>
    </div>

    <div use:reveal class="mx-auto my-8 max-w-[700px] text-center text-base leading-relaxed text-[#555]">
      <p>Most AI companies want your money first and figure things out later. We do the opposite. <strong>The first call is free. We'll find the money-leaks in your business before you spend a dime.</strong></p>
    </div>

    <div class="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
      {#each journeySteps as step, i}
        {@const colors = accentColors[step.accentColor]}
        <div
          use:reveal={{ delay: (i + 1) * 0.1 }}
          class="relative overflow-hidden rounded-brutal border-3 border-dark bg-white p-8 shadow-brutal-lg transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_#2C2C2C]"
        >
          <div class="absolute left-0 right-0 top-0 h-2 {colors.accent}"></div>

          <span class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-3 border-dark font-head text-lg font-bold shadow-brutal-sm {colors.accent} text-white">
            {step.step}
          </span>

          <span class="ml-3 inline-block rounded-full border-2 border-dark bg-accent px-3 py-0.5 text-xs font-bold">
            {stepBadges[i]}
          </span>

          <h3 class="mt-4 mb-3 text-xl text-dark">{step.title}</h3>

          <p class="mb-2 text-sm font-semibold text-[#888]">{step.timeline}</p>

          <p class="mb-5 text-sm leading-relaxed text-[#555]">{step.description}</p>

          <ul class="mb-6 list-none space-y-1.5">
            {#each step.details as detail}
              <li class="relative pl-7 text-sm leading-relaxed text-[#555]">
                <span class="absolute left-0 font-bold {colors.bullet}">{'->'}</span>
                {detail}
              </li>
            {/each}
          </ul>

          <div class="rounded-lg border-2 border-dark/20 bg-accent/20 px-4 py-3 text-sm font-semibold text-dark">
            {stepHighlights[i]}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>
