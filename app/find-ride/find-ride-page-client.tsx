"use client"

import { useState, useEffect, lazy, Suspense } from "react"
import dynamic from "next/dynamic"
import { RideCard } from "@/components/find-ride/ride-card"
import { EmptyState } from "@/components/ui/empty-state"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button as UIButton } from "@/components/ui/button"
// Use client-only calendar to avoid SSR markup issues
const Calendar = dynamic(() => import("@/components/ui/calendar").then(m => m.Calendar), { ssr: false })
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { SearchX, Map, List, ArrowLeft, Filter, X } from "lucide-react"
// Use mock rides with pickup/dropoff + lat/lng for map compatibility
import { getMockRides } from "@/lib/mock-rides"
import type { Ride } from "@/lib/mock-rides"
import { ACTIVE_UNIVERSITIES } from "@/lib/universities"

// Lazy load map components
const RideListMap = lazy(() => import("@/components/maps/ride-list-map"))
const SingleRideMap = lazy(() => import("@/components/maps/single-ride-map"))

interface SearchFilters {
  from: string
  to: string
  date: string
  gender: string
  university: string
}

export function FindRidePageClient() {
  const [filters, setFilters] = useState<SearchFilters>({
    from: "",
    to: "",
    date: "",
    gender: "any",
    university: "all",
  })
  const [rides, setRides] = useState<Ride[]>([])
  const [filteredRides, setFilteredRides] = useState<Ride[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"list" | "map">("list")
  const [selectedRide, setSelectedRide] = useState<Ride | null>(null)
  const [isSingleRideModalOpen, setIsSingleRideModalOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Load rides data
  useEffect(() => {
    setIsLoading(true)
    
    // Simulate API call with timeout
    setTimeout(() => {
      try {
        const mockRides = getMockRides()
        setRides(mockRides)
        setFilteredRides(mockRides)
        setIsLoading(false)
      } catch (error) {
        console.error('Failed to load rides:', error)
        setRides([])
        setFilteredRides([])
        setIsLoading(false)
      }
    }, 1000)
  }, [])

  // Filter rides based on search criteria
  useEffect(() => {
    let filtered = rides

    if (filters.from) {
      filtered = filtered.filter(ride => 
        ride.pickup?.address?.toLowerCase().includes(filters.from.toLowerCase())
      )
    }

    if (filters.to) {
      filtered = filtered.filter(ride => 
        ride.dropoff?.address?.toLowerCase().includes(filters.to.toLowerCase())
      )
    }

    if (filters.date) {
      filtered = filtered.filter(ride => ride.date === filters.date)
    }

    if (filters.gender !== "any") {
      // Note: This would need to be added to the Ride interface
      // filtered = filtered.filter(ride => ride.genderPreference === filters.gender)
    }

    if (filters.university !== "all") {
      // Note: This would need to be added to the Ride interface
      // filtered = filtered.filter(ride => ride.university === filters.university)
    }

    setFilteredRides(filtered)
  }, [rides, filters])

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      from: "",
      to: "",
      date: "",
      gender: "any",
      university: "all",
    })
  }

  // Check if any filters are applied
  const hasActiveFilters = filters.from || filters.to || filters.date || filters.gender !== "any" || filters.university !== "all"

  // Handle ride selection from map
  const handleRideSelect = (rideId: string) => {
    const ride = filteredRides.find(r => r.id === rideId)
    if (ride) {
      setSelectedRide(ride)
      setIsSingleRideModalOpen(true)
    }
  }

  // Handle ride request from map
  const handleRideRequest = (rideId: string) => {
    console.log('Requesting ride:', rideId)
    alert(`Request sent for ride ${rideId}`)
  }

  // Handle viewing ride details in modal
  const handleViewRideDetails = (ride: Ride) => {
    setSelectedRide(ride)
    setIsSingleRideModalOpen(true)
  }

  // Handle closing single ride modal
  const handleCloseSingleRideModal = () => {
    setIsSingleRideModalOpen(false)
    setSelectedRide(null)
  }

  // Handle ride request from modal
  const handleRequestRideFromModal = (rideId: string) => {
    handleRideRequest(rideId)
    handleCloseSingleRideModal()
  }

  // Handle back to list view
  const handleBackToList = () => {
    setViewMode("list")
  }

  return (
    <div className="min-h-screen bg-light-bg">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3">Find a Ride</h1>
          <p className="text-lg text-secondary-gray">Search for rides and connect with fellow students</p>
        </div>

        {/* Search Filters */}
        <Card className="mb-8 shadow-sm border-0 text-foreground" style={{ backgroundColor: '#171717', background: '#171717' }}>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Filter className="h-5 w-5 text-accent-red" />
                </div>
                <div>
                  <CardTitle className="text-xl text-foreground">Search Filters</CardTitle>
                  <CardDescription className="mt-1 text-muted-foreground">Refine your search to find the perfect ride</CardDescription>
                </div>
              </div>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {Object.values(filters).filter(v => v && v !== "any" && v !== "all").length} filters
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="h-4 w-4 p-0 hover:bg-transparent"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden"
              >
                {showFilters ? "Hide" : "Show"} Filters
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className={`space-y-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* From */}
            <div className="space-y-2">
              <Label htmlFor="from" className="text-foreground">From</Label>
              <Input
                id="from"
                placeholder="Pickup location"
                value={filters.from}
                onChange={(e) => setFilters(prev => ({ ...prev, from: e.target.value }))}
                className="bg-background text-foreground border-primary"
              />
            </div>

            {/* To */}
            <div className="space-y-2">
              <Label htmlFor="to" className="text-foreground">To</Label>
              <Input
                id="to"
                placeholder="Destination"
                value={filters.to}
                onChange={(e) => setFilters(prev => ({ ...prev, to: e.target.value }))}
                className="bg-background text-foreground border-primary"
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label htmlFor="date" className="text-foreground">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <UIButton
                    variant="outline"
                    id="date"
                    className="w-full justify-start text-left font-normal rounded-xl border-2 transition-all duration-200 bg-background text-foreground hover:bg-background/80 hover:text-foreground border-border"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {filters.date ? format(new Date(filters.date), 'PPP') : <span>Select a date</span>}
                  </UIButton>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-background text-foreground border-border" align="start">
                  <Calendar
                    mode="single"
                    selected={filters.date ? new Date(filters.date) : undefined}
                    onSelect={(date) => {
                      const iso = date ? format(date, 'yyyy-MM-dd') : ''
                      setFilters(prev => ({ ...prev, date: iso }))
                    }}
                    autoFocus
                    captionLayout="dropdown"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label htmlFor="gender" className="text-foreground">Gender</Label>
              <Select value={filters.gender} onValueChange={(value) => setFilters(prev => ({ ...prev, gender: value }))}>
                <SelectTrigger className="bg-background text-foreground border-primary">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent className="bg-background text-foreground border-primary">
                  <SelectItem value="any" className="text-foreground hover:bg-card">Any</SelectItem>
                  <SelectItem value="male" className="text-foreground hover:bg-card">Male</SelectItem>
                  <SelectItem value="female" className="text-foreground hover:bg-card">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* University */}
            <div className="space-y-2">
              <Label htmlFor="university" className="text-foreground">University</Label>
              <Select value={filters.university} onValueChange={(value) => setFilters(prev => ({ ...prev, university: value }))}>
                <SelectTrigger className="bg-background text-foreground border-primary">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent className="bg-background text-foreground border-primary">
                  <SelectItem value="all" className="text-foreground hover:bg-card">All Universities</SelectItem>
                  {ACTIVE_UNIVERSITIES.map((university) => (
                    <SelectItem key={university.value} value={university.value} className="text-foreground hover:bg-card">
                      {university.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

        {/* View Toggle and Results */}
        <div className="space-y-6">
          {/* View Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 text-foreground rounded-lg shadow-sm border border-primary" style={{ backgroundColor: '#171717', background: '#171717' }}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-foreground">
                  {filteredRides.length}
                </span>
                <span className="text-muted-foreground">
                  {filteredRides.length === 1 ? "ride" : "rides"} found
                </span>
              </div>
              {hasActiveFilters && (
                <Badge variant="secondary" className="bg-primary/10 text-primary border-border">
                  Filtered
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-3">
              {viewMode === "map" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleBackToList}
                  className="flex items-center gap-2 border-border hover:bg-background"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to List
                </Button>
              )}
              
              <div className="flex items-center bg-light-bg rounded-lg p-1">
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={`flex items-center gap-2 transition-all duration-200 ${
                    viewMode === "list" 
                      ? "bg-primary shadow-sm text-primary-foreground" 
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <List className="h-4 w-4" />
                  <span className="hidden sm:inline">List View</span>
                </Button>
                <Button
                  variant={viewMode === "map" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("map")}
                  className={`flex items-center gap-2 transition-all duration-200 ${
                    viewMode === "map" 
                      ? "bg-primary shadow-sm text-primary-foreground" 
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  <Map className="h-4 w-4" />
                  <span className="hidden sm:inline">Map View</span>
                </Button>
              </div>
            </div>
          </div>

        {/* Content */}
        {isLoading ? (
          <div className="min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent mx-auto"></div>
              <p className="text-muted-foreground font-medium">Loading rides...</p>
            </div>
          </div>
        ) : filteredRides.length === 0 ? (
          <div className="min-h-[400px] flex items-center justify-center rounded-lg border border-dashed border-border bg-background/30">
            <EmptyState
              icon={SearchX}
              title="No rides found"
              description={
                hasActiveFilters 
                  ? "Try adjusting your search filters to find more rides"
                  : "No rides are available right now. Check back later for new ride opportunities."
              }
              action={hasActiveFilters ? {
                label: "Clear Filters",
                onClick: clearFilters,
                variant: "primary"
              } : undefined}
            />
          </div>
        ) : (
          <>
            {/* List View */}
            {viewMode === "list" && (
              <div className="space-y-6 transition-all duration-500 ease-in-out transform">
                {filteredRides.map((ride, index) => (
                  <div
                    key={ride.id}
                    className="transform transition-all duration-300 ease-out"
                    style={{
                      animationDelay: `${index * 50}ms`,
                      animation: 'fadeInUp 0.5s ease-out forwards'
                    }}
                  >
                    <RideCard 
                      ride={ride} 
                      onViewOnMap={handleViewRideDetails}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Map View */}
            {viewMode === "map" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 transition-all duration-500 ease-in-out transform">
                {/* Map */}
                <div className="lg:col-span-2">
                  <Card className="shadow-lg border-0 overflow-hidden">
                    <CardHeader className="bg-card border-b border-border">
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <div className="p-2 bg-primary/15 rounded-lg">
                          <Map className="h-5 w-5 text-primary" />
                        </div>
                        Available Rides on Map
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        Click on numbered markers to view ride details and request rides
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <Suspense fallback={
                        <div className="h-[600px] bg-background flex items-center justify-center">
                          <div className="text-center">
                            <div className="relative mb-4">
                              <div className="h-8 w-8 text-primary animate-pulse flex items-center justify-center mx-auto">
                                📍
                              </div>
                              <div className="absolute -top-1 -right-1">
                                <div className="h-4 w-4 text-primary animate-spin border-2 border-primary border-t-transparent rounded-full"></div>
                              </div>
                            </div>
                            <p className="text-muted-foreground font-medium">Loading interactive map...</p>
                            <p className="text-muted-foreground text-sm mt-1">This may take a few seconds</p>
                          </div>
                        </div>
                      }>
                        <RideListMap
                          rides={filteredRides}
                          onRideSelect={handleRideSelect}
                          onRideRequest={handleRideRequest}
                          className="w-full"
                        />
                      </Suspense>
                    </CardContent>
                  </Card>
                </div>

                {/* Side Panel / Bottom Sheet */}
                <div className="lg:col-span-1">
                  <Card className="h-fit shadow-lg border-0">
                    <CardHeader className="bg-card border-b border-border">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <div className="p-1.5 bg-primary/15 rounded-md">
                          <List className="h-4 w-4 text-primary" />
                        </div>
                        Ride List
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">
                        {filteredRides.length} rides available
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 space-y-4 max-h-[600px] overflow-y-auto">
                      {filteredRides.map((ride, index) => (
                        <div 
                          key={ride.id} 
                          className="border border-border rounded-lg p-4 hover:bg-background hover:border-border transition-all duration-200 cursor-pointer group"
                          onClick={() => handleViewRideDetails(ride)}
                          style={{
                            animationDelay: `${index * 100}ms`,
                            animation: 'fadeInUp 0.5s ease-out forwards'
                          }}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 bg-primary/15 rounded-full flex items-center justify-center text-primary font-semibold text-sm">
                                {index + 1}
                              </div>
                              <div>
                                <div className="font-medium text-sm text-foreground">{ride.driverName}</div>
                                <div className="flex items-center gap-1">
                                  <span className="text-yellow-400 text-xs">★</span>
                                  <span className="text-xs text-muted-foreground">{ride.driverRating.toFixed(1)}</span>
                                </div>
                              </div>
                            </div>
                            <Badge variant="secondary" className="text-xs bg-primary/15 text-primary-hover">
                              {ride.seatsAvailable} seats
                            </Badge>
                          </div>
                          
                          <div className="text-xs text-muted-foreground mb-3 leading-relaxed">
                            <div className="truncate">{ride.pickup.address}</div>
                            <div className="text-center text-muted-foreground my-1">↓</div>
                            <div className="truncate">{ride.dropoff.address}</div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="text-lg font-bold text-primary">
                              OMR {ride.pricePerSeat}
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs border-border text-primary-hover hover:bg-card group-hover:border-primary"
                            >
                              View Route
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </>
        )}
        </div>
      </div>

      {/* Single Ride Map Modal */}
      <Suspense fallback={null}>
        <SingleRideMap
          ride={selectedRide}
          isOpen={isSingleRideModalOpen}
          onClose={handleCloseSingleRideModal}
          onRequestRide={handleRequestRideFromModal}
        />
      </Suspense>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animation-delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
    </div>
  )
}