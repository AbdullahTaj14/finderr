"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

interface LocationCardProps {
  location: {
    id: number
    name: string
    type: string
    distance: number
    address: string
    phone: string
    website: string
    rating: number
  }
}

export default function LocationCard({ location }: LocationCardProps) {
  return (
    <motion.div whileHover={{ y: -4, boxShadow: "0 20px 25px -5rgba(0, 0, 0, 0.1)" }} transition={{ duration: 0.3 }}>
      <Card className="p-6 border-blue-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-slate-600 transition-colors">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-blue-900 dark:text-white mb-1">{location.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{location.type}</p>
          </div>
          <motion.div className="flex items-center gap-2" whileHover={{ scale: 1.1 }}>
            <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-3 py-1 rounded-full font-semibold text-sm">
              {location.distance} km
            </span>
          </motion.div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-4 flex items-center gap-2">📍 {location.address}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`text-lg ${i < Math.floor(location.rating) ? "⭐" : "☆"}`}>
                {i < Math.floor(location.rating) ? "★" : "☆"}
              </span>
            ))}
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">{location.rating}</span>
          </div>
        </div>

        <div className="space-y-2 border-t border-gray-200 dark:border-slate-700 pt-4">
          <motion.a
            href={`tel:${location.phone}`}
            whileHover={{ x: 5 }}
            className="flex items-center gap-3 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
          >
            <span className="text-xl">📞</span>
            {location.phone}
          </motion.a>
          <motion.a
            href={`https://${location.website}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5 }}
            className="flex items-center gap-3 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
          >
            <span className="text-xl">🌐</span>
            {location.website}
          </motion.a>
        </div>
      </Card>
    </motion.div>
  )
}
