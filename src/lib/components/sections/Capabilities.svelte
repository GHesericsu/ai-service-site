<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { capabilities } from '$lib/data/openclaw';
</script>

<section id="capabilities" class="border-b-3 border-dark bg-dark py-16 text-white">
  <div class="mx-auto max-w-7xl px-7">
    <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C] text-dark">
      Day One Capabilities
    </span>
    <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] text-white">
      What Your AI Agent Can Do From the Moment It Goes Live
    </h2>
    <p use:reveal class="mb-10 max-w-[620px] text-base leading-relaxed text-[#aaa]">
      These aren't roadmap features. These are capabilities your AI has from day one.
    </p>

    <div class="flex flex-wrap gap-4">
      {#each capabilities as cap, i}
        <div
          use:reveal={{ delay: Math.floor(i / 2) * 0.1 }}
          class="rounded-brutal border-2 border-white/15 bg-white/8 px-5 py-3.5 text-sm font-semibold text-white shadow-[4px_4px_0_rgba(255,255,255,0.08)] transition-all hover:-translate-y-1 hover:bg-white/12"
        >
          <span class="mr-2">{cap.icon}</span>
          {cap.name}
        </div>
      {/each}
    </div>
  </div>
</section>
