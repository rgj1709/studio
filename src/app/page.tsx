import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Bot, CheckCircle, Flame } from 'lucide-react';
import Link from 'next/link';
import Logo from '@/components/logo';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center">
        <div className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold font-headline text-primary">
            Malayalam Mastery
          </h1>
        </div>
      </header>
      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-6xl font-bold font-headline tracking-tight mb-4">
              Unlock the Beauty of Malayalam
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Your personalized journey to mastering the Malayalam language, from basic alphabet to fluent conversation, made easy and fun.
            </p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/login">Get Started for Free</Link>
            </Button>
          </div>
        </section>

        <section className="py-20 bg-secondary/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold font-headline">Why Malayalam Mastery?</h3>
              <p className="text-muted-foreground mt-2">All the tools you need for language fluency in one place.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<BookOpen className="h-10 w-10 text-primary" />}
                title="Interactive Lessons"
                description="Engaging, structured lessons that build your knowledge from the ground up."
              />
              <FeatureCard
                icon={<CheckCircle className="h-10 w-10 text-primary" />}
                title="Fun Quizzes"
                description="Test your understanding with multiple-choice quizzes and track your progress."
              />
              <FeatureCard
                icon={<Bot className="h-10 w-10 text-primary" />}
                title="AI Pronunciation Coach"
                description="Perfect your accent with instant feedback from our advanced AI tutor."
              />
              <FeatureCard
                icon={<Flame className="h-10 w-10 text-primary" />}
                title="Stay Motivated"
                description="Build a learning habit with daily streaks and see your progress visually."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Malayalam Mastery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="text-center items-center p-6">
      <CardHeader className="items-center">
        <div className="p-4 bg-primary/10 rounded-full mb-4">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
