"use client"

export default function Footer() {
  return (
    <footer className="w-full bg-background text-foreground py-10 mt-16 border-t border-border">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8 px-4">
        <div className="flex items-center gap-3 mb-2 md:mb-0">
          <div className="wasla-logo-text">WASLA</div>
        </div>
        <div className="flex flex-col items-center md:items-end">
          <span className="app-footer-tagline mb-2">Wasla — your circle on the move.</span>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Wasla. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
