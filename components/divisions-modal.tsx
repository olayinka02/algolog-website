"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Cpu, Truck, Plane } from "lucide-react"

interface DivisionsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DivisionsModal({ isOpen, onClose }: DivisionsModalProps) {
  const divisions = [
    {
      icon: Cpu,
      title: "Technology",
      description: "Building intelligent solutions for the digital economy.",
    },
    {
      icon: Truck,
      title: "Logistics",
      description: "Smart mobility for modern business.",
    },
    {
      icon: Plane,
      title: "Travel",
      description: "Seamless travel experiences, local and international.",
    },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-6">
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {divisions.map((division, index) => {
                const Icon = division.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.2 + index * 0.2,
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100,
                    }}
                    className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer group"
                  >
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-black mb-3">{division.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{division.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
