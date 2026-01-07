"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Filter, Trophy, Target, Leaf, Zap, CheckCircle2, Info } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

type ScoredIdea = {
  id: string
  text: string
  feasibility: number
  sustainability: number
  innovation: number
  totalScore: number
  evaluated: boolean
}

const sampleIdeas: ScoredIdea[] = [
  {
    id: "1",
    text: "Create a community composting network using smart bins that notify when full",
    feasibility: 0,
    sustainability: 0,
    innovation: 0,
    totalScore: 0,
    evaluated: false,
  },
  {
    id: "2",
    text: "Develop a mobile app that connects food surplus from restaurants with local charities",
    feasibility: 0,
    sustainability: 0,
    innovation: 0,
    totalScore: 0,
    evaluated: false,
  },
  {
    id: "3",
    text: "Design modular furniture made from recycled ocean plastic",
    feasibility: 0,
    sustainability: 0,
    innovation: 0,
    totalScore: 0,
    evaluated: false,
  },
  {
    id: "4",
    text: "Implement a peer-to-peer energy sharing platform for solar panel owners",
    feasibility: 0,
    sustainability: 0,
    innovation: 0,
    totalScore: 0,
    evaluated: false,
  },
  {
    id: "5",
    text: "Create educational workshops teaching circular economy principles to businesses",
    feasibility: 0,
    sustainability: 0,
    innovation: 0,
    totalScore: 0,
    evaluated: false,
  },
]

export default function ConvergentThinkingPage() {
  const [ideas, setIdeas] = useState<ScoredIdea[]>(sampleIdeas)
  const [currentIdeaIndex, setCurrentIdeaIndex] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const currentIdea = ideas[currentIdeaIndex]

  const updateScore = (criterion: "feasibility" | "sustainability" | "innovation", value: number[]) => {
    const updatedIdeas = [...ideas]
    updatedIdeas[currentIdeaIndex] = {
      ...updatedIdeas[currentIdeaIndex],
      [criterion]: value[0],
    }
    setIdeas(updatedIdeas)
  }

  const completeEvaluation = () => {
    const updatedIdeas = [...ideas]
    const totalScore = currentIdea.feasibility + currentIdea.sustainability + currentIdea.innovation
    updatedIdeas[currentIdeaIndex] = {
      ...updatedIdeas[currentIdeaIndex],
      totalScore,
      evaluated: true,
    }
    setIdeas(updatedIdeas)

    if (currentIdeaIndex < ideas.length - 1) {
      setCurrentIdeaIndex(currentIdeaIndex + 1)
    } else {
      setShowResults(true)
    }
  }

  const canContinue = currentIdea.feasibility > 0 && currentIdea.sustainability > 0 && currentIdea.innovation > 0

  const sortedIdeas = [...ideas].sort((a, b) => b.totalScore - a.totalScore)
  const topIdea = sortedIdeas[0]
  const evaluatedCount = ideas.filter((i) => i.evaluated).length

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <Link href="/" className="flex items-center gap-2">
                <Image src="/logo.png" alt="CPS Innovate" width={32} height={32} className="w-8 h-8" />
                <span className="hidden sm:inline text-lg sm:text-xl font-bold text-slate-900">CPS Digital Tool</span>
              </Link>
              <Badge variant="secondary" className="text-xs sm:text-sm">
                <Trophy className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                Evaluation Complete
              </Badge>
            </div>
          </div>
        </header>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div>
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-700" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 text-balance">
                  Evaluation Results
                </h1>
              </div>
            </div>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 sm:mb-12">
              Based on feasibility, sustainability impact, and innovation level, here are your ideas ranked from highest
              to lowest score.
            </p>
          </div>

          <div>
            <Card className="p-6 sm:p-8 bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-300 mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-700" />
                </div>
                <div className="flex-1 w-full">
                  <Badge className="mb-3 bg-emerald-700 text-xs sm:text-sm">Top Ranked Idea</Badge>
                  <p className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed mb-4">{topIdea.text}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    <div className="bg-white/60 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Target className="h-4 w-4 text-blue-600" />
                        <p className="text-sm font-semibold text-slate-700">Feasibility</p>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{topIdea.feasibility}/10</p>
                    </div>
                    <div className="bg-white/60 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Leaf className="h-4 w-4 text-green-600" />
                        <p className="text-sm font-semibold text-slate-700">Sustainability</p>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{topIdea.sustainability}/10</p>
                    </div>
                    <div className="bg-white/60 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Zap className="h-4 w-4 text-amber-600" />
                        <p className="text-sm font-semibold text-slate-700">Innovation</p>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{topIdea.innovation}/10</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-emerald-200">
                    <p className="text-sm text-slate-600">
                      <span className="font-semibold">Total Score:</span>{" "}
                      <span className="text-xl sm:text-2xl font-bold text-emerald-700">{topIdea.totalScore}/30</span>
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-4 mb-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Complete Rankings</h2>
            {sortedIdeas.map((idea, index) => (
              <div
                key={idea.id}
                className={`p-6 sm:p-8 bg-gradient-to-br from-white to-slate-50 border-2 border-slate-300 mb-4 sm:mb-6 ${
                  index === 0 ? "ring-2 ring-emerald-300" : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div
                    className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center flex-shrink-0 text-xl font-bold ${
                      index === 0
                        ? "bg-emerald-100 text-emerald-700"
                        : index === 1
                          ? "bg-sky-100 text-sky-700"
                          : index === 2
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    #{index + 1}
                  </div>
                  <div className="flex-1 w-full">
                    <p className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed mb-3">{idea.text}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-4">
                      <div className="text-center">
                        <p className="text-xs sm:text-sm text-slate-600 mb-1">Feasibility</p>
                        <p className="text-lg sm:text-xl font-bold text-blue-600">{idea.feasibility}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs sm:text-sm text-slate-600 mb-1">Sustainability</p>
                        <p className="text-lg sm:text-xl font-bold text-green-600">{idea.sustainability}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs sm:text-sm text-slate-600 mb-1">Innovation</p>
                        <p className="text-lg sm:text-xl font-bold text-amber-600">{idea.innovation}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs sm:text-sm text-slate-600 mb-1">Total</p>
                        <p className="text-lg sm:text-xl font-bold text-slate-900">{idea.totalScore}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Card className="p-6 bg-sky-50 border-sky-200 mb-8">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-sky-700 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Why This Idea Was Selected</h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  The top-ranked idea achieved the highest combined score across all three evaluation criteria. It
                  demonstrates strong feasibility for implementation, significant sustainability impact aligned with SDG
                  9, and a notable level of innovation that differentiates it from conventional solutions.
                </p>
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button size="lg" asChild className="w-full sm:w-auto">
              <Link href="/tool/implementation">
                Develop Implementation Plan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="CPS Innovate" width={32} height={32} className="w-8 h-8" />
              <span className="hidden sm:inline text-lg sm:text-xl font-bold text-slate-900">CPS Digital Tool</span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <Badge variant="secondary" className="text-xs sm:text-sm">
                <Filter className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                Convergent Thinking
              </Badge>
              <span className="text-xs sm:text-sm text-slate-600">
                {evaluatedCount}/{ideas.length} evaluated
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-balance">Evaluate Your Ideas</h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
            Score each idea across three critical dimensions. Be honest and strategic in your assessment.
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-slate-700">Progress</p>
            <p className="text-sm sm:text-base text-slate-600">
              Idea {currentIdeaIndex + 1} of {ideas.length}
            </p>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500"
              style={{ width: `${((currentIdeaIndex + 1) / ideas.length) * 100}%` }}
            />
          </div>
        </div>

        <Card className="p-8 mb-8 bg-gradient-to-br from-white to-slate-50">
          <div className="mb-8">
            <Badge variant="outline" className="mb-4">
              Idea {currentIdeaIndex + 1}
            </Badge>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900 leading-relaxed">{currentIdea.text}</p>
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Target className="h-5 w-5 text-blue-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">Feasibility</h3>
                    <span className="text-2xl sm:text-3xl font-bold text-blue-600">{currentIdea.feasibility}/10</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600">
                    How realistic is this idea to implement with available resources, technology, and timeframe?
                  </p>
                </div>
              </div>
              <Slider
                value={[currentIdea.feasibility]}
                onValueChange={(value) => updateScore("feasibility", value)}
                max={10}
                step={1}
                className="mb-2"
              />
              <div className="flex justify-between text-xs sm:text-sm text-slate-500">
                <span>Not Feasible</span>
                <span>Highly Feasible</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Leaf className="h-5 w-5 text-green-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">Sustainability Impact</h3>
                    <span className="text-2xl sm:text-3xl font-bold text-green-600">
                      {currentIdea.sustainability}/10
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600">
                    What level of positive environmental and social impact will this create?
                  </p>
                </div>
              </div>
              <Slider
                value={[currentIdea.sustainability]}
                onValueChange={(value) => updateScore("sustainability", value)}
                max={10}
                step={1}
                className="mb-2"
              />
              <div className="flex justify-between text-xs sm:text-sm text-slate-500">
                <span>Low Impact</span>
                <span>High Impact</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 text-amber-700" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">Innovation Level</h3>
                    <span className="text-2xl sm:text-3xl font-bold text-amber-600">{currentIdea.innovation}/10</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600">
                    How novel and creative is this solution compared to existing approaches?
                  </p>
                </div>
              </div>
              <Slider
                value={[currentIdea.innovation]}
                onValueChange={(value) => updateScore("innovation", value)}
                max={10}
                step={1}
                className="mb-2"
              />
              <div className="flex justify-between text-xs sm:text-sm text-slate-500">
                <span>Conventional</span>
                <span>Groundbreaking</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
          <Button size="lg" onClick={completeEvaluation} disabled={!canContinue} className="w-full sm:w-auto">
            {currentIdeaIndex < ideas.length - 1 ? (
              <>
                Next Idea
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            ) : (
              <>
                View Results
                <CheckCircle2 className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
