<script lang="ts">
  import { navLinks, footerDescription } from '$lib/data/shared';
</script>

<footer class="border-t-3 border-dark bg-dark pb-7 pt-10 text-[#aaa]">
  <div class="mx-auto max-w-7xl px-7">
    <div class="flex flex-wrap items-start justify-between gap-7">
      <div class="max-w-xs">
        <a href="/" class="mb-2.5 block font-head text-lg font-bold text-white no-underline">
          AI<span class="text-primary">box</span>
        </a>
        <p class="text-sm leading-relaxed">{footerDescription}</p>
      </div>
      <div class="flex flex-wrap gap-10">
        {#each navLinks as link}
          <a href={link.href} class="text-sm text-[#aaa] no-underline transition-colors hover:text-white">
            {link.label}
          </a>
        {/each}
        <a href="mailto:eric@aibox.io" class="text-sm text-[#aaa] no-underline transition-colors hover:text-white">
          eric@aibox.io
        </a>
      </div>
    </div>
    <div class="mt-8 border-t border-[#444] pt-5 text-center text-xs">
      <p>&copy; 2026 AIbox. Lisbon, Portugal. All rights reserved.</p>
    </div>
  </div>
</footer>
