export type PasswordStrengthLabel =
  | "Very Weak"
  | "Weak"
  | "Fair"
  | "Good"
  | "Strong"
  | "Very Strong"

export interface PasswordAnalysis {
  score: number
  strength: PasswordStrengthLabel
  checks: {
    length: boolean
    lowercase: boolean
    uppercase: boolean
    numbers: boolean
    symbols: boolean
    noCommon: boolean
    noPersonal: boolean
  }
  suggestions: string[]
  estimatedCrackTime: string
}

const commonPasswords = [
  "password",
  "password1",
  "password123",
  "p@ssw0rd",
  "passw0rd",
  "123456",
  "1234567",
  "12345678",
  "123456789",
  "1234567890",
  "123123",
  "111111",
  "000000",
  "qwerty",
  "qwerty123",
  "qwertyuiop",
  "abc123",
  "abc12345",
  "admin",
  "admin123",
  "letmein",
  "letmein123",
  "welcome",
  "welcome123",
  "monkey",
  "dragon",
  "iloveyou",
  "sunshine",
  "princess",
  "football",
  "baseball",
  "superman",
  "trustno1",
]

export function hasWeakSequenceOrRepeat(pwd: string): boolean {
  const hasRepeated = /(.)\1{3,}/.test(pwd)
  const hasSequence = /(?:0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwerty|asdf|zxcv)/i.test(pwd)
  return hasRepeated || hasSequence
}

export function isCommonPasswordVariant(pwd: string): boolean {
  const lower = pwd.toLowerCase()
  if (commonPasswords.includes(lower)) return true
  return commonPasswords.some(
    (word) =>
      word.length >= 5 &&
      lower.startsWith(word) &&
      /^(?:\d{1,4}[!@#$%^&*]?|[!@#$%^&*]\d{1,4})$/.test(lower.slice(word.length))
  )
}

export function isWordWithShortDigits(pwd: string): boolean {
  return /^[a-z]{2,12}\d{1,2}[!@#$%^&*]?$/i.test(pwd)
}

export function getStrengthLabel(score: number): PasswordStrengthLabel {
  if (score < 20) return "Very Weak"
  if (score < 40) return "Weak"
  if (score < 60) return "Fair"
  if (score < 80) return "Good"
  if (score < 95) return "Strong"
  return "Very Strong"
}

export function generateSuggestions(
  checks: PasswordAnalysis["checks"],
  pwd: string,
  hasWeakPattern: boolean
): string[] {
  const suggestions: string[] = []

  if (!checks.noCommon) {
    suggestions.push(
      "This matches a widely breached common password and can be cracked instantly — choose something completely unique"
    )
  }
  if (hasWeakPattern) {
    suggestions.push("Avoid keyboard walks, number sequences (like 1234), or repeated characters")
  }
  if (!checks.length) suggestions.push("Use at least 8 characters (12+ recommended)")
  if (!checks.lowercase) suggestions.push("Add lowercase letters (a-z)")
  if (!checks.uppercase) suggestions.push("Add uppercase letters (A-Z)")
  if (!checks.numbers) suggestions.push("Include numbers (0-9)")
  if (!checks.symbols) suggestions.push("Add special characters (!@#$%^&*)")

  if (pwd.length < 12) suggestions.push("Consider using 12+ characters for better security")
  if (suggestions.length === 0) suggestions.push("Excellent! Your password meets all security criteria")

  return suggestions
}

export function calculateCrackTime(pwd: string, noCommon: boolean, hasWeakPattern: boolean): string {
  if (!noCommon) return "Instantly (common breached password)"

  const length = pwd.length
  const hasLower = /[a-z]/.test(pwd)
  const hasUpper = /[A-Z]/.test(pwd)
  const hasNumbers = /\d/.test(pwd)
  const hasSymbols = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pwd)

  let charset = 0
  if (hasLower) charset += 26
  if (hasUpper) charset += 26
  if (hasNumbers) charset += 10
  if (hasSymbols) charset += 32

  if (charset === 0 || length === 0) return "Instantly"

  const effectiveLength = hasWeakPattern ? Math.max(1, Math.floor(length * 0.5)) : length
  const combinations = Math.pow(charset, effectiveLength)
  const guessesPerSecond = 1_000_000_000 // 1 billion guesses per second

  const seconds = combinations / (2 * guessesPerSecond)

  if (seconds < 1) return "Instantly"
  if (seconds < 60) return "Less than a minute"
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`
  if (seconds < 31536000000) return `${Math.round(seconds / 31536000)} years`
  return "Centuries"
}

export function analyzePassword(password: string): PasswordAnalysis | null {
  if (!password) return null

  const pwd = password
  const isCommon = isCommonPasswordVariant(pwd)
  const hasWeakPattern = hasWeakSequenceOrRepeat(pwd)
  const wordWithDigits = isWordWithShortDigits(pwd)

  const checks = {
    length: pwd.length >= 8,
    lowercase: /[a-z]/.test(pwd),
    uppercase: /[A-Z]/.test(pwd),
    numbers: /\d/.test(pwd),
    symbols: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(pwd),
    noCommon: !isCommon,
    noPersonal: !hasWeakPattern,
  }

  const charClassCount = [
    checks.lowercase,
    checks.uppercase,
    checks.numbers,
    checks.symbols,
  ].filter(Boolean).length

  let score = 0
  if (checks.length) score += 20
  if (checks.lowercase) score += 10
  if (checks.uppercase) score += 10
  if (checks.numbers) score += 15
  if (checks.symbols) score += 20
  if (checks.noCommon) score += 15
  if (checks.noPersonal) score += 10

  if (pwd.length >= 12) score += 10
  if (pwd.length >= 16) score += 10

  if (!checks.noCommon) {
    score = Math.min(15, score)
  } else if (wordWithDigits) {
    score = Math.min(20, score)
  } else if (hasWeakPattern) {
    score = Math.min(35, Math.max(0, score - 30))
  }

  // Short passwords (< 8 chars) cannot exceed 20/100; very short (< 6 chars) single-type are Very Weak
  if (pwd.length < 8) {
    score = Math.min(20, score)
    if (pwd.length < 6 && charClassCount <= 1) {
      score = Math.min(15, score)
    }
  }

  // "Fair" requires at least 8 characters with a mix of character types
  if (pwd.length >= 8 && charClassCount < 2) {
    score = Math.min(35, score)
  }

  // "Strong" requires at least 12 characters with upper, lower, number, and symbol
  if (pwd.length < 12 || charClassCount < 4) {
    score = Math.min(79, score)
  }

  score = Math.max(0, Math.min(100, score))

  return {
    score,
    strength: getStrengthLabel(score),
    checks,
    suggestions: generateSuggestions(checks, pwd, hasWeakPattern),
    estimatedCrackTime: calculateCrackTime(pwd, checks.noCommon, hasWeakPattern),
  }
}
