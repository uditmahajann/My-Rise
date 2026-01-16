import React from "react"
import { Star } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "Ria Sen",
    city: "Pune",
    feedback: "RISE helped me stay consistent and gave me a real sense of purpose in my training. I love checking my ranking after every run!",
    avatar: "/Images/Resume.jpg",
  },
  {
    name: "Sahil Mehra",
    city: "Delhi",
    feedback: "Never thought my casual running habit would land me on a leaderboard. RISE made me feel like an athlete!",
    avatar: "/Images/Resume.jpg",
  },
  {
    name: "Ayesha Khan",
    city: "Mumbai",
    feedback: "The RISE app makes me feel seen. My family shared my athlete resume with pride. Can’t wait for the next race!",
    avatar: "/Images/Resume.jpg",
  },
]

const partners = [
  "/Images/PartnerSample.png",
  "/Images/PartnerSample.png",
  "/Images/PartnerSample.png",
  "/Images/PartnerSample.png",
]

const CommunityProof: React.FC = () => {
  return (
    <section id="community" className="bg-white my-10 py-8 md:py-20">
      <div className="mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16 max-w-7xl">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-6 sm:mb-12"
        >
          <p className="text-sm sm:text-base font-bold text-secondaryred uppercase tracking-wide font-inter mb-2">
            WHAT OUR COMMUNITY SAYS
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-slate-900 tracking-tight leading-snug mb-2">
             Powered by Community,<div className="font-manrope font-black mb-2"> Driven by Results</div>
          </h2>
          <p className="text-md lg:text-xl text-gray-600 max-w-5xl leading-relaxed mx-auto">
            Real runners. Real stories. Real performance. RISE is where passion meets recognition.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col items-start space-y-4 hover:shadow-md transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-secondaryorange"
                />
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-slate-900">{t.name}</h4>
                  <span className="text-sm sm:text-base text-slate-500">{t.city}</span>
                </div>
              </div>
              <p className="text-slate-700 text-sm sm:text-base">{t.feedback}</p>
              <div className="flex gap-1 text-secondaryorange">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos */}
        <div className="flex flex-wrap justify-center items-center gap-8 pt-12">
          {partners.map((logo, i) => (
            <motion.img
              key={i}
              src={logo}
              alt="Partner logo"
              className="h-12 sm:h-24 w-auto grayscale hover:grayscale-0 transition"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default CommunityProof