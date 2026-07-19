import { TripCard } from "@/components/features/groups/TripCard";
import { Button } from "@/components/ui/Button";
import { Plus } from "lucide-react";

const trips = [
    {
        id: "tomorrowland-2026",
        title: "Tomorrowland 2026",
        location: "Boom, Belgium",
        date: "July 24 - 27, 2026",
        members: 8,
        image: "https://images.unsplash.com/photo-1571275306634-111f18074d2b?q=80&w=1000&auto=format&fit=crop", // Placeholder
        status: "planning" as const,
    },
    {
        id: "tulum-retreat",
        title: "Eco-Lodge Retreat",
        location: "Tulum, Mexico",
        date: "Nov 12 - 18, 2026",
        members: 5,
        image: "https://images.unsplash.com/photo-1505576391880-b3f9d713dc4f?q=80&w=1000&auto=format&fit=crop", // Placeholder
        status: "booked" as const,
    },
];

export default function GroupsPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white">My Group Trips</h2>
                    <p className="text-muted-foreground">Manage your active itineraries and collaborations.</p>
                </div>
                <Button variant="gold" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Create New Trip
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trips.map((trip) => (
                    <TripCard key={trip.id} {...trip} />
                ))}
            </div>
        </div>
    );
}
