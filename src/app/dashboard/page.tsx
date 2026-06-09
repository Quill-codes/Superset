import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      {/* Dashboard Nav */}
      <header className="sticky top-0 z-50 w-full border-b border-cream-border bg-cream/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-lg tracking-tight">AI Progress Coach</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="pill" size="sm">
              <span className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
                Log Progress
              </span>
            </Button>
            <div className="h-8 w-8 rounded-full bg-charcoal-40 overflow-hidden border border-cream-border flex items-center justify-center text-xs font-bold text-charcoal">
              US
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-[36px] font-semibold tracking-heading text-charcoal mb-2">
            Welcome back, User
          </h1>
          <p className="text-muted">You're on a 4-day tracking streak. Keep it up!</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="flex flex-col gap-1 border-l-2 border-charcoal-40 pl-4">
            <span className="text-sm text-muted">Current Weight</span>
            <span className="text-[36px] font-semibold tracking-heading text-charcoal leading-none">182.4</span>
            <span className="text-xs font-medium text-muted">lbs</span>
          </div>
          <div className="flex flex-col gap-1 border-l-2 border-charcoal-40 pl-4">
            <span className="text-sm text-muted">Weight Change</span>
            <span className="text-[36px] font-semibold tracking-heading text-charcoal leading-none">-1.2</span>
            <span className="text-xs font-medium text-muted">This week</span>
          </div>
          <div className="flex flex-col gap-1 border-l-2 border-charcoal-40 pl-4">
            <span className="text-sm text-muted">Goal Weight</span>
            <span className="text-[36px] font-semibold tracking-heading text-charcoal leading-none">175.0</span>
            <span className="text-xs font-medium text-muted">lbs</span>
          </div>
          <div className="flex flex-col gap-1 border-l-2 border-charcoal-40 pl-4">
            <span className="text-sm text-muted">Current Streak</span>
            <span className="text-[36px] font-semibold tracking-heading text-charcoal leading-none">4</span>
            <span className="text-xs font-medium text-muted">Days</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="md:col-span-2 space-y-8">
            {/* AI Report Card */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Latest AI Insights</CardTitle>
                  <span className="px-3 py-1 bg-charcoal text-cream-offwhite rounded-pill text-xs font-medium shadow-inset-dark">
                    Good Progress
                  </span>
                </div>
                <CardDescription>Generated today based on your latest inputs.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-charcoal text-base">
                  Your weight is trending down slightly, which aligns perfectly with your recomposition goal. You've maintained strength in your main lifts while losing 1.2lbs this week.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-cream-border">
                  <div>
                    <h4 className="text-sm font-semibold mb-2">What's Improving</h4>
                    <ul className="text-sm text-muted space-y-1">
                      <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-charcoal"></span> Waist measurement (-0.5in)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-charcoal"></span> Squat volume
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Recommendation</h4>
                    <p className="text-sm text-muted">
                      You might be plateauing on bench press. Try increasing rest times to 3 minutes for your heavy sets next workout.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Weight Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Weight Trend</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 w-full rounded-md border border-cream-border bg-charcoal-3 flex items-center justify-center">
                  <span className="text-muted text-sm">Chart Placeholder</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Button variant="ghost" className="justify-start">Log Body Weight</Button>
                <Button variant="ghost" className="justify-start">Add Progress Photo</Button>
                <Button variant="ghost" className="justify-start">Record Workout</Button>
              </CardContent>
            </Card>

            {/* Recent Workouts */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Workouts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-cream-border pb-3">
                    <div>
                      <p className="font-medium text-sm text-charcoal">Upper Body Power</p>
                      <p className="text-xs text-muted">Yesterday</p>
                    </div>
                    <span className="text-sm text-charcoal font-medium">12 sets</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-cream-border pb-3">
                    <div>
                      <p className="font-medium text-sm text-charcoal">Lower Body Hypertrophy</p>
                      <p className="text-xs text-muted">3 days ago</p>
                    </div>
                    <span className="text-sm text-charcoal font-medium">16 sets</span>
                  </div>
                  <Button variant="cream" size="sm" className="w-full mt-2">View History</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
