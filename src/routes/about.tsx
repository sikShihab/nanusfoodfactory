import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site-layout";
import interiorImg from "@/assets/restaurant-interior.jpg";
import bhortaImg from "@/assets/dish-bhorta.jpg";
import kalabhunaImg from "@/assets/dish-kalabhuna.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Nanu's Food Factory | A Decade of Bengali Cooking in Dhaka" },
      {
        name: "description",
        content:
          "Founded in 2014, Nanu's Food Factory has been serving home-style Bengali cuisine in Bashundhara, Dhaka for over 10 years. Read our story.",
      },
      { property: "og:title", content: "Our Story — Nanu's Food Factory" },
      {
        property: "og:description",
        content: "A decade of feeding Dhaka homely Bengali food, the way Nanu would.",
      },
      { property: "og:image", content: interiorImg },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-warm-gradient">
        <div className="mx-auto max-w-4xl px-4 md:px-8 pt-16 md:pt-24 pb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-3">
            Our story
          </p>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-foreground text-balance">
            Cooked the way <span className="italic text-primary">Nanu</span> would.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Ten years of recipes, slow simmers, and second helpings — right in the heart of
            Bashundhara.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 md:px-8 py-16 md:py-24 space-y-20">
        <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-warm">
          <img
            src={interiorImg}
            alt="Inside Nanu's Food Factory"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <article className="prose-lg max-w-3xl mx-auto space-y-6 text-lg text-foreground/85 leading-relaxed">
          <p>
            Nanu's Food Factory opened its doors in 2014 in a quiet corner of the Vatara area, just
            beside Bashundhara Residential. In its early days, it was a cosy, well-decorated
            sit-down restaurant with a traditional ground-seating area you would not find anywhere
            else in Dhaka.
          </p>
          <p>
            From the very first plate, what set Nanu's apart was the food. Less oil, the right
            balance of spices, and recipes that tasted like a grandmother's kitchen. Word spread
            fast among Dhaka's food lovers, university students, and homesick bachelors alike.
          </p>
          <p>
            Over the years, the restaurant has grown — more delivery, more orders, more reach —
            but the kitchen has stayed exactly the same. Every kala bhuna is still slow-cooked.
            Every bhorta is still mashed by hand. Every kulfi is still set the traditional way.
          </p>
          <blockquote className="border-l-4 border-primary pl-6 italic text-2xl font-display text-foreground">
            "Bengali soul food. Fresh, delicious, and tastes like a home-cooked meal. If you've
            been feeling a little homesick — come here."
            <footer className="mt-3 text-sm font-body not-italic text-muted-foreground">
              — Farhan Malique, Google review
            </footer>
          </blockquote>
        </article>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl overflow-hidden aspect-[4/5]">
            <img src={kalabhunaImg} alt="Beef kala bhuna" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-[4/5]">
            <img src={bhortaImg} alt="Bhorta platter" loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 text-center">
          {[
            { v: "10+", l: "Years serving Dhaka" },
            { v: "950+", l: "Google reviews" },
            { v: "4.1★", l: "Average rating" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-8 shadow-card-warm">
              <p className="font-display text-5xl text-primary">{s.v}</p>
              <p className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">
                {s.l}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/menu"
            className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-warm hover:scale-[1.02] transition-transform"
          >
            Explore the menu
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
