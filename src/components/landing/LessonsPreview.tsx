import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import { units } from '@/lib/data';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function LessonsPreview() {
    const unitColors = [
        { bg: 'bg-indigo-50', border: 'border-indigo-200', accent: 'text-indigo-600', badge: 'bg-indigo-100 text-indigo-700', icon: 'bg-indigo-500' },
        { bg: 'bg-emerald-50', border: 'border-emerald-200', accent: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-700', icon: 'bg-emerald-500' },
        { bg: 'bg-amber-50', border: 'border-amber-200', accent: 'text-amber-600', badge: 'bg-amber-100 text-amber-700', icon: 'bg-amber-500' },
        { bg: 'bg-rose-50', border: 'border-rose-200', accent: 'text-rose-600', badge: 'bg-rose-100 text-rose-700', icon: 'bg-rose-500' },
        { bg: 'bg-cyan-50', border: 'border-cyan-200', accent: 'text-cyan-600', badge: 'bg-cyan-100 text-cyan-700', icon: 'bg-cyan-500' },
        { bg: 'bg-violet-50', border: 'border-violet-200', accent: 'text-violet-600', badge: 'bg-violet-100 text-violet-700', icon: 'bg-violet-500' },
    ];

    const unitIcons = ['🔤', '☀️', '✈️', '💼', '💬', '📝'];

    return (
        <section id="lessons" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section header */}
                <div className="text-center mb-16">
                    <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
                        Lessons
                    </h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        Your Learning Journey
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        6 structured units with 33 lessons — from basic greetings to business English and advanced grammar.
                    </p>
                </div>

                {/* Units grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {units.map((unit, i) => {
                        const color = unitColors[i % unitColors.length];
                        return (
                            <div
                                key={unit.id}
                                className={`rounded-2xl border ${color.border} ${color.bg} p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                            >
                                {/* Unit header */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-12 h-12 ${color.icon} rounded-xl flex items-center justify-center text-2xl shadow-sm`}>
                                        {unitIcons[i]}
                                    </div>
                                    <div>
                                        <span className={`text-xs font-bold uppercase tracking-widest ${color.accent}`}>
                                            Unit {i + 1}
                                        </span>
                                        <h3 className="text-lg font-bold text-gray-900">
                                            {unit.title.replace(`Unit ${i + 1}: `, '')}
                                        </h3>
                                    </div>
                                </div>

                                <p className="text-sm text-gray-600 mb-5">
                                    {unit.description}
                                </p>

                                {/* Lesson list */}
                                <div className="space-y-3">
                                    {unit.lessons.map((lesson) => (
                                        <div
                                            key={lesson.id}
                                            className="flex items-center gap-3 bg-white/70 backdrop-blur-sm rounded-lg px-3 py-2.5 border border-white/80"
                                        >
                                            <BookOpen className={`h-4 w-4 ${color.accent} shrink-0`} />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                    {lesson.title}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1 text-xs text-gray-400 shrink-0">
                                                <Clock className="h-3 w-3" />
                                                {lesson.duration}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Unit footer */}
                                <div className="mt-5 pt-4 border-t border-white/60">
                                    <div className="flex items-center justify-between">
                                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${color.badge}`}>
                                            {unit.lessons.length} Lessons
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            ~{unit.lessons.reduce((sum, l) => sum + parseInt(l.duration), 0)} min total
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <Link href="/signup">
                        <Button size="lg" className="group">
                            Start Learning Now
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                    <p className="text-sm text-gray-500 mt-3">Free to start • No credit card required</p>
                </div>
            </div>
        </section>
    );
}
