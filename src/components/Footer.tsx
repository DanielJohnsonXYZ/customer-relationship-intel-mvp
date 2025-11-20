import { ArrowRight, Check } from 'lucide-react';

export function Footer() {
    return (
        <footer id="pricing" className="bg-background pt-24 pb-12 border-t border-white/5">
            <div className="container mx-auto px-4">
                {/* CTA Section */}
                <div className="max-w-4xl mx-auto text-center mb-24">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Stop Letting Relationships <br />
                        <span className="text-gradient">Slip Away</span>
                    </h2>
                    <p className="text-xl text-gray-400 mb-10">
                        Join the waitlist and be among the first to turn communication noise into relationship clarity.
                    </p>

                    <form className="max-w-md mx-auto flex gap-2 mb-6" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                        />
                        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium flex items-center gap-2 transition-colors">
                            Get Early Access <ArrowRight className="w-4 h-4" />
                        </button>
                    </form>

                    <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> No credit card required</span>
                        <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Cancel anytime</span>
                        <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Your data stays yours</span>
                    </div>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-white/5">
                    <div>
                        <h4 className="font-bold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white">Features</a></li>
                            <li><a href="#" className="hover:text-white">Integrations</a></li>
                            <li><a href="#" className="hover:text-white">Pricing</a></li>
                            <li><a href="#" className="hover:text-white">Roadmap</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white">About</a></li>
                            <li><a href="#" className="hover:text-white">Blog</a></li>
                            <li><a href="#" className="hover:text-white">Careers</a></li>
                            <li><a href="#" className="hover:text-white">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white">Documentation</a></li>
                            <li><a href="#" className="hover:text-white">API Reference</a></li>
                            <li><a href="#" className="hover:text-white">Help Center</a></li>
                            <li><a href="#" className="hover:text-white">Community</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white">GDPR</a></li>
                            <li><a href="#" className="hover:text-white">Security</a></li>
                        </ul>
                    </div>
                </div>

                <div className="text-center text-sm text-gray-600 pt-8 border-t border-white/5">
                    © 2025 Relationship Intelligence. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
