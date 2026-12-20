import type { Metadata } from "next"
import { HomePageClient } from "./home-page-client"

export const metadata: Metadata = {
  title: "Wasla - Safe Student Carpooling in Oman",
  description: "Connect with verified National University of Science and Technology students for safe, affordable carpooling in Oman. Save money, meet friends, travel sustainably.",
}

// Cache control for the landing page
export const revalidate = 3600 // Revalidate every hour

export default function LandingPage() {
  return <HomePageClient />
}