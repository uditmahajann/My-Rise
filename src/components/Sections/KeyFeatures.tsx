import React from "react"
import { motion } from "framer-motion"

const features = [
  {
    title: "Verified Race Participation",
    description:
      "Join verified, city-wide and national running events. Your run counts. For real.",
    image: "/Images/RaceFeature.jpg",
    imageBased: true,
  },
  {
    title: "Real-Time Performance Tracking",
    description:
      "Track your distance, pace, and time live using your mobile device’s sensors.",
    iconGrid: [
      "/Svg/Result1.svg",
      "/Svg/Result2.svg",
      "/Svg/Result3.svg",
      "/Svg/Result4.svg",
      "/Svg/Result5.svg",
      "/Svg/Result6.svg",
      "/Svg/Result7.svg",
      "/Svg/Result8.svg",
    ],
  },
  {
    title: "Gamified Achievements",
    description:
      "Earn badges, streaks, and medals as you level up through your athletic journey.",
    iconGrid: [
      "/Svg/Award1.svg",
      "/Svg/Award2.svg",
      "/Svg/Award3.svg",
      "/Svg/Award4.svg",
      "/Svg/Award5.svg",
      "/Svg/Award6.svg",
      "/Svg/Award7.svg",
      "/Svg/Award8.svg",
    ],
  },
  {
    title: "Scout Discovery & Visibility",
    description:
      "Stand out with performance visibility and get discovered by scouts and teams.",
    image: "/Images/ScoutFeature.jpg",
    imageBased: true,
  },
  {
    title: "Personalized Athlete Resume",
    description:
      "Auto-generate your digital performance profile and share your athletic resume anywhere.",
    image: "/Images/ResumeFeature.jpg",
    imageBased: true,
  },
  {
    title: "City & National Leaderboards",
    description:
      "Climb rankings, win monthly challenges, and get seen on city-wide boards.",
    iconGrid: [
      "/Svg/Leader1.svg",
      "/Svg/Leader2.svg",
      "/Svg/Leader3.svg",
      "/Svg/Leader4.svg",
    ],
  },
  // {
  //   title: "Scouting & Recognition",
  //   description:
  //     "Stand out with performance visibility and get discovered by scouts and teams.",
  //   image: "/images/feature-4.jpg",
  //   imageBased: true,
  // },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const KeyFeatures: React.FC = () => {
  return (
    <section id="features" className="w-full bg-white my-10 py-8 md:py-20">
      <div className="mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16 max-w-7xl">
        {/* Heading */}
        <motion.div
          className="mb-6 sm:mb-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <p className="text-sm sm:text-base font-bold text-secondaryred uppercase tracking-wide font-inter mb-2">
            WHAT RISE OFFERS
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-slate-900 tracking-tight leading-snug mb-2">
             Powering India’s Untapped<div className="font-manrope font-black mb-2">Athletic Grit</div>
          </h2>
          <p className="text-md lg:text-xl text-gray-600 max-w-5xl leading-relaxed">
            Compete in events, track performance, get recognized, and rise to the top — all in one place.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-[minmax(320px,auto)]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`rounded-2xl p-6 sm:p-8 lg:p-10 transition-all duration-300 transform hover:scale-[1.02] cursor-pointer shadow-md hover:shadow-xl overflow-hidden relative group ${
                feature.imageBased ? "text-white bg-black" : "bg-gray-200/80 text-slate-800"
              }`}
              whileHover={{ y: -4 }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              {/* Background image */}
              {feature.imageBased && (
                <motion.img
                  src={feature.image}
                  alt={feature.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500 "
                />
              )}

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold mb-2">{feature.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed">{feature.description}</p>

                {/* Icons if available */}
                {feature.iconGrid && (
                  <div className="mt-6 grid grid-cols-4 gap-4 max-w-xs text-center mx-auto">
                    {feature.iconGrid.map((icon, i) => (
                      <div
                        key={i}
                        className="aspect-square rounded-full flex items-center justify-center"
                      >
                        <img src={icon} alt="" className="w-full h-full object-contain" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default KeyFeatures