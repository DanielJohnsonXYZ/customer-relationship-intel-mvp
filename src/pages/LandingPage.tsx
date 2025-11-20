import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { Differentiators } from '../components/Differentiators';
import { HowItWorks } from '../components/HowItWorks';
import { Footer } from '../components/Footer';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-blue-500/30">
            <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-white/5">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl tracking-tight">Relationship Intelligence</div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="/login" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Log in</a>
                        <button className="px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                            Get Started
                        </button>
                    </div>
                </div>
            </nav>

            <main>
                <Hero />
                <Features />
                <Differentiators />
                <HowItWorks />
                <Footer />
            </main>
        </div>
    );
}
