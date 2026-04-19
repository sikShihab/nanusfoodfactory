import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Clock, MapPin, Truck, UtensilsCrossed, ShieldCheck, Quote, Phone } from "lucide-react";
import heroImg from "@/assets/hero-thali.jpg";
import khichuriImg from "@/assets/dish-khichuri.jpg";
import kalabhunaImg from "@/assets/dish-kalabhuna.jpg";
import kulfiImg from "@/assets/dish-kulfi.jpg";
import bhortaImg from "@/assets/dish-bhorta.jpg";
import polaoImg from "@/assets/dish-polao.jpg";
import fishfryImg from "@/assets/dish-fishfry.jpg";
import interiorImg from "@/assets/restaurant-interior.jpg";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nanu's Food Factory — Authentic Bengali Home Cooking in Dhaka" },
      {
        name: "description",
        content:
          "Famous for Beef Kala Bhuna, Achari Khichuri & Malai Pista Kulfi. Home-style Bengali cuisine in Bashundhara, Dhaka. Dine-in, takeaway & delivery.",
      },
      { property: "og:title", content: "Nanu's Food Factory — Authentic Bengali Home Cooking" },
      {
        property: "og:description",
        content:
          "Over 10 years of homely Bengali flavours in the heart of Dhaka. Order online, or visit us in Bashundhara.",
      },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const signature = [
  { name: "Beef Thali", desc: "Our most-ordered platter — kala bhuna, rice, dal, bhortas & more.", img: heroImg, tag: "Most popular" },
  { name: "Beef Kala Bhuna", desc: "Slow-cooked Chittagong-style beef in dark, glossy spice.", img: kalabhunaImg, tag: "Signature" },
  { name: "Achari Khichuri", desc: "Smoky pickle-spiced khichuri with beef kosha & egg omelette.", img: khichuriImg, tag: "Rainy-day favourite" },
  { name: "Malai Pista Kulfi", desc: "Slow-set traditional kulfi with pistachio & cardamom.", img: kulfiImg, tag: "Dessert" },
  { name: "Bhorta Platter", desc: "An assortment of mashed delights served on banana leaf.", img: bhortaImg, tag: "Homely" },
  { name: "Biye Barir Polao", desc: "Festive polao with chicken roast — straight from a Bengali wedding.", img: polaoImg, tag: "Festive" },
];

const reviews = [
  {
    quote: "Bengali soul food. Fresh, delicious and tastes like home cooked meal. Their bhortas are too good.",
    name: "Farhan Malique",
    meta: "Google Review",
  },
  {
    quote: "Delighting customers for over 10 years. The taste still feels like an old aunty's kitchen — truly homely.",
    name: "Dewan Asif",
    meta: "Local Guide · 614 reviews",
  },
  {
    quote: "I called this place my second home. Service is up to the mark and the food is amazing.",
    name: "Mustain Bin Arif",
    meta: "Local Guide · 109 reviews",
  },
];

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-warm-gradient">
        <div className="mx-auto max-w-7xl px-4 md:px-8 pt-14 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron/15 px-3 py-1 text-xs font-medium text-spice mb-6">
              <Star className="h-3.5 w-3.5 fill-saffron text-saffron" />
              4.1 ★ from 950+ Google reviews
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance">
              The taste of <span className="text-primary italic">home,</span>
              <br />served the Bengali way.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              For over a decade, Nanu's Food Factory has been Dhaka's go-to address for authentic
              Bengali cooking — from slow-simmered beef kala bhuna to creamy malai pista kulfi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.foodpanda.com.bd/restaurant/p1ab/nanus-food-factory"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-warm transition-all hover:scale-[1.02]"
              >
                Order on Foodpanda
              </a>
              <Link
                to="/menu"
                className="inline-flex items-center justify-center rounded-full border border-foreground/15 bg-background/60 px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-foreground/5"
              >
                Explore the menu
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Since</dt>
                <dd className="font-display text-2xl text-foreground mt-1">2014</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Per person</dt>
                <dd className="font-display text-2xl text-foreground mt-1">৳200–400</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Open till</dt>
                <dd className="font-display text-2xl text-foreground mt-1">11 PM</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-spice-gradient blur-3xl opacity-15 rounded-full" />
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-warm ring-1 ring-foreground/5">
              <img
                src={heroImg}
                alt="Authentic Bengali thali with beef kala bhuna, rice, dal and bhortas"
                width={1920}
                height={1920}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-2xl bg-card border border-border px-5 py-3.5 shadow-card-warm">
              <div className="flex -space-x-2">
                <span className="h-9 w-9 rounded-full bg-saffron/30 border-2 border-card" />
                <span className="h-9 w-9 rounded-full bg-spice/40 border-2 border-card" />
                <span className="h-9 w-9 rounded-full bg-primary/30 border-2 border-card" />
              </div>
              <div>
                <p className="font-display text-base text-foreground">10+ years</p>
                <p className="text-xs text-muted-foreground">of homely Bengali cooking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          {[
            { icon: UtensilsCrossed, label: "Dine-in" },
            { icon: Truck, label: "Delivery & Drive-through" },
            { icon: ShieldCheck, label: "100% Halal" },
            { icon: Clock, label: "Open daily till 11 PM" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-foreground/80">
              <item.icon className="h-5 w-5 text-primary" />
              <span className="font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
              Signature dishes
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance">
              Slow-cooked. Spiced just right.
            </h2>
          </div>
          <Link
            to="/menu"
            className="self-start text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            See full menu →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {signature.map((dish) => (
            <article
              key={dish.name}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-card-warm transition-all hover:-translate-y-1 hover:shadow-warm"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={dish.img}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="text-[10px] uppercase tracking-widest font-semibold text-primary">
                  {dish.tag}
                </span>
                <h3 className="font-display text-xl text-foreground mt-2">{dish.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{dish.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* STORY SPLIT */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-warm">
            <img
              src={interiorImg}
              alt="Cosy interior of Nanu's Food Factory"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
              Our story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance">
              A decade of feeding Dhaka like family.
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              What began as a cosy sit-down spot near Bashundhara has grown into one of the city's
              most loved Bengali kitchens. Nanu still oversees the recipes — same spice grind, same
              slow simmer, same warm welcome.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Whether you visit for an unhurried thali, a rainy-day khichuri, or a kulfi to-go,
              every plate is cooked the way it was meant to be: from scratch, with patience.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-primary hover:underline underline-offset-4"
            >
              Read our story →
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
            What guests say
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground text-balance">
            Loved by 950+ diners on Google
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="rounded-2xl bg-card border border-border p-7 shadow-card-warm flex flex-col"
            >
              <Quote className="h-7 w-7 text-saffron mb-4" />
              <blockquote className="text-foreground/85 leading-relaxed flex-1">
                "{r.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-border">
                <p className="font-semibold text-foreground text-sm">{r.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{r.meta}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < 4 ? "fill-saffron text-saffron" : "text-saffron"}`}
              />
            ))}
          </div>
          <span>
            <strong className="text-foreground">4.1</strong> · 950 Google reviews
          </span>
        </div>
      </section>

      {/* FISH FRY FEATURE */}
      <section className="bg-charcoal text-cream">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-saffron mb-3">
              Crispy classics
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance">
              Loitta fish fry, just the way you remember.
            </h2>
            <p className="mt-6 text-lg text-cream/75 leading-relaxed">
              Hand-battered, fried to a crisp golden shell — paired with kacha morich, lemon, and
              that pile of beresta we can't help adding.
            </p>
            <a
              href="https://www.foodpanda.com.bd/restaurant/p1ab/nanus-food-factory"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-saffron px-7 py-3.5 text-base font-semibold text-charcoal hover:bg-saffron/90"
            >
              Order tonight
            </a>
          </div>
          <div className="order-1 lg:order-2 aspect-square rounded-3xl overflow-hidden shadow-warm">
            <img
              src={fishfryImg}
              alt="Crispy Bengali loitta fish fry"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA / VISIT */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-20 md:py-28">
        <div className="rounded-3xl bg-spice-gradient text-primary-foreground p-10 md:p-16 shadow-warm relative overflow-hidden">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-saffron/20 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-balance">
                Hungry? We're just around the corner.
              </h2>
              <p className="mt-5 text-lg text-primary-foreground/85 leading-relaxed">
                Come dine in, drive through, or get it delivered hot to your door. Reservations
                recommended for dinner.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+8801754500400"
                  className="inline-flex items-center gap-2 rounded-full bg-cream text-charcoal px-7 py-3.5 text-base font-semibold hover:bg-cream/90"
                >
                  <Phone className="h-4 w-4" /> Call 01754-500400
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-cream/40 px-7 py-3.5 text-base font-semibold text-cream hover:bg-cream/10"
                >
                  Get directions
                </Link>
              </div>
            </div>
            <ul className="space-y-5 lg:pl-10 lg:border-l border-cream/15">
              <li className="flex gap-4">
                <MapPin className="h-5 w-5 mt-0.5 text-saffron shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Address</p>
                  <p className="text-cream/75 text-sm mt-0.5">
                    532 Evercare Hospital Rd, Dhaka 1229
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="h-5 w-5 mt-0.5 text-saffron shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Hours</p>
                  <p className="text-cream/75 text-sm mt-0.5">Open daily · Closes 11:00 PM</p>
                </div>
              </li>
              <li className="flex gap-4">
                <UtensilsCrossed className="h-5 w-5 mt-0.5 text-saffron shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Service</p>
                  <p className="text-cream/75 text-sm mt-0.5">
                    Dine-in · Drive-through · Delivery · Reservations
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

// Local Phone import (avoid duplicate import at top)
import { Phone } from "lucide-react";
