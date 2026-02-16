import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/landing/Hero';

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Hero />

            {/* Features Section Placeholder */}
            <section id="features" className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            A better way to learn
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                            Our platform combines proven learning methods with modern technology to help you achieve fluency faster.
                        </p>
                    </div>
                </div>
            </section>

            {/* Footer Placeholder */}
            <footer className="bg-gray-800 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p>&copy; 2026 EnglishPro. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
