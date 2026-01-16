import { Button } from "../Interface/Button"
import { Card } from "../Interface/Card"
import { Badge } from "../Interface/Badge"
import { Calendar, Clock, MapPin, Users, ArrowRight, Route, Star, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

export default function RaceSpotlight() {
  return (
    <section id="race" className="my-10 pt-8 md:pt-20 bg-white">
      <div className="container mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16">
         <motion.div
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
        {/* Section Header */}
        {/* <div className="text-center mb-8 sm:mb-12"> */}
          <div className="inline-flex items-center space-x-2 bg-slate-900 text-white px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            <span>Featured Event</span>
          </div>
          {/* <Badge className="bg-black text-white border-0 mb-6 px-6 py-3 text-lg font-medium">Featured Event</Badge> */}
          <h2 className="text-3xl sm:text-4xl md:text-6xl xl:text-7xl font-black text-slate-900 mb-2 tracking-tight leading-snug">
            RISE x Bombay on Foot
            <br />
            <span className="text-slate-500">Marathon 2025</span>
          </h2>
          <p className="text-md lg:text-xl text-gray-600 max-w-5xl mx-auto leading-relaxed">
            Join India's most competitive running event and be part of the RISE athletic community
          </p>
        {/* </div> */}
        </motion.div>

        {/* Main Race Card */}
        <motion.div
          className="max-w-6xl mx-auto mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
        {/* <div className="max-w-6xl mx-auto mb-6"> */}
          <Card className="border-2 border-pink-600 shadow-2xl overflow-hidden bg-white">
            <div className="grid lg:grid-cols-2">
              {/* Image Section */}
              <div className="relative h-auto">
                <img
                  src="/Images/RacePoster.png"
                  alt="Mumbai Marathon Route - Marine Drive"
                  className="w-full h-full object-cover sm:aspect-4/3"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent"></div>

                {/* Overlay Content */}
                <motion.div
                  className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 text-white"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                {/* <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 text-white"> */}
                  <Badge className="text-white mb-3 px-3 py-2 font-semibold font-inter">
                    🔴 LIVE REGISTRATION
                  </Badge>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-2">Mumbai, Maharashtra</h3>
                  <p className="text-white/90 text-md sm:text-lg">Starting at iconic Marine Drive</p>
                {/* </div> */}
                </motion.div>

                {/* Rating Badge */}
                <motion.div
                  className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                {/* <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2"> */}
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-black font-semibold text-sm">4.9</span>
                {/* </div> */}
                </motion.div>
              </div>

              {/* Content Section */}
              <motion.div
                className="p-5 sm:p-8 lg:p-12"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
              {/* <div className="p-5 sm:p-8 lg:p-12"> */}
                <div className="space-y-8 xl:space-y-10">

                  {/* Event Details Grid */}
                  <div className="space-y-4 sm:space-y-6 mt-2">
                    <h4 className="text-xl sm:text-2xl font-semibold text-black font-inter">Event Details:</h4>
                    <div className="grid grid-cols-2 gap-4 sm:gap-6">
                      <div className="flex items-start space-x-2 sm:space-x-4">
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center">
                          <Calendar className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-black text-md sm:text-lg">Date</div>
                          <div className="text-gray-600 text-sm sm:text-lg">July 12, 2025</div>
                        </div>
                      </div>

                      <div className="flex items-start space-x-2 sm:space-x-4">
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center">
                          <Clock className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-black text-md sm:text-lg">Start Time</div>
                          <div className="text-gray-600 text-sm sm:text-lg">6:00 AM IST</div>
                        </div>
                      </div>

                      <div className="flex items-start space-x-2 sm:space-x-4">
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center">
                          <MapPin className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-black text-md sm:text-lg">Start Point</div>
                          <div className="text-gray-600 text-sm sm:text-lg">Marine Drive</div>
                        </div>
                      </div>

                      <div className="flex items-start space-x-2 sm:space-x-4">
                        <div className="w-8 h-8 sm:w-12 sm:h-12 bg-black rounded-full flex items-center justify-center">
                          <Users className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-black text-md sm:text-lg">Participants</div>
                          <div className="text-gray-600 text-sm sm:text-lg">2,500+ Expected</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Race Categories */}
                  <motion.div
                    className="space-y-4 sm:space-y-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: true }}
                  >
                  {/* <div className="space-y-4 sm:space-y-6"> */}
                    <h4 className="text-xl sm:text-2xl font-semibold text-black font-inter">Race Categories:</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-6 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors">
                        <div className="text-xl sm:text-2xl font-bold text-black mb-2">5Km</div>
                        <div className="text-base sm:text-lg text-gray-600 font-semibold">₹799</div>
                        <div className="text-xs sm:text-sm text-gray-500 mt-1">Beginner Friendly</div>
                      </div>
                      <div className="text-center p-6 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors">
                        <div className="text-xl sm:text-2xl font-bold text-black mb-2">10Km</div>
                        <div className="text-base sm:text-lg text-gray-600 font-semibold">₹999</div>
                        <div className="text-xs sm:text-sm text-gray-500 mt-1">Most Popular</div>
                      </div>
                      <div className="text-center p-6 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-colors">
                        <div className="text-xl sm:text-2xl font-bold text-black mb-2">21Km</div>
                        <div className="text-base sm:text-lg text-gray-600 font-semibold">₹1299</div>
                        <div className="text-xs sm:text-sm text-gray-500 mt-1">Half Marathon</div>
                      </div>
                    </div>
                  {/* </div> */}
                  </motion.div>

                  {/* Action Buttons */}
                  <motion.div
                    className="flex flex-col sm:flex-row gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                  >
                  {/* <div className="flex flex-col sm:flex-row gap-4"> */}
                    <Button className="bg-black hover:bg-gray-800 text-white flex-1 text-lg font-semibold rounded-full cursor-pointer">
                      Register Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      className="border-2 border-black text-black hover:bg-black hover:text-white flex-1 text-lg font-semibold rounded-full transition-all bg-transparent cursor-pointer"
                    >
                      <Route className="mr-2 h-5 w-5" />
                      View Route
                    </Button>
                  {/* </div> */}
                  </motion.div>
                  {/* Early Bird Offer */}
                  <motion.div
                    className="text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                    viewport={{ once: true }}
                  >
                  {/* <div className="text-center"> */}
                    <div className="inline-flex items-center space-x-1 sm:space-x-2 bg-emerald-500 text-white px-5 py-2 rounded-full text-xs sm:text-sm font-inter font-medium mb-6">
                      <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span>Early Bird Offer: Save ₹200 - Limited Time!</span>
                    </div>
                    {/* <Badge className="bg-green-500 text-white px-4 py-2 text-base font-semibold">
                      🎯 Early Bird: Save ₹200 - Limited Time!
                    </Badge> */}
                  {/* </div> */}
                  </motion.div>
                </div>
              {/* </div> */}
              </motion.div>
            </div>
          </Card>
          </motion.div>
        {/* </div> */}
      </div>
    </section>
  )
}