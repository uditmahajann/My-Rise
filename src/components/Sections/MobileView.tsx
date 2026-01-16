import React, { useEffect, useState } from "react"
import Lottie from "lottie-react"

const MobileView: React.FC = () => {
  const [animationData, setAnimationData] = useState<any>(null)

  useEffect(() => {
    fetch("/Animations/Workout.json") // path inside public folder
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch((err) => console.error("Failed to load Lottie animation", err))
  }, [])

  if (!animationData) return null

  return (
    <section className="relative w-full py-20 bg-white overflow-hidden">
      {/* Background Blur */}
      <div className="absolute bottom-0 left-0 w-full h-50 bg-[url('/Images/blur-green.png')] bg-cover bg-center z-0" />

      {/* Mobile Animation */}
      <div className="relative z-10 flex justify-center items-center">
        <div className="w-70 sm:w-[320px] aspect-9/18 bg-black rounded-4xl border-12 border-black shadow-xl overflow-hidden">
          <Lottie animationData={animationData} loop autoplay className="w-full h-full object-cover" />
        </div>
      </div>
    </section>
  )
}

export default MobileView


// import React from "react"
// import { motion } from "framer-motion"
// import {
//   User,
//   Flag,
//   Activity,
//   Trophy,
// } from "lucide-react"

// const steps = [
//   {
//     icon: <User size={28} />,
//     title: "Create Profile & Choose Sport",
//     description: "Start by setting up your athlete identity. Begin with running — more sports coming soon!",
//   },
//   {
//     icon: <Flag size={28} />,
//     title: "Join Events or Run Solo",
//     description: "Participate in verified races or track your solo runs anywhere, anytime.",
//   },
//   {
//     icon: <Activity size={28} />,
//     title: "Track Your Performance",
//     description: "Use GPS and camera sensors to record distance, pace, and personal bests.",
//   },
//   {
//     icon: <Trophy size={28} />,
//     title: "Rise & Get Rewarded",
//     description: "Earn badges, climb leaderboards, and showcase your athlete resume.",
//   },
// ]

// const fadeIn = {
//   hidden: { opacity: 0, y: 30 },
//   show: (i: number) => ({
//     opacity: 1,
//     y: 0,
//     transition: { delay: i * 0.2, duration: 0.5 },
//   }),
// }

// const HowItWorks: React.FC = () => {
//   return (
//     <section id="how-it-works" className="bg-white py-20 px-4 sm:px-8">
//       <div className="max-w-7xl mx-auto text-center">
//         {/* Title */}
//         <motion.h2
//           className="text-3xl sm:text-5xl font-bold text-slate-900 mb-4"
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           variants={{
//             hidden: { opacity: 0, y: 20 },
//             show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
//           }}
//         >
//           How RISE Works
//         </motion.h2>
//         <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto mb-16">
//           Simple steps to elevate your athletic journey — whether you’re a beginner or a city champ.
//         </p>

//         {/* Steps */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-left">
//           {steps.map((step, index) => (
//             <motion.div
//               key={index}
//               className="bg-orange-50 p-6 rounded-xl border border-orange-200 shadow-sm hover:shadow-md transition-all"
//               custom={index}
//               initial="hidden"
//               whileInView="show"
//               viewport={{ once: true }}
//               variants={fadeIn}
//             >
//               <div className="mb-4 text-orange-600">{step.icon}</div>
//               <h3 className="text-lg font-semibold text-slate-800 mb-2">{step.title}</h3>
//               <p className="text-sm text-slate-600">{step.description}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default HowItWorks



// import { Card, CardContent } from "../Interface/Card"
// import { Badge } from "../Interface/Badge"
// import { Users, Trophy, Activity, Award } from "lucide-react"

// export default function HowItWorks() {
//   const steps = [
//     {
//       step: "1",
//       title: "Create Your Profile",
//       description: "Sign up and build your athlete profile with your sports preferences and goals.",
//       icon: Users,
//     },
//     {
//       step: "2",
//       title: "Join Competitions",
//       description: "Browse verified competitions in your city or participate in virtual challenges.",
//       icon: Trophy,
//     },
//     {
//       step: "3",
//       title: "Track with RISE",
//       description: "Use our platform to track your performance data and monitor your progress.",
//       icon: Activity,
//     },
//     {
//       step: "4",
//       title: "Climb & Get Rewards",
//       description: "Rise up the leaderboards, earn badges, and get recognized for your achievements.",
//       icon: Award,
//     },
//   ]

//   return (
//     <section className="py-16 md:py-24 bg-white">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-12">
//           <Badge className="bg-[#f88c2a] text-white border-0 mb-4 px-4 py-2">⚙️ How It Works</Badge>
//           <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Simple Steps to Athletic Success</h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Getting started with RISE is easy. Follow these four simple steps to begin your athletic journey.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {steps.map((item, index) => (
//             <Card key={index} className="border-2 border-[#fddc86] hover:border-[#f88c2a] transition-colors relative">
//               <CardContent className="p-6 text-center">
//                 <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-[#d7261d] rounded-full flex items-center justify-center text-white font-bold text-sm">
//                   {item.step}
//                 </div>
//                 <div className="w-16 h-16 bg-gradient-to-r from-[#f4552c] to-[#fca72e] rounded-full flex items-center justify-center mx-auto mb-4 mt-4">
//                   <item.icon className="h-8 w-8 text-white" />
//                 </div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
//                 <p className="text-gray-600">{item.description}</p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
