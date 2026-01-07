"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, GraduationCap, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function TeamPage() {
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
            <Link
              href="/about"
              className="text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              About
            </Link>
            <Link href="/team" className="text-xs sm:text-sm font-medium text-slate-900">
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16 text-center"
        >
          <Badge className="mb-4 sm:mb-6 bg-purple-100 text-purple-700 hover:bg-purple-100">University Project</Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-4 sm:mb-6 text-balance">
            Meet the Team
          </h1>
          <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto px-4">
            This CPS Digital Tool was developed as part of BIC31502 – Creativity & Innovation, demonstrating the
            practical application of creative problem-solving methodologies for sustainable development.
          </p>
        </motion.div>

        {/* Project Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 sm:mb-16"
        >
          <Card className="p-6 sm:p-8 bg-gradient-to-br from-sky-50 to-blue-50 border-sky-200">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7 text-sky-700" />
              </div>
              <div className="flex-1 w-full">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">About This Project</h2>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 text-slate-700 text-sm sm:text-base">
                  <div>
                    <p className="font-semibold mb-1">Course</p>
                    <p>BIC31502 – Creativity & Innovation</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Focus Area</p>
                    <p>Creative Problem Solving for Sustainability</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Methodology</p>
                    <p>Structured CPS Framework (Osborn-Parnes)</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">SDG Alignment</p>
                    <p>SDG 9: Industry, Innovation & Infrastructure</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Team Members */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 sm:mb-8 text-center">Project Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-sky-100 to-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-xl sm:text-2xl font-bold text-sky-700">HA</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">Habib Al Farih</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-3">Team Member</p>
              <Badge variant="outline" className="text-xs">
                BI220041
              </Badge>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-xl sm:text-2xl font-bold text-purple-700">MS</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">Muhammad Syahmi</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-3">Team Member</p>
              <Badge variant="outline" className="text-xs">
                CI250003
              </Badge>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-xl sm:text-2xl font-bold text-emerald-700">MI</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">Muhammad Ilham Hazim</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-3">Team Member</p>
              <Badge variant="outline" className="text-xs">
                CI250023
              </Badge>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-xl sm:text-2xl font-bold text-amber-700">NA</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">Nuraizat Mohd Azhar</h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-3">Team Member</p>
              <Badge variant="outline" className="text-xs">
                CI250058
              </Badge>
            </Card>
          </div>
        </motion.div>

        {/* Project Objectives */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Project Objectives</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Academic Goal</h3>
              <p className="text-slate-700 leading-relaxed">
                Demonstrate comprehensive understanding of Creative Problem Solving methodologies through the
                development of a functional digital tool that guides users through the complete CPS process.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Technical Goal</h3>
              <p className="text-slate-700 leading-relaxed">
                Create a professional, interactive web application that showcases modern design principles, user
                experience best practices, and technical implementation skills.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Innovation Goal</h3>
              <p className="text-slate-700 leading-relaxed">
                Apply CPS theory to sustainability challenges, demonstrating how structured creative methodologies can
                address real-world environmental and social problems.
              </p>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Impact Goal</h3>
              <p className="text-slate-700 leading-relaxed">
                Contribute to achieving UN Sustainable Development Goal 9 by promoting innovation frameworks that
                support sustainable infrastructure and inclusive industrialization.
              </p>
            </Card>
          </div>
        </motion.div>

        {/* Acknowledgments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-16"
        >
          <Card className="p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Acknowledgments</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              We would like to express our gratitude to our course instructors and peers in BIC31502 – Creativity &
              Innovation for their guidance and feedback throughout this project. This work builds upon the foundational
              CPS framework developed by Alex Osborn and Sidney Parnes, and incorporates contemporary sustainability
              principles aligned with the UN Sustainable Development Goals.
            </p>
            <p className="text-sm text-slate-600 italic">
              Special thanks to the academic community for fostering an environment that encourages innovative thinking
              and practical application of creativity methodologies.
            </p>
          </Card>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <Card className="p-8 bg-slate-50">
            <Mail className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Questions or Feedback?</h2>
            <p className="text-slate-600 mb-6">
              We welcome questions about this project and feedback on the CPS Digital Tool.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" size="lg" asChild>
                <Link href="/about">Learn About CPS</Link>
              </Button>
              <Button size="lg" asChild>
                <Link href="/tool">
                  Try the Tool
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
