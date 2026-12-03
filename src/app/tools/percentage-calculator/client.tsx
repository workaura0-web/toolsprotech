"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calculator, Percent } from "lucide-react"

function computePercentOf(percentStr: string, numberStr: string): string {
  const percent = Number.parseFloat(percentStr)
  const number = Number.parseFloat(numberStr)
  if (Number.isNaN(percent) || Number.isNaN(number)) return ""
  return ((percent / 100) * number).toFixed(2)
}

function computeWhatPercent(partStr: string, wholeStr: string): string {
  const part = Number.parseFloat(partStr)
  const whole = Number.parseFloat(wholeStr)
  if (Number.isNaN(part) || Number.isNaN(whole) || whole === 0) return ""
  return ((part / whole) * 100).toFixed(2)
}

function computePercentChange(originalStr: string, newStr: string): string {
  const original = Number.parseFloat(originalStr)
  const newValue = Number.parseFloat(newStr)
  if (Number.isNaN(original) || Number.isNaN(newValue) || original === 0) return ""
  return (((newValue - original) / original) * 100).toFixed(2)
}

export default function PercentageCalculator() {
  const [calculations, setCalculations] = useState({
    // What is X% of Y?
    percentOf: { percent: "25", number: "200", result: "50.00" },
    // X is what percent of Y?
    whatPercent: { part: "50", whole: "200", result: "25.00" },
    // What is the percentage increase/decrease?
    percentChange: { original: "100", new: "120", result: "20.00" },
  })

  const calculatePercentOf = () => {
    setCalculations((prev) => ({
      ...prev,
      percentOf: {
        ...prev.percentOf,
        result: computePercentOf(prev.percentOf.percent, prev.percentOf.number),
      },
    }))
  }

  const calculateWhatPercent = () => {
    setCalculations((prev) => ({
      ...prev,
      whatPercent: {
        ...prev.whatPercent,
        result: computeWhatPercent(prev.whatPercent.part, prev.whatPercent.whole),
      },
    }))
  }

  const calculatePercentChange = () => {
    setCalculations((prev) => ({
      ...prev,
      percentChange: {
        ...prev.percentChange,
        result: computePercentChange(prev.percentChange.original, prev.percentChange.new),
      },
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Percent className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Percentage Calculator</h1>
          <p className="text-gray-600">Calculate percentages, percentage changes, and more</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* What is X% of Y? */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-lg">What is X% of Y?</CardTitle>
              <CardDescription>Calculate a percentage of a number</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="percent-of-pct">Percentage (%)</Label>
                <Input
                  id="percent-of-pct"
                  type="number"
                  placeholder="25"
                  value={calculations.percentOf.percent}
                  onChange={(e) => {
                    const percent = e.target.value
                    setCalculations((prev) => ({
                      ...prev,
                      percentOf: {
                        ...prev.percentOf,
                        percent,
                        result: computePercentOf(percent, prev.percentOf.number),
                      },
                    }))
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="percent-of-num">Of Number</Label>
                <Input
                  id="percent-of-num"
                  type="number"
                  placeholder="200"
                  value={calculations.percentOf.number}
                  onChange={(e) => {
                    const number = e.target.value
                    setCalculations((prev) => ({
                      ...prev,
                      percentOf: {
                        ...prev.percentOf,
                        number,
                        result: computePercentOf(prev.percentOf.percent, number),
                      },
                    }))
                  }}
                />
              </div>
              <Button type="button" onClick={calculatePercentOf} className="w-full">
                <Calculator className="w-4 h-4 mr-2" />
                Calculate
              </Button>
              {calculations.percentOf.result && (
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-green-600">Result</p>
                  <p className="text-2xl font-bold text-green-800">{calculations.percentOf.result}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* X is what percent of Y? */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-lg">X is what % of Y?</CardTitle>
              <CardDescription>Find what percentage one number is of another</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="what-pct-part">Part (X)</Label>
                <Input
                  id="what-pct-part"
                  type="number"
                  placeholder="50"
                  value={calculations.whatPercent.part}
                  onChange={(e) => {
                    const part = e.target.value
                    setCalculations((prev) => ({
                      ...prev,
                      whatPercent: {
                        ...prev.whatPercent,
                        part,
                        result: computeWhatPercent(part, prev.whatPercent.whole),
                      },
                    }))
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="what-pct-whole">Whole (Y)</Label>
                <Input
                  id="what-pct-whole"
                  type="number"
                  placeholder="200"
                  value={calculations.whatPercent.whole}
                  onChange={(e) => {
                    const whole = e.target.value
                    setCalculations((prev) => ({
                      ...prev,
                      whatPercent: {
                        ...prev.whatPercent,
                        whole,
                        result: computeWhatPercent(prev.whatPercent.part, whole),
                      },
                    }))
                  }}
                />
              </div>
              <Button type="button" onClick={calculateWhatPercent} className="w-full">
                <Calculator className="w-4 h-4 mr-2" />
                Calculate
              </Button>
              {calculations.whatPercent.result && (
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-blue-600">Result</p>
                  <p className="text-2xl font-bold text-blue-800">{calculations.whatPercent.result}%</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Percentage Change */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-lg">Percentage Change</CardTitle>
              <CardDescription>Calculate percentage increase or decrease</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pct-change-orig">Original Value</Label>
                <Input
                  id="pct-change-orig"
                  type="number"
                  placeholder="100"
                  value={calculations.percentChange.original}
                  onChange={(e) => {
                    const original = e.target.value
                    setCalculations((prev) => ({
                      ...prev,
                      percentChange: {
                        ...prev.percentChange,
                        original,
                        result: computePercentChange(original, prev.percentChange.new),
                      },
                    }))
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pct-change-new">New Value</Label>
                <Input
                  id="pct-change-new"
                  type="number"
                  placeholder="120"
                  value={calculations.percentChange.new}
                  onChange={(e) => {
                    const newVal = e.target.value
                    setCalculations((prev) => ({
                      ...prev,
                      percentChange: {
                        ...prev.percentChange,
                        new: newVal,
                        result: computePercentChange(prev.percentChange.original, newVal),
                      },
                    }))
                  }}
                />
              </div>
              <Button type="button" onClick={calculatePercentChange} className="w-full">
                <Calculator className="w-4 h-4 mr-2" />
                Calculate
              </Button>
              {calculations.percentChange.result && (
                <div
                  className={`p-4 rounded-lg text-center ${
                    Number.parseFloat(calculations.percentChange.result) >= 0 ? "bg-green-50" : "bg-red-50"
                  }`}
                >
                  <p
                    className={`text-sm ${
                      Number.parseFloat(calculations.percentChange.result) >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {Number.parseFloat(calculations.percentChange.result) >= 0 ? "Increase" : "Decrease"}
                  </p>
                  <p
                    className={`text-2xl font-bold ${
                      Number.parseFloat(calculations.percentChange.result) >= 0 ? "text-green-800" : "text-red-800"
                    }`}
                  >
                    {Math.abs(Number.parseFloat(calculations.percentChange.result))}%
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
