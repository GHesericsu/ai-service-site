<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { infraOptions, infraIncluded } from '$lib/data/openclaw';
</script>

<section class="border-b-3 border-dark bg-gradient-to-br from-[#F0F9FF] to-[#FFF5F5] py-16">
  <div class="mx-auto max-w-7xl px-7">
    <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
      Hardware & Infrastructure
    </span>
    <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
      Where Does Your AI Live?
    </h2>
    <p use:reveal class="mb-10 max-w-[620px] text-base leading-relaxed text-[#666]">
      Three deployment options. We handle the technical setup for all of them.
    </p>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      {#each infraOptions as option, i}
        <div
          use:reveal={{ delay: (i + 1) * 0.1 }}
          class="relative rounded-brutal border-3 border-dark bg-white p-7 shadow-brutal-md transition-all hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg"
        >
          {#if option.recommended}
            <span class="absolute -top-3 left-4 rounded-full border-2 border-dark bg-primary px-3 py-0.5 text-xs font-bold uppercase text-white">
              Recommended
            </span>
          {/if}
          <span class="mb-4 block text-4xl">{option.icon}</span>
          <h3 class="mb-3 text-lg text-dark">{option.title}</h3>
          <p class="text-sm leading-relaxed text-[#555]">{option.description}</p>
        </div>
      {/each}
    </div>

    <div use:reveal class="mt-10 rounded-brutal border-3 border-dark bg-white p-7 shadow-brutal-sm">
      <h4 class="mb-4 font-head text-lg">Included in every setup</h4>
      <ul class="list-none space-y-2">
        {#each infraIncluded as item}
          <li class="relative pl-7 text-sm text-[#555]">
            <span class="absolute left-0 font-bold text-secondary">{'\u2713'}</span>
            {item}
          </li>
        {/each}
      </ul>
    </div>

    <div use:reveal class="mt-6 rounded-brutal border-3 border-dark border-l-[6px] border-l-accent bg-white p-6 shadow-brutal-sm">
      <p class="text-sm leading-relaxed text-[#555]">
        <strong class="text-dark">You will need an LLM subscription (Claude + Gemini):</strong> approximately &euro;120/month. We help you set this up during your Launch session.
      </p>
    </div>

    <div use:reveal class="mt-6 rounded-brutal border-3 border-dark bg-dark p-7 text-white shadow-brutal-md">
      <h4 class="mb-2 font-head text-lg text-white">Full Stack Management: &euro;200/month</h4>
      <p class="text-sm leading-relaxed text-[#ccc]">
        We manage your entire AI infrastructure. Updates, monitoring, troubleshooting, API management. You never think about the tech side. You just use it.
      </p>
    </div>
  </div>
</section>
