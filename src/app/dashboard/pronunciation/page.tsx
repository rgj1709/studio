import { PronunciationPractice } from '@/components/pronunciation-practice';

export default function PronunciationPage() {
  return (
    <div>
        <div className="mb-6 text-center">
            <h1 className="text-3xl font-bold font-headline">Pronunciation Practice</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
                Improve your Malayalam accent by getting instant feedback from our AI coach.
                Record yourself saying the phrase and see the analysis.
            </p>
        </div>
        <PronunciationPractice />
    </div>
  );
}
