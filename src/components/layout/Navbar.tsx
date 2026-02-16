import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Navbar() {
    return (
        <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            EnglishPro
                        </Link>
                    </div>
                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
                            Features
                        </Link>
                        <Link href="#lessons" className="text-gray-600 hover:text-gray-900 transition-colors">
                            Lessons
                        </Link>
                        <div className="flex items-center space-x-4 ml-4">
                            <Link href="/login">
                                <Button variant="ghost">Log in</Button>
                            </Link>
                            <Link href="/signup">
                                <Button>Get Started</Button>
                            </Link>
                        </div>
                    </div>
                    {/* Mobile menu button placeholder - can be implemented with state later */}
                    <div className="md:hidden">
                        <Button variant="ghost" size="sm">Menu</Button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
