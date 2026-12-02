"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Copy, GitCompare, RotateCcw } from "lucide-react"
import { toast } from "sonner"
import { copyTextToClipboard } from "@/lib/clipboard"

interface DiffChange {
  type: "added" | "removed" | "unchanged"
  text: string
  oldLineNumber: number | null
  newLineNumber: number | null
}

interface DiffResult {
  additions: number
  deletions: number
  changes: DiffChange[]
}

function computeLcsDiff(originalLines: string[], modifiedLines: string[]): DiffChange[] {
  const m = originalLines.length
  const n = modifiedLines.length
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (originalLines[i] === modifiedLines[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1]
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1])
      }
    }
  }

  const changes: DiffChange[] = []
  let i = 0
  let j = 0

  while (i < m && j < n) {
    if (originalLines[i] === modifiedLines[j]) {
      changes.push({
        type: "unchanged",
        text: originalLines[i],
        oldLineNumber: i + 1,
        newLineNumber: j + 1,
      })
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      changes.push({
        type: "removed",
        text: originalLines[i],
        oldLineNumber: i + 1,
        newLineNumber: null,
      })
      i++
    } else {
      changes.push({
        type: "added",
        text: modifiedLines[j],
        oldLineNumber: null,
        newLineNumber: j + 1,
      })
      j++
    }
  }

  while (i < m) {
    changes.push({
      type: "removed",
      text: originalLines[i],
      oldLineNumber: i + 1,
      newLineNumber: null,
    })
    i++
  }

  while (j < n) {
    changes.push({
      type: "added",
      text: modifiedLines[j],
      oldLineNumber: null,
      newLineNumber: j + 1,
    })
    j++
  }

  return changes
}

export default function TextDiffChecker() {
  const [originalText, setOriginalText] = useState("")
  const [modifiedText, setModifiedText] = useState("")
  const [viewMode, setViewMode] = useState<"unified" | "split">("unified")
  const [diffResult, setDiffResult] = useState<DiffResult | null>(null)

  const calculateDiff = () => {
    if (!originalText && !modifiedText) {
      toast.error("Please enter text in at least one field to compare")
      return
    }

    const originalLines = originalText === "" ? [] : originalText.split("\n")
    const modifiedLines = modifiedText === "" ? [] : modifiedText.split("\n")

    const changes = computeLcsDiff(originalLines, modifiedLines)
    const additions = changes.filter((c) => c.type === "added").length
    const deletions = changes.filter((c) => c.type === "removed").length

    setDiffResult({ additions, deletions, changes })
    toast.success("Diff calculated successfully!")
  }

  const copyDiff = async () => {
    if (!diffResult) {
      toast.error("No diff to copy")
      return
    }

    const diffText = diffResult.changes
      .map((change) => {
        const prefix = change.type === "added" ? "+ " : change.type === "removed" ? "- " : "  "
        return `${prefix}${change.text}`
      })
      .join("\n")

    const copied = await copyTextToClipboard(diffText)
    if (copied) {
      toast.success("Diff copied to clipboard!")
    } else {
      toast.error("Failed to copy diff")
    }
  }

  const swapTexts = () => {
    const temp = originalText
    setOriginalText(modifiedText)
    setModifiedText(temp)
    setDiffResult(null)
    toast.success("Texts swapped!")
  }

  const clearAll = () => {
    setOriginalText("")
    setModifiedText("")
    setDiffResult(null)
    toast.success("All content cleared")
  }

  const getLineClass = (type: string) => {
    switch (type) {
      case "added":
        return "bg-green-50 border-l-4 border-green-500 text-green-800"
      case "removed":
        return "bg-red-50 border-l-4 border-red-500 text-red-800"
      default:
        return "bg-gray-50"
    }
  }

  const getLinePrefix = (type: string) => {
    switch (type) {
      case "added":
        return "+ "
      case "removed":
        return "- "
      default:
        return "  "
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Text Diff Checker</h1>
          <p className="text-xl text-muted-foreground">Compare two texts and see the differences line by line</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Original Text</CardTitle>
              <CardDescription>Enter the original version of your text</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Enter original text here..."
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                rows={12}
                className="resize-none font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">Lines: {originalText.split("\n").length}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Modified Text</CardTitle>
              <CardDescription>Enter the modified version of your text</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Enter modified text here..."
                value={modifiedText}
                onChange={(e) => setModifiedText(e.target.value)}
                rows={12}
                className="resize-none font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">Lines: {modifiedText.split("\n").length}</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-2 mt-6">
          <Button type="button" onClick={calculateDiff} className="flex-1">
            <GitCompare className="h-4 w-4 mr-2" />
            Compare Texts
          </Button>
          <Button type="button" onClick={swapTexts} variant="outline">
            <RotateCcw className="h-4 w-4 mr-2" />
            Swap
          </Button>
          <Button type="button" onClick={clearAll} variant="outline">
            Clear All
          </Button>
        </div>

        {diffResult && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitCompare className="h-5 w-5" />
                Diff Results
              </CardTitle>
              <CardDescription>
                Line-by-line LCS comparison showing additions, deletions, and unchanged content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="text-green-700 border-green-300">
                  +{diffResult.additions} additions
                </Badge>
                <Badge variant="outline" className="text-red-700 border-red-300">
                  -{diffResult.deletions} deletions
                </Badge>
                <div className="ml-auto flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={viewMode === "unified" ? "default" : "outline"}
                    onClick={() => setViewMode("unified")}
                  >
                    Unified
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={viewMode === "split" ? "default" : "outline"}
                    onClick={() => setViewMode("split")}
                  >
                    Side-by-Side
                  </Button>
                  <Button type="button" onClick={copyDiff} variant="outline" size="sm" className="bg-transparent">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Diff
                  </Button>
                </div>
              </div>

              {viewMode === "unified" ? (
                <div className="border rounded-lg overflow-hidden">
                  <div className="max-h-96 overflow-y-auto">
                    {diffResult.changes.map((change, index) => (
                      <div key={index} className={`px-4 py-1 font-mono text-sm flex ${getLineClass(change.type)}`}>
                        <span className="inline-block w-8 text-gray-500 text-xs select-none flex-shrink-0">
                          {change.oldLineNumber ?? ""}
                        </span>
                        <span className="inline-block w-8 text-gray-500 text-xs select-none flex-shrink-0">
                          {change.newLineNumber ?? ""}
                        </span>
                        <span className="font-medium mr-2 select-none flex-shrink-0">{getLinePrefix(change.type)}</span>
                        <span className="whitespace-pre-wrap break-all">{change.text === "" ? "\u00A0" : change.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 border rounded-lg overflow-hidden divide-y md:divide-y-0 md:divide-x">
                  <div className="max-h-96 overflow-y-auto">
                    {diffResult.changes
                      .filter((c) => c.type !== "added")
                      .map((change, idx) => (
                        <div
                          key={idx}
                          className={`px-3 py-1 font-mono text-sm flex ${
                            change.type === "removed" ? "bg-red-50 text-red-800" : "bg-gray-50"
                          }`}
                        >
                          <span className="inline-block w-8 text-gray-500 text-xs select-none flex-shrink-0">
                            {change.oldLineNumber}
                          </span>
                          <span className="whitespace-pre-wrap break-all">
                            {change.text === "" ? "\u00A0" : change.text}
                          </span>
                        </div>
                      ))}
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {diffResult.changes
                      .filter((c) => c.type !== "removed")
                      .map((change, idx) => (
                        <div
                          key={idx}
                          className={`px-3 py-1 font-mono text-sm flex ${
                            change.type === "added" ? "bg-green-50 text-green-800" : "bg-gray-50"
                          }`}
                        >
                          <span className="inline-block w-8 text-gray-500 text-xs select-none flex-shrink-0">
                            {change.newLineNumber}
                          </span>
                          <span className="whitespace-pre-wrap break-all">
                            {change.text === "" ? "\u00A0" : change.text}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>How to Use Text Diff Checker</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Understanding the Output:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    • <span className="text-green-700 font-medium">Green lines (+)</span>: Added content
                  </li>
                  <li>
                    • <span className="text-red-700 font-medium">Red lines (-)</span>: Removed content
                  </li>
                  <li>
                    • <span className="text-gray-700 font-medium">Gray lines</span>: Unchanged content
                  </li>
                  <li>• Line numbers help track position in text</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3">Common Use Cases:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Compare document versions</li>
                  <li>• Review code changes</li>
                  <li>• Track content modifications</li>
                  <li>• Identify text differences</li>
                  <li>• Merge conflict resolution</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
