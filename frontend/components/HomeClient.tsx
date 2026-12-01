"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EXPERIENCE_RAILS, SERVICE_RAILS, type FeedRail } from "@/lib/exploreFeeds";
import { useExploreTab } from "@/components/Header";
import { HOME_RAILS, type HomeRail } from "@/lib/homeRails";

export type Destination = {
  city: string;
  blurb: string;
  image: string;
  query: string;
};

type StayTile = {
  title: string;
  price: string;
  rating: string;
  image: string;
  badge?: boolean;
  href: string;
  kicker?: string;
};

const GUEST_FAVOURITES: StayTile[] = [
  { title: "Flat in Calangute", price: "₹10,420 for 2 nights", rating: "5.0", image: "/airbnb/stay-1.jpeg", badge: true, href: "/s/Goa" },
  { title: "Flat in Goa", price: "₹18,822 for 2 nights", rating: "4.93", image: "/airbnb/stay-2.jpeg", badge: true, href: "/s/Goa" },
  { title: "Apartment in Goa", price: "₹10,410 for 2 nights", rating: "4.96", image: "/airbnb/stay-3.jpg", href: "/s/Goa" },
  { title: "Flat in Assagao", price: "₹16,025 for 2 nights", rating: "4.89", image: "/airbnb/stay-4.jpeg", badge: true, href: "/s/Goa" },
  { title: "Apartment in Candolim", price: "₹14,500 for 2 nights", rating: "4.87", image: "/airbnb/stay-5.jpeg", badge: true, href: "/s/Goa" },
  { title: "Flat in Calangute", price: "₹8,410 for 2 nights", rating: "4.99", image: "/airbnb/stay-6.jpeg", badge: true, href: "/s/Goa" },
  { title: "Flat in North Goa", price: "₹13,000 for 2 nights", rating: "5.0", image: "/airbnb/stay-7.jpeg", badge: true, href: "/s/Goa" },
  { title: "Flat in Candolim", price: "₹14,382 for 2 nights", rating: "4.81", image: "/airbnb/stay-8.jpeg", badge: true, href: "/s/Goa" },
];

type HomeClientProps = {
  destinations: Destination[];
};

export default function HomeClient({ destinations }: HomeClientProps) {
  const pathname = usePathname();
  const explore = useExploreTab();
  const serviceQuery = useSearchParams().get("service");
  const mode = explore?.tab ?? (pathname === "/homes" ? "homes" : pathname === "/experiences" ? "experiences" : pathname === "/services" ? "services" : "all");
  const stayRails = HOME_RAILS.filter((rail) => rail.kind === "stay");
  const serviceIcons = HOME_RAILS.find((rail) => rail.kind === "service");

  return (
    <main className="home-main">
      <div hidden={mode !== "all"}>
        <DestinationRail destinations={destinations} />
        <StayRail
          title="Guest favourite homes in North Goa"
          subtitle="Indian guests often rate these homes highly"
          items={GUEST_FAVOURITES}
        />
        {HOME_RAILS.map((rail) =>
          rail.kind === "service" ? (
            <ServiceRail key={rail.title} rail={rail} />
          ) : (
            <StayRail
              key={rail.title}
              title={rail.title}
              query={rail.query}
              wrap={rail.kind === "experience"}
              items={rail.cards.map((card) => ({
                title: card.name,
                price: card.price,
                rating: card.rating,
                image: card.image,
                href: `/s/${encodeURIComponent(rail.query)}`,
              }))}
            />
          ),
        )}
      </div>

      <div hidden={mode !== "homes"}>
        <StayRail
          title="Guest favourite homes in North Goa"
          subtitle="Indian guests often rate these homes highly"
          items={GUEST_FAVOURITES}
        />
        {stayRails.map((rail) => (
          <StayRail
            key={rail.title}
            title={rail.title}
            query={rail.query}
            items={rail.cards.map((card) => ({
              title: card.name,
              price: card.price,
              rating: card.rating,
              image: card.image,
              href: `/s/${encodeURIComponent(rail.query)}`,
            }))}
          />
        ))}
      </div>

      <div hidden={mode !== "experiences"}>
        {EXPERIENCE_RAILS.map((rail) => (
          <StayRail key={rail.title} title={rail.title} wrap items={feedItems(rail, "/experiences")} />
        ))}
      </div>

      <div hidden={mode !== "services"}>
        {serviceIcons && !serviceQuery ? <ServiceRail rail={{ ...serviceIcons, title: "Services in Bengaluru" }} /> : null}
        {serviceRails(serviceQuery).map((rail, index) => (
          <StayRail
            key={rail.title}
            title={
              serviceQuery
                ? index === 0
                  ? `${serviceQuery} for every budget`
                  : `Explore ${rail.cards.length} ${serviceQuery.toLowerCase()} services`
                : rail.title
            }
            wrap
            items={feedItems(rail, serviceQuery ? `/services?service=${encodeURIComponent(serviceQuery)}` : "/services")}
          />
        ))}
      </div>
    </main>
  );
}

function feedItems(rail: FeedRail, href: string): StayTile[] {
  return rail.cards.map((card) => ({
    title: card.name,
    price: card.price,
    rating: "",
    image: card.image,
    href,
    kicker: card.kicker,
  }));
}

function DestinationRail({ destinations }: { destinations: Destination[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  function update() {
    const el = scroller.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }

  useEffect(() => {
    update();
  }, [destinations]);

  function scroll(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, Math.round(el.clientWidth * 0.8)), behavior: "smooth" });
  }

  return (
    <section className="home-rail" aria-labelledby="destinations-heading">
      <div className="home-rail-head">
        <h2 id="destinations-heading">Destinations for you</h2>
        <div className="rail-nav">
          <button type="button" aria-label="Previous destinations" disabled={!canLeft} onClick={() => scroll(-1)}>‹</button>
          <button type="button" aria-label="Next destinations" disabled={!canRight} onClick={() => scroll(1)}>›</button>
        </div>
      </div>
      <div className="dest-rail" ref={scroller} onScroll={update}>
        {destinations.map((d, index) => (
          <Link key={d.city} href={`/s/${encodeURIComponent(d.query)}`} className="dest-card">
            <span className="dest-media">
              <img src={d.image} alt="" width={124} height={117} loading={index < 6 ? "eager" : "lazy"} decoding="async" />
            </span>
            <span className="dest-city">{d.city}</span>
            <span className="dest-blurb">{d.blurb}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function StayRail({
  title,
  subtitle,
  query,
  wrap = false,
  items,
}: {
  title: string;
  subtitle?: string;
  query?: string;
  wrap?: boolean;
  items: StayTile[];
}) {
  const scroller = useRef<HTMLDivElement>(null);
  function scroll(dir: 1 | -1) {
    scroller.current?.scrollBy({ left: dir * 384, behavior: "smooth" });
  }
  return (
    <section className="home-rail" aria-label={title}>
      <div className="home-rail-head">
        <div>
          <h2>
            {title}
            <span className="rail-chevron" aria-hidden="true"> ›</span>
          </h2>
          {subtitle ? <p className="home-rail-sub">{subtitle}</p> : null}
        </div>
        <div className="rail-nav">
          <button type="button" aria-label="Previous" onClick={() => scroll(-1)}>‹</button>
          <button type="button" aria-label="Next" onClick={() => scroll(1)}>›</button>
        </div>
      </div>
      <div className="listing-rail" ref={scroller}>
        {items.map((item) => (
          <Link key={item.image + item.title} href={item.href} className="stay-card">
            <span className="stay-media">
              <img src={item.image} alt="" loading="lazy" decoding="async" />
              {item.badge ? <span className="stay-badge">Guest favourite</span> : null}
              <span className="stay-heart" aria-hidden="true">♡</span>
            </span>
            {item.kicker ? <span className="stay-kicker">{item.kicker}</span> : null}
            <span className={`stay-title ${wrap ? "wrap" : ""}`}>{item.title}</span>
            {item.price ? (
            <span className="stay-meta">
              <span>{item.price}</span>
              {item.rating ? (
                <>
                  <span className="stay-dot">·</span>
                  <span>★ {item.rating}</span>
                </>
              ) : null}
            </span>
            ) : null}
          </Link>
        ))}
        {query ? (
          <Link href={`/s/${encodeURIComponent(query)}`} className="see-all-card">
            See all
          </Link>
        ) : null}
      </div>
    </section>
  );
}

function serviceRails(query: string | null): FeedRail[] {
  if (!query) return SERVICE_RAILS;
  const needle = query.toLowerCase().replace(/-/g, "");
  const stem = needle.endsWith("s") ? needle.slice(0, -1) : needle;
  const rails = SERVICE_RAILS.map((rail) => ({
    ...rail,
    cards:
      rail.title.toLowerCase().replace(/-/g, "").includes(needle)
        ? rail.cards
        : rail.cards.filter((card) => card.name.toLowerCase().replace(/-/g, "").includes(stem)),
  })).filter((rail) => rail.cards.length > 0);
  return rails.length ? rails : [{ title: query, cards: [] }];
}

function ServiceRail({ rail }: { rail: HomeRail }) {
  return (
    <section className="home-rail" aria-label={rail.title}>
      <div className="home-rail-head">
        <h2>
          {rail.title}
          <span className="rail-chevron" aria-hidden="true"> ›</span>
        </h2>
      </div>
      <div className="listing-rail">
        {rail.cards.map((card) => (
          <Link key={card.name} href={`/services?service=${encodeURIComponent(card.name)}`} className="service-card">
            <span className="service-media">
              <img src={card.image} alt="" loading="lazy" decoding="async" />
            </span>
            <span className="service-name">{card.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}