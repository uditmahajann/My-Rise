import React from "react"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    title: "Compete in Verified Races",
    image: "/Images/Race.jpg",
    tags: ["#RunVerified", "#TrackMiles"],
    link: "#race"
  },
  {
    title: "Track Performance in Real-Time",
    image: "/Images/Performance.jpg",
    tags: ["#LiveData", "#GPSRun"],
    link: "#track"
  },
  {
    title: "Get Personalized Athlete Resume",
    image: "/Images/Resume.jpg",
    tags: ["#YourStats", "#BeSeen"],
    link: "#resume"
  },
]
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const ProblemMission: React.FC = () => {
  return (
    <section id="about" className="w-full bg-white my-10 py-8 md:py-20">
      <div className="max-w-7xl mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16">
        {/* Heading */}
        <motion.div
          className="mb-6 sm:mb-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          {/* <motion.div
          className="mb-6 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        > */}

          <p className="text-sm sm:text-base font-bold text-secondaryred uppercase tracking-wide font-inter mb-2">
            THE DRIVE BEHIND RISE
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-slate-900 tracking-tight leading-snug">
            India's Everyday Athletes <div className="font-manrope font-black mb-2">Deserve Recognition</div>
          </h2>
          <p className="text-md lg:text-xl text-gray-600 max-w-5xl leading-relaxed">
            Compete. Get Recognized. Build Your Sporting Identity.
          </p>
          
        </motion.div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {features.map((feature, idx) => (
            <motion.a
              key={idx}
              href={feature.link}
              className="relative rounded-xl overflow-hidden group shadow-md hover:shadow-xl transition duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Background Image */}
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full h-75 object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-linear-to-t from-black/75 to-black/0 p-5 sm:p-6 flex flex-col justify-end">
                <div className="flex items-center justify-between gap-4 w-full">
                  <div>
                    <h3 className="text-white text-xl sm:text-2xl font-extrabold mb-3">
                      {feature.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {feature.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="bg-white/80 text-slate-800 text-xs font-inter font-medium px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="self-start">
                    <div className="bg-white w-10 h-10 flex items-center justify-center rounded-full text-slate-900 cursor-pointer hover:bg-slate-700 hover:text-white transition-all">
                      <ArrowRight size={22} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProblemMission