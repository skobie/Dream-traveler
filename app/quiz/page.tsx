import { QuizFlow } from "@/components/features/quiz/QuizFlow";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Travel Quiz | Dream Traveler",
    description: "Find your traveler style.",
};

export default function QuizPage() {
    return (
        <main className="min-h-screen bg-transparent text-foreground flex items-center justify-center relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px]" />
            </div>

            <div className="z-10 w-full">
                <QuizFlow />
            </div>
        </main>
    );
}
