import { Badge } from "../Interface/Badge"
import { CheckCircle, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

export default function AppPreview() {
  const features = [
    "Real-time GPS tracking and performance analytics",
    "Personalized training plans and workout suggestions",
    "Social features to connect with fellow athletes",
    "Event discovery and seamless registration",
    "Achievement tracking and digital badge collection",
    "Leaderboards and competitive challenges",
  ]

  return (
    <section id="download" className="mt-10 py-12 sm:py-20 md:py-30 bg-linear-to-br from-secondaryorange/10 to-flame/10">
      <div className="container mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16 max-w-7xl">
        {/* Header */}
        <motion.div
          className="text-center mb-6 sm:mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-2 bg-slate-900 text-white px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Download RISE Now!</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-slate-900 tracking-tight leading-snug mb-2">
            Start Your Rise — <span className="font-manrope font-black">Download Now!</span>
          </h2>
          <p className="text-md lg:text-xl text-gray-600 max-w-5xl leading-relaxed mx-auto">
            Experience the full power of RISE with our comprehensive mobile application
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-4 items-center max-w-xl lg:max-w-7xl mx-auto">
          {/* App Screenshots - comes first in mobile view */}
          <motion.div
            className="relative order-1 lg:order-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/Images/Screen1.png"
                  alt="RISE App Dashboard"
                  width={200}
                  height={300}
                  className="object-contain w-full"
                />
              </motion.div>
              <motion.div
                className="mt-8"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/Images/Screen2.png"
                  alt="RISE App Tracking"
                  width={200}
                  height={300}
                  className="object-contain w-full"
                />
              </motion.div>
            </div>

            {/* Rating Badge */}
            <motion.div
              className="absolute -bottom-4 sm:-right-4 right-0 bg-white rounded-xl p-3 sm:p-4 shadow-lg border-2 border-accentlight"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-secondaryred">4.8★</div>
                <div className="text-xs sm:text-sm text-gray-600">User Rating</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Features & Download */}
          <motion.div
            className="space-y-8 order-2 lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {/* Features List */}
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">Everything You Need in One Place</h3>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondaryred mt-0.5 shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* QR Code + Download Buttons */}
            <div className="flex flex-row gap-2 sm:gap-6 items-center justify-center lg:justify-start mt-6">
              <a href="https://apps.apple.com/" target="_blank" rel="noopener noreferrer">
                <img
                  src="/Images/AppleStore.png"
                  alt="Download on the App Store"
                  className="h-12 hover:scale-105 transition-transform duration-300"
                />
              </a>
              <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer">
                <img
                  src="/Images/PlayStore.png"
                  alt="Get it on Google Play"
                  className="h-12 hover:scale-105 transition-transform duration-300"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}