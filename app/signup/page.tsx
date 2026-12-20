import type { Metadata } from "next"
import { SignupPageClient } from "./signup-page-client"

export const metadata: Metadata = {
  title: "Sign Up | Wasla",
  description: "Join Wasla and start carpooling with fellow students",
}

export default function SignupPage() {
  return <SignupPageClient />
}
