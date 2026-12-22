import React from 'react'
import { MapPin, Loader2 } from 'lucide-react'

interface MapLoadingProps {
  message?: string
  className?: string
}

export function MapLoading({ 
  message = "Loading map...", 
  className = "" 
}: MapLoadingProps) {
  return (
    <div className={`flex flex-col items-center justify-center bg-background rounded-lg ${className}`}>
      <div className="relative mb-4">
        {/* Animated map pin */}
        <div className="relative">
          <MapPin className="h-8 w-8 text-primary animate-pulse" />
          <div className="absolute -top-1 -right-1">
            <Loader2 className="h-4 w-4 text-primary animate-spin" />
          </div>
        </div>
        
        {/* Pulsing rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-primary/40 rounded-full animate-ping"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border border-primary/20 rounded-full animate-ping animation-delay-200"></div>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-foreground font-medium mb-1">{message}</p>
        <p className="text-muted-foreground text-sm">Initializing map components...</p>
      </div>
    </div>
  )
}

export default MapLoading
