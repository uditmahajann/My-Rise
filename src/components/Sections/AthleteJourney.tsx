import { Button } from "../Interface/Button"
import { Users, Target, Activity, Medal, TrendingUp, Eye, ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export default function AthleteJourney() {
  const journeySteps = [
    {
      step: "01",
      title: "Join RISE",
      description: "Create your athlete profile",
      icon: Users,
    },
    {
      step: "02",
      title: "Choose Sport",
      description: "Select your primary activities",
      icon: Target,
    },
    {
      step: "03",
      title: "Participate",
      description: "Compete in races and events",
      icon: Activity,
    },
    {
      step: "04",
      title: "Earn Badges",
      description: "Unlock your achievements",
      icon: Medal,
    },
    {
      step: "05",
      title: "Rise Leaderboard",
      description: "Climb Leader Board rankings",
      icon: TrendingUp,
    },
    {
      step: "06",
      title: "Get Discovered",
      description: "Connect with opportunities",
      icon: Eye,
    },
  ]

  return (
    <section id="progress" className="my-10 py-12 sm:py-20 md:py-30 bg-linear-to-br from-secondaryorange/10 to-flame/10">
      <div className="container mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16 max-w-7xl">
        <div className="text-center mb-6 sm:mb-12 lg:mb-16">
          <p className="text-sm sm:text-base font-bold text-secondaryred uppercase tracking-wide font-inter mb-2">
            HOW RISE WORKS
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-slate-900 tracking-tight leading-snug mb-2">
            Your Athletic Roadmap<div className="font-manrope font-extrabold mb-2 "> Starts Here</div>
          </h2>
          <p className="text-md lg:text-xl text-gray-600 max-w-5xl leading-relaxed mx-auto">
            Build your athletic journey step by step with real data and verified results.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-3 md:grid-cols-6 gap-6 relative z-10 justify-center">
            {journeySteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center relative group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative mb-4"
                >
                  <div className="w-20 h-20 bg-linear-to-b from-secondaryred/90 to-flame/90 border-3 border-secondaryred rounded-full flex items-center justify-center shadow-lg">
                    <item.icon className="h-9 w-9 text-white" />
                  </div>
                  <div className="absolute -top-2 -left-0.5 w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {item.step}
                  </div>
                </motion.div>
                <h3 className="text-lg font-bold mb-1 text-slate-900 text-center">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-700 text-center">{item.description}</p>
                {index < journeySteps.length - 1 && (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 250 }}
                    className="absolute -right-6 top-1/2 transform -translate-y-1/2 text-orange-400 hidden md:block"
                  >
                    <ArrowRight size={24} />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button className="text-white px-8 py-3 text-lg font-semibold cursor-pointer">
              Track My Progress
              <TrendingUp className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}