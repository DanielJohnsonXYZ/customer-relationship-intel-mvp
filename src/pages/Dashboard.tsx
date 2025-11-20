import { ArrowUpRight, ArrowDownRight, MoreHorizontal, MessageSquare } from 'lucide-react';

const stats = [
    { label: "Client Retention", value: "94%", change: "+2.5%", trend: "up" },
    { label: "Opportunities", value: "12", change: "+4", trend: "up" },
    { label: "At Risk", value: "3", change: "-1", trend: "down" }, // down is good for risk
    { label: "Response Time", value: "1.2h", change: "-15m", trend: "down" }, // down is good
];

const clients = [
    { name: "Acme Corp", status: "At Risk", lastContact: "2h ago", sentiment: "Frustrated", reason: "Timeline delays mentioned in 3 emails" },
    { name: "TechStart Inc", status: "Opportunity", lastContact: "5h ago", sentiment: "Excited", reason: "Asked about enterprise plan pricing" },
    { name: "Global Partners", status: "Healthy", lastContact: "1d ago", sentiment: "Neutral", reason: "Regular check-in scheduled" },
    { name: "Nebula Systems", status: "Healthy", lastContact: "2d ago", sentiment: "Positive", reason: "Project milestone completed" },
];

export default function Dashboard() {
    return (
        <div className="space-y-8">
            {/* Welcome */}
            <div>
                <h1 className="text-2xl font-bold mb-2">Good morning, Sarah</h1>
                <p className="text-gray-400">Here's what's happening with your key relationships today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="p-6 rounded-xl bg-white/5 border border-white/5">
                        <div className="text-sm text-gray-400 mb-2">{stat.label}</div>
                        <div className="flex items-end justify-between">
                            <div className="text-3xl font-bold">{stat.value}</div>
                            <div className={`flex items-center gap-1 text-sm ${(stat.trend === 'up' && stat.label !== 'At Risk') || (stat.trend === 'down' && (stat.label === 'At Risk' || stat.label === 'Response Time'))
                                    ? 'text-green-400'
                                    : 'text-red-400'
                                }`}>
                                {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                                {stat.change}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Priority Clients */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold">Priority Attention</h2>
                    <button className="text-sm text-blue-400 hover:text-blue-300">View All</button>
                </div>
                <div className="grid gap-4">
                    {clients.map((client, index) => (
                        <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-4">
                                <div className={`w-2 h-12 rounded-full ${client.status === 'At Risk' ? 'bg-red-500' :
                                        client.status === 'Opportunity' ? 'bg-green-500' : 'bg-blue-500'
                                    }`} />
                                <div>
                                    <div className="font-bold flex items-center gap-3">
                                        {client.name}
                                        <span className={`text-xs px-2 py-0.5 rounded border ${client.status === 'At Risk' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                client.status === 'Opportunity' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                            }`}>
                                            {client.status}
                                        </span>
                                    </div>
                                    <div className="text-sm text-gray-400 mt-1">{client.reason}</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-8">
                                <div className="text-right hidden md:block">
                                    <div className="text-sm font-medium text-white">{client.sentiment}</div>
                                    <div className="text-xs text-gray-500">Sentiment</div>
                                </div>
                                <div className="text-right hidden md:block">
                                    <div className="text-sm font-medium text-white">{client.lastContact}</div>
                                    <div className="text-xs text-gray-500">Last Contact</div>
                                </div>
                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white">
                                        <MessageSquare className="w-4 h-4" />
                                    </button>
                                    <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
