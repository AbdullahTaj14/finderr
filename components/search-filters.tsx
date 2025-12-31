"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface SearchFiltersProps {
  filters: {
    country: string
    city: string
    locationType: string
    range: number
  }
  setFilters: (filters: any) => void
  onSearch: () => void
  isSearching: boolean
}

const countries = ["India"]

const cities: { [key: string]: string[] } = {
  India: [
    "Mahad",
    "Lonere",
    "Poladpur",
    "Mangaon",
    "Shrivardhan",
    "Harihareshwar",
    "Murud",
    "Dapoli",
    "Chiplun",
    "Khed",
    "Alibaug",
    "Pen",
    "Roha",
    "Panvel",
    "Khopoli",
  ],
}

const locationTypes = [
  "Restaurant",
  "Hospital",
  "Pharmacy",
  "Cafe",
  "Hotel",
  "Gym",
  "Bank",
]

const ranges = [5, 10, 15, 20, 25, 30]

export default function SearchFilters({
  filters,
  setFilters,
  onSearch,
  isSearching,
}: SearchFiltersProps) {
  const availableCities = cities[filters.country] || []

  return (
    <Card className="p-6 sticky top-8 shadow-lg border-blue-100 dark:border-slate-700">
      <h2 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">
        Search Filters
      </h2>

      <div className="space-y-6">
        {/* Country */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <label className="block text-sm font-semibold mb-3">Country</label>
          <select
            value={filters.country}
            onChange={(e) =>
              setFilters({ ...filters, country: e.target.value, city: "" })
            }
            className="w-full px-4 py-2 border rounded-lg"
          >
            <option value="">Select country</option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </motion.div>

        {/* City */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <label className="block text-sm font-semibold mb-3">City</label>
          <select
            value={filters.city}
            disabled={!filters.country}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
            className="w-full px-4 py-2 border rounded-lg disabled:opacity-50"
          >
            <option value="">Select city</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </motion.div>

        {/* Location Type */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <label className="block text-sm font-semibold mb-3">
            Location Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            {locationTypes.map((type) => (
              <motion.button
                key={type}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setFilters({ ...filters, locationType: type })
                }
                className={`px-3 py-2 rounded-lg font-medium ${
                  filters.locationType === type
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {type}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Range */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <label className="block text-sm font-semibold mb-3">
            Search Radius:{" "}
            <span className="text-blue-600">{filters.range} km</span>
          </label>
          <input
            type="range"
            min={5}
            max={30}
            step={5}
            value={filters.range}
            onChange={(e) =>
              setFilters({ ...filters, range: Number(e.target.value) })
            }
            className="w-full"
          />
          <div className="flex justify-between text-xs mt-2">
            {ranges.map((r) => (
              <span key={r}>{r}km</span>
            ))}
          </div>
        </motion.div>

        {/* Button */}
        <Button
          onClick={onSearch}
          disabled={
            !filters.country ||
            !filters.city ||
            !filters.locationType ||
            isSearching
          }
          className="w-full py-3"
        >
          {isSearching ? "Searching..." : "Search Places"}
        </Button>
      </div>
    </Card>
  )
}
