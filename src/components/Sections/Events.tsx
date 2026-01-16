import { Card } from "../Interface/Card"
import { Badge } from "../Interface/Badge"
import { Button } from "../Interface/Button"
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Sparkles, Users } from "lucide-react"
import { useState, useRef } from "react"

export default function Events() {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(true)

    const events = [
        {
            id: 1,
            date: "25",
            month: "NOV",
            title: "Delhi Half Marathon",
            subtitle: "Experience the capital's premier running event",
            location: "India Gate, New Delhi",
            image: "/Images/EventSample.jpg",
            gradient: "from-purple-600 to-pink-600",
            participants: "3000+",
        },
        {
            id: 2,
            date: "15",
            month: "DEC",
            title: "Bangalore Cycling Championship",
            subtitle: "Pedal through the garden city's scenic routes",
            location: "Cubbon Park, Bangalore",
            image: "/Images/EventSample.jpg",
            gradient: "from-blue-600 to-cyan-600",
            participants: "1500+",
        },
        {
            id: 3,
            date: "08",
            month: "JAN",
            title: "Mumbai Triathlon Challenge",
            subtitle: "The ultimate test of endurance and skill",
            location: "Marine Drive, Mumbai",
            image: "/Images/EventSample.jpg",
            gradient: "from-orange-600 to-red-600",
            participants: "800+",
        },
        {
            id: 4,
            date: "22",
            month: "JAN",
            title: "Pune Trail Running Festival",
            subtitle: "Conquer the Western Ghats trails",
            location: "Sinhagad Fort, Pune",
            image: "/Images/EventSample.jpg",
            gradient: "from-green-600 to-emerald-600",
            participants: "1200+",
        },
        {
            id: 5,
            date: "05",
            month: "FEB",
            title: "Chennai Beach Marathon",
            subtitle: "Run along the beautiful coastline",
            location: "Marina Beach, Chennai",
            image: "/Images/EventSample.jpg",
            gradient: "from-indigo-600 to-purple-600",
            participants: "2000+",
        },
        {
            id: 6,
            date: "18",
            month: "FEB",
            title: "Hyderabad Night Run",
            subtitle: "Experience the city lights while running",
            location: "Hussain Sagar, Hyderabad",
            image: "/Images/EventSample.jpg",
            gradient: "from-pink-600 to-rose-600",
            participants: "2500+",
        },
    ]

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const scrollAmount = 320
            const newScrollLeft = scrollRef.current.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount)
            scrollRef.current.scrollTo({ left: newScrollLeft, behavior: "smooth" })

            setTimeout(() => {
                if (scrollRef.current) {
                    setCanScrollLeft(scrollRef.current.scrollLeft > 0)
                    setCanScrollRight(
                        scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth,
                    )
                }
            }, 300)
        }
    }

    return (
        <section id="events" className="my-10 py-20 md:py-30 bg-black text-white">
            <div className="container mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16 max-w-7xl">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 sm:mb-12">
                    <div>
                        <div className="inline-flex items-center space-x-2 bg-slate-900 text-white px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium mb-6">
                            <Sparkles className="h-4 w-4" />
                            <span>Upcoming Events</span>
                        </div>
                        {/* <Badge className="bg-white text-black border-0 mb-6 px-6 py-3 text-lg font-medium">Upcoming Events</Badge> */}
                        <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold mb-2 sm:mb-6 leading-tight">
                            Join the
                            <span className="text-slate-400"> Movement</span>
                        </h2>
                        <p className="text-md lg:text-xl text-gray-500 max-w-2xl leading-relaxed">
                            Discover exciting athletic events happening across India. From marathons to cycling championships.
                        </p>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex space-x-4 mt-8 md:mt-0">
                        <Button
                            variant="outline"
                            size="icon"
                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 ${canScrollLeft
                                    ? "border-white hover:bg-white text-black cursor-pointer"
                                    : "border-gray-600 text-gray-600 cursor-not-allowed"
                                } bg-transparent`}
                            onClick={() => scroll("left")}
                            disabled={!canScrollLeft}
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 ${canScrollRight
                                    ? "border-white hover:bg-white text-black cursor-pointer"
                                    : "border-gray-600 text-gray-600 cursor-not-allowed"
                                } bg-transparent`}
                            onClick={() => scroll("right")}
                            disabled={!canScrollRight}
                        >
                            <ChevronRight className="h-6 w-6" />
                        </Button>
                    </div>
                </div>

                {/* Events Carousel */}
                <div className="relative">
                    <div
                        ref={scrollRef}
                        className="flex space-x-4 sm:space-x-6 overflow-x-auto scrollbar-hide pb-2"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {events.map((event) => (
                            <Card
                                key={event.id}
                                className="relative shrink-0 w-80 h-100 bg-gray-900 border-0 shadow-2xl overflow-hidden group cursor-pointer"
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0">
                                    <img
                                        src={event.image || "/placeholder.svg"}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className={`absolute inset-0 bg-linear-to-t ${event.gradient} opacity-75`}></div>
                                    <div className="absolute inset-0 bg-black/40"></div>
                                </div>

                                {/* Date Badge */}
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 text-center">
                                    <div className="text-2xl font-bold text-black">{event.date}</div>
                                    <div className="text-sm font-bold text-gray-600">{event.month}</div>
                                </div>

                                {/* Participants Badge */}
                                <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-sm rounded-full px-3 py-2">
                                    <span className="text-white text-sm font-semibold">{event.participants}</span>
                                </div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <div className="space-y-3">
                                        <h3 className="text-2xl font-bold text-white leading-tight">{event.title}</h3>
                                        <p className="text-white/90 text-sm leading-relaxed">{event.subtitle}</p>

                                        <div className="flex items-center space-x-2 text-white/80">
                                            <MapPin className="h-4 w-4" />
                                            <span className="text-sm">{event.location}</span>
                                        </div>

                                        <Button className="w-full bg-white/20 hover:bg-white hover:text-black text-white border-0 backdrop-blur-sm mt-2 rounded-full cursor-pointer font-semibold font-inter">
                                            Learn More
                                            <ArrowRight className="ml-2 h-4.5 w-4.5" />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-8 sm:mt-16">
                    <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
                        Ready to take on your next challenge? Browse all upcoming events.
                    </p>
                    <Button className="hover:bg-white bg-gray-100 hover:text-black px-8 py-4 text-lg font-semibold rounded-full cursor-pointer font-inter tracking-wide">
                        View All Events
                        <ArrowRight className="ml-3 h-5 w-5" />
                    </Button>
                </div>
            </div>
        </section>
    )
}
