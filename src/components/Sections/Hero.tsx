import React, { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"

const HeroSection: React.FC = () => {
    const [offsetY, setOffsetY] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            setOffsetY(window.scrollY)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <section className="relative w-full my-10 pt-36 sm:pt-40 md:pt-30 lg:pt-40 pb-0 bg-linear-to-br from-secondaryorange/10 to-flame/10 overflow-hidden" id="hero">
            {/* TEXT & CTA CONTAINER */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16 flex flex-wrap items-center">
                {/* LEFT TEXT BLOCK */}
                <div className="text-left">
                    <h1 className="text-6xl min-[500px]:text-7xl min-[675px]:text-8xl xl:text-9xl font-medium text-slate-900 leading-tighter mb-2 font-anton">
                        Be Where You <br /> Belong 
                        <div className="text-4xl sm:text-5xl md:text-6xl text-secondaryred leading-tight font-bebas mt-6">Compete. Track. Rise.</div>
                    </h1>
                    <p className="text-base sm:text-lg min-[675px]:text-xl text-slate-700 mb-4 sm:mb-6 max-w-xl min-[600px]:max-w-md xl:max-w-xl">
                        Empowering everyday athletes to track performance, compete in events, and build their athletic identity.
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <a
                            href="#race"
                            className="inline-flex items-center gap-2 px-4 sm:px-6 py-3 bg-slate-900 text-white text-sm sm:text-base font-semibold rounded-full hover:bg-primaryred transition"
                        >
                            Join a Race Now <ArrowRight size={16} />
                        </a>
                        {/* <a
                            href="#leaderboard"
                            className="text-secondaryorange font-extrabold text-sm hover:underline"
                        >
                            View Leaderboard
                        </a> */}
                    </div>

                    {/* <div className="mt-10 text-sm text-slate-400">
                        Our partners: Kanba, Treva, Lujan, Liva, and others.
                    </div> */}
                </div>

                {/* RIGHT ATHLETE IMAGE (Responsive + Parallax) */}
                <div className="relative md:h-125 mt-10 md:mt-0">
                    {/* Desktop (absolute with parallax) */}
                    <img
                        src="/Images/HeroV.png"
                        alt="Running Athlete"
                        className="hidden min-[675px]:block absolute -top-130 -left-70 max-w-1600 md:-top-50 md:-left-50 md:max-w-1600 z-20 object-contain transition-transform duration-300"
                        // style={{
                        //     transform: `translateY(${offsetY * 0.15}px)`,
                        // }}
                    />
                    {/* Mobile (centered static) */}
                    <img
                        src="/Images/HeroV.png"
                        alt="Running Athlete"
                        className="block min-[675px]:hidden absolute mx-auto max-w-150 min-[445px]:-top-62.5 min-[445px]:left-37.5 min-[495px]:-top-70 min-[495px]:left-60 min-[600px]:-top-25 min-[600px]:-left-37.5 -top-68.75 left-30 object-contain"
                    />
                </div>
            </div>

            {/* DARK BLUE FACILITIES SECTION */}
            <div className="bg-slate-900 text-white mt-20 py-20">
                <div className="max-w-7xl mx-auto px-5 min-[540px]:px-8 sm:px-12 lg:px-16">
                    <h2 className="text-3xl sm:text-4xl font-semibold mb-12">
                        We Solve What Unseen Athletes Face
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm sm:text-base">
                        <div>
                            <h3 className="text-lg font-bold text-secondaryred mb-2">Hard to Find Sport Events</h3>
                            <p className="text-slate-300">
                                Discover city-wide running events and register directly from the RISE app.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-secondaryred mb-2">No Proof of Progress</h3>
                            <p className="text-slate-300">
                                RISE gives you verified race data and performance records that build over time.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-secondaryred mb-2">Running is Lonely</h3>
                            <p className="text-slate-300">
                                Builds a community leaderboard, unlocks badges, and enables social discovery of fellow athletes.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-secondaryred mb-2">No Athletic Identity</h3>
                            <p className="text-slate-300">
                                Creates a personalized, shareable athlete profile — like a LinkedIn for your running history.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection