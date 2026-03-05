import Link from "next/link"
import { ShoppingBasket, MapPin, Phone, Mail } from "lucide-react"

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/groceries", label: "Groceries" },
  { href: "/cold-drinks", label: "Cold Drinks" },
  { href: "/tobacco", label: "Tobacco" },
  { href: "/lottery", label: "Lottery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/job-apply", label: "Job Apply" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <ShoppingBasket className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold tracking-tight">
                BLOOMFIELD{" "}
                <span className="text-primary">NEWS</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed opacity-70">
              Your trusted local convenience store serving the community with
              quality products, friendly service, and everyday essentials.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-60">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm opacity-70 transition-opacity hover:opacity-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-60">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="flex items-start gap-2.5 text-sm opacity-70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>176 Bloomfield Rd, Brislington, Bristol BS4 3QX, United Kingdom</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm opacity-70">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>+44 117 977 9935</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm opacity-70">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>hello@bloomfieldnews.co.uk</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider opacity-60">
              Opening Hours
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li className="flex justify-between text-sm opacity-70">
                <span>Mon - Sat</span>
                <span>7:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between text-sm opacity-70">
                <span>Sunday</span>
                <span>7:00 AM - 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-background/10 pt-8 text-center">
          <p className="text-sm opacity-50">
            &copy; {new Date().getFullYear()} Bloomfield News. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
