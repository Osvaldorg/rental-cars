import Image from "next/image"
import Link from "next/link"
import { Car, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo1.svg" alt="CarTrip Logo" width={40} height={40} />
              <h3 className="text-2xl font-bold">CarTrip</h3>
            </Link>
            <p className="text-slate-300 text-sm">
              Your trusted partner for premium car rentals. Experience luxury and comfort with our wide selection of
              vehicles.
            </p>
            <div className="flex items-center gap-2 text-slate-300">
              <Car className="w-4 h-4" />
              <span className="text-sm">Premium Car Rental Service</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/dashboard" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Browse Cars
                </Link>
              </li>
              <li>
                <Link href="/reserves" className="text-slate-300 hover:text-white transition-colors text-sm">
                  My Reservations
                </Link>
              </li>
              <li>
                <Link href="/loved-cars" className="text-slate-300 hover:text-white transition-colors text-sm">
                  Favorite Cars
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li>• Luxury Car Rental</li>
              <li>• SUV & Family Cars</li>
              <li>• Electric Vehicles</li>
              <li>• Long-term Rentals</li>
              <li>• Corporate Solutions</li>
              <li>• 24/7 Customer Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">123 Car Street, Auto City, AC 12345</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">info@cartrip.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© 2025 CarTrip. All rights reserved. Developed by Osvaldo Ramos.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-slate-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </Link>
              <Link href="/support" className="text-slate-400 hover:text-white transition-colors text-sm">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
