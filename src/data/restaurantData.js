export const CAFE_INFO = {
  name: "Rindaan Cafe & Cuisine",
  tagline: "Lyari's Famous 2-Story Rooftop Bamboo Haven",
  shortDesc: "Experience the vibrant spirit of Lyari with authentic Pakistani BBQ, handcrafted smash burgers, and warm string-light rooftop dining under bamboo rafters.",
  address: "Ghareeb Shah Road (Near The Ayub Store, Ghareeb Shah Shoes Market), Chakiwara, Kumhar Wara, Lyari, Karachi",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.684533038622!2d67.001239!3d24.874521!2m3!1f0!1f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33ef3d0000001%3A0x123456789abcdef!2sGhareeb+Shah+Rd%2C+Chakiwara+Lyari%2C+Karachi!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk",
  phone: "+92 300 2938472",
  whatsapp: "+92 300 2938472",
  hours: "5:00 PM – 2:00 AM (Daily)",
  priceRange: "PKR 500 – 5,000",
  rating: 3.5,
  totalReviews: "480+",
  stats: [
    { label: "Google Rating", value: "3.5★" },
    { label: "Rooftop Capacity", value: "150+" },
    { label: "Specialty Platters Served", value: "10,000+" },
    { label: "Bamboo Floors", value: "2 Floors" }
  ]
};

export const SIGNATURE_DISHES = [
  {
    id: "sig-bbq-platter",
    name: "Rindaan Special BBQ Platter",
    category: "BBQ Platters",
    price: 999,
    rating: 4.9,
    servings: "Feeds 3 - 4",
    badge: "Bestseller",
    image: "./images/bbq_platter.png",
    description: "A colossal feast featuring Bihari Tikka Chest, Chatak Boti, Gola Kabab, Turkish Seekh Kabab, served with 2 hot parathas and freshly whisked mint raita."
  },
  {
    id: "sig-smash-burger",
    name: "Double Smash Beef Burger",
    category: "Burgers",
    price: 599,
    rating: 4.8,
    servings: "1 Person",
    badge: "Chef's Special",
    image: "./images/smash_burger.png",
    description: "Crispy-edged caramelized beef patties smashed on cast iron, melted sharp cheddar, caramelized onions & secret orange signature house sauce."
  },
  {
    id: "sig-grilled-burger",
    name: "Ready Chicken Grilled Burger",
    category: "Burgers",
    price: 500,
    priceNote: "Rs. 450 without cheese",
    rating: 4.7,
    servings: "1 Person",
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    description: "Charcoal-grilled juicy chicken fillet seasoned with oriental spices, topped with melted mozzarella & iceberg lettuce."
  },
  {
    id: "sig-pizza-fries",
    name: "Loaded Pizza Fries",
    category: "Fries & Sides",
    price: 450,
    rating: 4.6,
    servings: "2 Persons",
    badge: "Must Try",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80",
    description: "Golden steak fries smother-baked with tangy herb pizza sauce, molten mozzarella cheese, sliced black olives & pickled jalapenos."
  },
  {
    id: "sig-dynamic-chicken",
    name: "Dynamic Chicken",
    category: "Fast Food",
    price: 550,
    rating: 4.8,
    servings: "1-2 Persons",
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-crispy bite-sized chicken pops tossed in a creamy sweet & spicy chili dynamic glaze on a bed of shredded cabbage."
  }
];

export const MENU_CATEGORIES = [
  "All Items",
  "BBQ Platters",
  "Burgers",
  "Fast Food",
  "Fries & Sides",
  "Drinks & Chai",
  "Desserts"
];

export const FULL_MENU = [
  // BBQ Platters
  {
    id: "m-1",
    name: "Rindaan Special BBQ Platter",
    category: "BBQ Platters",
    price: 999,
    description: "Bihari Tikka Chest, Chatak Boti, Gola Kabab, Turkish Kabab, 2 Parathas & Raita.",
    spicy: true,
    tags: ["Bestseller", "Family Size"]
  },
  {
    id: "m-2",
    name: "Chicken Malai Boti Platter",
    category: "BBQ Platters",
    price: 750,
    description: "Melt-in-mouth chicken boti marinated in rich cream, cashew paste, and white pepper, served with Puri Paratha.",
    spicy: false,
    tags: ["Creamy", "Popular"]
  },
  {
    id: "m-3",
    name: "Turkish Seekh Kabab (2 Pcs)",
    category: "BBQ Platters",
    price: 480,
    description: "Authentic wood-smoked minced beefkabab mixed with bell peppers, parsley & Mediterranean rub.",
    spicy: true,
    tags: ["Smokey"]
  },
  {
    id: "m-4",
    name: "Chicken Bihari Tikka Chest",
    category: "BBQ Platters",
    price: 380,
    description: "Traditional spicy raw papaya & mustard oil marinated chicken leg/chest piece cooked over red-hot coals.",
    spicy: true,
    tags: ["Spicy"]
  },

  // Burgers
  {
    id: "m-5",
    name: "Smash Beef Burger",
    category: "Burgers",
    price: 599,
    description: "Double smash patty, melted cheddar cheese, caramelized onions, house dynamic sauce.",
    spicy: false,
    tags: ["Chef Special"]
  },
  {
    id: "m-6",
    name: "Ready Chicken Grilled Burger",
    category: "Burgers",
    price: 500,
    description: "Char-grilled juicy chicken fillet with melted cheese slice & special sauce (Rs. 450 without cheese).",
    spicy: false,
    tags: ["Bestseller"]
  },
  {
    id: "m-7",
    name: "Zinger Crunch Burger",
    category: "Burgers",
    price: 420,
    description: "Thick double-dusted fried chicken breast, spicy coleslaw, jalapenos & pepper jack mayo.",
    spicy: true,
    tags: ["Crispy"]
  },
  {
    id: "m-8",
    name: "Lyari Spicy Street Club",
    category: "Burgers",
    price: 450,
    description: "Triple decker toasted sandwich with grilled chicken, egg, cheddar, lettuce & green chutney spread.",
    spicy: true,
    tags: ["Club Sandwich"]
  },

  // Fast Food
  {
    id: "m-9",
    name: "Dynamic Chicken",
    category: "Fast Food",
    price: 550,
    description: "Crispy chicken popcorn tossed in creamy sriracha honey dynamic sauce.",
    spicy: true,
    tags: ["Trending"]
  },
  {
    id: "m-10",
    name: "Cheesy Chicken Broast (Quarter)",
    category: "Fast Food",
    price: 490,
    description: "Deep fried golden chicken leg/breast served with Garlic mayo & crispy french fries.",
    spicy: false,
    tags: ["Classic"]
  },
  {
    id: "m-11",
    name: "Spicy Beef Quesadilla",
    category: "Fast Food",
    price: 580,
    description: "Toasted tortilla stuffed with smoky minced beef, molten cheese & salsa.",
    spicy: true,
    tags: ["Fusion"]
  },

  // Fries & Sides
  {
    id: "m-12",
    name: "Loaded Pizza Fries",
    category: "Fries & Sides",
    price: 450,
    description: "Steak fries topped with pizza sauce, mozzarella cheese, pepperoni & black olives.",
    spicy: false,
    tags: ["Must Try"]
  },
  {
    id: "m-13",
    name: "BBQ Mayo Fries",
    category: "Fries & Sides",
    price: 320,
    description: "Crispy skin-on fries drizzled generously with smoky BBQ & spicy mayo.",
    spicy: false,
    tags: ["Snack"]
  },
  {
    id: "m-14",
    name: "Cheese Garlic Bread (4 Pcs)",
    category: "Fries & Sides",
    price: 290,
    description: "Oven roasted baguette slices brushed with garlic herb butter & melted mozzarella.",
    spicy: false,
    tags: ["Side"]
  },

  // Drinks & Chai
  {
    id: "m-15",
    name: "Special Matka Doodh Patti Chai",
    category: "Drinks & Chai",
    price: 120,
    description: "Slow-brewed rich Lyari doodh patti served in a piping hot clay matka cup.",
    spicy: false,
    tags: ["Local Favorite"]
  },
  {
    id: "m-16",
    name: "Chilled Mint Margarita",
    category: "Drinks & Chai",
    price: 250,
    description: "Crushed ice blended with fresh mint leaves, lemon juice & lemon-lime soda.",
    spicy: false,
    tags: ["Refreshing"]
  },
  {
    id: "m-17",
    name: "Cold Coffee with Ice Cream",
    category: "Drinks & Chai",
    price: 350,
    description: "Thick espresso frappe topped with a scoop of vanilla ice cream & cocoa dusting.",
    spicy: false,
    tags: ["Sweet"]
  },
  {
    id: "m-18",
    name: "Soft Drink (Can)",
    category: "Drinks & Chai",
    price: 100,
    description: "Pepsi, 7Up, Mirinda or Mountain Dew (Chilled 345ml).",
    spicy: false,
    tags: ["Beverage"]
  },

  // Desserts
  {
    id: "m-19",
    name: "Hot Sizzling Brownie w/ Ice Cream",
    category: "Desserts",
    price: 450,
    description: "Fudgy dark chocolate brownie on a red-hot iron skillet topped with vanilla ice cream & hot fudge.",
    spicy: false,
    tags: ["Hot Seller"]
  },
  {
    id: "m-20",
    name: "Special Nutella Waffle",
    category: "Desserts",
    price: 490,
    description: "Crispy Belgian waffle coated in warm Nutella drizzle & crushed roasted hazelnuts.",
    spicy: false,
    tags: ["Indulgent"]
  }
];

export const GALLERY_IMAGES = [
  {
    id: "g-1",
    title: "Rindaan Bamboo Lattice Facade at Night",
    category: "Ambiance",
    image: "./images/hero_bamboo.png"
  },
  {
    id: "g-2",
    title: "Sizzling Rindaan BBQ Platter",
    category: "Food",
    image: "./images/bbq_platter.png"
  },
  {
    id: "g-3",
    title: "Smash Beef Burger & Crispy Fries",
    category: "Food",
    image: "./images/smash_burger.png"
  },
  {
    id: "g-4",
    title: "Rooftop Open-Air Dining with String Lights",
    category: "Ambiance",
    image: "./images/rooftop_ambiance.png"
  },
  {
    id: "g-5",
    title: "Warm Bamboo Rafters & Dining Setup",
    category: "Ambiance",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g-6",
    title: "Loaded Pizza Fries with Mozzarella",
    category: "Food",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g-7",
    title: "Night Sky View from 2nd Story Bamboo Deck",
    category: "Ambiance",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "g-8",
    title: "Special Matka Doodh Patti Chai",
    category: "Food",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80"
  }
];

export const REVIEWS = [
  {
    id: "r-1",
    name: "Tariq Baloch",
    rating: 5,
    date: "2 weeks ago",
    text: "The best rooftop bamboo vibe in Lyari! The warm string lights at night create an incredible family atmosphere. BBQ Platter for 999 is unbeatable value — bihari tikka was juicy and cooked to perfection.",
    tag: "Verified Diner",
    avatar: "TB"
  },
  {
    id: "r-2",
    name: "Syeda Anum",
    rating: 4,
    date: "1 month ago",
    text: "Visited with family on Sunday evening. Absolutely loved the rustic bamboo decor and open roof view! Food (Smash burger & Pizza fries) was 10/10. Weekend rush meant service was a bit slow, but the ambiance made up for it.",
    tag: "Family Dinner",
    avatar: "SA"
  },
  {
    id: "r-3",
    name: "Zubair Ahmed",
    rating: 4,
    date: "3 weeks ago",
    text: "Authentic street food meets aesthetic dining! Rindaan has brought a fresh energy to Ghareeb Shah Road. Must try their Dynamic Chicken and hot Matka Chai while hanging out on the second floor deck.",
    tag: "Local Guide",
    avatar: "ZA"
  },
  {
    id: "r-4",
    name: "Sameer K.",
    rating: 3,
    date: "2 months ago",
    text: "Great atmosphere and lovely bamboo seating! Star food items like BBQ Platter are delicious. Note that table booking is recommended for weekends as it gets very crowded after 9 PM.",
    tag: "Group Meetup",
    avatar: "SK"
  }
];
