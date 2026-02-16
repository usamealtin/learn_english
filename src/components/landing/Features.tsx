import { Zap, BarChart3, Award, Globe } from 'lucide-react';

const features = [
    {
        icon: Zap,
        title: 'Interactive Lessons',
        description: 'Engage with interactive content designed to make learning fun and effective.',
        color: 'text-yellow-500',
        bg: 'bg-yellow-50',
    },
    {
        icon: BarChart3,
        title: 'Track Your Progress',
        description: 'Monitor your learning journey with detailed progress tracking across all units.',
        color: 'text-blue-500',
        bg: 'bg-blue-50',
    },
    {
        icon: Award,
        title: 'Earn Achievements',
        description: 'Complete lessons and units to unlock badges and celebrate your milestones.',
        color: 'text-purple-500',
        bg: 'bg-purple-50',
    },
    {
        icon: Globe,
        title: 'Real-World Skills',
        description: 'From greetings to travel, learn English you can actually use every day.',
        color: 'text-green-500',
        bg: 'bg-green-50',
    },
];

export function Features() {
    return (
        <section id="features" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
                        Features
                    </h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        A better way to learn
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        Our platform combines proven learning methods with modern technology to help you achieve fluency faster.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="text-center p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
                        >
                            <div
                                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${feature.bg} mb-5 group-hover:scale-110 transition-transform`}
                            >
                                <feature.icon className={`h-7 w-7 ${feature.color}`} />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
