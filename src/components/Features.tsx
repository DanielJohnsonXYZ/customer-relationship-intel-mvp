import { Mail, VolumeX, DollarSign, Activity, AlertTriangle, TrendingUp, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const problems = [
    {
        icon: Mail,
        title: "Message Overload",
        description: "Hundreds of emails, Slacks, and comments every day. Critical signals buried in noise."
    },
    {
        icon: VolumeX,
        title: "Silent Red Flags",
        description: "A client goes quiet. Tone shifts. By the time you notice, it's too late."
    },
    {
        icon: DollarSign,
        title: "Lost Opportunities",
        description: "Upsell hints and expansion signals slip by unnoticed in daily conversations."
    }
];

const solutions = [
    {
        icon: Activity,
        title: "Who's Happy or At Risk",
        description: "Know which relationships are thriving and which need attention — before they become problems."
    },
    {
        icon: AlertTriangle,
        title: "Where There's Tension",
        description: "Surface warning signs like delayed responses, tonal shifts, or sudden communication drops."
    },
    {
        icon: TrendingUp,
        title: "Emerging Opportunities",
        description: "Spot upsells, renewals, and new project hints hidden in everyday conversations."
    }
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-black/50 relative">
            <div className="container mx-auto px-4">

                {/* The Problem */}
                <div className="mb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">The Problem</h2>
                        <p className="text-xl text-gray-400">You're drowning in messages. Missing what matters.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {problems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mb-6 text-red-400">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* The Solution */}
                <div className="mb-32">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">The Solution</h2>
                        <p className="text-xl text-gray-400">Your AI Chief-of-Staff monitors everything for you.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {solutions.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="p-8 rounded-2xl bg-blue-900/10 border border-blue-500/20 hover:bg-blue-900/20 transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Daily Intelligence */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Your Morning Digest</h2>
                        <p className="text-xl text-gray-400 mb-8">
                            Every morning, get a personalized relationship intelligence report delivered to Slack or email.
                        </p>
                        <ul className="space-y-6">
                            {[
                                { title: "Top clients needing attention", desc: "With specific reasons and conversation context" },
                                { title: "Highest-potential opportunities", desc: "Ranked and ready to pursue immediately" },
                                { title: "Pre-drafted messages", desc: "Context-aware outreach in your own tone" }
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4">
                                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 mt-1">
                                        <MessageSquare className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-white">{item.title}</h4>
                                        <p className="text-sm text-gray-400">{item.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Digest Mockup */}
                    <div className="glass-card rounded-xl p-6 border border-white/10 relative">
                        <div className="absolute -top-4 -right-4 bg-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                            Slack / Email
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                                <div>
                                    <div className="text-sm text-gray-400">Today's Digest</div>
                                    <div className="font-bold">Monday, Jan 27 • 8:00 AM</div>
                                </div>
                                <div className="text-xs bg-white/10 px-2 py-1 rounded">3 alerts • 2 opps</div>
                            </div>

                            <div className="space-y-3">
                                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-bold text-red-400">Acme Corp</span>
                                        <span className="text-xs text-red-400 bg-red-500/10 px-2 rounded">At Risk</span>
                                    </div>
                                    <p className="text-xs text-gray-300">Response time doubled. Frustration detected.</p>
                                </div>
                                <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-lg">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-bold text-green-400">TechStart Inc</span>
                                        <span className="text-xs text-green-400 bg-green-500/10 px-2 rounded">Opportunity</span>
                                    </div>
                                    <p className="text-xs text-gray-300">Expanding to 3 new markets. Upsell potential.</p>
                                </div>
                                <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-lg">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-bold text-blue-400">Global Partners</span>
                                        <span className="text-xs text-blue-400 bg-blue-500/10 px-2 rounded">Check-in</span>
                                    </div>
                                    <p className="text-xs text-gray-300">No contact in 18 days. Renewal in 45 days.</p>
                                </div>
                            </div>

                            <button className="w-full py-2 bg-white/5 hover:bg-white/10 rounded text-sm font-medium transition-colors">
                                Open Full Dashboard →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
