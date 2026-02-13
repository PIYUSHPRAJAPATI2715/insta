import { CheckCircle, Shield, TrendingUp, Users, Zap, Lock } from "lucide-react";

const features = [
    {
        name: "Real Engagement",
        description: "We deliver high-quality followers and likes from real looking accounts.",
        icon: Users,
    },
    {
        name: "Instant Delivery",
        description: "See results within minutes of your purchase. Our system is automated.",
        icon: Zap,
    },
    {
        name: "100% Secure",
        description: "We never ask for your password. Your account safety is our priority.",
        icon: Lock,
    },
    {
        name: "No Drop Guarantee",
        description: "If you lose any followers, we refill them for free within 30 days.",
        icon: Shield,
    },
    {
        name: "Boost Validity",
        description: "Increase your social proof and credibility instantly.",
        icon: TrendingUp,
    },
    {
        name: "24/7 Support",
        description: "Our team is always ready to help you with any questions.",
        icon: CheckCircle,
    },
];

export function Features() {
    return (
        <section className="py-16 md:py-24 bg-gray-50 dark:bg-zinc-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
                        Why Choose Piyush Viral Lab?
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        We provide the best quality services to help you grow your Instagram presence organic-looking way.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {features.map((feature) => (
                        <div key={feature.name} className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 hover:shadow-xl transition-shadow duration-300">
                            <div className="h-10 w-10 md:h-12 md:w-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center text-purple-600 mb-4 md:mb-6">
                                <feature.icon className="h-5 w-5 md:h-6 md:w-6" />
                            </div>
                            <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">{feature.name}</h3>
                            <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
