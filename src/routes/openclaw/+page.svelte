<script lang="ts">
  import HeroOpenclaw from '$lib/components/sections/HeroOpenclaw.svelte';
  import JourneySteps from '$lib/components/sections/JourneySteps.svelte';
  import UseCases from '$lib/components/sections/UseCases.svelte';
  import GrowthSection from '$lib/components/sections/GrowthSection.svelte';
  import IntegrationsBanner from '$lib/components/sections/IntegrationsBanner.svelte';
  import Capabilities from '$lib/components/sections/Capabilities.svelte';
  import PricingGrid from '$lib/components/sections/PricingGrid.svelte';
  import Infrastructure from '$lib/components/sections/Infrastructure.svelte';
  import FaqSection from '$lib/components/sections/FaqSection.svelte';
  import FinalCtaOpenclaw from '$lib/components/sections/FinalCtaOpenclaw.svelte';
  import { openclawFaqs } from '$lib/data/openclaw';
</script>

<svelte:head>
  <title>AI Automation Service | AIbox - Double Your Output in 90 Days</title>
  <meta name="description" content="Custom AI automation for businesses doing $20k+/month. We install AI agents, n8n workflows, and OpenClaw systems that double your output in 2-3 months. First consultation is free." />
</svelte:head>

<HeroOpenclaw />
<JourneySteps />
<UseCases />
<GrowthSection />
<IntegrationsBanner />
<Capabilities />
<PricingGrid />
<Infrastructure />
<FaqSection faqs={openclawFaqs} />
<FinalCtaOpenclaw />
