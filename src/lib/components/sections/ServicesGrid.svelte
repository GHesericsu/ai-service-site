<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { services } from '$lib/data/homepage';

  const accentColors = {
    primary: { accent: 'bg-primary', badge: 'bg-[#FFF0F0] text-primary', cta: 'bg-primary', bullet: 'text-primary' },
    secondary: { accent: 'bg-secondary', badge: 'bg-[#F0FDF9] text-[#0D9488]', cta: 'bg-secondary', bullet: 'text-secondary' },
    purple: { accent: 'bg-purple', badge: 'bg-[#F5F0FF] text-purple', cta: 'bg-purple', bullet: 'text-purple' }
  };
</script>

<section id="services" class="border-b-3 border-dark bg-gradient-to-br from-[#F0F9FF] to-[#FFF5F5] py-16">
  <div class="mx-auto max-w-7xl px-7">
    <div class="text-center">
      <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
        Three Ways We Help
      </span>
      <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
        AI Automation. AI Education. AI Lab.
      </h2>
      <p use:reveal class="mx-auto mb-9 max-w-[620px] text-base leading-relaxed text-[#666]">
        Pick what fits your business right now. Or combine all three. Either way, you'll have an unfair advantage your competitors can't match.
      </p>
    </div>

    <div class="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
      {#each services as service, i}
        {@const colors = accentColors[service.accentColor]}
        <div
          use:reveal={{ delay: (i + 1) * 0.1 }}
          class="relative overflow-hidden rounded-brutal border-3 border-dark bg-white p-8 shadow-brutal-lg transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_#2C2C2C]"
        >
          <div class="absolute left-0 right-0 top-0 h-2 {colors.accent}"></div>

          <span class="mb-5 block text-5xl">{service.icon}</span>

          <span class="mb-4 inline-block rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider {colors.badge}">
            {service.badge}
          </span>

          {#if service.qualifier}
            <span class="mb-4 inline-block rounded-full border-2 border-dark bg-accent px-3.5 py-1 text-xs font-bold">
              {service.qualifier}
            </span>
          {/if}

          <h3 class="mb-3 text-2xl text-dark">{service.title}</h3>

          <p class="mb-5 text-base leading-relaxed text-[#555]">
            {@html service.description}
          </p>

          <ul class="mb-6 list-none space-y-1.5">
            {#each service.features as feature}
              <li class="relative pl-7 text-sm leading-relaxed text-[#555]">
                <span class="absolute left-0 font-bold {colors.bullet}">{'->'}</span>
                {feature}
              </li>
            {/each}
          </ul>

          <a
            href={service.ctaHref}
            class="block w-full rounded-brutal border-3 border-dark px-7 py-3.5 text-center font-head text-base font-bold text-white no-underline shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2C2C2C] {colors.cta}"
          >
            {service.ctaText}
          </a>
        </div>
      {/each}
    </div>
  </div>
</section>
