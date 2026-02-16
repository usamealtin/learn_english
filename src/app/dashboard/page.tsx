import { UnitCard } from '@/components/dashboard/UnitCard';
import { units } from '@/lib/data';

export default function DashboardPage() {
    return (
        <div className="px-4 py-6 sm:px-0">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Your Learning Path</h1>
                <p className="mt-2 text-gray-600">Continue where you left off or start a new unit.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {units.map((unit) => (
                    <UnitCard key={unit.id} unit={unit} />
                ))}
            </div>
        </div>
    );
}
