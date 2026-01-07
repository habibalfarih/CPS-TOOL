"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle2,
  Target,
  Users,
  TrendingUp,
  Leaf,
  Lightbulb,
  Download,
  Share2,
  BarChart3,
  Calendar,
  DollarSign,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function ImplementationPage() {
  const [isExporting, setIsExporting] = useState(false)

  const exportToPDF = () => {
    window.print()
  }

  const handleShare = () => {
    const shareText =
      "Check out my Creative Problem Solving implementation plan for a sustainable Community Composting Network! 🌱"
    const shareUrl = window.location.href
    const whatsappMessage = encodeURIComponent(`${shareText}\n\n${shareUrl}`)

    window.open(`https://wa.me/?text=${whatsappMessage}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 print:hidden">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0">
              <Image src="/logo.png" alt="CPS Innovate" width={32} height={32} className="w-7 h-7 sm:w-8 sm:h-8" />
              <span className="hidden sm:inline text-lg font-bold text-slate-900">CPS Digital Tool</span>
            </Link>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Badge className="bg-emerald-600 text-xs px-2 py-0.5 sm:px-2.5 sm:py-1">
                <CheckCircle2 className="h-3 w-3 mr-1" />
                <span className="hidden xs:inline text-xs">Ready</span>
              </Badge>
              <Button
                size="sm"
                variant="outline"
                onClick={handleShare}
                className="text-xs h-8 px-2 sm:px-3 bg-transparent"
              >
                <Share2 className="h-3.5 w-3.5 sm:mr-1.5" />
                <span className="hidden sm:inline">Share</span>
              </Button>
              <Button size="sm" onClick={exportToPDF} className="text-xs h-8 px-2 sm:px-3">
                <Download className="h-3.5 w-3.5 sm:mr-1.5" />
                <span className="hidden sm:inline">Export PDF</span>
                <span className="sm:hidden">PDF</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div id="implementation-content" className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-12">
        {/* Hero Section */}
        <div className="mb-6 sm:mb-12">
          <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-700" />
            </div>
            <div className="flex-1 w-full">
              <Badge className="mb-2 sm:mb-3 bg-emerald-700 text-xs">Final Solution</Badge>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-2 sm:mb-4 text-balance leading-tight">
                Community Composting Network
              </h1>
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
                A smart composting infrastructure connecting households and businesses through IoT-enabled bins and a
                community coordination platform
              </p>
            </div>
          </div>
        </div>

        {/* Visual Concept */}
        <div className="mb-6 sm:mb-12">
          <Card className="overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100 flex items-center justify-center relative p-4 sm:p-8">
              <div className="grid grid-cols-3 gap-3 sm:gap-8 max-w-4xl w-full">
                {/* Smart Bins */}
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-emerald-200 rounded-xl sm:rounded-2xl mx-auto mb-2 sm:mb-4 flex items-center justify-center">
                    <div className="w-8 h-10 sm:w-14 sm:h-18 md:w-16 md:h-20 bg-emerald-400 rounded-md sm:rounded-lg relative">
                      <div className="absolute top-1 right-1 sm:top-2 sm:right-2 w-1.5 h-1.5 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
                    </div>
                  </div>
                  <p className="font-semibold text-xs sm:text-base text-slate-800">Smart Bins</p>
                  <p className="text-[10px] sm:text-xs text-slate-600">IoT Sensors</p>
                </div>

                {/* Mobile App */}
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-sky-200 rounded-xl sm:rounded-2xl mx-auto mb-2 sm:mb-4 flex items-center justify-center">
                    <div className="w-7 h-10 sm:w-12 sm:h-18 md:w-14 md:h-20 bg-sky-400 rounded-md sm:rounded-lg flex flex-col items-center justify-center gap-0.5 sm:gap-1">
                      <div className="w-4 h-0.5 sm:w-8 sm:h-1 bg-white/80 rounded" />
                      <div className="w-4 h-0.5 sm:w-8 sm:h-1 bg-white/80 rounded" />
                      <div className="w-4 h-0.5 sm:w-8 sm:h-1 bg-white/80 rounded" />
                    </div>
                  </div>
                  <p className="font-semibold text-xs sm:text-base text-slate-800">Mobile Platform</p>
                  <p className="text-[10px] sm:text-xs text-slate-600">Coordination</p>
                </div>

                {/* Community */}
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-amber-200 rounded-xl sm:rounded-2xl mx-auto mb-2 sm:mb-4 flex items-center justify-center">
                    <div className="flex gap-0.5 sm:gap-1">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-amber-400 rounded-full" />
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-amber-400 rounded-full -ml-1.5 sm:-ml-2" />
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-amber-400 rounded-full -ml-1.5 sm:-ml-2" />
                    </div>
                  </div>
                  <p className="font-semibold text-xs sm:text-base text-slate-800">Community</p>
                  <p className="text-[10px] sm:text-xs text-slate-600">Engagement</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Concept Description */}
        <div className="mb-6 sm:mb-12">
          <h2 className="text-xl sm:text-3xl font-bold text-slate-900 mb-3 sm:mb-6">Solution Overview</h2>
          <Card className="p-4 sm:p-8">
            <p className="text-sm sm:text-lg text-slate-700 leading-relaxed mb-4 sm:mb-6">
              This solution establishes a networked composting system that uses smart technology to optimize organic
              waste collection and processing. IoT-enabled bins monitor fill levels and notify collection services when
              ready, while a mobile application connects community members, local farmers, and waste management services
              to create a circular economy ecosystem.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <h3 className="font-semibold text-sm sm:text-base text-slate-900 mb-3 flex items-center gap-2">
                  <Target className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  Key Features
                </h3>
                <ul className="space-y-2 text-xs sm:text-base text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Real-time fill monitoring with automated notifications</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Community coordination platform for collection scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Partnership network with local farms for compost distribution</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Educational resources on composting best practices</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-sm sm:text-base text-slate-900 mb-3 flex items-center gap-2">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                  Target Users
                </h3>
                <ul className="space-y-2 text-xs sm:text-base text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Residential households seeking sustainable waste solutions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Restaurants and food businesses with organic waste</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Local farmers needing quality compost material</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>Municipal waste management departments</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Expected Impact */}
        <div className="mb-6 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">Expected Impact</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-emerald-200">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                <Leaf className="h-6 w-6 text-emerald-700" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">Environmental</h3>
              <p className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-2">60%</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Reduction in organic waste sent to landfills, decreasing methane emissions and environmental pollution
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
              <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-sky-700" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">Social</h3>
              <p className="text-2xl sm:text-3xl font-bold text-sky-700 mb-2">1,000+</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Households and businesses engaged in sustainable practices within the first year
              </p>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-amber-700" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">Economic</h3>
              <p className="text-2xl sm:text-3xl font-bold text-amber-700 mb-2">$250K</p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Annual value generated through compost production and waste collection efficiency
              </p>
            </Card>
          </div>
        </div>

        {/* Implementation Timeline */}
        <div className="mb-6 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">Implementation Roadmap</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center text-sm font-bold text-sky-700">
                  Q1
                </div>
                <Calendar className="h-4 w-4 text-slate-400" />
              </div>
              <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-2">Research & Planning</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Community surveys, stakeholder engagement, technical feasibility studies
              </p>
            </Card>

            <Card className="p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-sm font-bold text-purple-700">
                  Q2
                </div>
                <Calendar className="h-4 w-4 text-slate-400" />
              </div>
              <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-2">Prototype Development</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Smart bin prototypes, app development, partnership agreements
              </p>
            </Card>

            <Card className="p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-sm font-bold text-amber-700">
                  Q3
                </div>
                <Calendar className="h-4 w-4 text-slate-400" />
              </div>
              <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-2">Pilot Program</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Deploy 50 bins in test area, gather feedback, refine system
              </p>
            </Card>

            <Card className="p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-sm font-bold text-emerald-700">
                  Q4
                </div>
                <Calendar className="h-4 w-4 text-slate-400" />
              </div>
              <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-2">Full Deployment</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Scale to 500+ bins, launch marketing campaign, expand partnerships
              </p>
            </Card>
          </div>
        </div>

        {/* Resource Requirements */}
        <div className="mb-6 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">Resource Requirements</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <DollarSign className="h-6 w-6 text-emerald-600" />
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Budget Estimate</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-sm sm:text-base">
                  <span className="text-slate-700">Smart bin hardware</span>
                  <span className="font-semibold">$150,000</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-sm sm:text-base">
                  <span className="text-slate-700">Software development</span>
                  <span className="font-semibold">$80,000</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-sm sm:text-base">
                  <span className="text-slate-700">Marketing & education</span>
                  <span className="font-semibold">$40,000</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-sm sm:text-base">
                  <span className="text-slate-700">Operations (Year 1)</span>
                  <span className="font-semibold">$60,000</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-base sm:text-lg font-bold text-slate-900">Total</span>
                  <span className="text-xl sm:text-2xl font-bold text-emerald-700">$330,000</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <BarChart3 className="h-6 w-6 text-sky-600" />
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">Key Partnerships</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-slate-900">Municipal Government</p>
                    <p className="text-xs sm:text-sm text-slate-600">Infrastructure support and policy alignment</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-slate-900">Local Farms</p>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Compost distribution and agricultural integration
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-slate-900">Tech Partners</p>
                    <p className="text-xs sm:text-sm text-slate-600">IoT hardware and software platform development</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm sm:text-base text-slate-900">Community Organizations</p>
                    <p className="text-xs sm:text-sm text-slate-600">Education and grassroots engagement</p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>

        {/* SDG Alignment */}
        <div className="mb-6 sm:mb-12">
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Target className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">SDG 9 Alignment</h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                  This solution directly supports{" "}
                  <strong>Sustainable Development Goal 9: Industry, Innovation and Infrastructure</strong> by developing
                  sustainable and resilient infrastructure that promotes inclusive and sustainable industrialization
                  through innovative waste management technology.
                </p>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-white/60 rounded-lg p-3 sm:p-4">
                    <p className="font-semibold text-sm sm:text-base text-slate-900 mb-1">Target 9.4</p>
                    <p className="text-xs sm:text-sm text-slate-600">Upgrade infrastructure for sustainability</p>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3 sm:p-4">
                    <p className="font-semibold text-sm sm:text-base text-slate-900 mb-1">Target 9.5</p>
                    <p className="text-xs sm:text-sm text-slate-600">Enhance scientific research and innovation</p>
                  </div>
                  <div className="bg-white/60 rounded-lg p-3 sm:p-4">
                    <p className="font-semibold text-sm sm:text-base text-slate-900 mb-1">Target 9.b</p>
                    <p className="text-xs sm:text-sm text-slate-600">Support domestic technology development</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Next Steps */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">Next Steps</h2>
          <Card className="p-6 sm:p-8 bg-slate-50">
            <ol className="space-y-4">
              <li className="flex gap-4">
                <div className="w-8 h-8 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  1
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-1">
                    Present to stakeholders and secure initial funding
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Schedule meetings with municipal government, potential investors, and community leaders
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  2
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-1">
                    Conduct community needs assessment
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Survey local residents and businesses to refine solution based on real needs
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  3
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-1">
                    Build strategic partnerships
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Establish MOUs with farms, tech companies, and waste management services
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm">
                  4
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm sm:text-base text-slate-900 mb-1">Launch pilot program</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Start with 50 smart bins in a test neighborhood and iterate based on feedback
                  </p>
                </div>
              </li>
            </ol>
          </Card>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Button size="lg" variant="outline" asChild className="w-full sm:w-auto bg-transparent">
            <Link href="/about">Learn About CPS Methodology</Link>
          </Button>
          <Button size="lg" asChild className="w-full sm:w-auto">
            <Link href="/">Start New CPS Journey</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
