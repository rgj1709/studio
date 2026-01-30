import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { lessons } from '@/lib/data';
import type { ImagePlaceholder} from '@/lib/placeholder-images';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type GroupedLessons = {
  [key: string]: typeof lessons;
};

export default function LessonsPage() {
  const groupedLessons = lessons.reduce((acc, lesson) => {
    const { category } = lesson;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(lesson);
    return acc;
  }, {} as GroupedLessons);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Lessons</h1>
        <p className="text-muted-foreground">
          Browse through the lessons to build your Malayalam skills.
        </p>
      </div>
      <Accordion type="single" collapsible className="w-full space-y-4">
        {Object.entries(groupedLessons).map(([category, lessonsInCategory], index) => (
          <AccordionItem value={`item-${index}`} key={category} className="border-none">
             <Card>
                <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                  {category}
                </AccordionTrigger>
                <AccordionContent>
                    <div className="px-6 pb-6 space-y-4">
                        {lessonsInCategory.map((lesson) => {
                            const placeholder = PlaceHolderImages.find(p => p.id === lesson.imageUrl) as ImagePlaceholder | undefined;
                            return (
                                <Card key={lesson.id} className="overflow-hidden">
                                    <div className="grid md:grid-cols-2">
                                        <div className="p-6">
                                            <CardHeader className="p-0 mb-2">
                                                <CardTitle>{lesson.title}</CardTitle>
                                            </CardHeader>
                                            <CardDescription>{lesson.content}</CardDescription>
                                            {lesson.malayalamContent && (
                                                <div className="mt-4 p-4 bg-secondary/50 rounded-md">
                                                <p className="font-medium text-foreground">In Malayalam:</p>
                                                <p className="text-lg whitespace-pre-wrap font-headline">
                                                    {lesson.malayalamContent}
                                                </p>
                                                </div>
                                            )}
                                        </div>
                                        {placeholder && (
                                            <div className="relative min-h-[200px] md:min-h-0">
                                                <Image
                                                src={placeholder.imageUrl}
                                                alt={placeholder.description}
                                                fill
                                                className="object-cover"
                                                data-ai-hint={placeholder.imageHint}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </AccordionContent>
            </Card>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
