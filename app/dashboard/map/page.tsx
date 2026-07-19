import { DreamMap } from "@/components/features/map/DreamMap";

export default function MapPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white">Interactive Dream Map</h2>
                    <p className="text-muted-foreground">Explore hidden gems and group member suggestions.</p>
                </div>
            </div>
            <DreamMap />
        </div>
    );
}
