import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Circle, PlayCircle } from 'lucide-react';
import type { Unit } from '@/lib/data';

interface UnitCardProps {
    unit: Unit;
}

export function UnitCard({ unit }: UnitCardProps) {
    // Mock progress calculation
    const completedLessons = unit.lessons.filter(l => l.completed).length;
    const totalLessons = unit.lessons.length;
    const progress = Math.round((completedLessons / totalLessons) * 100);

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{unit.title}</CardTitle>
                        <CardDescription className="mt-1">{unit.description}</CardDescription>
                    </div>
                    <div className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {progress}% Complete
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {unit.lessons.map((lesson) => (
                        <div key={lesson.id} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50 group">
                            <div className="flex items-center space-x-3">
                                {lesson.completed ? (
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                ) : (
                                    <Circle className="h-5 w-5 text-gray-300 group-hover:text-indigo-500 transition-colors" />
                                )}
                                <div>
                                    <div className="text-sm font-medium text-gray-900">{lesson.title}</div>
                                    <div className="text-xs text-gray-500">{lesson.duration}</div>
                                </div>
                            </div>
                            <Link href={`/dashboard/lesson/${lesson.id}`}>
                                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    Start <PlayCircle className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
