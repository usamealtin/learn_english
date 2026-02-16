import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { User } from 'lucide-react';

export function DashboardNavbar() {
    return (
        <nav className="border-b bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <Link href="/dashboard" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            EnglishPro
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-sm text-gray-700 hidden sm:block">
                            Welcome, <span className="font-semibold">Learner</span>
                        </div>
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <User className="h-5 w-5" />
                        </Button>
                        <Link href="/">
                            <Button variant="outline" size="sm">Log Out</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
