<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { painPoints } from '$lib/data/homepage';
</script>

<section class="border-y-3 border-dark bg-dark py-12 text-white">
  <div class="mx-auto max-w-7xl px-7 text-center">
    <h2 class="mb-3 text-[clamp(1.6rem,3.5vw,2.4rem)] text-white">
      Right Now, You're Bleeding Time and Money on Things AI Should Handle
    </h2>
    <p class="mx-auto mb-8 max-w-[700px] text-base leading-relaxed text-[#ccc]">
      Every hour you spend on repetitive tasks is an hour you're NOT closing deals, building relationships, or growing your business. Here's what's quietly killing your margins:
    </p>

    <div class="mx-auto grid max-w-[900px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {#each painPoints as point, i}
        <div
          use:reveal={{ delay: i * 0.1 }}
          class="rounded-brutal border-2 border-white/10 bg-white/5 p-6 text-center transition-all hover:-translate-y-1 hover:bg-white/10"
        >
          <span class="mb-2.5 block text-3xl">{point.icon}</span>
          <h4 class="mb-1.5 text-base text-white">{point.title}</h4>
          <p class="text-sm text-[#aaa]">{point.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
