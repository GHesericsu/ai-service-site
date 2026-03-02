<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { heroStats } from '$lib/data/homepage';
</script>

<section class="relative overflow-hidden pb-16 pt-36 md:pt-40">
  <div class="mx-auto max-w-7xl px-7">
    <div class="max-w-[860px]">
      <div
        class="mb-5 inline-block animate-[pulse_2.5s_ease-in-out_infinite] rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-bold shadow-brutal-sm"
      >
        AI Automation + Education + Custom Solutions
      </div>

      <h1 class="mb-6 text-[clamp(2.8rem,6vw,4.6rem)] leading-[1.08]">
        We Build AI Systems That Replace Your Most Tedious Work.
        <span class="relative text-primary">
          Permanently.
          <span class="absolute bottom-0.5 left-0 right-0 -z-10 h-1.5 rounded-sm bg-accent"></span>
        </span>
      </h1>

      <p class="mb-3 max-w-[700px] text-lg font-medium leading-relaxed text-[#555]">
        No fluff, no dashboards you'll never open — just automation that saves 10-20 hours a week from day one.
      </p>

      <p class="mb-8 max-w-[640px] text-base leading-relaxed text-[#888]">
        Custom AI agents, workflows, and hands-on training — built for businesses doing $20k+/mo who refuse to stay stuck.
      </p>

      <div class="mb-12 flex flex-wrap items-center gap-4">
        <a
          href="#contact"
          class="inline-block rounded-brutal border-3 border-dark bg-primary px-8 py-4 font-head text-lg font-bold text-white no-underline shadow-brutal-md transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_#2C2C2C] active:translate-x-1.5 active:translate-y-1.5 active:shadow-none"
        >
          Book Your Free Strategy Call
        </a>
        <a
          href="#services"
          class="inline-block rounded-brutal border-3 border-dark bg-white px-8 py-4 font-head text-lg font-bold text-dark no-underline shadow-brutal-md transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:bg-bg hover:shadow-[3px_3px_0_#2C2C2C]"
        >
          See What We Do
        </a>
      </div>

      <div class="flex flex-wrap gap-10">
        {#each heroStats as stat}
          <div class="flex flex-col">
            <span class="font-head text-4xl font-bold leading-none text-primary">{stat.number}</span>
            <span class="mt-1 text-sm font-medium text-[#888]">{stat.label}</span>
          </div>
        {/each}
      </div>
    </div>

    <div class="pointer-events-none absolute -right-10 top-32 -z-10 hidden h-[400px] w-[400px] lg:block" aria-hidden="true">
      <div class="absolute right-15 top-0 h-[120px] w-[120px] animate-[float_6s_ease-in-out_infinite] rounded-brutal border-3 border-dark bg-accent shadow-brutal-md"></div>
      <div class="absolute right-0 top-[140px] h-20 w-20 animate-[float_6s_ease-in-out_infinite_-2s] rounded-full border-3 border-dark bg-secondary shadow-brutal-sm"></div>
      <div class="absolute right-[200px] top-[100px] h-[100px] w-[100px] rotate-[15deg] animate-[float_6s_ease-in-out_infinite_-4s] rounded-brutal border-3 border-dark bg-pink shadow-brutal-md"></div>
    </div>
  </div>
</section>
