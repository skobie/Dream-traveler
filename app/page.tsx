import { Hero3D } from "@/components/features/landing/Hero3D";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dream Traveler | The Digital Concierge",
  description: "Experience the next evolution of luxury travel.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-foreground">
      <Hero3D />
    </main>
  );
}
