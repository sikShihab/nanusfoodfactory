import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import { Phone, MapPin, Clock, UtensilsCrossed, Truck, Accessibility } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Visit Us — Nanu's Food Factory | Bashundhara, Dhaka" },
      {
        name: "description",
        content:
          "Find Nanu's Food Factory at 532 Evercare Hospital Rd, Dhaka. Open daily till 11 PM. Call 01754-500400 for reservations.",
      },
      { property: "og:title", content: "Visit Nanu's Food Factory" },
      {
        property: "og:description",
        content: "Reservations, directions and contact information for Nanu's Food Factory, Dhaka.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="bg-warm-gradient">
        <div className="mx-auto max-w-4xl px-4 md:px-8 pt-16 md:pt-24 pb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
            Visit & order
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-foreground text-balance">
            Come say hello.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Reservations recommended for dinner — especially weekends and rainy evenings.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-20 grid lg:grid-cols-2 gap-10">
        <div className="space-y-5">
          {[
            {
              icon: MapPin,
              title: "Address",
              body: (
                <>
                  532 Evercare Hospital Rd
                  <br />
                  Dhaka 1229, Bangladesh
                  <br />
                  <span className="text-sm text-muted-foreground">Plus code: RC5J+F5 Dhaka</span>
                </>
              ),
            },
            {
              icon: Phone,
              title: "Call us",
              body: (
                <a href="tel:+8801754500400" className="text-primary hover:underline">
                  01754-500400
                </a>
              ),
            },
            {
              icon: Clock,
              title: "Opening hours",
              body: (
                <>
                  Open every day
                  <br />
                  12:00 PM — 11:00 PM
                </>
              ),
            },
            {
              icon: UtensilsCrossed,
              title: "Dining options",
              body: "Dine-in · Drive-through · Takeaway · Reservations · Good for groups & solo dining",
            },
            {
              icon: Truck,
              title: "Delivery",
              body: (
                <>
                  Order on{" "}
                  <a
                    href="https://www.foodpanda.com.bd/restaurant/p1ab/nanus-food-factory"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Foodpanda
                  </a>{" "}
                  for hot, fast delivery across Bashundhara, Vatara & nearby.
                </>
              ),
            },
            {
              icon: Accessibility,
              title: "Accessibility",
              body: "Wheelchair-accessible entrance, seating and car park.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-card-warm"
            >
              <div className="h-11 w-11 rounded-full bg-spice-gradient text-primary-foreground flex items-center justify-center shrink-0">
                <card.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl text-foreground">{card.title}</h3>
                <div className="mt-1.5 text-foreground/80 leading-relaxed">{card.body}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-5">
          <div className="rounded-3xl overflow-hidden border border-border shadow-warm aspect-square lg:aspect-auto lg:h-full min-h-[400px]">
            <iframe
              title="Nanu's Food Factory location map"
              src="https://www.google.com/maps?q=532+Evercare+Hospital+Rd,+Dhaka+1229&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 400 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=532+Evercare+Hospital+Rd+Dhaka+1229"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center rounded-full bg-primary py-3.5 px-6 text-base font-semibold text-primary-foreground shadow-warm hover:scale-[1.01] transition-transform"
          >
            Get directions
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
