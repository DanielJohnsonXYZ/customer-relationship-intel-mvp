import { ArrowLeft, MessageSquare, Mail, Calendar, AlertTriangle, CheckCircle, Users, Brain, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function ClientDetail() {
    // Mock data - in a real app, fetch based on ID
    const client = {
        name: "Acme Corp",
        status: "At Risk",
        contact: "Alice Smith",
        role: "CTO",
        email: "alice@acme.com",
        lastInteraction: "2 hours ago",
        sentiment: "Frustrated",
        // This text will be sent to AI for analysis
        conversationContext: "Alice is concerned about the timeline delays. She mentioned 'missing the Q3 launch' twice. We need to reassure her about the new schedule."
    };

    const [analysis, setAnalysis] = useState<{ sentiment: string; summary: string; actionItems: string[] } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        runAnalysis();
    }, []);

    const runAnalysis = async () => {
        setLoading(true);
        try {
            const result = await api.analyzeText(client.conversationContext);
            setAnalysis(result);
        } catch (error) {
            console.error("Analysis failed", error);
        } finally {
            setLoading(false);
        }
    };

    const timeline = [
        { type: 'email', date: 'Today, 10:30 AM', content: "Re: Project Timeline Update", sentiment: 'negative', summary: "Expressed frustration about the 2-week delay." },
        { type: 'slack', date: 'Yesterday, 4:15 PM', content: "Quick question about the API", sentiment: 'neutral', summary: "Asked for documentation link." },
        { type: 'meeting', date: 'Jan 24, 2:00 PM', content: "Weekly Sync", sentiment: 'positive', summary: "Happy with the new design mocks." },
    ];

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <Link to="/app" className="text-sm text-gray-400 hover:text-white flex items-center gap-2 mb-4">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Link>
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                            {client.name}
                            <span className="text-sm px-3 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                                {client.status}
                            </span>
                        </h1>
                        <div className="flex items-center gap-6 text-gray-400">
                            <span className="flex items-center gap-2"><Users className="w-4 h-4" /> {client.contact} ({client.role})</span>
                            <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> {client.email}</span>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg font-medium transition-colors">
                            View in CRM
                        </button>
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors">
                            Draft Response
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-8">
                {/* Main Content - AI Analysis */}
                <div className="col-span-2 space-y-6">
                    {/* AI Summary Card */}
                    <div className="p-6 rounded-xl bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-500/20 relative overflow-hidden">
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <div className="flex items-center gap-2 text-blue-400 font-medium">
                                <Brain className="w-5 h-5" /> AI Relationship Analysis
                            </div>
                            <button
                                onClick={runAnalysis}
                                disabled={loading}
                                className="p-2 hover:bg-white/10 rounded-lg text-blue-300 hover:text-white transition-colors disabled:opacity-50"
                            >
                                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                            </button>
                        </div>

                        {loading ? (
                            <div className="space-y-3 animate-pulse">
                                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                                <div className="h-4 bg-white/10 rounded w-1/2"></div>
                                <div className="flex gap-4 mt-6">
                                    <div className="h-16 w-32 bg-white/10 rounded-lg"></div>
                                    <div className="h-16 w-32 bg-white/10 rounded-lg"></div>
                                </div>
                            </div>
                        ) : analysis ? (
                            <>
                                <p className="text-lg text-gray-200 leading-relaxed relative z-10">
                                    {analysis.summary}
                                </p>
                                <div className="mt-6 flex gap-4 relative z-10">
                                    <div className={`px-4 py-3 rounded-lg border ${analysis.sentiment === 'Negative' ? 'bg-red-500/10 border-red-500/20' :
                                            analysis.sentiment === 'Positive' ? 'bg-green-500/10 border-green-500/20' :
                                                'bg-blue-500/10 border-blue-500/20'
                                        }`}>
                                        <div className={`text-xs uppercase font-bold mb-1 ${analysis.sentiment === 'Negative' ? 'text-red-400' :
                                                analysis.sentiment === 'Positive' ? 'text-green-400' :
                                                    'text-blue-400'
                                            }`}>Sentiment</div>
                                        <div className="font-medium text-white">{analysis.sentiment}</div>
                                    </div>

                                    {analysis.actionItems && analysis.actionItems.length > 0 && (
                                        <div className="px-4 py-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                                            <div className="text-xs text-blue-400 uppercase font-bold mb-1">Recommended Action</div>
                                            <div className="font-medium text-white">{analysis.actionItems[0]}</div>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="text-gray-400">Failed to load analysis.</div>
                        )}
                    </div>

                    {/* Timeline */}
                    <div>
                        <h3 className="font-bold mb-4 text-lg">Recent Interactions</h3>
                        <div className="space-y-4">
                            {timeline.map((item, index) => (
                                <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/5 flex gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.type === 'email' ? 'bg-blue-500/20 text-blue-400' :
                                        item.type === 'slack' ? 'bg-purple-500/20 text-purple-400' :
                                            'bg-green-500/20 text-green-400'
                                        }`}>
                                        {item.type === 'email' ? <Mail className="w-5 h-5" /> :
                                            item.type === 'slack' ? <MessageSquare className="w-5 h-5" /> :
                                                <Calendar className="w-5 h-5" />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <div className="font-medium">{item.content}</div>
                                            <div className="text-sm text-gray-500">{item.date}</div>
                                        </div>
                                        <p className="text-sm text-gray-400">{item.summary}</p>
                                    </div>
                                    <div className={`text-xs px-2 py-1 rounded self-start ${item.sentiment === 'negative' ? 'bg-red-500/10 text-red-400' :
                                        item.sentiment === 'positive' ? 'bg-green-500/10 text-green-400' :
                                            'bg-gray-500/10 text-gray-400'
                                        }`}>
                                        {item.sentiment}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar - Stats & Context */}
                <div className="space-y-6">
                    <div className="p-6 rounded-xl bg-white/5 border border-white/5">
                        <h3 className="font-bold mb-4 text-sm text-gray-400 uppercase">Relationship Health</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span>Sentiment Score</span>
                                    <span className="text-red-400">32/100</span>
                                </div>
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full w-[32%] bg-red-500" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span>Response Time</span>
                                    <span className="text-yellow-400">4.5h</span>
                                </div>
                                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full w-[60%] bg-yellow-500" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 rounded-xl bg-white/5 border border-white/5">
                        <h3 className="font-bold mb-4 text-sm text-gray-400 uppercase">Suggested Actions</h3>
                        <ul className="space-y-3">
                            <li className="flex gap-3 text-sm">
                                <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                                <span>Acknowledge the delay explicitly in next email</span>
                            </li>
                            <li className="flex gap-3 text-sm">
                                <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
                                <span>Offer a discount on next month's retainer</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
