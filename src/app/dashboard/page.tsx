import Link from "next/link"
import {
  BookOpen,
  Flame,
  Lightbulb,
  Mic,
  PencilRuler,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { userProgress } from "@/lib/data"

export default function Dashboard() {
  const progressPercentage = (userProgress.lessonsCompleted / userProgress.totalLessons) * 100

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userProgress.dailyStreak} days</div>
            <p className="text-xs text-muted-foreground">
              Keep it up to build a strong learning habit!
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lessons Completed</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userProgress.lessonsCompleted} / {userProgress.totalLessons}</div>
            <p className="text-xs text-muted-foreground">
              Your learning journey progress
            </p>
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Daily Tip</CardTitle>
                <Lightbulb className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">
                    Try practicing a new word every day. Consistency is key!
                </p>
            </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-4">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
          </CardHeader>
          <CardContent className="pb-2">
              <Progress value={progressPercentage} aria-label={`${progressPercentage}% of lessons completed`} />
          </CardContent>
           <CardFooter>
              <p className="text-xs text-muted-foreground">
                You're {Math.round(progressPercentage)}% of the way there!
            </p>
          </CardFooter>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Welcome back, {userProgress.name}!</CardTitle>
              <CardDescription>
                Ready to continue your Malayalam adventure? Pick up where you left off.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/dashboard/lessons">
                Start Learning
                <BookOpen className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground">
                Your next recommended lesson is about <span className="font-semibold text-foreground">Introductions</span>.
             </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Practice Your Pronunciation</CardTitle>
            <CardDescription>
              Use our AI coach to perfect your accent.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button size="sm" className="w-full" asChild>
              <Link href="/dashboard/pronunciation">
                <Mic className="mr-2 h-4 w-4" /> Go to Practice
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
