export interface HashtagGroups {
  highReach: string[]
  mediumNiche: string[]
  lowCompetition: string[]
}

export const FORBIDDEN_GENERIC_FILLERS = new Set([
  "tips",
  "guide",
  "howto",
  "community",
  "reels",
  "explorepage",
  "inspiration",
  "creators",
  "dailyroutine",
  "learning",
  "spotlight",
  "ideas",
  "igcommunity",
  "tiktoktips",
  "learnoontiktok",
  "learntiktok",
])

interface TopicCluster {
  keywords: string[]
  highReach: string[]
  mediumNiche: string[]
  lowCompetition: string[]
}

const curatedTopicClusters: TopicCluster[] = [
  {
    keywords: ["coffee", "espresso", "latte", "barista", "caffeine", "cafe", "roast", "cappuccino", "matcha"],
    highReach: ["coffee", "coffeelovers", "coffeetime", "cafe", "espresso"],
    mediumNiche: ["specialtycoffee", "latteart", "pourover", "coffeeculture", "coffeeroasters"],
    lowCompetition: ["singleorigincoffee", "morningespresso", "coffeebrewing", "baristadaily", "artisanroast"],
  },
  {
    keywords: ["seo", "search", "ranking", "backlink", "keyword", "serp", "google"],
    highReach: ["seo", "digitalmarketing", "searchmarketing", "contentmarketing", "websites"],
    mediumNiche: ["technicalseo", "onpageseo", "keywordresearch", "organictraffic", "linkbuilding"],
    lowCompetition: ["seoaudit", "serpanalysis", "crawlability", "schemamarkup", "corewebvitals"],
  },
  {
    keywords: ["fitness", "workout", "gym", "running", "cardio", "strength", "yoga", "training"],
    highReach: ["fitness", "workout", "healthyliving", "strengthtraining", "running"],
    mediumNiche: ["mobilitytraining", "homeworkout", "functionaltraining", "endurance", "hypertrophy"],
    lowCompetition: ["morningrunclub", "kettlebellworkout", "athleticconditioning", "recoveryday", "formcheck"],
  },
  {
    keywords: ["food", "recipe", "cooking", "baking", "kitchen", "dinner", "meal", "chef"],
    highReach: ["foodie", "homecooking", "recipes", "baking", "comfortfood"],
    mediumNiche: ["mealprep", "scratchcooking", "weeknightdinner", "artisanbread", "plantbasedfood"],
    lowCompetition: ["seasonalrecipes", "pastrylife", "sourdoughstarter", "castironcooking", "kitchennotes"],
  },
  {
    keywords: ["travel", "trip", "vacation", "hotel", "flight", "backpacking", "city"],
    highReach: ["travel", "wanderlust", "adventure", "roadtrip", "solotravel"],
    mediumNiche: ["sustainabletravel", "citybreak", "mountainview", "coastaldrive", "culturaltravel"],
    lowCompetition: ["slowtravel", "offthebeatenpath", "localitinerary", "traintravel", "weekendwanderer"],
  },
  {
    keywords: ["tech", "software", "coding", "programming", "developer", "webdev", "ai", "javascript", "react"],
    highReach: ["technology", "coding", "webdev", "softwareengineering", "ai"],
    mediumNiche: ["fullstackdev", "typescript", "frontenddev", "devtools", "cloudarchitecture"],
    lowCompetition: ["cleancode", "apidesign", "webperformance", "systemdesign", "shipinpublic"],
  },
  {
    keywords: ["fashion", "style", "outfit", "ootd", "clothing", "streetwear"],
    highReach: ["fashion", "ootd", "streetstyle", "menswear", "womensfashion"],
    mediumNiche: ["capsulewardrobe", "sustainablefashion", "tailoredstyle", "vintagefashion", "minimalstyle"],
    lowCompetition: ["slowfashionstyle", "neutraloutfits", "monochromestyle", "everydaywardrobe", "denimstyle"],
  },
  {
    keywords: ["photo", "photography", "camera", "portrait", "lens", "lightroom"],
    highReach: ["photography", "portraitphotography", "streetphotography", "cameragear", "photooftheday"],
    mediumNiche: ["visualstorytelling", "naturallight", "filmphotography", "analogcamera", "landscapephotography"],
    lowCompetition: ["35mmfilm", "goldenhourlight", "candidportrait", "manualfocus", "monochromephotography"],
  },
  {
    keywords: ["music", "song", "guitar", "piano", "audio", "producer", "beat"],
    highReach: ["music", "newmusic", "musicians", "indiemusic", "songwriter"],
    mediumNiche: ["musicproducer", "audioproduction", "liveperformance", "homestudio", "acousticcover"],
    lowCompetition: ["analogsynthesizer", "mixingengineer", "instrumentalmusic", "indiesongwriter", "studionotes"],
  },
  {
    keywords: ["business", "startup", "entrepreneur", "brand", "ecommerce", "sales", "marketing"],
    highReach: ["entrepreneur", "startup", "smallbusiness", "marketing", "branding"],
    mediumNiche: ["growthstrategy", "b2bmarketing", "ecommercebusiness", "productlaunch", "brandidentity"],
    lowCompetition: ["bootstrapped", "founderjourney", "customerretention", "pricingstrategy", "operations"],
  },
]

const categoryHashtags: Record<string, { high: string[]; medium: string[]; low: string[] }> = {
  general: {
    high: ["lifestyle", "productivity", "design", "creativity", "culture"],
    medium: ["craftsmanship", "everydayessentials", "modernliving", "studio", "minimalism"],
    low: ["behindthescenes", "workinprogress", "smalldetails", "passionproject", "originalwork"],
  },
  business: {
    high: ["entrepreneur", "startup", "smallbusiness", "marketing", "branding"],
    medium: ["growthstrategy", "leadership", "digitalmarketing", "networking", "ecommerce"],
    low: ["bootstrapped", "brandbuilding", "founderlife", "productstrategy", "operations"],
  },
  lifestyle: {
    high: ["lifestyle", "mindfulness", "wellness", "selfcare", "simpleliving"],
    medium: ["habitbuilding", "morningritual", "worklifebalance", "personalgrowth", "slowliving"],
    low: ["mindfulmoments", "intentionalliving", "quietmornings", "sundayreset", "homeambiance"],
  },
  food: {
    high: ["foodie", "homecooking", "recipes", "baking", "comfortfood"],
    medium: ["mealprep", "healthyrecipes", "scratchcooking", "foodphotography", "dessert"],
    low: ["kitchennotes", "seasonalmenu", "weekendbaking", "chefathome", "pastrylife"],
  },
  travel: {
    high: ["travel", "wanderlust", "solotravel", "adventure", "roadtrip"],
    medium: ["citywalk", "sustainabletravel", "hiddengems", "scenicview", "culturaltravel"],
    low: ["slowtravel", "localspots", "packlight", "passportready", "weekendescape"],
  },
  fitness: {
    high: ["fitness", "workout", "strengthtraining", "healthyliving", "running"],
    medium: ["cardio", "mobility", "homeworkout", "wellness", "athletictraining"],
    low: ["activewear", "trackworkout", "morningmiles", "postworkout", "traininglog"],
  },
  technology: {
    high: ["technology", "softwareengineering", "webdev", "ai", "coding"],
    medium: ["devtools", "cybersecurity", "automation", "productdesign", "cloudcomputing"],
    low: ["opensource", "frontenddev", "systemdesign", "codequality", "techstack"],
  },
  fashion: {
    high: ["fashion", "ootd", "streetstyle", "menswear", "womensfashion"],
    medium: ["capsulewardrobe", "sustainablefashion", "accessories", "styling", "vintagefashion"],
    low: ["slowfashion", "tailoredfit", "monochromelook", "everydaystyle", "wardrobebasics"],
  },
  photography: {
    high: ["photography", "streetphotography", "portraitphotography", "cameragear", "photooftheday"],
    medium: ["visualstorytelling", "lightroom", "composition", "filmphotography", "naturallight"],
    low: ["35mmphotography", "goldenhourshot", "manualmode", "candidframe", "colorgrading"],
  },
  music: {
    high: ["music", "indiemusic", "musicproducer", "songwriter", "newmusic"],
    medium: ["audioproduction", "liveperformance", "studio", "playlist", "musicians"],
    low: ["homerecording", "acousticsession", "beatsmith", "synthesizer", "vocalbooth"],
  },
}

function isForbiddenTag(rawSlug: string, baseKeyword: string): boolean {
  const clean = rawSlug.toLowerCase().replace(/[^a-z0-9]/g, "")
  if (!clean || FORBIDDEN_GENERIC_FILLERS.has(clean)) return true
  const bannedSuffixes = ["tips", "guide", "ideas", "community", "inspiration"]
  for (const suffix of bannedSuffixes) {
    if (clean === `${baseKeyword}${suffix}`) return true
  }
  return false
}

export function generateTopicalHashtags(
  keyword: string,
  category: string,
  _platform: string
): HashtagGroups {
  const cleanWords = keyword
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  const baseKeyword = cleanWords.join("")
  if (!baseKeyword) {
    return { highReach: [], mediumNiche: [], lowCompetition: [] }
  }

  const matchedCluster = curatedTopicClusters.find((cluster) =>
    cluster.keywords.some(
      (kw) => baseKeyword.includes(kw) || cleanWords.includes(kw)
    )
  )

  const catPool =
    categoryHashtags[category] || categoryHashtags.general

  const wordTags = cleanWords.length > 1 ? cleanWords : []

  const highReachRaw = matchedCluster
    ? [baseKeyword, ...wordTags, ...matchedCluster.highReach]
    : [baseKeyword, ...wordTags, ...catPool.high.slice(0, 4)]

  const mediumNicheRaw = matchedCluster
    ? [
        `${baseKeyword}lovers`,
        `${baseKeyword}culture`,
        ...matchedCluster.mediumNiche,
        ...(category !== "general" ? catPool.medium.slice(0, 2) : []),
      ]
    : [
        `${baseKeyword}lovers`,
        `${baseKeyword}life`,
        `${baseKeyword}craft`,
        `${baseKeyword}studio`,
        ...catPool.medium.slice(0, 3),
      ]

  const lowCompetitionRaw = matchedCluster
    ? [
        `${baseKeyword}daily`,
        `${baseKeyword}club`,
        ...matchedCluster.lowCompetition,
        ...(category !== "general" ? catPool.low.slice(0, 2) : []),
      ]
    : [
        `${baseKeyword}daily`,
        `${baseKeyword}club`,
        `${baseKeyword}notes`,
        `${baseKeyword}world`,
        ...catPool.low.slice(0, 3),
      ]

  const seen = new Set<string>()
  const toUniqueTags = (list: string[]) =>
    list
      .map((item) => item.toLowerCase().replace(/[^a-z0-9]/g, ""))
      .filter((clean) => {
        if (!clean || isForbiddenTag(clean, baseKeyword)) return false
        const tag = `#${clean}`
        if (seen.has(tag)) return false
        seen.add(tag)
        return true
      })
      .map((clean) => `#${clean}`)

  return {
    highReach: toUniqueTags(highReachRaw),
    mediumNiche: toUniqueTags(mediumNicheRaw),
    lowCompetition: toUniqueTags(lowCompetitionRaw),
  }
}
