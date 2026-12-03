export interface RobotsUserAgent {
  agent: string
  allow: string[]
  disallow: string[]
}

export function buildRobotsTxt(
  userAgents: RobotsUserAgent[],
  crawlDelay: string,
  sitemap: string
): string {
  let robotsContent = ""
  const parsedDelay = Number.parseFloat(crawlDelay)
  const hasValidDelay =
    crawlDelay.trim() !== "" && !Number.isNaN(parsedDelay) && parsedDelay > 0

  userAgents.forEach((ua) => {
    if (ua.agent.trim()) {
      robotsContent += `User-agent: ${ua.agent.trim()}\n`

      ua.allow.forEach((rule) => {
        if (rule.trim()) {
          robotsContent += `Allow: ${rule.trim()}\n`
        }
      })

      ua.disallow.forEach((rule) => {
        if (rule.trim()) {
          robotsContent += `Disallow: ${rule.trim()}\n`
        }
      })

      if (hasValidDelay) {
        robotsContent += `Crawl-delay: ${parsedDelay}\n`
      }

      robotsContent += "\n"
    }
  })

  if (sitemap.trim()) {
    robotsContent += `Sitemap: ${sitemap.trim()}\n`
  }

  return robotsContent.trim()
}
