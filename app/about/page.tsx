"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Mountain, Twitter, Linkedin, Instagram, Facebook } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function About() {
  const products = [
    {
      name: "Spacer",
      subtitle: "(workspace automation)",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat.",
      icon: "🚀",
      color: "bg-purple-100",
      iconBg: "bg-purple-500",
    },
    {
      name: "Visora",
      subtitle: "(AI-powered insights)",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat.",
      icon: "👁️",
      color: "bg-green-100",
      iconBg: "bg-green-500",
    },
    {
      name: "Deepthread",
      subtitle: "",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat.",
      icon: "🧵",
      color: "bg-blue-100",
      iconBg: "bg-blue-500",
    },
    {
      name: "Visora",
      subtitle: "(AI-powered insights)",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat.",
      icon: "👁️",
      color: "bg-green-100",
      iconBg: "bg-green-500",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-black py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            About Algolog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto mb-8"
          >
            Algolog is more than a tech company. We are a problem-solving partner, delivering real value across multiple
            industries.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button className="bg-white text-black hover:bg-gray-100 px-8 py-3 text-lg rounded-full">Learn More</Button>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 bg-gray-100 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:w-1/3"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">Our Products</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:w-2/3"
            >
              <p className="text-gray-600 text-lg leading-relaxed">
                Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna
                condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat. Risus morbi
                erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                viewport={{ once: true }}
              >
                <Card className={`p-8 h-full ${product.color} border-0`}>
                  <div className={`w-12 h-12 ${product.iconBg} rounded-lg flex items-center justify-center mb-6`}>
                    <span className="text-white text-xl">{product.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-2">
                    {product.name} {product.subtitle && <span className="text-lg font-normal">{product.subtitle}</span>}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
                  <div className="bg-white rounded-lg p-4 h-48 flex items-center justify-center">
                    <div className="text-gray-400 text-center">
                      <div className="w-full h-32 bg-gray-100 rounded mb-4 flex items-center justify-center">
                        Product Interface Preview
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Empowering Innovation Section */}
      <section className="py-24 bg-white px-6">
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
      </section>

      {/* Decorative Text Overlay */}
      <div className="relative overflow-hidden py-16 bg-gray-50">
        <motion.div
          initial={{ x: -200 }}
          whileInView={{ x: 200 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          viewport={{ once: true }}
          className="whitespace-nowrap"
        >
          <div className="inline-flex items-center space-x-8">
            <span className="text-6xl md:text-8xl font-bold text-gray-200 border-2 border-gray-300 px-8 py-4 transform -rotate-2">
              SMARTER FUTURE.
            </span>
            <span className="text-6xl md:text-8xl font-bold text-black border-2 border-black px-8 py-4 transform rotate-1">
              INNOVATING FOR A SM
            </span>
          </div>
        </motion.div>
      </div>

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
