"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Lightbulb, Filter, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Animated Clouds */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-sky-100 via-blue-50 to-white px-4 sm:px-6">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none cloud-layer">
          {/* Cloud 1 - Top Left */}
          <div
            className="absolute cloud cloud-1 bg-white/70 rounded-[100px] shadow-lg animate-float-slow"
            style={{ width: "400px", height: "140px", top: "10%", left: "5%", filter: "blur(40px)" }}
          />

          {/* Cloud 2 - Top Right */}
          <div
            className="absolute cloud cloud-2 bg-sky-200/50 rounded-[120px] shadow-lg animate-float-slower"
            style={{ width: "500px", height: "160px", top: "15%", right: "8%", filter: "blur(50px)" }}
          />

          {/* Cloud 3 - Bottom Left */}
          <div
            className="absolute cloud cloud-3 bg-blue-200/40 rounded-[100px] shadow-lg animate-float-medium"
            style={{ width: "350px", height: "120px", bottom: "20%", left: "10%", filter: "blur(45px)" }}
          />

          {/* Cloud 4 - Bottom Right */}
          <div
            className="absolute cloud cloud-4 bg-white/60 rounded-[110px] shadow-lg animate-float-slowest"
            style={{ width: "420px", height: "150px", bottom: "25%", right: "5%", filter: "blur(48px)" }}
          />

          {/* Cloud 5 - Middle */}
          <div
            className="absolute cloud cloud-5 bg-sky-100/50 rounded-[90px] shadow-lg animate-float-medium"
            style={{ width: "300px", height: "100px", top: "45%", left: "40%", filter: "blur(35px)" }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center animate-fade-in hero-content">
          <div className="mb-6 sm:mb-8 flex justify-center">
            <Image
              src="/logo.png"
              alt="CPS Innovate Logo"
              width={180}
              height={180}
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain drop-shadow-lg"
              priority
            />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-4 sm:mb-6 text-balance px-4">
            Creative Problem Solving
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-600 mb-3 sm:mb-4 text-balance leading-relaxed px-4">
            A structured digital tool for sustainable innovation
          </p>
          <p className="text-sm sm:text-base text-slate-500 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4">
            Systematically transform challenges into breakthrough solutions through divergent thinking, convergent
            evaluation, and strategic implementation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <Button size="lg" className="group w-full sm:w-auto" asChild>
              <Link href="/tool">
                Start CPS Process
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent" asChild>
              <Link href="/about">Learn About CPS</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Overview Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4 text-balance">
              A Systematic Approach
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Our CPS methodology guides you through four distinct phases, each designed to maximize creative output and
              strategic decision-making.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Divergent Thinking */}
            <div className="group animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl p-8 h-full border border-slate-200/50 hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Lightbulb className="h-7 w-7 text-sky-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Divergent Thinking</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Expand your creative horizon through structured brainstorming, SCAMPER techniques, and random prompts
                  to generate diverse ideas.
                </p>
                <p className="text-sm text-slate-500 italic">Focus: Quantity over quality</p>
              </div>
            </div>

            {/* Convergent Thinking */}
            <div className="group animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 h-full border border-slate-200/50 hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Filter className="h-7 w-7 text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Convergent Thinking</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Evaluate and filter ideas systematically using feasibility, sustainability impact, and innovation
                  metrics to identify the best solution.
                </p>
                <p className="text-sm text-slate-500 italic">Focus: Strategic selection</p>
              </div>
            </div>

            {/* Implementation */}
            <div className="group animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 h-full border border-slate-200/50 hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-slate-200 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="h-7 w-7 text-slate-700" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Implementation</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Transform your selected idea into a concrete, actionable solution with clear impact projections and
                  sustainability outcomes.
                </p>
                <p className="text-sm text-slate-500 italic">Focus: Solution readiness</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Focus Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <div className="inline-block px-3 sm:px-4 py-2 bg-emerald-100 rounded-full text-xs sm:text-sm font-medium text-emerald-800 mb-4 sm:mb-6">
            SDG 9: Industry, Innovation & Infrastructure
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 sm:mb-6 text-balance">
            Driving Sustainable Innovation
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 sm:mb-8">
            Our CPS tool is specifically designed to address sustainability challenges across waste management, resource
            efficiency, and circular economy initiatives. Every ideation session focuses on creating measurable
            environmental and social impact.
          </p>
          <Button size="lg" variant="default" className="w-full sm:w-auto" asChild>
            <Link href="/tool">
              Begin Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">CPS Digital Tool</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                A university project for BIC31502 – Creativity & Innovation, demonstrating structured creative
                problem-solving methodologies.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>
                  <Link href="/tool" className="hover:text-white transition-colors">
                    CPS Tool
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About CPS
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="hover:text-white transition-colors">
                    Team
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4">Sustainability Focus</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Aligned with UN Sustainable Development Goal 9, promoting innovation and sustainable infrastructure
                development.
              </p>
            </div>
          </div>
          <div className="pt-6 sm:pt-8 border-t border-slate-800 text-center text-xs sm:text-sm text-slate-500">
            <p>Built with care for BIC31502 – Creativity & Innovation</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
