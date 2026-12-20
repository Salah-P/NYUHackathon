import type { Metadata } from "next"
import { LoginPageClient } from "./login-page-client"

export const metadata: Metadata = {
  title: "Login | Wasla",
  description: "Sign in to your Wasla account",
}

export default function LoginPage() {
  return <LoginPageClient />
}
