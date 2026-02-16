import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { LessonsPreview } from '@/components/landing/LessonsPreview';

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Hero />
            <Features />
            <LessonsPreview />

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                EnglishPro
                            </h3>
                            <p className="mt-2 text-sm text-gray-400">
                                The modern way to learn English. Start your journey today.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3">Quick Links</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#lessons" className="hover:text-white transition-colors">Lessons</a></li>
                                <li><a href="/login" className="hover:text-white transition-colors">Log In</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-3">Contact</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>support@englishpro.com</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
                        &copy; 2026 EnglishPro. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
