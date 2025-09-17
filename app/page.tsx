"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useRef, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { DivisionsModal } from "@/components/divisions-modal"
import MarqueeBanner from "@/components/MarqueeBanner"
import MarqueeRibbon from "@/components/MarqueeBanner"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDivisionsModalOpen, setIsDivisionsModalOpen] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100])

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <motion.section style={{ y: heroY }} className="h-screen bg-black flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Innovating for a <span className="text-white">Smarter Future.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto"
          >
            Algolog integrates Technology, Logistics, and Travel to power business growth.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              onClick={() => setIsDivisionsModalOpen(true)}
              className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg rounded-full"
            >
              Explore Our Divisions
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Empowering Innovation Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 bg-gray-100 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-black mb-6"
          >
            Empowering Innovation, <span className="block">Driving Growth.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            We empower innovation by providing the tools to turn ideas into impact. Through forward-thinking solutions,
            we drive sustainable growth and lasting change.
          </motion.p>
        </div>
      </motion.section>

      {/* Custom Marquee Animation */}
      <MarqueeRibbon text="Send money your way" />
      {/* Testimonials Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="py-24 bg-white px-6"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-black mb-16"
          >
            What People says about us
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 * index }}
                viewport={{ once: true }}
              >
                <Card className={`p-6 h-full ${index === 1 ? "bg-black text-white" : "bg-gray-100"}`}>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className={`mb-6 ${index === 1 ? "text-gray-300" : "text-gray-600"}`}>
                    Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna
                    condimentum amet eget aliquam cursus placerat.
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-400 rounded-full mr-3"></div>
                    <div>
                      <p className={`font-semibold ${index === 1 ? "text-white" : "text-black"}`}>Charles Bartoluk</p>
                      <p className={`text-sm ${index === 1 ? "text-gray-400" : "text-gray-500"}`}>CEO Lava</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <Footer />

      <DivisionsModal isOpen={isDivisionsModalOpen} onClose={() => setIsDivisionsModalOpen(false)} />
    </div>
  )
}
