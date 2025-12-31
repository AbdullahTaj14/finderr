"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import LocationCard from "@/components/location-card"

interface LocationResultsProps {
  results: any[]
  isSearching: boolean
}

export default function LocationResults({ results, isSearching }: LocationResultsProps) {
  return (
    <div className="space-y-6">
      {isSearching ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center justify-center py-20"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
            />
            <p className="text-gray-600 dark:text-gray-400 font-medium">Finding nearby places...</p>
          </div>
        </motion.div>
      ) : results.length > 0 ? (
        <>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold text-gray-900 dark:text-white"
          >
            {results.length} Places Found
          </motion.h2>
          <div className="grid gap-4">
            {results.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <LocationCard location={location} />
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        <Card className="p-12 text-center border-dashed border-2 border-gray-300 dark:border-slate-600">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              👀 Select filters and click "Search Places" to find nearby locations
            </p>
          </motion.div>
        </Card>
      )}
    </div>
  )
}
