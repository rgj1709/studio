'use client';

import { useState, useRef } from 'react';
import { assessPronunciation } from '@/ai/flows/assess-pronunciation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Mic, Square, Loader2, Bot } from 'lucide-react';

const phrasesToPractice = [
  { text: 'നമസ്കാരം', phonetic: 'namaskāram' },
  { text: 'സുഖമാണോ', phonetic: 'sukhamāṇēā' },
  { text: 'എന്തൊക്കെയുണ്ട്', phonetic: 'entokkeyuṇṭ' },
  { text: 'കാണാം', phonetic: 'kāṇāṁ' },
];

export function PronunciationPractice() {
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [assessmentText, setAssessmentText] = useState<string | null>(null);
  const [assessmentAudioUri, setAssessmentAudioUri] = useState<string | null>(null);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  const textToPronounce = phrasesToPractice[currentPhraseIndex].text;

  const startRecording = async () => {
    setAssessmentText(null);
    setAssessmentAudioUri(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const audioDataUri = reader.result as string;
          setIsLoading(true);
          try {
            const result = await assessPronunciation({ audioDataUri, textToPronounce });
            setAssessmentText(result.pronunciationAssessment);
            setAssessmentAudioUri(result.assessmentAudioUri);
          } catch (error) {
            console.error('AI assessment failed:', error);
            toast({
                variant: "destructive",
                title: "Assessment Failed",
                description: "There was an error getting your pronunciation assessment. Please try again.",
            });
          } finally {
            setIsLoading(false);
          }
        };
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Could not get microphone access:', error);
      toast({
        variant: "destructive",
        title: "Microphone Error",
        description: "Could not access your microphone. Please check your browser permissions.",
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleNextPhrase = () => {
    setCurrentPhraseIndex((prev) => (prev + 1) % phrasesToPractice.length);
    setAssessmentText(null);
    setAssessmentAudioUri(null);
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>AI Pronunciation Coach</CardTitle>
        <CardDescription>
          Practice pronouncing the Malayalam phrase below. Our AI will give you feedback.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 text-center">
        <div className="p-6 bg-secondary/50 rounded-lg">
          <p className="text-4xl font-headline text-primary">{textToPronounce}</p>
          <p className="text-muted-foreground">{phrasesToPractice[currentPhraseIndex].phonetic}</p>
        </div>
        <div className="flex justify-center gap-4">
            <Button
                onClick={isRecording ? stopRecording : startRecording}
                size="lg"
                className="w-40"
            >
                {isRecording ? (
                <>
                    <Square className="mr-2 h-5 w-5" /> Stop Recording
                </>
                ) : (
                <>
                    <Mic className="mr-2 h-5 w-5" /> Record
                </>
                )}
            </Button>
            <Button onClick={handleNextPhrase} variant="outline" size="lg">Next Phrase</Button>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="mr-2 h-8 w-8 animate-spin" />
            <p className="text-muted-foreground">Assessing your pronunciation...</p>
          </div>
        )}

        {assessmentText && (
          <Card className="text-left bg-background">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                AI Feedback
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>{assessmentText}</p>
              {assessmentAudioUri && (
                  <div className="mt-4">
                    <audio controls autoPlay src={assessmentAudioUri} className="w-full">
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                )}
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
