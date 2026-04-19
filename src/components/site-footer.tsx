import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-cream/85">
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-spice-gradient text-primary-foreground font-display text-xl font-bold">
              N
            </span>
            <div>
              <p className="font-display text-xl text-cream">Nanu's Food Factory</p>
              <p className="font-bangla text-xs text-cream/60">নানু'স ফুড ফ্যাক্টরি</p>
            </div>
          </div>
          <p className="text-sm text-cream/65 max-w-md leading-relaxed">
            Authentic, home-style Bengali cuisine in the heart of Dhaka. Serving Bashundhara &
            Vatara with love since 2014 — homely tastes, generous portions, and that one bite
            that takes you right back home.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base text-cream mb-4">Visit & Order</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-saffron" />
              <span className="text-cream/70">532 Evercare Hospital Rd, Dhaka 1229</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 mt-0.5 shrink-0 text-saffron" />
              <a href="tel:+8801754500400" className="text-cream/70 hover:text-cream">
                01754-500400
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="h-4 w-4 mt-0.5 shrink-0 text-saffron" />
              <span className="text-cream/70">Open daily until 11:00 PM</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-cream mb-4">Explore</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/menu" className="text-cream/70 hover:text-saffron">
                Full Menu
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-cream/70 hover:text-saffron">
                Our Story
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-cream/70 hover:text-saffron">
                Reservations
              </Link>
            </li>
            <li>
              <a
                href="https://www.foodpanda.com.bd/restaurant/p1ab/nanus-food-factory"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-saffron"
              >
                Order on Foodpanda
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-cream/45">
          <p>© {new Date().getFullYear()} Nanu's Food Factory. All rights reserved.</p>
          <p>Dine-in · Drive-through · Delivery · Halal</p>
        </div>
      </div>
    </footer>
  );
}
