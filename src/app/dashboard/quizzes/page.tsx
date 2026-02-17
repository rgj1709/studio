'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { quizzes, type Quiz } from '@/lib/data';
import { CheckCircle, XCircle } from 'lucide-react';

export default function QuizzesPage() {
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!selectedQuiz) {
    return (
      <div>
        <div className="mb-6">
            <h1 className="text-3xl font-bold font-headline">Quizzes</h1>
            <p className="text-muted-foreground">Test your knowledge with these quizzes.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quizzes.map((quiz) => (
            <Card key={quiz.id}>
              <CardHeader>
                <CardTitle>{quiz.title}</CardTitle>
                <CardDescription>A short quiz about {quiz.title.replace(' Quiz', '')}.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button onClick={() => setSelectedQuiz(quiz)} className="w-full">
                  Start Quiz
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  const currentQuestion = selectedQuiz.questions[currentQuestionIndex];

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };
  
  const handleRetake = () => {
    setSelectedQuiz(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setSubmitted(false);
  }

  if (submitted) {
    const score = selectedQuiz.questions.reduce((correct, q) => {
        return selectedAnswers[q.id] === q.correctAnswer ? correct + 1 : correct;
    }, 0);
    const totalQuestions = selectedQuiz.questions.length;

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="text-2xl">Quiz Results</CardTitle>
                <CardDescription>You scored {score} out of {totalQuestions}!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {selectedQuiz.questions.map(q => {
                    const selected = selectedAnswers[q.id];
                    const isCorrect = selected === q.correctAnswer;
                    return (
                        <div key={q.id} className="p-4 border rounded-lg">
                            <p className="font-medium">{q.question}</p>
                            <p className={isCorrect ? 'text-green-600' : 'text-red-600'}>
                                {isCorrect ? 'Correct!' : 'Incorrect.'} Your answer: {selected}
                            </p>
                            {!isCorrect && <p className="text-sm text-muted-foreground">Correct answer: {q.correctAnswer}</p>}
                        </div>
                    );
                })}
                 <Button onClick={handleRetake} className="w-full mt-4">Take Another Quiz</Button>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{selectedQuiz.title}</CardTitle>
        <CardDescription>Question {currentQuestionIndex + 1} of {selectedQuiz.questions.length}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p className="text-lg font-semibold">{currentQuestion.question}</p>
          <RadioGroup
            value={selectedAnswers[currentQuestion.id]}
            onValueChange={(value) => handleAnswerSelect(currentQuestion.id, value)}
          >
            {currentQuestion.options.map((option) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={option} />
                <Label htmlFor={option} className="text-base">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
         <Button variant="outline" onClick={() => setSelectedQuiz(null)}>Back to Quizzes</Button>
        {currentQuestionIndex < selectedQuiz.questions.length - 1 ? (
          <Button onClick={() => setCurrentQuestionIndex(prev => prev + 1)} disabled={!selectedAnswers[currentQuestion.id]}>
            Next
          </Button>
        ) : (
          <Button onClick={handleSubmit} className="bg-accent text-accent-foreground hover:bg-accent/90" disabled={!selectedAnswers[currentQuestion.id]}>
            Submit
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
