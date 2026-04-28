import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid gap-10 md:grid-cols-6">
          {/* Logo + Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-black text-white font-bold text-lg transition-transform group-hover:scale-105">
                S
              </div>
              <span className="text-xl font-semibold group-hover:text-black transition-colors">
                ShopMart
              </span>
            </div>

            <p className="text-sm text-muted-foreground max-w-sm">
              Your one-stop destination for the latest technology, fashion, and
              lifestyle products. Quality guaranteed with fast shipping and
              excellent customer service.
            </p>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 transition-all hover:translate-x-1 hover:text-black">
                <MapPin size={16} />
                <span>123 Shop Street, October City, DC 12345</span>
              </div>

              <div className="flex items-center gap-2 transition-all hover:translate-x-1 hover:text-black">
                <Phone size={16} />
                <span>(+20) 01093333333</span>
              </div>

              <div className="flex items-center gap-2 transition-all hover:translate-x-1 hover:text-black">
                <Mail size={16} />
                <span>support@shopmart.com</span>
              </div>
            </div>
          </div>

          {/* SHOP */}
          <div>
            <h4 className="mb-4 font-semibold transition-colors hover:text-black">
              SHOP
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Electronics
                </Link>
              </li>

              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Fashion
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Home & Garden
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Sports
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Deals
                </Link>
              </li>
            </ul>
          </div>

          {/* CUSTOMER SERVICE */}
          <div>
            <h4 className="mb-4 font-semibold transition-colors hover:text-black">
              CUSTOMER SERVICE
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* ABOUT */}
          <div>
            <h4 className="mb-4 font-semibold transition-colors hover:text-black">
              ABOUT
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  About shopmart
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Press
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Investor Relations
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* POLICIES */}
          <div>
            <h4 className="mb-4 font-semibold transition-colors hover:text-black">
              POLICIES
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-block transition-all duration-200 hover:text-black hover:translate-x-1"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
