import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { FallingPattern } from "@/components/ui/falling-pattern";
import { Footer } from "@/components/footer";
import { ImageComparison } from "@/components/ui/image-comparison";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans uppercase">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section - True Black, cinematic spacing */}
        <section className="relative min-h-screen flex flex-col justify-center px-10 overflow-hidden bg-black pt-24 pb-12">
          <div className="absolute inset-0 z-0">
            <FallingPattern color="#FFC000" backgroundColor="#000000" duration={15} />
          </div>
          <div className="max-w-[1440px] w-full mx-auto flex flex-col items-center text-center relative z-10">
            <h1 className="text-display-2 md:text-hero font-normal tracking-normal leading-display text-white mb-8 uppercase">
              WEIGHT<br />
              <span className="text-lambo-gold">FOR ME ?</span>
            </h1>
            <p className="text-body-lg text-ash max-w-2xl mb-12 leading-body normal-case">
              Stop guessing if your workouts are working. Track your weight, measurements, and photos. Let our AI analyze your data and tell you exactly how to break through your plateaus.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/signup">
                <Button size="large">START CONFIGURATION</Button>
              </Link>
              <Link href="#features">
                <Button variant="ghost" size="large">DISCOVER MORE</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Section - Surface Layering */}
        <section id="features" className="py-24 px-10 max-w-[1440px] mx-auto bg-black relative z-10">
          <div className="mb-20">
            <h2 className="text-h2 md:text-h1 font-normal tracking-normal leading-heading text-white">
              AM I ACTUALLY MAKING PROGRESS?
            </h2>
            <div className="h-[1px] w-24 bg-lambo-gold mt-8"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card padding="lg">
              <CardHeader>
                <CardTitle>INTELLIGENT TRACKING</CardTitle>
                <div className="h-10 w-10 border border-ash/30 flex items-center justify-center mt-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter" className="text-white"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="normal-case">Log your weight, measurements, and workouts. We build a comprehensive profile of your fitness journey.</CardDescription>
              </CardContent>
            </Card>

            <Card padding="lg">
              <CardHeader>
                <CardTitle>AI PROGRESS REPORTS</CardTitle>
                <div className="h-10 w-10 border border-ash/30 flex items-center justify-center mt-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter" className="text-white"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="normal-case">Get weekly breakdowns. Are you plateauing? Gaining fat instead of muscle? The AI will tell you exactly what's happening.</CardDescription>
              </CardContent>
            </Card>

            <Card padding="lg">
              <CardHeader>
                <CardTitle>VISUAL TIMELINES</CardTitle>
                <div className="h-10 w-10 border border-ash/30 flex items-center justify-center mt-6">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" strokeLinejoin="miter" className="text-white"><rect width="18" height="18" x="3" y="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086L6 21"/></svg>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="normal-case">Upload front, side, and back photos. We'll generate comparison sliders to highlight your visual transformation.</CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Visual Transformation Section */}
        <section className="py-24 px-10 max-w-[1440px] mx-auto bg-black relative z-10 border-t border-dark-iron">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-h2 md:text-h1 font-normal tracking-normal leading-heading text-white mb-6">
                SEE THE CHANGE.<br />
                <span className="text-lambo-gold">STAY MOTIVATED.</span>
              </h2>
              <p className="text-body-lg text-ash max-w-xl mb-10 normal-case">
                Upload progress photos and visually track your transformation over time. The mirror lies, but the side-by-side data doesn't.
              </p>
              
              {/* Timeline dots (decorative) */}
              <div className="flex items-center gap-4 mt-8">
                <div className="h-2 w-2 rounded-full bg-ash"></div>
                <div className="h-[1px] w-8 bg-dark-iron"></div>
                <div className="h-2 w-2 rounded-full bg-ash"></div>
                <div className="h-[1px] w-8 bg-dark-iron"></div>
                <div className="h-2 w-2 rounded-full bg-lambo-gold shadow-[0_0_8px_rgba(255,192,0,0.8)]"></div>
                <div className="h-[1px] w-8 bg-dark-iron"></div>
                <div className="h-2 w-2 rounded-full bg-dark-iron"></div>
              </div>
            </div>
            
            <div className="border border-dark-iron p-2 bg-charcoal">
              <ImageComparison 
                beforeImage="/images/day1.png"
                afterImage="/images/day90.png"
                beforeLabel="Day 1"
                afterLabel="Day 90"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-10 bg-dark-iron mt-24">
          <div className="max-w-[1440px] mx-auto flex flex-col items-start">
            <h2 className="text-h2 md:text-h1 font-normal tracking-normal mb-8">
              READY TO BREAK THROUGH?
            </h2>
            <p className="text-body-lg text-ash max-w-2xl mb-12 normal-case">
              Join thousands of others who stopped guessing and started knowing. The data doesn't lie.
            </p>
            <Link href="/signup">
              <Button size="large">CREATE FREE ACCOUNT</Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
