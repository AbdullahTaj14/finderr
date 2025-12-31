"use client"

import { useState, Suspense } from "react"
import SearchFilters from "@/components/search-filters"
import LocationResults from "@/components/location-results"
import { motion } from "framer-motion"
import { indiaLocations } from "./data/indiaLocations"

function PageContent() {
  const [filters, setFilters] = useState({
    country: "",
    city: "",
    locationType: "",
    range: 5,
  })

  const [results, setResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    setIsSearching(true)

    setTimeout(() => {
      const filtered = generateMockResults(filters)
      setResults(filtered)
      setIsSearching(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      <motion.div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-900">
            Find Nearby <span className="text-blue-600">Places</span>
          </h1>
          <p className="text-gray-600 mt-2">
            Discover places around Indian cities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <SearchFilters
              filters={filters}
              setFilters={setFilters}
              onSearch={handleSearch}
              isSearching={isSearching}
            />
          </div>

          <div className="lg:col-span-3">
            <LocationResults
              results={results}
              isSearching={isSearching}
            />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div />}>
      <PageContent />
    </Suspense>
  )
}

/* ---------- INDIA CITY BASED FILTER ---------- */
function generateMockResults(filters: any) {
  return indiaLocations.filter((place) => {
    return (
      place.country === filters.country &&
      place.city === filters.city &&
      place.type === filters.locationType &&
      place.distance <= filters.range
    )
  })
}
