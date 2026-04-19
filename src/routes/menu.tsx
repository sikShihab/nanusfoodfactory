import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import heroImg from "@/assets/hero-thali.jpg";
import khichuriImg from "@/assets/dish-khichuri.jpg";
import kalabhunaImg from "@/assets/dish-kalabhuna.jpg";
import kulfiImg from "@/assets/dish-kulfi.jpg";
import bhortaImg from "@/assets/dish-bhorta.jpg";
import polaoImg from "@/assets/dish-polao.jpg";
import fishfryImg from "@/assets/dish-fishfry.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Nanu's Food Factory | Bengali Thali, Kala Bhuna & Kulfi" },
      {
        name: "description",
        content:
          "Browse the full menu — Beef Thali, Achari Khichuri, Beef Kala Bhuna, Bhorta platter, Biye Barir Polao and Malai Pista Kulfi. Authentic Bengali home cooking.",
      },
      { property: "og:title", content: "Menu — Nanu's Food Factory" },
      {
        property: "og:description",
        content: "Authentic Bengali thalis, kala bhuna, khichuri, bhortas and traditional kulfi.",
      },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: MenuPage,
});

type Item = { name: string; bn?: string; desc: string; price: string; img?: string; tag?: string };
type Section = { title: string; items: Item[] };

const sections: Section[] = [
  {
    title: "Thalis & Platters",
    items: [
      { name: "Beef Thali", bn: "বিফ থালি", desc: "Beef kala bhuna, rice, dal, bhorta, salad & dessert.", price: "৳350", img: heroImg, tag: "Most popular" },
      { name: "Daily Meal 1", desc: "Rice, dal, two vegetables and your choice of curry.", price: "৳200" },
      { name: "Bhorta Platter", bn: "ভর্তা প্ল্যাটার", desc: "Five seasonal bhortas served on banana leaf with rice.", price: "৳280", img: bhortaImg },
      { name: "Iftar Platter", desc: "Seasonal — chola, piyaju, beguni, jilapi & more.", price: "৳370" },
    ],
  },
  {
    title: "From the Karai",
    items: [
      { name: "Beef Kala Bhuna", bn: "কালা ভুনা", desc: "Slow-cooked Chittagong-style beef in dark spice.", price: "৳320", img: kalabhunaImg, tag: "Signature" },
      { name: "Beef Kosha", desc: "Tender beef in rich onion-tomato gravy.", price: "৳290" },
      { name: "Chicken Roast", desc: "Festive whole-leg roast in aromatic gravy.", price: "৳240" },
      { name: "Prawn Curry", desc: "River prawns in thick, flavoursome gravy.", price: "৳340" },
    ],
  },
  {
    title: "Rice & Khichuri",
    items: [
      { name: "Achari Khichuri w/ Beef Kosha", bn: "আচারি খিচুড়ি", desc: "Pickle-spiced khichuri with beef kosha & egg omelette.", price: "৳260", img: khichuriImg, tag: "Rainy-day" },
      { name: "Biye Barir Polao", bn: "বিয়ে বাড়ির পোলাও", desc: "Fragrant wedding-style polao with raisin & cashew.", price: "৳230", img: polaoImg, tag: "Festive" },
      { name: "Plain Basmati Rice", desc: "Steamed long-grain basmati.", price: "৳90" },
    ],
  },
  {
    title: "Fish & Fries",
    items: [
      { name: "Loitta Fish Fry", bn: "লইট্টা ফ্রাই", desc: "Crispy battered loitta with onion, lemon & chili.", price: "৳210", img: fishfryImg },
      { name: "Hilsa Bhaja", desc: "Pan-fried mustard-marinated ilish — seasonal.", price: "৳420" },
      { name: "Egg Bhuna", desc: "Boiled eggs in onion-rich gravy.", price: "৳130" },
    ],
  },
  {
    title: "Bhorta & Sides",
    items: [
      { name: "Aloo Bhorta", desc: "Mashed potato with mustard oil and green chili.", price: "৳60" },
      { name: "Begun Bhorta", desc: "Smoky charred eggplant mash.", price: "৳70" },
      { name: "Shutki Bhorta", desc: "Bold dried-fish bhorta — for the brave.", price: "৳110" },
      { name: "Dal Bhuna", desc: "Slow-cooked thick dal with whole spices.", price: "৳90" },
    ],
  },
  {
    title: "Sweet Endings",
    items: [
      { name: "Malai Pista Kulfi", bn: "মালাই পেস্তা কুলফি", desc: "Slow-set traditional kulfi with cardamom & pistachio.", price: "৳120", img: kulfiImg, tag: "Signature" },
      { name: "Jorda", desc: "Sweet saffron rice with raisins & nuts.", price: "৳110" },
      { name: "Mishti Doi", desc: "Caramelised sweet yoghurt in clay cup.", price: "৳90" },
    ],
  },
];

function MenuPage() {
  return (
    <SiteLayout>
      {/* Header */}
      <section className="bg-warm-gradient">
        <div className="mx-auto max-w-7xl px-4 md:px-8 pt-16 md:pt-24 pb-12 md:pb-16 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
            Our menu
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-foreground text-balance">
            Bengali home cooking,
            <br className="hidden sm:block" /> by the plate.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
            Prices are indicative — ৳200–400 per person. All meat is 100% halal. Menu changes
            slightly with the season.
          </p>
          <a
            href="https://www.foodpanda.com.bd/restaurant/p1ab/nanus-food-factory"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-warm hover:scale-[1.02] transition-transform"
          >
            Order on Foodpanda
          </a>
        </div>
      </section>

      {/* Sections */}
      <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-20 space-y-20">
        {sections.map((section) => (
          <section key={section.title}>
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-border">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                {section.title}
              </h2>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                {section.items.length} items
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              {section.items.map((item) => (
                <article
                  key={item.name}
                  className="flex gap-5 p-5 rounded-2xl bg-card border border-border hover:shadow-card-warm transition-shadow"
                >
                  {item.img && (
                    <div className="h-24 w-24 md:h-28 md:w-28 rounded-xl overflow-hidden shrink-0">
                      <img
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl text-foreground leading-tight">
                          {item.name}
                        </h3>
                        {item.bn && (
                          <p className="font-bangla text-sm text-muted-foreground mt-0.5">
                            {item.bn}
                          </p>
                        )}
                      </div>
                      <span className="font-display text-lg font-semibold text-primary whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                    {item.tag && (
                      <span className="inline-block mt-3 text-[10px] uppercase tracking-widest font-semibold text-primary bg-saffron/15 border border-saffron/30 rounded-full px-2.5 py-1">
                        {item.tag}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SiteLayout>
  );
}
