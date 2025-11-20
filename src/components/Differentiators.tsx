import { Layers, Brain, FileText, Zap, Lock, CheckCircle } from 'lucide-react';

const features = [
    {
        icon: Layers,
        title: "Multi-Channel Integration",
        description: "Gmail, Slack, Teams, Basecamp, ClickUp, Google Drive transcripts — all in one view."
    },
    {
        icon: Brain,
        title: "Natural Understanding",
        description: "LLMs interpret tone, emotion, and context — not just keywords or scores."
    },
    {
        icon: FileText,
        title: "Explainable Insights",
        description: "Every alert includes rationale and message snippets — no mysterious scores."
    },
    {
        icon: Zap,
        title: "Actionable Nudges",
        description: "AI drafts warm, context-aware messages you can send instantly."
    },
    {
        icon: Lock,
        title: "Privacy-First",
        description: "Runs on your own Supabase database. You control what's analyzed."
    },
    {
        icon: CheckCircle,
        title: "Zero Admin",
        description: "No spreadsheets, no manual check-ins, no guesswork — just insights."
    }
];

export function Differentiators() {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Built Different</h2>
                    <p className="text-xl text-gray-400">Not another CRM. Not another dashboard. Just clarity.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((item, index) => (
                        <div key={index} className="flex gap-4 p-6 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                            <div className="shrink-0 w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                                <item.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2">{item.title}</h3>
                                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
