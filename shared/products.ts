export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  fullDescription: string;
  detailedDescription: string;
  origin: string;
  roastLevel: string;
  tastingNotes: string[];
  brewingTips: string;
  story: string;
  processingMethod: string;
  altitude: string;
  harvest: string;
  varietals: string[];
  intensity: number;
  acidity: number;
  body: number;
  sweetness: number;
}

export const products: Product[] = [
  {
    id: "kozmo",
    name: "Kozmo",
    description: "Ground coffee, medium roast",

    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/8d781fae94f3b64f2db1bb068c9e292cfc82b38b?width=1633",
    fullDescription:
      "Embark on a cosmic journey with Kozmo, our signature medium roast that delivers an otherworldly coffee experience. Carefully sourced from the misty highlands of Colombia, each bean is roasted to perfection to unlock its celestial potential.",
    detailedDescription:
      "Kozmo is more than just coffee; it's a passport to the cosmos in every cup. Grown at 1,700-1,900 meters above sea level in the renowned Huila region of Colombia, these beans benefit from the perfect combination of volcanic soil, consistent rainfall, and cool mountain temperatures. The coffee trees, primarily Caturra and Castillo varietals, are shade-grown under a canopy of native trees, creating a complex ecosystem that imparts unique characteristics to each bean. Our master roasters carefully develop this coffee using a medium roast profile that brings out the natural sweetness while preserving the bright acidity and complex flavor compounds. The result is a perfectly balanced cup with layers of flavor that unfold with each sip, revealing notes of dark chocolate that melt into caramel sweetness, followed by a bright orange zest finish and subtle hazelnut undertones. The body is full and satisfying, with a smooth, velvety mouthfeel that lingers long after the last sip. This coffee represents the pinnacle of Colombian coffee craftsmanship, combining traditional growing methods with modern processing techniques to create a truly stellar experience.",
    origin: "Colombian Highlands - Huila Region",
    roastLevel: "Medium",
    tastingNotes: [
      "Dark Chocolate",
      "Caramel",
      "Orange Zest",
      "Hazelnut",
      "Brown Sugar",
      "Vanilla",
    ],
    brewingTips:
      "Best brewed with a French press or pour-over method. Use 1:15 coffee-to-water ratio. Water temperature: 195-205°F. Brewing time: 4-6 minutes. For espresso: Use 1:2 ratio, 25-30 second extraction. Grind size: Medium for pour-over, fine for espresso.",
    story:
      "Named after the vast cosmos above, Kozmo represents our quest to reach for the stars in coffee excellence. This blend was discovered during our founder's journey through Colombian coffee farms, where the altitude and climate create beans that are truly out of this world. The story begins in 2018 when our founder, Maria Santos, was exploring the remote mountains of Huila. She met Don Carlos, a third-generation coffee farmer who had been experimenting with extended fermentation processes inspired by his grandfather's traditional methods. The result was a coffee so exceptional that it reminded Maria of stargazing - complex, beautiful, and infinite in its depth.",
    processingMethod: "Washed with 48-hour fermentation",
    altitude: "1,700-1,900m",
    harvest: "October - February",
    varietals: ["Caturra", "Castillo"],
    intensity: 7,
    acidity: 6,
    body: 8,
    sweetness: 8,
  },
  {
    id: "lunar",
    name: "Lunar",
    description: "Ground coffee, light roast",

    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/ab568001d8aa81bd3a0d11f72e7d0204c626968f?width=1633",
    fullDescription:
      "Experience the gentle glow of Lunar, our premium light roast that captures the serene essence of moonlit coffee plantations. Sourced from Ethiopian highlands where coffee was first discovered, this blend offers a delicate yet complex flavor profile.",
    detailedDescription:
      "Lunar represents the ethereal beauty of Ethiopian coffee at its finest. Sourced exclusively from small-holder farms in the Yirgacheffe region, this single-origin coffee is cultivated at altitudes between 1,900-2,300 meters above sea level, where the thin air and intense sunlight create optimal conditions for developing complex flavor compounds. The heirloom varietals, many of which are unnamed and indigenous to specific micro-regions, have been growing wild for centuries before being carefully cultivated by local farmers. Our light roasting approach preserves the delicate flavor characteristics that make Ethiopian coffee legendary - bright, wine-like acidity balanced by floral aromatics and natural fruit sweetness. The processing method involves careful hand-picking of only the ripest cherries, followed by a natural sun-drying process on raised beds for 15-21 days. This meticulous attention to detail results in a cup that's both complex and elegant, with layers of flavor that dance on the palate. The initial sip reveals bright citrus notes reminiscent of bergamot and lemon zest, followed by delicate floral notes of jasmine and lavender. As the coffee cools, honey sweetness emerges, complemented by subtle green tea undertones and a whisper of stone fruit. The finish is clean and bright, leaving a pleasant aftertaste that invites another sip.",
    origin: "Ethiopian Highlands - Yirgacheffe Region",
    roastLevel: "Light",
    tastingNotes: [
      "Bright Citrus",
      "Floral Notes",
      "Honey Sweetness",
      "Green Tea",
      "Bergamot",
      "Stone Fruit",
    ],
    brewingTips:
      "Perfect for pour-over, V60, or Chemex brewing. Use 1:16 coffee-to-water ratio. Water temperature: 185-195°F. Brewing time: 3-4 minutes for optimal extraction. Grind size: Medium-fine. For best results, use a gooseneck kettle and bloom for 30 seconds before continuing the pour.",
    story:
      "Lunar was inspired by the ancient Ethiopian legend of Kaldi, the goat herder who discovered coffee. Like the moon's gentle influence on the tides, this coffee provides a smooth, enlightening experience that awakens your senses without overwhelming them. The story of Lunar begins in the birthplace of coffee itself, in the ancient kingdom of Kaffa. Our direct-trade partnership with the Yirgacheffe Coffee Farmers Cooperative Union ensures that the farmers receive fair compensation for their exceptional work. Each bag of Lunar supports sustainable farming practices and helps preserve the genetic diversity of Ethiopia's wild coffee forests.",
    processingMethod: "Natural sun-dried",
    altitude: "1,900-2,300m",
    harvest: "November - January",
    varietals: ["Ethiopian Heirloom"],
    intensity: 4,
    acidity: 9,
    body: 5,
    sweetness: 7,
  },
  {
    id: "the-one",
    name: "The One",
    description: "Ground coffee, medium roast",

    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/a95cd525d61b733c2f2ee0d7e1d342b1a118407c?width=1633",
    fullDescription:
      "Meet 'The One' - the coffee blend that started it all and remains our most beloved creation. This perfectly balanced medium roast combines beans from multiple origins to create a harmonious cup that satisfies every coffee lover's desires.",
    detailedDescription:
      "The One represents the culmination of our roasting expertise and blending artistry. This masterful blend combines the best characteristics of Brazilian Santos and Guatemalan Antigua beans, creating a symphony of flavors that exemplifies what great coffee should be. The Brazilian component, sourced from the Cerrado region at 1,100-1,300 meters elevation, provides the foundation with its rich body, low acidity, and natural sweetness. These beans, primarily Bourbon and Catuai varietals, are pulped natural processed, which enhances their inherent chocolatey characteristics. The Guatemalan Antigua beans, grown in volcanic soil at 1,500-1,700 meters, add complexity and brightness to the blend. These strictly hard bean (SHB) grade coffees undergo a fully washed process that highlights their spicy undertones and creates a perfectly balanced acidity. Our roasting process involves a careful medium roast that develops the beans to just past first crack, allowing the Maillard reactions to create rich chocolate and caramel notes while preserving the origin characteristics. The result is a coffee that's immediately familiar yet endlessly satisfying - the perfect balance of comfort and sophistication. Each sip reveals layers of milk chocolate that evolve into vanilla sweetness, supported by toasted nut undertones and finished with a hint of warm spice. The body is medium-full with a smooth, creamy texture that coats the palate without being overwhelming.",
    origin: "Brazilian & Guatemalan Blend",
    roastLevel: "Medium",
    tastingNotes: [
      "Milk Chocolate",
      "Vanilla",
      "Roasted Nuts",
      "Subtle Spice",
      "Caramel",
      "Toffee",
    ],
    brewingTips:
      "Versatile brewing options - excellent with drip coffee makers, espresso machines, or cold brew. Use 1:15 ratio for hot brewing, 1:8 for cold brew. Water temperature: 195-205°F. Grind size: Medium for drip, fine for espresso, coarse for cold brew.",
    story:
      "This is the coffee that defined our roastery. After countless experiments and taste tests, 'The One' emerged as the perfect everyday coffee - approachable yet sophisticated, familiar yet exciting. It's the coffee we'd choose if we could only have one for the rest of our lives. The creation story began in our founder's kitchen in 2015, where over 200 different blend combinations were tested. The breakthrough came when we discovered that a 60/40 ratio of Brazilian to Guatemalan beans created the perfect harmony we were seeking.",
    processingMethod: "Blend of Pulped Natural & Washed",
    altitude: "1,100-1,700m",
    harvest: "Year-round blend availability",
    varietals: ["Bourbon", "Catuai", "Caturra"],
    intensity: 6,
    acidity: 5,
    body: 7,
    sweetness: 8,
  },
  {
    id: "artem",
    name: "Artem",
    description: "Ground coffee, light roast",

    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/df6040172890a6e85aa4631e81260c6e7af8170a?width=1633",
    fullDescription:
      "Artem embodies the artistry of coffee craftsmanship. This light roast showcases the pure, unadulterated flavors of single-origin Kenyan beans, processed using traditional methods that have been passed down through generations of coffee farmers.",
    detailedDescription:
      "Artem is a celebration of Kenya's coffee excellence, sourced exclusively from the renowned Nyeri County where some of the world's most exceptional coffees are grown. Cultivated at elevations between 1,700-2,000 meters on the fertile slopes of Mount Kenya, these AA grade beans represent the pinnacle of Kenyan coffee quality. The volcanic red soil, rich in phosphoric acid, combined with the equatorial location and high altitude, creates ideal conditions for developing the complex flavor compounds that make Kenyan coffee legendary. Our beans come from small-holder farmers who are members of local cooperatives, ensuring fair compensation and sustainable farming practices. The SL28 and SL34 varietals, developed specifically for Kenyan conditions, produce beans with exceptional cup quality and distinctive wine-like characteristics. The fully washed processing method involves a double fermentation process that enhances the coffee's brightness and clarity. After hand-picking, the cherries undergo pulping, fermentation for 12-24 hours, washing, and then sun-drying on raised beds for 10-14 days. Our light roast profile is carefully calibrated to preserve the coffee's natural acidity and complex flavor compounds while developing just enough sweetness to balance the brightness. The result is an extraordinary cup that showcases the terroir of Kenya in all its glory - intense black currant notes that immediately capture attention, followed by wine-like acidity that's both bold and refined, tropical fruit complexity that adds layers of interest, and a remarkably clean finish that leaves you craving the next sip.",
    origin: "Kenyan AA - Nyeri County",
    roastLevel: "Light",
    tastingNotes: [
      "Black Currant",
      "Wine-like Acidity",
      "Tropical Fruits",
      "Clean Finish",
      "Red Wine",
      "Grapefruit",
    ],
    brewingTips:
      "Ideal for manual brewing methods like V60 or Kalita Wave. Use 1:17 coffee-to-water ratio. Water temperature: 190-200°F. Slow, circular pouring technique recommended. Bloom for 45 seconds, then continue with steady pours. Total brew time: 4-5 minutes.",
    story:
      "Named after the Greek goddess Artemis, protector of nature, Artem celebrates the natural beauty of coffee in its purest form. These beans are grown at 1,800 meters above sea level in Kenya's Nyeri region, where volcanic soil and perfect climate conditions create exceptional coffee. Our partnership with the Tekangu Coffee Farmers Cooperative Society began in 2019, and we've worked closely with them to improve processing techniques and ensure fair prices. The farmers, many of whom are women, take immense pride in their craft, hand-picking only the ripest cherries and maintaining traditional fermentation methods that enhance the coffee's distinctive character.",
    processingMethod: "Fully washed with double fermentation",
    altitude: "1,700-2,000m",
    harvest: "October - December",
    varietals: ["SL28", "SL34"],
    intensity: 6,
    acidity: 10,
    body: 6,
    sweetness: 6,
  },
  {
    id: "naiss",
    name: "Naiss",
    description: "Ground coffee, medium roast",

    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/724a97d947df52f9f9e0e6751f93e6609194ef90?width=1633",
    fullDescription:
      "Naiss represents the rebirth of classic coffee traditions with modern roasting techniques. This medium roast brings together the best of both worlds - time-honored flavor profiles with contemporary precision to create a truly memorable coffee experience.",
    detailedDescription:
      "Naiss embodies the renaissance of Honduran coffee, sourced from the prestigious Marcala region where altitude, climate, and traditional farming methods converge to create extraordinary beans. Grown at elevations between 1,350-1,500 meters in the departments of La Paz and Intibucá, these strictly high grown (SHG) beans benefit from the region's unique microclimate characterized by consistent rainfall, cool nights, and warm days. The farms we partner with are primarily family-owned operations that have been cultivating coffee for three to four generations, passing down traditional knowledge while embracing sustainable practices. Our beans come from a careful selection of Bourbon, Catuai, and Pacas varietals, each contributing unique characteristics to the final cup. The honey processing method used for Naiss creates a perfect bridge between washed and natural coffees - the cherries are pulped to remove the skin but dried with the mucilage intact, resulting in enhanced sweetness and body while maintaining clarity of flavor. Our medium roast profile is meticulously developed to highlight the coffee's natural balance, reaching an optimal temperature that caramelizes the sugars while preserving the origin's distinctive characteristics. The roasting process involves a careful temperature progression that ensures even development, creating a cup with remarkable depth and complexity. Brown sugar sweetness immediately greets the palate, followed by rich cocoa notes that provide warmth and comfort. The mid-palate reveals bright red apple acidity that adds vibrancy without overwhelming the smooth body, while subtle cinnamon spice notes emerge in the finish, creating a warming sensation that lingers pleasantly.",
    origin: "Honduran Single Origin - Marcala Region",
    roastLevel: "Medium",
    tastingNotes: [
      "Brown Sugar",
      "Cocoa",
      "Red Apple",
      "Cinnamon",
      "Honey",
      "Almond",
    ],
    brewingTips:
      "Excellent for espresso or traditional drip brewing. Use 1:15 ratio for drip, 1:2 for espresso. Water temperature: 200-205°F. Extraction time: 25-30 seconds for espresso. For drip brewing, use medium grind and 4-6 minute brew time.",
    story:
      "Naiss emerged from our desire to honor traditional coffee culture while embracing innovation. Sourced from family-owned farms in Honduras' Marcala region, these beans represent generations of coffee farming expertise combined with our modern roasting philosophy. The name 'Naiss' comes from the French word 'naissance,' meaning birth or beginning, symbolizing the renaissance of Honduran coffee quality. Our direct relationship with the Marcala Coffee Producers Association ensures that farmers receive premium prices for their exceptional work, supporting community development and sustainable farming practices.",
    processingMethod: "Honey processed",
    altitude: "1,350-1,500m",
    harvest: "December - March",
    varietals: ["Bourbon", "Catuai", "Pacas"],
    intensity: 7,
    acidity: 6,
    body: 8,
    sweetness: 9,
  },
  {
    id: "krishna",
    name: "Krishna",
    description: "Ground coffee, medium roast",

    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/3cd981d3c93585ba1c34c889496d593e1141c7ce?width=1635",
    fullDescription:
      "Krishna brings wisdom and depth to your coffee ritual. This medium roast blend combines beans from the mystical coffee regions of India, where monsoon winds and ancient growing practices create beans with unparalleled character and complexity.",
    detailedDescription:
      "Krishna represents one of the most unique and historically significant coffee processing methods in the world - the legendary Monsoon Malabar process that originated in colonial India. Sourced from the Western Ghats of Karnataka and Kerala, at elevations between 1,000-1,600 meters, these beans undergo a transformation that's both ancient and extraordinary. The process begins with carefully selected Arabica beans, primarily Kent and S795 varietals that were developed specifically for Indian growing conditions. During the monsoon season (June to September), the green beans are stored in special warehouses where they're exposed to the humid monsoon winds for 12-16 weeks. This exposure causes the beans to swell, lose acidity, and develop their characteristic pale golden color and distinctive flavor profile. The monsoon processing was accidentally discovered in the 16th century when coffee shipped from India to Europe would arrive transformed by the long sea voyage and humid conditions. Today, this process is carefully controlled and monitored to ensure consistency and quality. Our medium roast brings out the full character of these unique beans while preserving their distinctive monsoon characteristics. The result is a coffee unlike any other - deeply earthy with rich, complex undertones that speak to centuries of tradition. The cup begins with pronounced earthy notes that ground you in the present moment, followed by waves of dark chocolate that provide richness and depth. Exotic cardamom spice notes dance on the mid-palate, a nod to India's spice heritage, while a distinctive smoky finish creates a satisfying conclusion that lingers long after the last sip. The body is full and syrupy, with low acidity that makes this coffee incredibly smooth and approachable.",
    origin: "Indian Monsoon Malabar - Western Ghats",
    roastLevel: "Medium",
    tastingNotes: [
      "Earthy Undertones",
      "Dark Chocolate",
      "Cardamom",
      "Smoky Finish",
      "Leather",
      "Tobacco",
    ],
    brewingTips:
      "Perfect for French press or Turkish coffee preparation. Use 1:14 coffee-to-water ratio. Water temperature: 195-205°F. Allow 4-5 minutes steeping time for full flavor development. Also excellent for cold brew - use 1:8 ratio and steep for 12-24 hours.",
    story:
      "Named after the Hindu deity associated with wisdom and protection, Krishna coffee embodies the spiritual connection between farmer, roaster, and coffee lover. The unique monsoon processing method, where beans are exposed to monsoon winds, creates a distinctive flavor that has been cherished for centuries. Our partnership with cooperatives in the Chikmagalur and Coorg regions supports traditional farming communities while preserving this ancient processing technique. The farmers we work with view coffee cultivation as a spiritual practice, tending to their plants with the same devotion they bring to their daily prayers.",
    processingMethod: "Monsoon Malabar (16-week exposure)",
    altitude: "1,000-1,600m",
    harvest: "November - February",
    varietals: ["Kent", "S795"],
    intensity: 8,
    acidity: 3,
    body: 9,
    sweetness: 5,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getAllProducts(): Product[] {
  return products;
}
