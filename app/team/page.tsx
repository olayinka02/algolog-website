"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Mountain, Twitter, Linkedin, Instagram, Facebook } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Team() {
  const teamMembers = [
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-man-in-blue-suit.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-man-in-brown-sweater-with-glass.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-woman-in-striped-shirt.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-man-in-blue-suit.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-man-in-brown-sweater-with-glass.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-woman-in-striped-shirt.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-man-in-blue-suit.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-man-in-brown-sweater-with-glass.jpg",
    },
    {
      name: "James John",
      title: "Chief Executive Officer",
      email: "jamesjohn@gmail.com",
      description:
        "Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat.",
      image: "/professional-black-woman-in-striped-shirt.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-black py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Our Team</h1>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:w-1/2"
            >
              <p className="text-gray-300 text-lg leading-relaxed">
                Felis sed amet eget aliquam cursus placerat. Risus morbi erat sed cursibus suscipit a odio magna
                condimentum amet eget aliquam cursus placerat. Felis sed amet eget aliquam cursus placerat. Risus morbi
                erat sed cursibus suscipit a odio magna condimentum amet eget aliquam cursus placerat.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="py-24 bg-gray-100 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * (index % 3) }}
                viewport={{ once: true }}
              >
                <Card className="bg-white border-0 shadow-lg overflow-hidden h-full">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-black mb-1">{member.name}</h3>
                    <p className="text-gray-600 text-sm mb-1">( {member.title} )</p>
                    <p className="text-gray-500 text-sm mb-4">{member.email}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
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
