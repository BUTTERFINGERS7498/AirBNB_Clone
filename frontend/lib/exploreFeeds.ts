export type FeedCard = {
  image: string;
  name: string;
  price: string;
  kicker?: string;
};

export type FeedRail = {
  title: string;
  cards: FeedCard[];
};

const img = (id: string) => `https://a0.muscache.com/im/pictures/Mt/${id}?im_w=720`;

function card(path: string, name: string, price: string, kicker?: string): FeedCard {
  return { image: img(path), name, price, kicker };
}

function local(image: string, name: string, price: string): FeedCard {
  return { image, name, price };
}

export const EXPERIENCE_RAILS: FeedRail[] = [
  {
    title: "Happening today in Bengaluru",
    cards: [
      card("MtTemplate-6754224/original/66260335-9f0e-4ee4-92c7-fec9f1488b4f.jpeg", "Experience Offbeat Bangalore with a GenZ", "From ₹1,450 / guest", "2:15 pm"),
      card("MtTemplate-7126842/original/aa3bfdce-48fc-44da-b4f5-4264a126c6db.jpeg", "Night Walk through Malleshwaram", "From ₹1,450 / guest", "6 pm"),
      card("MtTemplate-6561260/original/3382d5c9-31d1-4b35-aa81-43e9dfe92db0.jpeg", "Hidden Flavours of Bangalore: Food & Market", "From ₹1,899 / guest", "4:45 pm"),
      card("MtTemplate-6893603/original/3e8c4eb1-87bc-423b-a53c-ea2784d0b2c4.jpeg", "Experience Satsang & Art of Living Int'l Center", "From ₹1,899 / guest", "3:30 pm"),
      card("MtTemplate-7123786/original/86985d94-206d-4f67-92b2-41e8f03e2194.jpeg", "Taste Bengaluru's iconic 5 AM biryani", "From ₹2,999 / guest", "1 pm"),
      card("MtTemplate-6873029/original/bcbc24ba-1016-4dce-b0b2-e1c09ec454fb.jpeg", "Eat through VV Puram Food Street at night", "From ₹2,899 / guest", "9 pm"),
    ],
  },
  {
    title: "Tomorrow in Bengaluru",
    cards: [
      card("MtTemplate-1524151/original/d496f631-4d90-4cb0-b270-306ae9a849d6.jpeg", "Tour Halasuru's colonial history with an architect", "From ₹4,250 / guest", "9:30 am"),
      card("MtTemplate-617537/original/bae9ee76-be72-4c4d-8945-11ede05db25a.jpeg", "Explore Bangalore's architecture with an architect", "From ₹3,950 / guest", "8:30 am"),
      card("MtTemplate-2255283/original/7f5c17a4-7fcc-4b23-8740-dce547cafc3a.jpeg", "Explore rare trees and birds in Lalbagh", "From ₹1,750 / guest", "12 am"),
      card("MtTemplate-6738245/original/71f12068-a97d-4e74-8777-ab127ea96cb8.jpeg", "Walk Old Bengaluru from temple to filter coffee", "From ₹2,499 / guest", "9:45 am"),
      card("MtTemplate-6962933/original/3ab9f859-3667-4722-b156-e3671f6039cb.jpeg", "Explore Iconic Sights of Bangalore in 6 hours", "From ₹7,999 / guest", "10 am"),
      card("MtTemplate-7208497/original/7e1b0695-8ded-4e42-95b1-87364f1399c2.png", "Bengaluru Half-Day Tour by Car with Local Expert", "From ₹8,500 / guest", "1:30 pm"),
    ],
  },
  {
    title: "Experiences this weekend",
    cards: [
      card("MtTemplate-26436/original/7ed1fcfc-cd64-4a97-a88a-6c90babaed56.jpeg", "All You Knead is Love: Master Indian Breads", "From ₹4,500 / guest", "Fri, 11 am"),
      card("MtTemplate-7390400/original/ae116ed7-0a03-4ae4-952b-da434a09f09d.png", "A Cultural Walk Through Basavanagudi", "From ₹1,350 / guest", "Sun, 7:30 am"),
      card("MtTemplate-7404692/original/5f5b7f34-c377-470b-915f-770a43429ff2.png", "Photograph KR Market's flowers at dawn", "From ₹1,980 / guest", "Fri, 6 am"),
      card("MtTemplate-7153134/original/e44b5db2-f952-4338-80e7-0589d8e13f8e.jpeg", "Eat in bangalore like a local foodie", "From ₹1,500 / guest", "Fri, 10 am"),
      card("MtTemplate-6676874/original/f2491a62-ef04-42ec-b2e5-738dc3f3b886.jpeg", "Have A Mesmerizing Evening with Indian Spices", "From ₹4,999 / guest", "Sat, 12 am"),
      card("MtTemplate-7305611/original/83a7d1df-4738-4b03-b17f-15c40fe0df20.jpeg", "Discover Bengaluru’s Hidden Gems with a local", "From ₹1,189 / guest", "Fri, 8 am"),
    ],
  },
  {
    title: "Airbnb Originals",
    cards: [
      card("MtTemplate-7318017/original/103179b4-71e0-43c5-a021-8ae4681d7247.png", "Play in Katie McCabe's five-a-side tournament", "From ₹4,213 / guest", "Original"),
      card("MtTemplate-1038023/original/77b7b98f-eb8c-44bd-98df-265c78aa42a7.jpeg", "Sharing or Private Boat Tour Miami Beach", "Coming soon", "Original"),
      card("MtTemplate-5975701/original/778c0f6d-7d2f-40a1-b962-d230660abe34.jpeg", "Carve marble with a third-generation sculptor", "From ₹4,821 / guest", "Original"),
      card("MtTemplate-6221230/original/55db55cd-8c82-4f2f-a91b-5a9ceda60c47.jpeg", "Craft a Georgia peach with a pro glassblower", "From ₹7,753 / guest", "Original"),
      card("MtTemplate-6093249/original/6cce4867-b6ec-423c-a226-879adc0befe2.jpeg", "Sip Vibe & Design A Vintage T-shirt Workshop", "From ₹5,999 / guest", "Original"),
    ],
  },
];

export const SERVICE_RAILS: FeedRail[] = [
  {
    title: "Photography",
    cards: [
      local("/airbnb/rails/f715ba56-5583-4be7-8fe9-c2bb4b37e996.jpeg", "Creative Candid Photography by Abinash", "From ₹9,999 / group"),
      local("/airbnb/rails/5d98332f-9d84-493e-9156-bd4922e48f5c.jpeg", "Timeless memories by Pawan", "From ₹12,000 / guest"),
      local("/airbnb/rails/1beecac5-6e72-4b1e-a66a-4d7a1311179e.jpeg", "Artful family stories by Rajesh", "From ₹10,000 / guest"),
      local("/airbnb/rails/e1b8f105-dadd-43b6-b68e-053bf92f9126.jpeg", "Wedding and brand visuals by Manoj", "From ₹12,000 / guest"),
      local("/airbnb/rails/f1fa3c60-ceb5-40b8-a2f8-45f49821e19e.jpeg", "Thoughtful portraits and stories by Shashank", "From ₹8,000 / group"),
      local("/airbnb/rails/7d73b2cc-e3a0-4d34-97a1-d0c1cec6efc6.jpeg", "Documentary style visuals by Gangadhar", "From ₹11,111 / group"),
    ],
  },
  {
    title: "More services in Bengaluru",
    cards: [
      card("MtTemplate-7322306/original/07e327d6-7c6a-4150-baf3-4c3f6b4e1146.jpeg", "Private Chef for Party by Chefkart", "From ₹599 / guest"),
      card("MtTemplate-7398639/original/83e73b9c-ba6b-4561-8df3-193ba7089fe7.jpeg", "Bridal and party looks by Huda", "From ₹10,000 / guest"),
      card("MtTemplate-7372948/original/f0f38107-616d-471e-b1b1-6c3c89db6502.jpeg", "Bridal and glam looks by Pramit", "From ₹6,400 / guest"),
      card("MtTemplate-7399044/original/6124825b-e112-4b20-9fba-072633ce0a8e.jpeg", "Event ready hairstyles by Huda", "From ₹5,000 / guest"),
      card("MtTemplate-7379200/original/bdbe5056-d225-4068-8994-9a737b5382a7.jpeg", "Bridal and party glam looks by Priya", "From ₹9,500 / guest"),
      card("MtTemplate-7413204/original/1ead3504-6710-48bd-b87e-c34c3e5be2f2.jpeg", "Bridal and party hairstyle by The Ambassador Salon", "From ₹1,499 / guest"),
    ],
  },
  {
    title: "Services in South Goa",
    cards: [
      card("MtTemplate-7340551/original/268ae0e8-7e75-4ff1-b59e-7e4f4bebf3d3.jpeg", "Artistic party makeup by Hazel", "From ₹2,000 / guest"),
      card("MtTemplate-7331361/original/6da8b989-b89f-4514-9cf0-579fe280c941.jpeg", "Beautiful Makeup by Hazel", "From ₹1,700 / guest"),
      card("MtTemplate-7192384/original/0ee92cf9-6626-4c68-82e7-296d9a5959db.jpeg", "Mobility and movement training by Shane", "From ₹1,500 / guest"),
      card("MtTemplate-7367012/original/fb92a66a-c196-4cb9-aeba-38e8911f7c51.jpeg", "Daily Yoga Classes in Mandrem, Goa", "From ₹500 / guest"),
      card("MtTemplate-7374384/original/4cce3c16-a045-450d-a25a-7259a118604f.jpeg", "Hair Makeovers & Styling by Samrudhi Studio", "From ₹1,500 / guest"),
      card("MtTemplate-6539365/original/54ed11ab-4d11-412c-9e88-496bdc6efe77.jpeg", "Photos for all occasions", "From ₹9,600 / guest"),
    ],
  },
];
