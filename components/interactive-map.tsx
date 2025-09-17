"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail } from "lucide-react"

export function InteractiveMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: true }}
      className="relative h-96 lg:h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden"
    >
      {/* Interactive Map Embed */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.9999999999995!2d7.4951!3d9.0579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0baf7da48d0b%3A0x99a8fe4168c50bc8!2sMaitama%2C%20Abuja%2C%20Nigeria!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(100%)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0"
      />

      {/* Custom Overlay with Office Info */}
      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-black mb-1">Algolog Headquarters</h3>
            <p className="text-sm text-gray-600 mb-2">5, Awol Close Maitama, Abuja, Nigeria</p>
            <div className="space-y-1 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <Phone className="w-3 h-3" />
                <span>+234 803 395 5912</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail className="w-3 h-3" />
                <span>info@algolog.co</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col space-y-2">
        <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg flex items-center justify-center hover:bg-white transition-colors">
          <span className="text-lg font-bold text-gray-700">+</span>
        </button>
        <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg flex items-center justify-center hover:bg-white transition-colors">
          <span className="text-lg font-bold text-gray-700">−</span>
        </button>
      </div>
    </motion.div>
  )
}
