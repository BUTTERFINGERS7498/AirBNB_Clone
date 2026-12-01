import { Suspense } from "react";
import Footer from "@/components/Footer";
import Header, { ExploreTabs } from "@/components/Header";
import HomeClient, { type Destination } from "@/components/HomeClient";
import Inspiration from "@/components/Inspiration";

const DESTINATIONS: Destination[] = [
  { city: "Dubai", blurb: "Prime beach spot", query: "Dubai", image: "/airbnb/dubai.jpeg" },
  { city: "Bangkok", blurb: "Vibrant nightlife", query: "Bangkok", image: "/airbnb/bangkok.jpeg" },
  { city: "Kuala Lumpur", blurb: "For the Petronas Towers", query: "Kuala Lumpur", image: "/airbnb/kuala-lumpur.jpeg" },
  { city: "Paris", blurb: "Epic architecture", query: "Paris", image: "/airbnb/paris.jpeg" },
  { city: "Tokyo", blurb: "World-class dining", query: "Tokyo", image: "/airbnb/tokyo.jpeg" },
  { city: "Osaka", blurb: "Vibrant nightlife", query: "Osaka", image: "/airbnb/osaka.jpeg" },
  { city: "Kyoto", blurb: "Epic architecture", query: "Kyoto", image: "/airbnb/kyoto.jpeg" },
  { city: "London", blurb: "World-class dining", query: "London", image: "/airbnb/london.jpeg" },
  { city: "Rome", blurb: "For a trip abroad", query: "Rome", image: "/airbnb/rome.jpeg" },
  { city: "Barcelona", blurb: "Prime beach spot", query: "Barcelona", image: "/airbnb/barcelona.jpeg" },
  { city: "Ho Chi Minh City", blurb: "Popular with nearby travellers", query: "Ho Chi Minh City", image: "/airbnb/ho-chi-minh.jpeg" },
  { city: "Shinjuku", blurb: "For a trip abroad", query: "Shinjuku", image: "/airbnb/shinjuku.jpeg" },
];
export default function HomePage() {
  return (
    <ExploreTabs>
      <Header />
      <Suspense>
        <HomeClient destinations={DESTINATIONS} />
      </Suspense>
      <Inspiration />
      <Footer />
    </ExploreTabs>
  );
}