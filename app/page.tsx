import { OrganizerDashboard } from "@/components/features/organizer/OrganizerDashboard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dream Traveler | Organizer",
  description: "Plan and organize your group travel effortlessly.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0B] text-foreground">
      <OrganizerDashboard />
    </main>
  );
}
