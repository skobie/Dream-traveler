import { Search, Bell } from "lucide-react";

export function DashboardHeader() {
    return (
        <div className="flex items-center justify-between py-4 mb-8">

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
                <div className="relative w-full group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-violet-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Filter / Search trips..."
                        className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-violet-400/50 transition-colors"
                    />
                </div>
            </div>

            {/* Profile Actions */}
            <div className="flex items-center gap-4">
                <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-violet-400 rounded-full" />
                </button>
                {/* Profile info moved to DashboardLayout header */}
            </div>
        </div>
    );
}
