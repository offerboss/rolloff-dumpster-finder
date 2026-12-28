import type { MetadataRoute } from 'next'
import { TEXAS_REGIONS, isTexasRegionPublished, texasRegionHref } from '@/content/texas-regions'
import { SITEMAP_LASTMOD } from '@/content/sitemap-lastmod'

const ORIGIN = 'https://www.rolloffdumpsterfinder.com'

// <lastmod> comes from content/sitemap-lastmod.ts (last real content change, from git
// history via lib/generate-sitemap-lastmod.mjs). Pages without a known date get none.
function withLastmod(entry: MetadataRoute.Sitemap[number]): MetadataRoute.Sitemap[number] {
  const path = entry.url.slice(ORIGIN.length) || '/'
  const date = SITEMAP_LASTMOD[path]
  return date ? { ...entry, lastModified: date } : entry
}

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: 'https://www.rolloffdumpsterfinder.com',
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/services',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/for-rental-companies',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/get-quote',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/privacy-policy',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/terms-of-service',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/what-does-a-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/denver-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/colorado-springs-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/what-can-you-put-in-a-roll-off-dumpster',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/roofing-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/fort-collins-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/boulder-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/grand-junction-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/steamboat-springs-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/how-to-choose-a-dumpster-rental-company',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/how-to-choose-the-right-dumpster-size',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/colorado',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/arizona',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/phoenix-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/scottsdale-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/chandler-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/mesa-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/tempe-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/glendale-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/tucson-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/commercial-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/providers',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/providers/colorado',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/providers/arizona',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/cheap-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/salt-lake-city-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/utah',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/texas',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // Texas regional pages: only regions with live listings (empty regions are noindex).
    ...TEXAS_REGIONS.filter((r) => isTexasRegionPublished(r.id)).map((r) => ({
      url: `https://www.rolloffdumpsterfinder.com${texasRegionHref(r)}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/dallas-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/houston-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/baytown-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/mont-belvieu-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/pasadena-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/la-porte-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/crosby-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/dayton-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/huffman-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/winnie-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/anahuac-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/deer-park-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/seabrook-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/kemah-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/channelview-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/highlands-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/austin-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/san-antonio-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/fort-worth-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/plano-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/providers/utah',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/providers/texas',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/providers/oklahoma',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/providers/wyoming',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/provo-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/ogden-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/sandy-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lehi-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/west-valley-city-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/do-you-need-a-permit-for-a-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/dumpster-trailer-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/trash-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/wyoming',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/cheyenne-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/casper-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/gillette-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/laramie-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/rock-springs-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/sheridan-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/oklahoma',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/oklahoma-city-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/tulsa-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/norman-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/broken-arrow-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/edmond-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lawton-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/same-day-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/renting-a-construction-dumpster',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/20-yard-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/10-yard-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/30-yard-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/5-things-to-ask-before-booking',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/what-can-and-cannot-go-in-a-dumpster',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/residential-vs-commercial-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/how-long-can-you-keep-a-rental-dumpster',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/jackson-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/evanston-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/green-river-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/riverton-wy-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/junk-removal-vs-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/estate-cleanout-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/home-cleanout-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/40-yard-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/arlington-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/irving-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/frisco-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/mckinney-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/garland-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/demolition-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/denton-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/grand-prairie-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/carrollton-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/richardson-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/allen-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/concrete-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/garage-cleanout-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/bathroom-remodel-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/pueblo-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/st-george-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/flagstaff-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/prescott-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/waco-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/yard-waste-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/kitchen-remodel-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/aurora-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lakewood-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/arvada-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/colorado/denver-metro',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/westminster-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/thornton-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/centennial-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/littleton-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/commerce-city-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/wheat-ridge-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/greenwood-village-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/englewood-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/broomfield-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/flooring-removal-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/greeley-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/windsor-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/evans-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/johnstown-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/fort-morgan-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/gunnison-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/crested-butte-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/mt-crested-butte-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lake-city-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/almont-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/duncan-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/chickasha-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/altus-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/anadarko-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/elgin-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/20-yard-dumpster-rental-denver',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/denver-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/colorado-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/oklahoma-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/texas-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/east-houston-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/20-yard-dumpster-rental-houston',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/residential-dumpster-rental-east-houston',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/20-yard-dumpster-rental-colorado',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/gilbert-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/moore-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/loveland-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/longmont-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/west-jordan-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/arizona-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/utah-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/parker-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/draper-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/south-jordan-ut-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/peoria-az-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/owasso-ok-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/highlands-ranch-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/castle-rock-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lone-tree-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/golden-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/northglenn-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/brighton-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/denver-dumpster-permit',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/10-yard-dumpster-rental-denver',
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/castle-pines-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/edgewater-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/federal-heights-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/sheridan-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/cherry-hills-village-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/douglas-county-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/south-denver-roofing-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/louisville-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lafayette-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/superior-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/erie-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/firestone-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/boulder-county-dumpster-permits',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/boulder-county-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/frederick-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/dacono-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/platteville-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/milliken-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/berthoud-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/northern-colorado-dumpster-permits',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/northern-colorado-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/timnath-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/severance-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/wellington-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/eaton-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/ault-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/fort-collins-greeley-area-dumpster-permits',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/fort-collins-greeley-area-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/fort-lupton-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/hudson-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/keenesburg-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/gilcrest-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lasalle-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/southern-weld-county-dumpster-permits',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/southern-weld-county-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/mead-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/kersey-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lochbuie-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/pierce-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/nunn-co-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/weld-county-towns-dumpster-permits',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/weld-county-towns-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/round-rock-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/cedar-park-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/pflugerville-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/leander-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/locations/lakeway-tx-dumpster-rental',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/austin-area-dumpster-permits',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://www.rolloffdumpsterfinder.com/resources/austin-area-dumpster-rental-cost',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
  return entries.map(withLastmod)
}
