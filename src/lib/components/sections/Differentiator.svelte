<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { diffCards } from '$lib/data/homepage';
</script>

<section class="border-b-3 border-dark bg-gradient-to-br from-[#FFFBEB] to-[#F0FDFA] py-16">
  <div class="mx-auto max-w-7xl px-7">
    <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
      Why Us
    </span>
    <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
      This Isn't a Chatbot.<br />This Is a Competitive Weapon.
    </h2>

    <div class="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
      <div use:reveal>
        <p class="mb-3.5 text-base leading-relaxed text-[#555]">
          Most "AI solutions" are glorified FAQ bots that send canned responses. They don't know your business. They can't adapt. They definitely can't close a lead at 2am in Portuguese.
        </p>
        <p class="mb-3.5 text-base leading-relaxed text-[#555]">
          We build AI systems with <strong>persistent memory, real integrations, and your actual business logic baked in</strong>. Your AI learns how you talk, what your customers need, and how your operations work.
        </p>
        <p class="mb-5 text-base leading-relaxed text-[#555]">
          Then it gets smarter every single week.
        </p>
        <div class="rounded-brutal border-3 border-dark border-l-[6px] border-l-primary bg-white p-5 shadow-brutal-sm">
          <p class="font-semibold text-dark">
            The businesses adopting custom AI right now are creating a gap their competitors will never close. The question isn't IF you'll use AI. It's whether you'll be early enough to matter.
          </p>
        </div>
      </div>

      <div use:reveal={{ delay: 0.2 }} class="flex flex-col gap-4">
        {#each diffCards as card}
          <div class="flex items-start gap-4 rounded-brutal border-3 border-dark bg-white p-6 shadow-brutal-sm transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-md">
            <span class="shrink-0 text-3xl">{card.icon}</span>
            <div>
              <h4 class="mb-1 text-lg">{card.title}</h4>
              <p class="text-sm leading-relaxed text-[#666]">{card.description}</p>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>
