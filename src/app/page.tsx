import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream text-charcoal flex flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-transparent bg-cream/80 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-charcoal flex items-center justify-center text-cream font-bold text-lg">
              AI
            </div>
            <span className="font-semibold text-lg tracking-tight">Gym Progress Coach</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm hover:text-charcoal-82 transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm hover:text-charcoal-82 transition-colors">How it works</Link>
            <Link href="#pricing" className="text-sm hover:text-charcoal-82 transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/signin">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-40 md:pt-48 md:pb-56 px-6 overflow-hidden">
          {/* Subtle warm decorative background gradient */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-50/40 via-cream to-cream opacity-70"></div>
          
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-[60px] font-semibold tracking-hero leading-[1.05] text-charcoal mb-8 text-balance">
              Upload your progress.<br />Understand what it means.
            </h1>
            <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
              Stop guessing if your workouts are working. Track your weight, measurements, and photos. Let our AI analyze your data and tell you exactly how to break through your plateaus.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button className="h-12 px-8 text-base">Start Tracking Progress</Button>
              </Link>
              <Link href="#features">
                <Button variant="ghost" className="h-12 px-8 text-base">See how it works</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Section */}
        <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[48px] font-semibold tracking-display text-charcoal mb-6">
              Am I actually making progress?
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              We replace generic workout logs with actionable, AI-driven insights tailored to your unique body data.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-cream-border flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-charcoal"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
                </div>
                <CardTitle>Intelligent Tracking</CardTitle>
                <CardDescription>Log your weight, measurements, and workouts. We build a comprehensive profile of your fitness journey.</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-cream-border flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-charcoal"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                </div>
                <CardTitle>AI Progress Reports</CardTitle>
                <CardDescription>Get weekly breakdowns. Are you plateauing? Gaining fat instead of muscle? The AI will tell you exactly what's happening.</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-cream-border flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-charcoal"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                </div>
                <CardTitle>Visual Timelines</CardTitle>
                <CardDescription>Upload front, side, and back photos. We'll generate comparison sliders to highlight your visual transformation.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center bg-charcoal text-cream-offwhite rounded-container p-12 md:p-20 shadow-soft-focus">
            <h2 className="text-4xl md:text-[48px] font-semibold tracking-display mb-6">
              Ready to break through?
            </h2>
            <p className="text-lg text-charcoal-40 max-w-2xl mx-auto mb-10 opacity-80">
              Join thousands of others who stopped guessing and started knowing.
            </p>
            <Link href="/signup">
              <Button className="h-12 px-8 text-base bg-cream text-charcoal hover:bg-cream/90 shadow-none">
                Create Free Account
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-cream-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-charcoal">AI Gym Progress Coach</span>
          </div>
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} AI Gym Progress Coach. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
