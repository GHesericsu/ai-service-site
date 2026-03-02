<script lang="ts">
  import HeroHome from '$lib/components/sections/HeroHome.svelte';
  import PainStrip from '$lib/components/sections/PainStrip.svelte';
  import ServicesGrid from '$lib/components/sections/ServicesGrid.svelte';
  import ResultsStrip from '$lib/components/sections/ResultsStrip.svelte';
  import Differentiator from '$lib/components/sections/Differentiator.svelte';
  import IntegrationsBanner from '$lib/components/sections/IntegrationsBanner.svelte';
  import WhoSection from '$lib/components/sections/WhoSection.svelte';
  import FaqSection from '$lib/components/sections/FaqSection.svelte';
  import FinalCta from '$lib/components/sections/FinalCta.svelte';
  import { homeFaqs } from '$lib/data/homepage';
</script>

<svelte:head>
  <title>AIbox | AI Automation, Education & Custom Solutions for Small Businesses</title>
  <meta name="description" content="We help small businesses increase efficiency, boost revenue, and cut costs with custom AI automation, hands-on AI education, and bespoke AI solutions. If you make $20k+/month, we can double your output in 90 days." />
</svelte:head>

<HeroHome />
<PainStrip />
<ServicesGrid />
<ResultsStrip />
<Differentiator />
<IntegrationsBanner />
<WhoSection />
<FaqSection faqs={homeFaqs} />
<FinalCta />
