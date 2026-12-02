"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, Hash, Shuffle, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { copyTextToClipboard } from "@/lib/clipboard"

const platformConfig: Record<
  string,
  { label: string; recommendedCount: string; guidance: string; tags: string[] }
> = {
  instagram: {
    label: "Instagram",
    recommendedCount: "3–5 hashtags",
    guidance: "Instagram recommends 3–5 highly relevant hashtags per post rather than stuffing 20–30 generic tags.",
    tags: ["reels", "explorepage", "igcommunity"],
  },
  tiktok: {
    label: "TikTok",
    recommendedCount: "3–5 hashtags",
    guidance: "Pair 1–2 broad discoverability hashtags with 2–3 niche community hashtags.",
    tags: ["fyp", "tiktoktips", "learnonTikTok".toLowerCase()],
  },
  linkedin: {
    label: "LinkedIn",
    recommendedCount: "3–5 hashtags",
    guidance: "Use 3–5 industry-specific professional hashtags placed cleanly at the end of your update.",
    tags: ["careers", "industryinsights", "professionalgrowth"],
  },
  x: {
    label: "X (Twitter)",
    recommendedCount: "1–2 hashtags",
    guidance: "Keep posts focused with 1–2 concise hashtags to maximize engagement and readability.",
    tags: ["thread", "insights"],
  },
  youtube: {
    label: "YouTube",
    recommendedCount: "3–5 hashtags",
    guidance: "Add 3–5 descriptive hashtags to your video description to improve topic discovery.",
    tags: ["youtube", "shorts", "tutorial"],
  },
}

const hashtagDatabase = {
  general: ["community", "tips", "guide", "howto", "inspiration", "creators", "dailyroutine", "learning", "spotlight", "ideas"],
  business: [
    "entrepreneur",
    "startup",
    "smallbusiness",
    "marketing",
    "growthstrategy",
    "leadership",
    "branding",
    "productivity",
    "networking",
    "digitalmarketing",
  ],
  lifestyle: [
    "lifestyle",
    "mindfulness",
    "wellness",
    "selfcare",
    "habitbuilding",
    "morningroutine",
    "simpleliving",
    "motivation",
    "worklifebalance",
    "personalgrowth",
  ],
  food: ["foodie", "homecooking", "recipes", "mealprep", "kitchennotes", "chefmode", "comfortfood", "baking", "healthyrecipes", "foodlovers"],
  travel: [
    "travel",
    "travelguide",
    "wanderlust",
    "solotravel",
    "adventure",
    "roadtrip",
    "hiddenGems".toLowerCase(),
    "cityguide",
    "sustainabletravel",
    "traveltips",
  ],
  fitness: [
    "fitness",
    "workout",
    "strengthtraining",
    "healthyliving",
    "cardio",
    "mobility",
    "fitnesstips",
    "homeworkout",
    "running",
    "wellness",
  ],
  technology: [
    "technology",
    "softwareengineering",
    "webdev",
    "ai",
    "coding",
    "devtools",
    "cybersecurity",
    "automation",
    "productdesign",
    "techcommunity",
  ],
  fashion: ["fashion", "styleguide", "ootd", "streetstyle", "capsulewardrobe", "menswear", "womensfashion", "sustainablefashion", "accessories", "styling"],
  photography: [
    "photography",
    "streetphotography",
    "portraitphotography",
    "cameragear",
    "editing",
    "visualstorytelling",
    "lightroom",
    "composition",
    "photooftheday",
    "creative",
  ],
  music: ["music", "indiemusic", "musicproducer", "songwriter", "liveperformance", "audioproduction", "studio", "newmusic", "playlist", "musicians"],
}

interface HashtagGroups {
  highReach: string[]
  mediumNiche: string[]
  lowCompetition: string[]
}

export default function HashtagGenerator() {
  const [keyword, setKeyword] = useState("")
  const [category, setCategory] = useState("general")
  const [platform, setPlatform] = useState("instagram")
  const [generatedHashtags, setGeneratedHashtags] = useState<string[]>([])
  const [groups, setGroups] = useState<HashtagGroups | null>(null)
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([])

  const generateHashtags = () => {
    if (!keyword.trim()) {
      toast.error("Please enter a keyword")
      return
    }

    const cleanWords = keyword
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)

    const baseKeyword = cleanWords.join("")
    if (!baseKeyword) {
      toast.error("Please enter letters or numbers in your keyword")
      return
    }

    const categoryHashtags =
      hashtagDatabase[category as keyof typeof hashtagDatabase] || hashtagDatabase.general
    const activePlatform = platformConfig[platform] || platformConfig.instagram

    const highReachRaw = [
      baseKeyword,
      ...categoryHashtags.slice(0, 4),
      ...activePlatform.tags.slice(0, 2),
    ]

    const mediumNicheRaw = [
      `${baseKeyword}tips`,
      `${baseKeyword}guide`,
      `${baseKeyword}ideas`,
      ...categoryHashtags.slice(4, 8),
    ]

    const lowCompetitionRaw = [
      `${baseKeyword}community`,
      `${baseKeyword}lovers`,
      `${baseKeyword}daily`,
      `${baseKeyword}inspiration`,
      `${baseKeyword}club`,
      ...categoryHashtags.slice(8, 10),
    ]

    const seen = new Set<string>()
    const toUniqueTags = (list: string[]) =>
      list
        .map((t) => `#${t.replace(/[^a-z0-9]/g, "")}`)
        .filter((tag) => {
          if (tag.length <= 1 || seen.has(tag)) return false
          seen.add(tag)
          return true
        })

    const highReach = toUniqueTags(highReachRaw)
    const mediumNiche = toUniqueTags(mediumNicheRaw)
    const lowCompetition = toUniqueTags(lowCompetitionRaw)

    setGroups({ highReach, mediumNiche, lowCompetition })
    setGeneratedHashtags([...highReach, ...mediumNiche, ...lowCompetition])
    toast.success("Hashtags generated successfully!")
  }

  const toggleHashtag = (hashtag: string) => {
    if (selectedHashtags.includes(hashtag)) {
      setSelectedHashtags(selectedHashtags.filter((h) => h !== hashtag))
    } else {
      setSelectedHashtags([...selectedHashtags, hashtag])
    }
  }

  const copySelected = async () => {
    if (selectedHashtags.length === 0) {
      toast.error("Please select some hashtags first")
      return
    }
    const copied = await copyTextToClipboard(selectedHashtags.join(" "))
    if (copied) {
      toast.success(`${selectedHashtags.length} hashtags copied to clipboard!`)
    } else {
      toast.error("Failed to copy hashtags")
    }
  }

  const copyAll = async () => {
    if (generatedHashtags.length === 0) {
      toast.error("No hashtags to copy")
      return
    }
    const copied = await copyTextToClipboard(generatedHashtags.join(" "))
    if (copied) {
      toast.success("All hashtags copied to clipboard!")
    } else {
      toast.error("Failed to copy hashtags")
    }
  }

  const clearSelected = () => {
    setSelectedHashtags([])
    toast.success("Selection cleared")
  }

  const shuffleHashtags = () => {
    const shuffled = [...generatedHashtags].sort(() => Math.random() - 0.5)
    setGeneratedHashtags(shuffled)
    toast.success("Hashtags shuffled!")
  }

  const activePlatformInfo = platformConfig[platform] || platformConfig.instagram

  const renderBadge = (hashtag: string, index: number) => (
    <Badge
      key={`${hashtag}-${index}`}
      variant={selectedHashtags.includes(hashtag) ? "default" : "secondary"}
      className="cursor-pointer hover:opacity-80 transition-opacity"
      onClick={() => toggleHashtag(hashtag)}
    >
      {hashtag}
    </Badge>
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Hashtag Generator</h1>
          <p className="text-xl text-muted-foreground">Generate relevant hashtags grouped by reach for your social media posts</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5" />
                Generate Hashtags
              </CardTitle>
              <CardDescription>Enter a keyword, platform, and category</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="keyword">Keyword</Label>
                <Input
                  id="keyword"
                  placeholder="e.g., coffee, travel, fitness"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="platform">Platform</Label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger id="platform">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(platformConfig).map(([key, cfg]) => (
                      <SelectItem key={key} value={key}>
                        {cfg.label} ({cfg.recommendedCount})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                    <SelectItem value="lifestyle">Lifestyle</SelectItem>
                    <SelectItem value="food">Food & Cooking</SelectItem>
                    <SelectItem value="travel">Travel</SelectItem>
                    <SelectItem value="fitness">Fitness & Health</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="fashion">Fashion & Style</SelectItem>
                    <SelectItem value="photography">Photography</SelectItem>
                    <SelectItem value="music">Music</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600 border">
                <strong className="text-slate-800">{activePlatformInfo.label} target:</strong>{" "}
                {activePlatformInfo.recommendedCount}. {activePlatformInfo.guidance}
              </div>

              <Button type="button" onClick={generateHashtags} className="w-full">
                Generate Hashtags
              </Button>

              {selectedHashtags.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm">Selected ({selectedHashtags.length})</Label>
                    <Button type="button" onClick={clearSelected} variant="ghost" size="sm" aria-label="Clear selected hashtags">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" onClick={copySelected} variant="outline" className="flex-1 bg-transparent">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Selected
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Generated Hashtags</CardTitle>
              <CardDescription>Click hashtags to pick {activePlatformInfo.recommendedCount} for {activePlatformInfo.label}, then copy</CardDescription>
            </CardHeader>
            <CardContent>
              {groups && generatedHashtags.length > 0 ? (
                <div className="space-y-5">
                  <div className="flex gap-2">
                    <Button type="button" onClick={copyAll} variant="outline" size="sm">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy All
                    </Button>
                    <Button type="button" onClick={shuffleHashtags} variant="outline" size="sm">
                      <Shuffle className="h-4 w-4 mr-2" />
                      Shuffle
                    </Button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                        High Reach (Broad Discovery)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {groups.highReach.map(renderBadge)}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                        Medium / Niche (Topic Focus)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {groups.mediumNiche.map(renderBadge)}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                        Low Competition / Community
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {groups.lowCompetition.map(renderBadge)}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Hash className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Enter a keyword and generate hashtags</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Hashtag Best Practices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Platform Sizing Tips:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Instagram: Use 3–5 focused hashtags per post</li>
                  <li>• TikTok &amp; YouTube: Stick to 3–5 topic-accurate tags</li>
                  <li>• LinkedIn: Keep to 3–5 professional industry tags</li>
                  <li>• X (Twitter): Use 1–2 concise tags per post</li>
                  <li>• Mix high-reach and community tags strategically</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3">General Guidelines:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Keep hashtags relevant to content</li>
                  <li>• Avoid banned or flagged hashtags</li>
                  <li>• Match wording to what your audience searches</li>
                  <li>• Monitor hashtag performance over time</li>
                  <li>• Update hashtag strategy regularly</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
