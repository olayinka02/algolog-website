"use client"

import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerTrigger, DrawerClose, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter } from "@/components/ui/drawer"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { Mountain, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import TopDrawer from "./TopDrawer"




export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  return (
    <nav className="w-full bg-black z-50 px-6 py-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Mountain className="h-6 w-6 text-white" />
          <span className="text-white font-semibold text-lg">Algolog</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className={`transition-colors ${isActive("/") ? "text-white" : "text-gray-300 hover:text-white"}`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${isActive("/about") ? "text-white" : "text-gray-300 hover:text-white"}`}
          >
            About Us
          </Link>
          <Link
            href="/team"
            className={`transition-colors ${isActive("/team") ? "text-white" : "text-gray-300 hover:text-white"}`}
          >
            Team
          </Link>
          <Link
            href="/blog"
            className={`transition-colors ${isActive("/blog") ? "text-white" : "text-gray-300 hover:text-white"}`}
          >
            Blog
          </Link>

          {/* Product Drawer (Top Drawer on desktop) */}
          <Dialog>
            <DialogTrigger asChild>
              <button className="text-gray-300 hover:text-white transition-colors">
                Product
              </button>
            </DialogTrigger>
            <DialogContent className="w-full top-0 translate-y-0 rounded-none">
              {/* Hidden title for accessibility */}
              <VisuallyHidden>
                <DialogTitle>Product Information</DialogTitle>
              </VisuallyHidden>

              <div className="p-6 space-y-4">
                <h2 className="text-xl font-bold">Our Product</h2>
                <p className="text-gray-600">
                  Here you can showcase product features, categories, or quick links.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <Link href="/product1" className="text-black hover:underline">Product 1</Link>
                  <Link href="/product2" className="text-black hover:underline">Product 2</Link>
                  <Link href="/product3" className="text-black hover:underline">Product 3</Link>
                  <Link href="/product4" className="text-black hover:underline">Product 4</Link>
                </div>
              </div>
            </DialogContent>
          </Dialog>

      <TopDrawer />






          <Link href="/contact">
            <Button
              variant="outline"
              className="text-white border-white hover:bg-white hover:text-black bg-transparent"
            >
              Contact Us
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
              <button className="text-white focus:outline-none">
                <Menu className="h-6 w-6" />
              </button>
            </DrawerTrigger>
            <DrawerContent className="bg-white">
              
              <div className="p-6 flex flex-col space-y-6">
                {/* Close Button */}
                <div className="flex justify-end">
                  <DrawerClose asChild>
                    <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200">
                      <X className="h-5 w-5 text-gray-600" />
                    </button>
                  </DrawerClose>
                </div>

                {/* Links */}
                <div className="flex flex-col space-y-4 text-lg">
                  <Link
                    href="/"
                    className={`transition-colors ${isActive("/") ? "text-black font-semibold" : "text-gray-600 hover:text-black"}`}
                    onClick={() => setOpen(false)}
                  >
                    Home
                  </Link>
                  <Link
                    href="/about"
                    className={`transition-colors ${isActive("/about") ? "text-black font-semibold" : "text-gray-600 hover:text-black"}`}
                    onClick={() => setOpen(false)}
                  >
                    About Us
                  </Link>
                  <Link
                    href="/team"
                    className={`transition-colors ${isActive("/team") ? "text-black font-semibold" : "text-gray-600 hover:text-black"}`}
                    onClick={() => setOpen(false)}
                  >
                    Team
                  </Link>
                  <Link
                    href="/blog"
                    className={`transition-colors ${isActive("/blog") ? "text-black font-semibold" : "text-gray-600 hover:text-black"}`}
                    onClick={() => setOpen(false)}
                  >
                    Blog
                  </Link>
                  <Link
                    href="/product"
                    className="text-gray-600 hover:text-black"
                    onClick={() => setOpen(false)}
                  >
                    Product
                  </Link>
                </div>

                {/* Contact Button */}
                <Link href="/contact">
                  <Button
                    variant="default"
                    className="w-full bg-black text-white hover:bg-gray-800"
                    onClick={() => setOpen(false)}
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </nav>
  )
}
