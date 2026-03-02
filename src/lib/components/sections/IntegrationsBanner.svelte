<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { integrations } from '$lib/data/shared';
</script>

<section class="border-y-3 border-dark bg-[#F0F9FF] py-12">
  <div class="mx-auto max-w-7xl px-7">
    <h3 class="mb-3 text-center font-head text-xl">
      Connects to the Tools You Already Use
    </h3>
    <p class="mx-auto mb-7 max-w-[600px] text-center text-base text-[#666]">
      No switching platforms. No learning curves. Your AI plugs into your existing stack and starts working immediately.
    </p>

    <div class="mx-auto flex max-w-[900px] flex-wrap justify-center gap-3">
      {#each integrations as badge}
        <div
          use:reveal
          class="inline-flex items-center gap-2 rounded-full border-3 border-dark bg-white px-4 py-2.5 text-sm font-semibold shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#2C2C2C]"
        >
          <span>{badge.icon}</span>
          {badge.name}
        </div>
      {/each}
    </div>
  </div>
</section>
