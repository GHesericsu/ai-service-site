<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  let submitted = $state(false);

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const input = form.querySelector('input') as HTMLInputElement;
    submitted = true;
    input.value = '';
    setTimeout(() => {
      submitted = false;
    }, 4000);
  }
</script>

<section id="contact" class="border-t-3 border-dark bg-dark py-20 text-center text-white">
  <div class="mx-auto max-w-7xl px-7">
    <h2 use:reveal class="mb-3.5 text-[clamp(2rem,5vw,3.2rem)] leading-[1.15]">
      Every Day Without AI Is a Day Your<br />Competition Pulls Further Ahead
    </h2>
    <p use:reveal class="mx-auto mb-3 max-w-[650px] text-lg leading-relaxed text-[#ccc]">
      The first call is free. 30 minutes. We'll dissect your business and show you exactly where you're bleeding time and money. No pitch. No pressure. Just clarity on what's possible. If we can't help you, we'll tell you.
    </p>
    <p use:reveal class="mb-7 text-sm text-[#888]">
      The businesses that move first win. Your move.
    </p>

    <form
      use:reveal
      onsubmit={handleSubmit}
      class="mx-auto mb-3.5 flex max-w-[500px] flex-wrap justify-center gap-3"
    >
      <input
        type="email"
        placeholder="your@email.com"
        required
        aria-label="Email address"
        class="min-w-[240px] flex-1 rounded-brutal border-3 border-[#555] bg-[#3a3a3a] px-5 py-4 font-body text-base text-white outline-none transition-colors placeholder:text-[#888] focus:border-primary"
      />
      <button
        type="submit"
        class="whitespace-nowrap rounded-brutal border-3 border-dark px-8 py-4 font-head text-lg font-bold text-white shadow-brutal-md transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_#2C2C2C]"
        class:bg-primary={!submitted}
        class:bg-secondary={submitted}
      >
        {submitted ? "You're in. We'll be in touch within 24 hours." : 'Book My Free Strategy Call'}
      </button>
    </form>

    <div class="mt-4 inline-block animate-[pulse_2s_ease-in-out_infinite] rounded-full border-3 border-[#555] bg-primary px-4 py-1.5 text-xs font-bold">
      Limited spots available for Q1 2026
    </div>

    <p use:reveal class="mt-3.5 text-xs text-[#666]">
      Free 30-minute consultation. We'll show you exactly what AI can do for your business.
    </p>
  </div>
</section>
