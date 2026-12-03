"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Shield, Eye, EyeOff, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { analyzePassword, type PasswordAnalysis } from "@/lib/password-strength"

const getStrengthColor = (strength: string) => {
  switch (strength) {
    case "Very Weak":
      return "bg-red-100 text-red-700 border-red-200"
    case "Weak":
      return "bg-orange-100 text-orange-700 border-orange-200"
    case "Fair":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "Good":
      return "bg-blue-100 text-blue-700 border-blue-200"
    case "Strong":
      return "bg-green-100 text-green-700 border-green-200"
    case "Very Strong":
      return "bg-emerald-100 text-emerald-800 border-emerald-200"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

const getProgressColor = (score: number) => {
  if (score < 30) return "[&>div]:bg-red-500"
  if (score < 50) return "[&>div]:bg-orange-500"
  if (score < 70) return "[&>div]:bg-yellow-500"
  if (score < 85) return "[&>div]:bg-blue-500"
  return "[&>div]:bg-green-500"
}

export default function PasswordStrengthChecker() {
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const analysis: PasswordAnalysis | null = useMemo(() => {
    return analyzePassword(password)
  }, [password])

  const CheckIcon = ({ passed }: { passed: boolean }) =>
    passed ? <CheckCircle className="h-4 w-4 text-green-600" /> : <XCircle className="h-4 w-4 text-red-600" />

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Password Strength Checker</h1>
          <p className="text-xl text-muted-foreground">Test your password strength and get security recommendations</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Password Input
              </CardTitle>
              <CardDescription>Enter your password to analyze its strength</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Your password is not stored or transmitted anywhere
                </p>
              </div>

              {analysis && (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Label>Strength Score</Label>
                      <Badge variant="outline" className={getStrengthColor(analysis.strength)}>{analysis.strength}</Badge>
                    </div>
                    <Progress value={analysis.score} className={`h-3 ${getProgressColor(analysis.score)}`} />
                    <p className="text-xs text-muted-foreground mt-1">{analysis.score}/100 points</p>
                  </div>

                  <div>
                    <Label className="text-sm">Estimated Crack Time</Label>
                    <p className="text-lg font-medium mt-1">{analysis.estimatedCrackTime}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Security Analysis</CardTitle>
              <CardDescription>Detailed breakdown of your password security</CardDescription>
            </CardHeader>
            <CardContent>
              {analysis ? (
                <div className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium mb-3 block">Security Checks</Label>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckIcon passed={analysis.checks.length} />
                        <span>At least 8 characters</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckIcon passed={analysis.checks.lowercase} />
                        <span>Contains lowercase letters</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckIcon passed={analysis.checks.uppercase} />
                        <span>Contains uppercase letters</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckIcon passed={analysis.checks.numbers} />
                        <span>Contains numbers</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckIcon passed={analysis.checks.symbols} />
                        <span>Contains special characters</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckIcon passed={analysis.checks.noCommon} />
                        <span>Not a common password</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium mb-3 block">Suggestions</Label>
                    <div className="space-y-2">
                      {analysis.suggestions.map((suggestion, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{suggestion}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Shield className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Enter a password to see security analysis</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Password Security Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Creating Strong Passwords:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Use at least 12 characters (longer is better)</li>
                  <li>• Mix uppercase, lowercase, numbers, and symbols</li>
                  <li>• Avoid dictionary words and personal information</li>
                  <li>• Use unique passwords for each account</li>
                  <li>• Consider using passphrases with random words</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3">Additional Security:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Enable two-factor authentication (2FA)</li>
                  <li>• Use a reputable password manager</li>
                  <li>• Regularly update important passwords</li>
                  <li>• Never share passwords via email or text</li>
                  <li>• Monitor accounts for suspicious activity</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
