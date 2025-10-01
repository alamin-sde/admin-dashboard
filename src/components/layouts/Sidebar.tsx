import { Crown, Rocket, Sparkles, X } from "lucide-react"

const Sidebar = () => {
    return (
        <div
            className={`fixed inset-y-0 w-80 bg-white/10 backdrop-blur-2xl border-r border-white/20
            tranform transition-all duration-500 ease-out lg:translate-x-0 lg:static lg:inset-0
        `}
        >
            <div className="flex items-center justify-between h-20 border-b border-white/20 px-8">
                <div className="flex items-center space-x-4">
                    <div
                    className="relative"
                    >
                        <div className="w-12 h-12  bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl">
                            <Sparkles className="h-7 w-7 text-white" />
                        </div>

                    </div>
                    <div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                            NexsusFlow
                        </h1>
                        <p className="text-xs text-white/60 font-medium">
                            Premium Suite
                        </p>
                    </div>

                </div>
                <button className="lg:hidden text-white/70 rounded-xl hover:text-white hover:bg-white/10 p-2">
                    <X className="h-6 w-6" />
                </button>
            </div>
            <nav>

            </nav>
            <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="relative overflow-hidden bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl p-6 backdrop-blur border border-white/20">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-10 -transale-y-10"/>
                    <div className="relative">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-xl">
                                <Crown className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold">Ultra Pro</h3>
                                <p className="text-white/60 text-xs">Advanced Analytics</p>
                            </div>
                        </div>
                        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl py-3 font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">

                            <Rocket className="w-4 h-4 inline mr-2"/>
                            Upgrade Now
                        </button>
                    </div>
                   

                </div>

            </div>

        </div>
    )
}
export default Sidebar