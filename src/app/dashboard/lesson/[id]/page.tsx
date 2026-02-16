import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { units, type Lesson } from '@/lib/data';
import { notFound } from 'next/navigation';

interface Props {
    params: Promise<{ id: string }>;
}

export default async function LessonPage({ params }: Props) {
    const { id } = await params;

    // Find lesson across all units
    let lesson: Lesson | undefined;
    let unitId: string | undefined;

    for (const unit of units) {
        const found = unit.lessons.find((l) => l.id === id);
        if (found) {
            lesson = found;
            unitId = unit.id;
            break;
        }
    }

    if (!lesson) {
        notFound();
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Link href="/dashboard" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Link>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
                    <div>
                        <h3 className="text-lg leading-6 font-medium text-gray-900">
                            {lesson.title}
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">
                            {lesson.description}
                        </p>
                    </div>
                    <div className="text-sm text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded">
                        mock-video-player
                    </div>
                </div>
                <div className="px-4 py-12 sm:px-6 text-center bg-gray-50 min-h-[300px] flex flex-col items-center justify-center border-b border-gray-200">
                    <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                        <span className="text-2xl">📺</span>
                    </div>
                    <p className="text-gray-500">Video Lesson Content Would Go Here</p>
                    <p className="text-sm text-gray-400 mt-2">Duration: {lesson.duration}</p>
                </div>
                <div className="px-4 py-4 sm:px-6 bg-gray-50 flex justify-end">
                    <Link href="/dashboard">
                        <Button className="flex items-center">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Complete Lesson
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
