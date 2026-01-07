"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Lightbulb, Plus, X, Sparkles, Shuffle, Layers, Save, Filter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

type Idea = {
  id: string
  text: string
  technique: string
  timestamp: number
}

type Technique = "brainstorm" | "scamper" | "random"

const scamperPrompts = [
  { letter: "S", word: "Substitute", prompt: "What materials, processes, or components can be replaced?" },
  { letter: "C", word: "Combine", prompt: "What elements can be merged or integrated?" },
  { letter: "A", word: "Adapt", prompt: "What can be adjusted or modified from existing solutions?" },
  { letter: "M", word: "Modify", prompt: "What can be enlarged, reduced, or altered?" },
  { letter: "P", word: "Put to another use", prompt: "How can this be repurposed or used differently?" },
  { letter: "E", word: "Eliminate", prompt: "What can be removed or simplified?" },
  { letter: "R", word: "Reverse", prompt: "What if we did the opposite or rearranged the sequence?" },
]

const randomPrompts = [
  "What if this solution was completely digital?",
  "How would nature solve this problem?",
  "What if budget was unlimited?",
  "How can we make this fun and engaging?",
  "What would a child suggest?",
  "How can we use existing resources differently?",
  "What if we collaborated with unexpected partners?",
  "How can we turn waste into value?",
  "What would this look like in 10 years?",
  "How can technology amplify this solution?",
  "What if we started from scratch?",
  "How can we make this self-sustaining?",
  "What patterns can we learn from other industries?",
  "How can we incentivize participation?",
  "What if we flipped the problem on its head?",
]

export default function DivergentThinkingPage() {
  const [activeTechnique, setActiveTechnique] = useState<Technique>("brainstorm")
  const [ideas, setIdeas] = useState<Idea[]>([])
  const [currentIdea, setCurrentIdea] = useState("")
  const [currentScamperIndex, setCurrentScamperIndex] = useState(0)
  const [currentRandomPrompt, setCurrentRandomPrompt] = useState(randomPrompts[0])

  const addIdea = () => {
    if (currentIdea.trim()) {
      const newIdea: Idea = {
        id: Date.now().toString(),
        text: currentIdea,
        technique: activeTechnique,
        timestamp: Date.now(),
      }
      setIdeas([newIdea, ...ideas])
      setCurrentIdea("")
    }
  }

  const removeIdea = (id: string) => {
    setIdeas(ideas.filter((idea) => idea.id !== id))
  }

  const nextScamperPrompt = () => {
    setCurrentScamperIndex((prev) => (prev + 1) % scamperPrompts.length)
  }

  const shuffleRandomPrompt = () => {
    const newPrompt = randomPrompts[Math.floor(Math.random() * randomPrompts.length)]
    setCurrentRandomPrompt(newPrompt)
  }

  const getTechniqueColor = (technique: string) => {
    switch (technique) {
      case "brainstorm":
        return "bg-sky-100 text-sky-700 border-sky-300"
      case "scamper":
        return "bg-purple-100 text-purple-700 border-purple-300"
      case "random":
        return "bg-amber-100 text-amber-700 border-amber-300"
      default:
        return "bg-slate-100 text-slate-700"
    }
  }

  const getTechniqueLabel = (technique: string) => {
    switch (technique) {
      case "brainstorm":
        return "Brainstorm"
      case "scamper":
        return "SCAMPER"
      case "random":
        return "Random Prompt"
      default:
        return technique
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="CPS Innovate" width={32} height={32} className="w-8 h-8" />
              <span className="hidden sm:inline text-lg sm:text-xl font-bold text-slate-900">CPS Digital Tool</span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3">
              <Badge variant="secondary" className="text-xs sm:text-sm">
                <Lightbulb className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                Divergent Thinking
              </Badge>
              <span className="text-xs sm:text-sm text-slate-600">{ideas.length} ideas</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4 text-balance">
            Generate Ideas Freely
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Explore multiple ideation techniques to expand your thinking. Focus on quantity, not quality. No idea is too
            wild at this stage.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left Column: Technique Selector */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <div className="flex gap-2 sm:gap-3 flex-wrap">
              <Button
                variant={activeTechnique === "brainstorm" ? "default" : "outline"}
                onClick={() => setActiveTechnique("brainstorm")}
                className="flex-1 min-w-[100px] sm:min-w-[140px] text-sm sm:text-base"
              >
                <Lightbulb className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Brainstorm
              </Button>
              <Button
                variant={activeTechnique === "scamper" ? "default" : "outline"}
                onClick={() => setActiveTechnique("scamper")}
                className="flex-1 min-w-[100px] sm:min-w-[140px] text-sm sm:text-base"
              >
                <Layers className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                SCAMPER
              </Button>
              <Button
                variant={activeTechnique === "random" ? "default" : "outline"}
                onClick={() => setActiveTechnique("random")}
                className="flex-1 min-w-[100px] sm:min-w-[140px] text-sm sm:text-base"
              >
                <Shuffle className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Random Prompt
              </Button>
            </div>

            {/* Active Technique Interface */}
            {activeTechnique === "brainstorm" && (
              <div key="brainstorm">
                <Card className="p-6 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="h-5 w-5 text-sky-700" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Free Brainstorming</h3>
                      <p className="text-slate-600 leading-relaxed">
                        Write down every idea that comes to mind, no matter how unconventional. Let your creativity flow
                        without judgment.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3 mt-6">
                    <Textarea
                      value={currentIdea}
                      onChange={(e) => setCurrentIdea(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.ctrlKey) {
                          addIdea()
                        }
                      }}
                      placeholder="Type your idea here... (Ctrl+Enter to add)"
                      className="min-h-32 text-base"
                    />
                    <Button onClick={addIdea} className="w-full" size="lg" disabled={!currentIdea.trim()}>
                      <Plus className="h-5 w-5 mr-2" />
                      Add Idea
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {activeTechnique === "scamper" && (
              <div key="scamper">
                <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-xl font-bold text-purple-700">
                          {scamperPrompts[currentScamperIndex].letter}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          {scamperPrompts[currentScamperIndex].word}
                        </h3>
                        <p className="text-slate-600 leading-relaxed">{scamperPrompts[currentScamperIndex].prompt}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={nextScamperPrompt}>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="mt-6 space-y-3">
                    <p className="text-sm text-purple-700 font-medium">Respond to this SCAMPER prompt with an idea:</p>
                    <Textarea
                      value={currentIdea}
                      onChange={(e) => setCurrentIdea(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.ctrlKey) {
                          addIdea()
                        }
                      }}
                      placeholder="How can you apply this SCAMPER technique to your challenge?"
                      className="min-h-32 text-base"
                    />
                    <div className="flex gap-2">
                      <Button onClick={addIdea} className="flex-1" size="lg" disabled={!currentIdea.trim()}>
                        <Plus className="h-5 w-5 mr-2" />
                        Add Idea
                      </Button>
                      <Button variant="outline" size="lg" onClick={nextScamperPrompt}>
                        Next Prompt
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* SCAMPER Reference */}
                <Card className="p-4 mt-4">
                  <p className="text-sm font-semibold text-slate-700 mb-2">SCAMPER Techniques:</p>
                  <div className="flex flex-wrap gap-2">
                    {scamperPrompts.map((prompt, idx) => (
                      <button
                        key={prompt.letter}
                        onClick={() => setCurrentScamperIndex(idx)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          idx === currentScamperIndex
                            ? "bg-purple-100 text-purple-700"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {prompt.letter} - {prompt.word}
                      </button>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {activeTechnique === "random" && (
              <div key="random">
                <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Sparkles className="h-5 w-5 text-amber-700" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Random Inspiration</h3>
                      <p className="text-lg text-amber-900 font-medium leading-relaxed">{currentRandomPrompt}</p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={shuffleRandomPrompt} className="w-full mb-6 bg-transparent">
                    <Shuffle className="h-4 w-4 mr-2" />
                    Get New Prompt
                  </Button>
                  <div className="space-y-3">
                    <Textarea
                      value={currentIdea}
                      onChange={(e) => setCurrentIdea(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.ctrlKey) {
                          addIdea()
                        }
                      }}
                      placeholder="Let this prompt spark an unexpected idea..."
                      className="min-h-32 text-base"
                    />
                    <Button onClick={addIdea} className="w-full" size="lg" disabled={!currentIdea.trim()}>
                      <Plus className="h-5 w-5 mr-2" />
                      Add Idea
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </div>

          {/* Right Column: Ideas Collection */}
          <div className="lg:col-span-1">
            <Card className="p-4 sm:p-6 lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">Your Ideas</h3>
                <Badge variant="secondary">{ideas.length}</Badge>
              </div>

              {ideas.length === 0 ? (
                <div className="text-center py-12">
                  <Lightbulb className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500">No ideas yet. Start brainstorming!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  {ideas.map((idea, index) => (
                    <div key={idea.id} className="bg-slate-50 rounded-lg p-4 relative group">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold text-slate-500">#{ideas.length - index}</span>
                        <Badge variant="outline" className={`text-xs ${getTechniqueColor(idea.technique)}`}>
                          {getTechniqueLabel(idea.technique)}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed mb-2">{idea.text}</p>
                      <button
                        onClick={() => removeIdea(idea.id)}
                        className="absolute top-2 right-2 p-1 rounded hover:bg-red-100 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4 text-red-600" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {ideas.length > 0 && (
                <div className="mt-6 pt-6 border-t space-y-2">
                  <Button variant="outline" size="sm" className="w-full bg-transparent" disabled>
                    <Save className="h-4 w-4 mr-2" />
                    Auto-saved
                  </Button>
                  <Button size="lg" className="w-full" disabled={ideas.length < 5} asChild>
                    <Link href="/tool/convergent">
                      <Filter className="h-5 w-5 mr-2" />
                      Evaluate Ideas ({ideas.length})
                    </Link>
                  </Button>
                  {ideas.length < 5 && (
                    <p className="text-xs text-center text-slate-500">Generate at least 5 ideas to continue</p>
                  )}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
