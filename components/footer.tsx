"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mountain, Twitter, Linkedin, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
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
                <a href="/about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white">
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
              <p className="text-gray-400 text-sm mt-2">* We'll send you weekly updates for your better engagement.</p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-gray-400 text-sm">
            <p>
              © 2025 Algolog Inc. Incorporated in Nigeria under the Companies and Allied Matters Act (CAMA). RC 6547726
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
