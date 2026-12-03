import test from "node:test"
import assert from "node:assert/strict"
import { FORBIDDEN_GENERIC_FILLERS, generateTopicalHashtags } from "./hashtag-generator"

test("generateTopicalHashtags for coffee on instagram produces strictly topical tags and zero generic filler", () => {
  const groups = generateTopicalHashtags("coffee", "general", "instagram")
  const allTags = [...groups.highReach, ...groups.mediumNiche, ...groups.lowCompetition]

  assert.ok(groups.highReach.length >= 4)
  assert.ok(groups.mediumNiche.length >= 4)
  assert.ok(groups.lowCompetition.length >= 4)

  assert.ok(allTags.includes("#coffee"))
  assert.ok(allTags.some((t) => t.includes("espresso") || t.includes("latte") || t.includes("barista")))

  for (const tag of allTags) {
    const clean = tag.slice(1)
    assert.equal(FORBIDDEN_GENERIC_FILLERS.has(clean), false, `Forbidden filler tag leaked: ${tag}`)
    for (const suffix of ["tips", "guide", "ideas", "community", "inspiration"]) {
      assert.notEqual(clean, `coffee${suffix}`, `Generic suffix tag leaked: ${tag}`)
    }
  }
})

test("generateTopicalHashtags handles multi-word custom topics cleanly without generic fillers", () => {
  const groups = generateTopicalHashtags("solar panels", "technology", "linkedin")
  const allTags = [...groups.highReach, ...groups.mediumNiche, ...groups.lowCompetition]
  assert.ok(allTags.includes("#solarpanels"))
  assert.ok(allTags.includes("#solar"))
  assert.ok(allTags.includes("#panels"))
  for (const tag of allTags) {
    assert.equal(FORBIDDEN_GENERIC_FILLERS.has(tag.slice(1)), false)
  }
})
