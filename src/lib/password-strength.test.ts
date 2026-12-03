import test from "node:test"
import assert from "node:assert/strict"
import { analyzePassword } from "./password-strength"

test("analyzePassword returns null for empty input", () => {
  assert.equal(analyzePassword(""), null)
})

test("password123 scores Very Weak and <= 15 with instant crack time", () => {
  const res = analyzePassword("password123")
  assert.ok(res)
  assert.equal(res.strength, "Very Weak")
  assert.ok(res.score <= 15)
  assert.equal(res.checks.noCommon, false)
  assert.match(res.estimatedCrackTime, /Instantly/i)
})

test("Tr0ub4dor&3xYz! scores Strong/Very Strong and clamps score to <= 100", () => {
  const res = analyzePassword("Tr0ub4dor&3xYz!")
  assert.ok(res)
  assert.ok(res.score >= 85 && res.score <= 100)
  assert.ok(res.strength === "Strong" || res.strength === "Very Strong")
  assert.equal(res.checks.length, true)
  assert.equal(res.checks.lowercase, true)
  assert.equal(res.checks.uppercase, true)
  assert.equal(res.checks.numbers, true)
  assert.equal(res.checks.symbols, true)
  assert.equal(res.checks.noCommon, true)
  assert.notEqual(res.estimatedCrackTime, "Instantly")
})

test("sequential pattern lowers score even with mixed characters", () => {
  const res = analyzePassword("Abcd1234!xyz")
  assert.ok(res)
  assert.equal(res.checks.noPersonal, false)
  assert.ok(res.score <= 45)
})
