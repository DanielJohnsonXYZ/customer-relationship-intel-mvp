import { motion } from 'framer-motion';
import { Link, Cpu, Zap } from 'lucide-react';

const steps = [
    {
        icon: Link,
        title: "Connect Your Tools",
        description: "Link Gmail, Slack, Teams, and project management platforms with OAuth — no technical setup required",
        logos: ["Gmail", "Slack", "Teams", "ClickUp"]
    },
    {
        icon: Cpu,
        title: "AI Learns Your Context",
        description: "Our system understands your clients, projects, and communication style automatically",
        status: "Analyzing 2,847 conversations..."
    },
    {
        icon: Zap,
        title: "Get Daily Insights",
        description: "Receive your personalized digest and act on what matters most",
        stats: ["2 Opportunities", "1 At Risk"]
    }
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-black/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple Setup, Powerful Results</h2>
                    <p className="text-xl text-gray-400">Up and running in less than 10 minutes</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative z-10"
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="w-24 h-24 rounded-2xl bg-gray-900 border border-white/10 flex items-center justify-center mb-6 relative group hover:border-blue-500/50 transition-colors">
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm border-4 border-black">
                                        {index + 1}
                                    </div>
                                    <step.icon className="w-10 h-10 text-gray-400 group-hover:text-blue-400 transition-colors" />
                                </div>

                                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                <p className="text-gray-400 text-sm mb-6 max-w-xs">{step.description}</p>

                                {/* Step-specific visuals */}
                                <div className="w-full max-w-xs bg-white/5 rounded-lg p-3 border border-white/5 min-h-[80px] flex items-center justify-center">
                                    {index === 0 && (
                                        <div className="flex gap-2 flex-wrap justify-center">
                                            {step.logos?.map(logo => (
                                                <span key={logo} className="text-xs px-2 py-1 bg-white/10 rounded">{logo}</span>
                                            ))}
                                        </div>
                                    )}
                                    {index === 1 && (
                                        <div className="text-xs text-blue-400 animate-pulse">
                                            {step.status}
                                        </div>
                                    )}
                                    {index === 2 && (
                                        <div className="flex gap-2">
                                            {step.stats?.map(stat => (
                                                <span key={stat} className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded border border-green-500/20">{stat}</span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
