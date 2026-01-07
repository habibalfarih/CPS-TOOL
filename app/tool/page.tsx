"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowRight, ArrowLeft, Lightbulb, Edit3, CheckCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

type Problem = {
  id: string
  title: string
  description: string
  category: string
}

const sustainabilityProblems: Problem[] = [
  {
    id: "waste",
    title: "Waste Management",
    description: "Excessive waste generation and inefficient disposal systems leading to environmental pollution",
    category: "Environmental",
  },
  {
    id: "food",
    title: "Food Surplus & Waste",
    description: "Large quantities of edible food being discarded while communities face food insecurity",
    category: "Social",
  },
  {
    id: "material",
    title: "Material Inefficiency",
    description: "Single-use materials and lack of circular economy practices in production",
    category: "Industrial",
  },
  {
    id: "energy",
    title: "Energy Consumption",
    description: "High energy usage and dependence on non-renewable sources in urban infrastructure",
    category: "Infrastructure",
  },
]

export default function ToolPage() {
  const [currentStep, setCurrentStep] = useState<"select" | "define" | "reframe">("select")
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [customProblem, setCustomProblem] = useState("")
  const [reframedProblem, setReframedProblem] = useState("")
  const [answers, setAnswers] = useState({
    who: "",
    what: "",
    why: "",
    impact: "",
  })

  const handleProblemSelect = (problem: Problem) => {
    setSelectedProblem(problem)
    setCustomProblem(problem.description)
  }

  const handleContinue = () => {
    if (currentStep === "select" && (selectedProblem || customProblem)) {
      setCurrentStep("define")
    } else if (currentStep === "define" && Object.values(answers).every((a) => a.trim())) {
      generateReframedProblem()
      setCurrentStep("reframe")
    }
  }

  const generateReframedProblem = () => {
    const reframed = `How might we help ${answers.who} to ${answers.what} so that ${answers.impact}?`
    setReframedProblem(reframed)
  }

  const canContinue = () => {
    if (currentStep === "select") return selectedProblem || customProblem.trim().length > 20
    if (currentStep === "define") return Object.values(answers).every((a) => a.trim().length > 10)
    return false
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between mb-3 sm:mb-2">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="CPS Innovate" width={32} height={32} className="w-8 h-8" />
              <span className="hidden sm:inline text-lg sm:text-xl font-bold text-slate-900">CPS Digital Tool</span>
            </Link>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-slate-600 overflow-x-auto pb-2 sm:pb-0">
            <span
              className={`px-2 sm:px-3 py-1 rounded-full whitespace-nowrap ${currentStep === "select" ? "bg-sky-100 text-sky-700 font-medium" : "bg-slate-100"}`}
            >
              1. Problem
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-2 sm:px-3 py-1 rounded-full whitespace-nowrap ${currentStep === "define" ? "bg-sky-100 text-sky-700 font-medium" : "bg-slate-100"}`}
            >
              2. Define
            </span>
            <span className="text-slate-300">→</span>
            <span
              className={`px-2 sm:px-3 py-1 rounded-full whitespace-nowrap ${currentStep === "reframe" ? "bg-sky-100 text-sky-700 font-medium" : "bg-slate-100"}`}
            >
              3. Reframe
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Step 1: Problem Selection */}
        {currentStep === "select" && (
          <div>
            <div className="mb-8 sm:mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4 text-balance">
                Define Your Challenge
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Start by selecting a sustainability problem or define your own. This will guide your creative
                problem-solving journey.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {sustainabilityProblems.map((problem) => (
                <Card
                  key={problem.id}
                  className={`p-6 cursor-pointer transition-all hover:shadow-lg border-2 ${
                    selectedProblem?.id === problem.id
                      ? "border-sky-500 bg-sky-50/50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => handleProblemSelect(problem)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-900">{problem.title}</h3>
                    {selectedProblem?.id === problem.id && <CheckCircle className="h-6 w-6 text-sky-600" />}
                  </div>
                  <p className="text-sm text-sky-600 font-medium mb-2">{problem.category}</p>
                  <p className="text-slate-600 leading-relaxed">{problem.description}</p>
                </Card>
              ))}
            </div>

            <Card className="p-4 sm:p-6 border-2 border-dashed border-slate-300">
              <Label
                htmlFor="custom-problem"
                className="text-base sm:text-lg font-semibold text-slate-900 mb-2 sm:mb-3 block"
              >
                Or describe your own problem:
              </Label>
              <Textarea
                id="custom-problem"
                value={customProblem}
                onChange={(e) => {
                  setCustomProblem(e.target.value)
                  setSelectedProblem(null)
                }}
                placeholder="Describe the sustainability challenge you want to address..."
                className="min-h-32 text-sm sm:text-base"
              />
            </Card>

            <div className="flex justify-end mt-6 sm:mt-8">
              <Button size="lg" onClick={handleContinue} disabled={!canContinue()} className="w-full sm:w-auto">
                Continue to Define
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Problem Definition with Guided Questions */}
        {currentStep === "define" && (
          <div>
            <div className="mb-8 sm:mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4 text-balance">
                Clarify the Problem
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4 sm:mb-6">
                Answer these critical thinking questions to reframe your problem into an actionable challenge statement.
              </p>
              <Card className="p-3 sm:p-4 bg-sky-50 border-sky-200">
                <p className="text-xs sm:text-sm text-slate-700">
                  <span className="font-semibold">Selected Problem:</span> {customProblem}
                </p>
              </Card>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <Card className="p-6">
                <Label htmlFor="who" className="text-lg font-semibold text-slate-900 mb-3 block">
                  1. Who is affected by this problem?
                </Label>
                <p className="text-sm text-slate-600 mb-3">
                  Identify the stakeholders, communities, or groups impacted by this challenge.
                </p>
                <Textarea
                  id="who"
                  value={answers.who}
                  onChange={(e) => setAnswers({ ...answers, who: e.target.value })}
                  placeholder="e.g., local communities, small businesses, university students..."
                  className="min-h-24"
                />
              </Card>

              <Card className="p-6">
                <Label htmlFor="what" className="text-lg font-semibold text-slate-900 mb-3 block">
                  2. What specific outcome do we want to achieve?
                </Label>
                <p className="text-sm text-slate-600 mb-3">Define the desired action or change you want to create.</p>
                <Textarea
                  id="what"
                  value={answers.what}
                  onChange={(e) => setAnswers({ ...answers, what: e.target.value })}
                  placeholder="e.g., reduce waste, improve accessibility, create awareness..."
                  className="min-h-24"
                />
              </Card>

              <Card className="p-6">
                <Label htmlFor="why" className="text-lg font-semibold text-slate-900 mb-3 block">
                  3. Why is solving this problem important?
                </Label>
                <p className="text-sm text-slate-600 mb-3">Explain the deeper motivation and urgency.</p>
                <Textarea
                  id="why"
                  value={answers.why}
                  onChange={(e) => setAnswers({ ...answers, why: e.target.value })}
                  placeholder="e.g., environmental impact, social equity, economic benefits..."
                  className="min-h-24"
                />
              </Card>

              <Card className="p-6">
                <Label htmlFor="impact" className="text-lg font-semibold text-slate-900 mb-3 block">
                  4. What positive impact will this create?
                </Label>
                <p className="text-sm text-slate-600 mb-3">Describe the measurable benefits and long-term outcomes.</p>
                <Textarea
                  id="impact"
                  value={answers.impact}
                  onChange={(e) => setAnswers({ ...answers, impact: e.target.value })}
                  placeholder="e.g., healthier ecosystems, improved quality of life, sustainable practices..."
                  className="min-h-24"
                />
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 mt-6 sm:mt-8">
              <Button size="lg" variant="outline" onClick={() => setCurrentStep("select")} className="w-full sm:w-auto">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button size="lg" onClick={handleContinue} disabled={!canContinue()} className="w-full sm:w-auto">
                Generate Problem Statement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Reframed Problem Statement */}
        {currentStep === "reframe" && (
          <div>
            <div className="mb-8 sm:mb-12">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-700" />
                </div>
                <div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 text-balance">
                    Problem Defined
                  </h1>
                </div>
              </div>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Your challenge has been reframed into an actionable "How Might We" statement. This will guide your
                ideation process.
              </p>
            </div>

            <Card className="p-6 sm:p-8 bg-gradient-to-br from-sky-50 to-blue-50 border-2 border-sky-200 mb-6 sm:mb-8">
              <Label className="text-xs sm:text-sm font-semibold text-sky-700 uppercase tracking-wide mb-3 sm:mb-4 block">
                Your Challenge Statement
              </Label>
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 leading-relaxed text-balance">
                {reframedProblem}
              </p>
            </Card>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <Card className="p-6">
                <h3 className="font-semibold text-slate-900 mb-3">Target Audience</h3>
                <p className="text-slate-600 leading-relaxed">{answers.who}</p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold text-slate-900 mb-3">Desired Outcome</h3>
                <p className="text-slate-600 leading-relaxed">{answers.what}</p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold text-slate-900 mb-3">Importance</h3>
                <p className="text-slate-600 leading-relaxed">{answers.why}</p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold text-slate-900 mb-3">Expected Impact</h3>
                <p className="text-slate-600 leading-relaxed">{answers.impact}</p>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0">
              <Button size="lg" variant="outline" onClick={() => setCurrentStep("define")} className="w-full sm:w-auto">
                <Edit3 className="mr-2 h-5 w-5" />
                Refine Answers
              </Button>
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/tool/divergent">
                  Begin Ideation
                  <Lightbulb className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
