"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Mountain, Twitter, Linkedin, Instagram, Facebook, ChevronLeft, ChevronRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Blog() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const featuredArticles = [
    {
      title: "The Future of PropTech: Where Property Meets Technology",
      description:
        "When I first considered transitioning into aesthetic medicine, I realized that becoming an Aesthetic Nurse Practitioner",
      date: "June 04, 2021",
      category: "Top Stories",
      image: "/modern-office-interior.png",
    },
    {
      title: "The Future of Artificial Intelligence in Everyday Life",
      description:
        "Exploring how AI is shaping industries like healthcare, education, and finance. It could cover practical examples like AI-powered medical diagnosis, personalized learning, while highlighting how your company contributes to making these technologies accessible.",
      date: "June 10, 2021",
      category: "Technology",
      image: "/ai-technology-visualization.jpg",
    },
  ]

  const allNews = [
    {
      title: "Tech Tools Every Growing Business Should Be Using",
      image: "/business-technology-tools.jpg",
      category: "Technology",
    },
    {
      title: "The Impact of Fintech on Financial Inclusion in Nigeria",
      image: "/mobile-banking-app.png",
      category: "Finance",
    },
    {
      title: "Cybersecurity Tips Every Business Owner Should Know",
      image: "/cybersecurity-digital-protection.png",
      category: "Security",
    },
    {
      title: "Protecting Your Data in the Digital Age",
      image: "/data-protection-security.jpg",
      category: "Security",
    },
    {
      title: "From Cash to Digital: The Rise of Contactless Payments",
      image: "/contactless-payment-technology.jpg",
      category: "Finance",
    },
    {
      title: "Building Scalable Solutions",
      image: "/scalable-business-solutions.jpg",
      category: "Business",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredArticles.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length)
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section with Featured Article Slider */}
      <section className="bg-black py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Latest News</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:w-1/2"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna
                condimentum amet eget aliquam cursus placerat.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Article Slider */}
      <section className="py-12 bg-black px-6">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <div className="flex overflow-hidden rounded-2xl bg-white">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full flex"
              >
                <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                  <Badge className="bg-green-500 text-white w-fit mb-4">
                    {featuredArticles[currentSlide].category}
                  </Badge>
                  <h2 className="text-3xl lg:text-4xl font-bold text-black mb-4 leading-tight">
                    {featuredArticles[currentSlide].title}
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{featuredArticles[currentSlide].description}</p>
                  <p className="text-gray-500 text-sm">{featuredArticles[currentSlide].date}</p>
                </div>
                <div className="lg:w-1/2 hidden lg:block">
                  <img
                    src={featuredArticles[currentSlide].image || "/placeholder.svg"}
                    alt={featuredArticles[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 text-black" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="h-6 w-6 text-black" />
            </button>

            {/* Slide Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {featuredArticles.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? "bg-white" : "bg-gray-600"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Featured Articles */}
      <section className="py-12 bg-gray-100 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-black text-white overflow-hidden h-full">
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">The Future of Artificial Intelligence in Everyday Life</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Exploring how AI is shaping industries like healthcare, education, and finance. It could cover
                    practical examples like AI-powered medical diagnosis, personalized learning, while highlighting how
                    your company contributes to making these technologies accessible.
                  </p>
                </div>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-orange-100 overflow-hidden h-full">
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-black mb-4">Building Scalable Solutions</h3>
                  <div className="bg-white rounded-lg p-4 h-32 flex items-center justify-center">
                    <span className="text-gray-400">Solution Preview</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* All News Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-black mb-16"
          >
            All News
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allNews.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * (index % 3) }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-black mb-2 leading-tight">{article.title}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {article.category}
                    </Badge>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Mountain className="h-6 w-6" />
                <span className="font-semibold text-lg">Algolog</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-sm">
                Algolog integrates Technology, Logistics, and Travel to power business growth.
              </p>
              <div className="flex space-x-4">
                <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Linkedin className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
                <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">COMPANY</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">DIVISION</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Technology
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Logistics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Travel
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">LEGAL</h3>
              <ul className="space-y-2 text-gray-400 mb-6">
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms Of Use
                  </a>
                </li>
              </ul>

              <h3 className="font-semibold mb-4">CONTACT US</h3>
              <div className="text-gray-400 space-y-1 text-sm">
                <p>info@Algolog.Co</p>
                <p>+1 408 741 2349</p>
                <p>+234 803 395 5912</p>
                <p>+234 706 905 7925</p>
                <p>5, Awol Close Maitama</p>
                <p>Abuja, Nigeria</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h3 className="font-semibold mb-4">Join Our Newsletter</h3>
                <div className="flex">
                  <Input
                    placeholder="Your email address"
                    className="bg-transparent border-gray-600 text-white placeholder-gray-400 rounded-r-none"
                  />
                  <Button className="bg-white text-black hover:bg-gray-100 rounded-l-none">Subscribe</Button>
                </div>
                <p className="text-gray-400 text-sm mt-2">
                  * We'll send you weekly updates for your better engagement.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-800 text-gray-400 text-sm">
              <p>
                © 2025 Algolog Inc. Incorporated in Nigeria under the Companies and Allied Matters Act (CAMA). RC
                6547726
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
