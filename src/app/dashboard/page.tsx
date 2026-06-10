import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/navigation";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <Navigation />

      <main className="max-w-[1440px] mx-auto px-10 py-16">
        {/* Welcome Section */}
        <div className="mb-16">
          <h1 className="text-h2 md:text-h1 font-normal tracking-normal text-white uppercase mb-4">
            WELCOME BACK
          </h1>
          <p className="text-body text-ash normal-case">SYSTEM STATUS: 4-DAY TRACKING STREAK ACTIVE.</p>
          <div className="h-[1px] w-16 bg-lambo-gold mt-6"></div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-dark-iron mb-16 border border-dark-iron">
          <div className="bg-black p-6 flex flex-col">
            <span className="text-label text-ash uppercase tracking-wide mb-2">CURRENT WEIGHT</span>
            <div className="flex items-baseline gap-2">
              <span className="text-h2 text-white leading-none">182.4</span>
              <span className="text-caption text-ash">LBS</span>
            </div>
          </div>
          <div className="bg-black p-6 flex flex-col">
            <span className="text-label text-ash uppercase tracking-wide mb-2">WEIGHT CHANGE</span>
            <div className="flex items-baseline gap-2">
              <span className="text-h2 text-cyan-pulse leading-none">-1.2</span>
              <span className="text-caption text-ash">THIS WEEK</span>
            </div>
          </div>
          <div className="bg-black p-6 flex flex-col">
            <span className="text-label text-ash uppercase tracking-wide mb-2">GOAL WEIGHT</span>
            <div className="flex items-baseline gap-2">
              <span className="text-h2 text-white leading-none">175.0</span>
              <span className="text-caption text-ash">LBS</span>
            </div>
          </div>
          <div className="bg-black p-6 flex flex-col">
            <span className="text-label text-ash uppercase tracking-wide mb-2">CURRENT STREAK</span>
            <div className="flex items-baseline gap-2">
              <span className="text-h2 text-lambo-gold leading-none">4</span>
              <span className="text-caption text-ash">DAYS</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* AI Report Card */}
            <Card padding="lg">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle>LATEST AI INSIGHTS</CardTitle>
                <span className="px-3 py-1 bg-charcoal border border-ash/30 text-white text-micro uppercase tracking-wide">
                  GOOD PROGRESS
                </span>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-white text-body-lg normal-case leading-relaxed">
                  Your weight is trending down slightly, which aligns perfectly with your recomposition goal. You've maintained strength in your main lifts while losing 1.2lbs this week.
                </p>
                <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-dark-iron">
                  <div>
                    <h4 className="text-caption text-ash uppercase tracking-wide mb-4">WHAT'S IMPROVING</h4>
                    <ul className="text-body text-white space-y-3 normal-case">
                      <li className="flex items-start gap-3">
                        <span className="text-cyan-pulse mt-1">►</span> Waist measurement (-0.5in)
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-cyan-pulse mt-1">►</span> Squat volume (+5%)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-caption text-ash uppercase tracking-wide mb-4">RECOMMENDATION</h4>
                    <p className="text-body text-smoke normal-case">
                      You might be plateauing on bench press. Try increasing rest times to 3 minutes for your heavy sets next workout.
                    </p>
                  </div>
                </div>
                <div className="pt-4">
                  <Button variant="ghost" size="sm">VIEW FULL REPORT</Button>
                </div>
              </CardContent>
            </Card>

            {/* Weight Chart Placeholder */}
            <Card padding="lg">
              <CardHeader>
                <CardTitle>WEIGHT TREND</CardTitle>
                <CardDescription className="uppercase tracking-wide">LAST 30 DAYS</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80 w-full border border-dark-iron bg-black flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#333 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
                  <span className="text-ash text-caption uppercase tracking-widest z-10">TELEMETRY DATA UNAVAILABLE</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <Card padding="lg">
              <CardHeader>
                <CardTitle>QUICK ACTIONS</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Button variant="primary" className="w-full justify-between">
                  LOG BODY WEIGHT
                  <span className="text-black font-bold">→</span>
                </Button>
                <Button variant="ghost" className="w-full justify-between">
                  ADD PROGRESS PHOTO
                  <span className="text-white font-bold">→</span>
                </Button>
                <Button variant="ghost" className="w-full justify-between">
                  RECORD WORKOUT
                  <span className="text-white font-bold">→</span>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Workouts */}
            <Card padding="lg">
              <CardHeader>
                <CardTitle>RECENT WORKOUTS</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex justify-between items-start border-b border-dark-iron pb-4">
                    <div>
                      <p className="font-normal text-body text-white uppercase tracking-wide">UPPER BODY POWER</p>
                      <p className="text-label text-ash mt-1 tracking-wide">YESTERDAY</p>
                    </div>
                    <span className="text-label text-lambo-gold bg-lambo-gold/10 px-2 py-1 tracking-wide">12 SETS</span>
                  </div>
                  <div className="flex justify-between items-start border-b border-dark-iron pb-4">
                    <div>
                      <p className="font-normal text-body text-white uppercase tracking-wide">LOWER HYPERTROPHY</p>
                      <p className="text-label text-ash mt-1 tracking-wide">3 DAYS AGO</p>
                    </div>
                    <span className="text-label text-lambo-gold bg-lambo-gold/10 px-2 py-1 tracking-wide">16 SETS</span>
                  </div>
                  <Button variant="white" size="sm" className="w-full mt-4">VIEW ALL HISTORY</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
