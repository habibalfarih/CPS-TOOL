"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Lightbulb, Filter, Target, BookOpen, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="CPS Innovate" width={40} height={40} className="w-8 h-8 sm:w-10 sm:h-10" />
            <span className="text-base sm:text-xl font-bold text-slate-900 hidden sm:inline">CPS Innovate</span>
          </Link>
          <nav className="flex items-center gap-3 sm:gap-6">
            <Link href="/about" className="text-xs sm:text-sm font-medium text-slate-900">
              About
            </Link>
            <Link
              href="/team"
              className="text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Team
            </Link>
            <Button size="sm" asChild className="text-xs sm:text-sm">
              <Link href="/tool">Start Tool</Link>
            </Button>
          </nav>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Hero Section */}
        <div className="mb-12 sm:mb-16 text-center">
          <Badge className="mb-4 sm:mb-6 bg-sky-100 text-sky-700 hover:bg-sky-100 text-xs sm:text-sm">
            Academic Foundation
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6 text-balance px-2">
            Understanding Creative Problem Solving
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto px-2">
            A structured methodology for transforming complex challenges into innovative, sustainable solutions through
            systematic divergent and convergent thinking processes.
          </p>
        </div>

        {/* What is CPS */}
        <div className="mb-12 sm:mb-16">
          <Card className="p-6 sm:p-8 md:p-12 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-4 sm:mb-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen className="h-6 w-6 sm:h-7 sm:w-7 text-sky-700" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4">What is CPS?</h2>
                <p className="text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed">
                  Creative Problem Solving (CPS) is a proven methodology developed by Alex Osborn and Sidney Parnes in
                  the 1950s. It provides a systematic framework for generating innovative solutions by balancing
                  creative thinking with critical evaluation. The process is particularly effective for addressing
                  complex, multifaceted challenges that require both imagination and strategic planning.
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* The CPS Process */}
        <div className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 sm:mb-8 text-center">The CPS Process</h2>

          <div className="space-y-6 sm:space-y-8">
            {/* Problem Definition */}
            <Card className="p-6 sm:p-8 hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Target className="h-6 w-6 sm:h-8 sm:w-8 text-purple-700" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">1. Problem Definition</h3>
                    <Badge variant="outline" className="text-purple-700 border-purple-300 w-fit text-xs sm:text-sm">
                      Clarification
                    </Badge>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                    The foundation of effective problem-solving begins with clearly understanding and articulating the
                    challenge. This phase involves asking critical questions to identify stakeholders, desired outcomes,
                    underlying motivations, and expected impacts. By reframing problems as "How Might We" statements, we
                    create actionable challenges that inspire creative thinking.
                  </p>
                  <div className="bg-purple-50 rounded-lg p-3 sm:p-4 border border-purple-100">
                    <p className="text-xs sm:text-sm font-semibold text-purple-900 mb-2">Key Activities:</p>
                    <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                      <li>• Identify affected stakeholders and their needs</li>
                      <li>• Define measurable success criteria</li>
                      <li>• Understand root causes and contextual factors</li>
                      <li>• Reframe as opportunity-focused statements</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            {/* Divergent Thinking */}
            <Card className="p-6 sm:p-8 hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="h-6 w-6 sm:h-8 sm:w-8 text-sky-700" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">2. Divergent Thinking</h3>
                    <Badge variant="outline" className="text-sky-700 border-sky-300 w-fit text-xs sm:text-sm">
                      Ideation
                    </Badge>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                    Divergent thinking is the creative expansion phase where quantity trumps quality. The goal is to
                    generate as many ideas as possible without judgment or criticism. This phase leverages various
                    techniques to break conventional thinking patterns and explore unconventional solutions. The more
                    diverse the ideas generated, the richer the pool for evaluation.
                  </p>
                  <div className="bg-sky-50 rounded-lg p-3 sm:p-4 border border-sky-100">
                    <p className="text-xs sm:text-sm font-semibold text-sky-900 mb-2">Techniques Used:</p>
                    <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                      <li>
                        • <strong>Brainstorming:</strong> Free-flowing idea generation without constraints
                      </li>
                      <li>
                        • <strong>SCAMPER:</strong> Systematic prompts (Substitute, Combine, Adapt, Modify, etc.)
                      </li>
                      <li>
                        • <strong>Random Prompts:</strong> Unexpected triggers to spark lateral thinking
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            {/* Convergent Thinking */}
            <Card className="p-6 sm:p-8 hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Filter className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-700" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">3. Convergent Thinking</h3>
                    <Badge variant="outline" className="text-emerald-700 border-emerald-300 w-fit text-xs sm:text-sm">
                      Evaluation
                    </Badge>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                    Convergent thinking shifts focus from generation to evaluation. Ideas are systematically assessed
                    against specific criteria to identify the most promising solutions. This phase requires critical
                    thinking and strategic decision-making, balancing practical constraints with innovative potential.
                    The result is a shortlist of ideas worthy of implementation.
                  </p>
                  <div className="bg-emerald-50 rounded-lg p-3 sm:p-4 border border-emerald-100">
                    <p className="text-xs sm:text-sm font-semibold text-emerald-900 mb-2">Evaluation Criteria:</p>
                    <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                      <li>
                        • <strong>Feasibility:</strong> Can this be realistically implemented?
                      </li>
                      <li>
                        • <strong>Sustainability:</strong> What environmental/social impact will this create?
                      </li>
                      <li>
                        • <strong>Innovation:</strong> How novel is this compared to existing solutions?
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            {/* Implementation */}
            <Card className="p-6 sm:p-8 hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-amber-700" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">4. Implementation Planning</h3>
                    <Badge variant="outline" className="text-amber-700 border-amber-300 w-fit text-xs sm:text-sm">
                      Action
                    </Badge>
                  </div>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                    The final phase transforms the selected idea into a concrete action plan. This involves detailing
                    the solution concept, identifying required resources, establishing timelines, defining partnerships,
                    and projecting measurable outcomes. A well-developed implementation plan bridges the gap between
                    creative vision and tangible results.
                  </p>
                  <div className="bg-amber-50 rounded-lg p-3 sm:p-4 border border-amber-100">
                    <p className="text-xs sm:text-sm font-semibold text-amber-900 mb-2">Deliverables:</p>
                    <ul className="text-xs sm:text-sm text-slate-700 space-y-1">
                      <li>• Detailed concept description and visual representation</li>
                      <li>• Resource requirements and budget projections</li>
                      <li>• Implementation timeline with key milestones</li>
                      <li>• Expected impact metrics and success indicators</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Why CPS for Sustainability */}
        <div className="mb-12 sm:mb-16">
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">Why CPS for Sustainability?</h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-700 leading-relaxed mb-4 sm:mb-6">
              Sustainability challenges are inherently complex, requiring solutions that balance environmental, social,
              and economic factors. CPS is particularly well-suited for these challenges because it:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">
                    Encourages Systems Thinking
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Helps identify interconnections between environmental, social, and economic systems
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">
                    Promotes Collaborative Innovation
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Brings diverse stakeholders together to co-create solutions
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">
                    Balances Creativity with Feasibility
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Ensures innovative ideas are also practical and implementable
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">Aligns with SDGs</h4>
                  <p className="text-xs sm:text-sm text-slate-700">
                    Supports achievement of UN Sustainable Development Goals through structured innovation
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-4 px-2">Ready to Apply CPS?</h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-6 sm:mb-8 px-2">
            Use our digital tool to guide you through the complete CPS process for your sustainability challenge.
          </p>
          <Button size="lg" asChild className="w-full sm:w-auto">
            <Link href="/tool">
              Start CPS Process
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
