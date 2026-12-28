// Page copy for the Texas regional directory pages (/locations/texas/<region>).
// Only regions with live listings get written copy. Empty regions render a short,
// noindexed holding page built from the framework data alone (no coverage claims).
//
// Local rules mentioned here are limited to ones already researched and sourced on the
// matching RDF city guides; everything else points readers to the city guide or the city.

import type { TexasRegionId } from '@/content/texas-regions'

export interface TexasRegionCopy {
  /** Short line used in meta descriptions and hub cards. */
  summary: string
  /** Intro paragraphs under the H1 section. */
  intro: string[]
  /** Region-specific things to check before booking. */
  localNotes: string[]
}

export const TEXAS_REGION_COPY: Partial<Record<TexasRegionId, TexasRegionCopy>> = {
  TX01: {
    summary: 'Dallas, Collin, Denton and the counties north and east',
    intro: [
      'This region runs from Dallas north to the Red River and east toward Greenville and Terrell. It is one of the two biggest parts of the Texas directory. The largest group of listings is in Dallas and Irving, with more in Frisco, McKinney, Plano and Allen.',
      'North Texas gets a lot of spring hail, so roofing tear-offs make up a big share of residential roll-off jobs here. After a bad storm week, the companies with open containers get booked first. If you know a roof job is coming, call around before you need the bin.',
    ],
    localNotes: [
      'Street placement rules come from each city, not the county. Dallas, Plano and the other suburbs each set their own. The city guides below cover the towns we have written up.',
      'Many companies on this list serve several suburbs from one yard. Ask how far the yard is from your address, because distance can change the delivery fee.',
    ],
  },
  TX02: {
    summary: 'Fort Worth, Arlington and the counties west of the metro',
    intro: [
      'This region covers Tarrant County and the counties west and south of it, from Weatherford and Granbury out to Stephenville and Mineral Wells. Most listings with a known city are in Fort Worth and Arlington, plus Tarrant County suburbs such as Euless, Haslet and Mansfield.',
      'Jobs out here range from suburban remodels to rural land clearing. A company that does mostly driveway drops in Arlington may not want a long haul to a ranch property, so give the address up front.',
    ],
    localNotes: [
      'Street placement rules come from each city. Arlington and Fort Worth have city guides below. Out in unincorporated county land, ask the county, and make sure the driver has firm, level ground.',
      'Ask whether the quote includes the trip to the landfill. Rural addresses can add mileage to the price.',
    ],
  },
  TX03: {
    summary: 'Houston, Harris County and the counties around it',
    intro: [
      'This region covers Harris, Montgomery, Fort Bend, Waller, Liberty, Chambers and Austin counties. It holds the largest group of listings in the Texas directory, from Spring, Katy and Sugar Land to Conroe and Baytown.',
      'Container sizes vary from company to company. Some rent several sizes, and some rent a single size. Compare quotes on the same size, the same number of days and the same included weight.',
    ],
    localNotes: [
      'Several cities east of Houston run their own hauling arrangements. Pasadena routes construction roll-offs to its contracted hauler, and Mont Belvieu rents City roll-offs for construction debris and requires a City permit for private haulers. Check the city guide before you book.',
      'Unincorporated parts of Harris County, such as Crosby, Huffman, Channelview and Highlands, have no city permit for a container on private property. Construction projects in the floodplain may still need a Harris County floodplain permit.',
      'The City of Houston\u2019s own rules are on the Houston guide, including how heavy trash pickup works if you only have a small pile.',
    ],
  },
  TX04: {
    summary: 'Galveston, Brazoria, Matagorda and Wharton counties',
    intro: [
      'This region covers the coast south and east of Houston: Galveston, Brazoria, Matagorda and Wharton counties. It is a small part of the directory so far, with listings in League City, Dickinson, Pearland and Angleton.',
      'Trash and roll-off rules differ from city to city along the coast. Ask your city whether a private container is allowed before you book one.',
    ],
    localNotes: [
      'The Kemah guide covers how one coastal city in this region handles trash and permits.',
      'If a company is based in Houston rather than on the coast, ask whether your address is inside its delivery area before you compare prices.',
    ],
  },
  TX05: {
    summary: 'Austin, Williamson, Hays and the counties around them',
    intro: [
      'This region covers Travis, Williamson, Hays, Bastrop, Caldwell, Burnet, Llano and Blanco counties. Most listings are based in Austin, Round Rock, Georgetown and the I-35 suburbs.',
      'In the hillier western suburbs, driveway slope and tight streets matter as much as container size, so tell the company where the bin needs to sit.',
    ],
    localNotes: [
      'Austin and each suburb set their own rules for containers on the street. The city guides below cover Austin, Round Rock, Cedar Park, Pflugerville, Leander and Lakeway.',
      'Ask about overage charges per ton. A roofing or concrete job can go over the included weight faster than a cleanout.',
    ],
  },
  TX06: {
    summary: 'San Antonio, Bexar County and the Hill Country',
    intro: [
      'This region covers Bexar County and the Hill Country counties around it, including Comal, Guadalupe, Kendall, Kerr and Gillespie. Most listings are based in San Antonio and New Braunfels.',
      'A company based in San Antonio may charge more to reach Kerrville or Fredericksburg. Ask about delivery distance when you compare quotes.',
    ],
    localNotes: [
      'The San Antonio guide covers city rules and common project sizes.',
      'Rocky Hill Country lots can make placement harder. Tell the company about slopes, gates and overhead lines before delivery day.',
    ],
  },
  TX07: {
    summary: 'Waco, Killeen, Temple and Bryan\u2013College Station',
    intro: [
      'This region covers Central Texas between the big metros, from Waco and Killeen to Bryan\u2013College Station. Only two companies are listed here so far, and neither has a confirmed city yet.',
      'With a short list, it is worth also checking companies in the Austin and Dallas regions that serve the I-35 corridor. Ask each one whether your address is inside its delivery area.',
    ],
    localNotes: [
      'The Waco guide covers city rules and common project sizes.',
      'Nearby regions are linked further down the page.',
    ],
  },
  TX12: {
    summary: 'El Paso and the Far West Texas counties',
    intro: [
      'This region covers El Paso County and the Far West Texas counties east of it, out to Alpine and Marfa. Of the 25 companies listed here, 19 are based in El Paso.',
      'Distances in Far West Texas are long. A company in El Paso may not deliver to Hudspeth or Brewster County at all, so confirm the address before you compare prices.',
    ],
    localNotes: [
      'If the container has to sit on the street, ask the City of El Paso whether you need approval, and ask the company whether it handles the request.',
      'Ask whether the quote includes the landfill trip and how many tons are included.',
    ],
  },
}
