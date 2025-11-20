import { ArrowRight, Play, Shield, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

export function Hero() {
    return (
        <div className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
            {/* Background Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
                <div className="absolute top-40 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                        <span className="text-sm text-gray-300">AI-Powered Relationship Intelligence</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
                    >
                        Never Let a <br />
                        <span className="text-gradient">Client Slip Away</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
                    >
                        AI that reads your conversations like you do — spotting risks, opportunities, and moments that matter before they slip through the cracks.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium flex items-center gap-2 transition-all hover:scale-105">
                            Get Early Access <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg font-medium flex items-center gap-2 transition-all">
                            <Play className="w-4 h-4 fill-current" /> Watch Demo
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500"
                    >
                        <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> No credit card required</span>
                        <span className="flex items-center gap-1"><Lock className="w-4 h-4" /> Privacy-first</span>
                    </motion.div>
                </div>

                {/* Dashboard Preview Mockup */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-20 relative max-w-5xl mx-auto"
                >
                    <div className="glass-card rounded-xl p-2 border border-white/10">
                        <div className="bg-gray-900 rounded-lg overflow-hidden aspect-[16/9] relative">
                            {/* Mock UI Content */}
                            <div className="absolute inset-0 flex flex-col">
                                <div className="h-12 border-b border-white/10 flex items-center px-4 gap-4">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500/20" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                        <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                    </div>
                                    <div className="h-6 w-64 bg-white/5 rounded" />
                                </div>
                                <div className="flex-1 p-6 grid grid-cols-3 gap-6">
                                    <div className="col-span-2 space-y-6">
                                        <div className="h-32 bg-white/5 rounded-lg border border-white/5 p-4">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">⚠️</div>
                                                    <div>
                                                        <div className="font-medium text-white">Acme Corp</div>
                                                        <div className="text-xs text-red-400">At Risk</div>
                                                    </div>
                                                </div>
                                                <div className="text-xs text-gray-500">2h ago</div>
                                            </div>
                                            <div className="text-sm text-gray-400">Response time doubled in 2 weeks. Last message showed frustration about timeline delays.</div>
                                        </div>
                                        <div className="h-32 bg-white/5 rounded-lg border border-white/5 p-4">
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">🚀</div>
                                                    <div>
                                                        <div className="font-medium text-white">TechStart Inc</div>
                                                        <div className="text-xs text-green-400">Opportunity</div>
                                                    </div>
                                                </div>
                                                <div className="text-xs text-gray-500">5h ago</div>
                                            </div>
                                            <div className="text-sm text-gray-400">Mentioned expanding to 3 new markets. Asked about "scaling our current setup".</div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="h-24 bg-white/5 rounded-lg p-4">
                                            <div className="text-2xl font-bold text-white mb-1">94%</div>
                                            <div className="text-xs text-gray-500">Client Retention</div>
                                        </div>
                                        <div className="h-24 bg-white/5 rounded-lg p-4">
                                            <div className="text-2xl font-bold text-white mb-1">3.2x</div>
                                            <div className="text-xs text-gray-500">Opportunities</div>
                                        </div>
                                        <div className="h-24 bg-white/5 rounded-lg p-4">
                                            <div className="text-2xl font-bold text-white mb-1">$2.4M</div>
                                            <div className="text-xs text-gray-500">Revenue Protected</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
