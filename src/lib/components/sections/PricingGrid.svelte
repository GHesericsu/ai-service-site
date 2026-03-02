<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { pricingTiers, pricingLabels, pricingTypes } from '$lib/data/openclaw';
  import { getStripe } from '$lib/stores/stripe';

  const accentColors = {
    primary: { accent: 'bg-primary', cta: 'bg-primary', bullet: 'text-primary' },
    secondary: { accent: 'bg-secondary', cta: 'bg-secondary', bullet: 'text-secondary' },
    purple: { accent: 'bg-purple', cta: 'bg-purple', bullet: 'text-purple' }
  };

  async function buyNow(priceId: string) {
    const stripe = await getStripe();
    if (!stripe) return;

    const { error } = await stripe.redirectToCheckout({
      lineItems: [{ price: priceId, quantity: 1 }],
      mode: priceId.includes('growth') ? 'subscription' : 'payment',
      successUrl: `${window.location.origin}/success`,
      cancelUrl: `${window.location.origin}/openclaw`
    });

    if (error) {
      console.error(error.message);
    }
  }
</script>

<section id="pricing" class="border-b-3 border-dark py-16">
  <div class="mx-auto max-w-7xl px-7">
    <span class="mb-4 inline-block rounded-full border-3 border-dark bg-accent px-5 py-2 text-sm font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#2C2C2C]">
      Simple Pricing
    </span>
    <h2 use:reveal class="mb-4 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1]">
      Invest in the System. Watch It Pay for Itself.
    </h2>

    <div use:reveal class="mb-10 max-w-[700px] text-base leading-relaxed text-[#555]">
      <p>The ROI math is simple: if your AI saves you 15 hours a week at $50/hour, that's $3,000/month in recovered time. Most clients see ROI within the first 30 days. Here's how you get started:</p>
    </div>

    <div class="grid grid-cols-1 gap-7 lg:grid-cols-3">
      {#each pricingTiers as tier, i}
        {@const colors = accentColors[tier.accentColor]}
        <div
          use:reveal={{ delay: (i + 1) * 0.1 }}
          class="relative overflow-hidden rounded-brutal border-3 border-dark bg-white p-8 shadow-brutal-lg transition-all duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0_#2C2C2C]"
        >
          <div class="absolute left-0 right-0 top-0 h-2 {colors.accent}"></div>

          <span class="mb-2 block font-head text-4xl font-bold text-primary">{pricingLabels[i]}</span>
          <span class="mb-4 inline-block rounded-full border-2 border-dark bg-accent px-3 py-0.5 text-xs font-bold uppercase">
            {pricingTypes[i]}
          </span>

          <h3 class="mb-3 text-xl text-dark">{tier.title}</h3>

          <ul class="mb-5 list-none space-y-1.5">
            {#each tier.features as feature}
              <li class="relative pl-7 text-sm leading-relaxed text-[#555]">
                <span class="absolute left-0 font-bold {colors.bullet}">{'->'}</span>
                {feature}
              </li>
            {/each}
          </ul>

          {#if tier.popular}
            <p class="mb-2 text-xs font-bold text-primary">One-time payment for 2 full months. Not a subscription.</p>
          {/if}

          <p class="mb-4 text-sm leading-relaxed text-[#666]">{tier.description}</p>

          <button
            onclick={() => tier.priceId && buyNow(tier.priceId)}
            class="w-full rounded-brutal border-3 border-dark px-7 py-3.5 text-center font-head text-base font-bold text-white shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2C2C2C] {colors.cta}"
          >
            {tier.ctaText}
          </button>
        </div>
      {/each}
    </div>
  </div>
</section>
