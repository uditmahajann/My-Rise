import { Button } from "./Button"
import { Badge } from "./Badge"
import { Globe, Heart, Users, ArrowRight } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="mx-auto px-6 min-[540px]:px-8 sm:px-12 lg:px-16 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-20 mb-8 justify-items-center">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">

              {/* Logo */}
              <a href="/" className="flex items-center gap-2">
                <img
                  src="/Images/RiseNew.png"
                  alt="RISE Logo"
                  className="h-10 w-auto object-contain"
                />
                {/* <span className="sr-only">RISE</span> */}
              </a>
              {/* <span className="text-xl font-bold">RISE</span> */}
            </div>
            <p className="text-lg text-gray-200">Be Where You Belong</p>
            <p className="text-base text-gray-400">
              Empowering India's everyday athletes to compete, track, and rise in the sports community.
            </p>
          </div>

          <div className="border-t border-gray-800 pt-8">
        
        </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-sm text-gray-500">
                &copy; 2025 RISE Sports Tech. Made with ❤️ in India for Indian Athletes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}