export interface Ride {
  id: string
  driverName: string
  driverRating: number
  pickup: {
    address: string
    latitude: number
    longitude: number
  }
  dropoff: {
    address: string
    latitude: number
    longitude: number
  }
  date: string
  time: string
  seatsAvailable: number
  pricePerSeat: number
  routeColor?: string
}

export const mockRides: Ride[] = [
  {
    id: '1',
    driverName: 'Ahmed Al-Rashid',
    driverRating: 4.8,
    pickup: {
      address: 'Sultan Qaboos University, Muscat',
      latitude: 23.5896,
      longitude: 58.1735
    },
    dropoff: {
      address: 'City Centre Muscat, Seeb',
      latitude: 23.5820,
      longitude: 58.4070
    },
    date: '2024-01-15',
    time: '14:30',
    seatsAvailable: 3,
    pricePerSeat: 2.5
  },
  {
    id: '2',
    driverName: 'Sarah Johnson',
    driverRating: 4.9,
    pickup: {
      address: 'Mutrah Corniche, Muscat',
      latitude: 23.6190,
      longitude: 58.5650
    },
    dropoff: {
      address: 'Muscat International Airport',
      latitude: 23.5933,
      longitude: 58.2844
    },
    date: '2024-01-15',
    time: '16:00',
    seatsAvailable: 2,
    pricePerSeat: 3.5
  },
  {
    id: '3',
    driverName: 'Mohammed Hassan',
    driverRating: 4.7,
    pickup: {
      address: 'German University of Technology, Al Athaiba',
      latitude: 23.6165,
      longitude: 58.1900
    },
    dropoff: {
      address: 'Qurum City Centre, Muscat',
      latitude: 23.5930,
      longitude: 58.4380
    },
    date: '2024-01-15',
    time: '18:15',
    seatsAvailable: 4,
    pricePerSeat: 2.0
  },
  {
    id: '4',
    driverName: 'Emily Chen',
    driverRating: 4.6,
    pickup: {
      address: 'The University of Nizwa, Nizwa',
      latitude: 22.9333,
      longitude: 57.5333
    },
    dropoff: {
      address: 'Nizwa Souq, Nizwa',
      latitude: 22.9330,
      longitude: 57.5300
    },
    date: '2024-01-15',
    time: '19:30',
    seatsAvailable: 2,
    pricePerSeat: 1.5
  },
  {
    id: '5',
    driverName: 'Omar Al-Zahra',
    driverRating: 4.9,
    pickup: {
      address: 'Sohar University, Sohar',
      latitude: 24.3640,
      longitude: 56.7460
    },
    dropoff: {
      address: 'Sohar Souq, Sohar',
      latitude: 24.3470,
      longitude: 56.7080
    },
    date: '2024-01-15',
    time: '20:00',
    seatsAvailable: 3,
    pricePerSeat: 1.8
  },
  {
    id: '6',
    driverName: 'Lisa Thompson',
    driverRating: 4.5,
    pickup: {
      address: 'Dhofar University, Salalah',
      latitude: 17.0380,
      longitude: 54.1500
    },
    dropoff: {
      address: 'Salalah Gardens Mall, Salalah',
      latitude: 17.0150,
      longitude: 54.0920
    },
    date: '2024-01-15',
    time: '21:15',
    seatsAvailable: 1,
    pricePerSeat: 2.2
  }
]

export const getMockRides = (): Ride[] => {
  return mockRides
}
