<script lang="ts">
  import { navLinks } from '$lib/data/shared';

  let menuOpen = $state(false);

  function toggleMenu() {
    menuOpen = !menuOpen;
  }

  function closeMenu() {
    menuOpen = false;
  }
</script>

<nav class="fixed top-0 left-0 right-0 z-50 border-b-3 border-dark bg-bg py-4">
  <div class="mx-auto flex max-w-7xl items-center justify-between px-7">
    <a href="/" class="font-head text-xl font-bold text-dark no-underline">
      AI<span class="text-primary">box</span>
    </a>

    <div
      class="hidden items-center gap-6 md:flex"
      class:!flex={menuOpen}
      class:mobile-menu={menuOpen}
    >
      {#each navLinks as link}
        <a
          href={link.href}
          class="text-sm font-semibold text-dark no-underline transition-colors hover:text-primary"
          onclick={closeMenu}
        >
          {link.label}
        </a>
      {/each}
      <a
        href="#contact"
        class="rounded-lg border-3 border-dark bg-primary px-5 py-2.5 text-sm font-semibold text-white no-underline shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2C2C2C]"
        onclick={closeMenu}
      >
        Book a Free Call
      </a>
    </div>

    <button
      class="flex flex-col gap-1.5 rounded-lg border-3 border-dark bg-bg p-2.5 shadow-brutal-sm md:hidden"
      onclick={toggleMenu}
      aria-label="Menu"
    >
      <span class="block h-1 w-8 rounded-sm bg-dark transition-all"></span>
      <span class="block h-1 w-8 rounded-sm bg-dark transition-all"></span>
      <span class="block h-1 w-8 rounded-sm bg-dark transition-all"></span>
    </button>
  </div>
</nav>

<style>
  .mobile-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding: 20px;
    background: var(--color-bg);
    border-bottom: 3px solid var(--color-dark);
  }
</style>
