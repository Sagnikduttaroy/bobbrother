export const GYM_DATA = {
  name: "The Fitness World",
  branch: "Lohar Pul, New Town, Kolkata",
  address: "CN129, Thakdari Rd, near LOHA PUL, Action Area I, Dhalipara, Newtown, Kolkata, West Bengal 700102",
  phonePrimary: "097759 95300",
  phoneSecondary: "086536 80217",
  phoneHref: "tel:09775995300",
  whatsappNumber: "919775995300",
  rating: "4.9",
  reviewsCount: "99+",
  hours: "Open 24 Hours · 365 Days a Year",

  heroStats: [
    { value: "4.9★", label: "Google Rating" },
    { value: "24/7", label: "365 Days Access" },
    { value: "99+", label: "Verified Reviews" },
    { value: "100%", label: "Free Diet Charts" }
  ],

  aboutStats: [
    { value: 4.9, decimals: 1, suffix: "", label: "Google Rating (99+ Reviews)" },
    { value: 24, decimals: 0, suffix: "/7", label: "Open 365 Days a Year" },
    { value: 9, decimals: 0, suffix: "+", label: "Disciplines Under One Roof" },
    { value: 100, decimals: 0, suffix: "%", label: "Certified Coach Support" }
  ],

  services: [
    {
      id: "strength",
      category: "strength",
      title: "Weight Training",
      badge: "Heavy Iron",
      desc: "Biomechanical strength equipment, Olympic power racks, free weights, cable crossovers, and dumbbell sets up to 50kg for pure hypertrophy and muscle building.",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
      perks: ["Imported biomechanical plates & bars", "Form assistance by floor trainers", "Progressive overload tracking"]
    },
    {
      id: "crossfit",
      category: "crossfit",
      title: "CrossFit & HIIT",
      badge: "Metabolic Burn",
      desc: "High-intensity metabolic conditioning using battle ropes, plyometric boxes, kettlebell circuits, and sled tracks to incinerate calories and build endurance.",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
      perks: ["Full-body functional movement drills", "Heart rate zone stamina building", "Daily changing workout routines"]
    },
    {
      id: "combat",
      category: "combat",
      title: "Kickboxing",
      badge: "Combat Conditioning",
      desc: "Cardio combat conditioning, punch-kick pad routines, footwork agility, and core explosive power. Excellent for self-defense and stress relief.",
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=2070&auto=format&fit=crop",
      perks: ["Heavy bag & focus mitt combinations", "Agility, reflex & core strengthening", "Beginner-friendly coach guidance"]
    },
    {
      id: "zumba",
      category: "studio",
      title: "Zumba & Aerobics",
      badge: "Group Studio",
      desc: "Rhythmic high-energy dance workouts led by certified trainers. Burns 600+ calories per session while boosting coordination and mood.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
      perks: ["Upbeat music & group camaraderie", "Cardiovascular endurance & fat burn", "Weekend special high-energy batches"]
    },
    {
      id: "cycling",
      category: "studio",
      title: "Cycling & Spinning",
      badge: "Cardio Zone",
      desc: "Stationary RPM bikes and spin tracks engineered for high-cadence endurance, interval sprints, and leg power development.",
      image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?q=80&w=2070&auto=format&fit=crop",
      perks: ["Custom resistance & cadence control", "Low-impact on joints, high caloric burn", "Heart rate telemetry monitors"]
    },
    {
      id: "coaching",
      category: "coaching",
      title: "Personal Coaching & Diet",
      badge: "1-on-1 Elite",
      desc: "Dedicated 1-on-1 certified personal coaching tailored to your body composition. Includes 100% customized macro diet charts and weekly progress check-ins.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
      perks: ["Personalized calorie & protein blueprint", "Bi-weekly body fat % measurements", "Targeted body transformations"]
    }
  ],

  gallery: [
    { title: "Heavy Free Weights Zone", image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" },
    { title: "Cardio & Spin Deck", image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop" },
    { title: "Power Racks & Platforms", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" },
    { title: "Functional Turf & Sleds", image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" }
  ],

  trainers: [
    {
      name: "Vikram Sen",
      role: "Head Strength & Conditioning",
      certs: "ACE Certified · 8+ Years Coaching · 250+ Transformations",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Ananya Roy",
      role: "CrossFit & Zumba Master Trainer",
      certs: "Certified Zumba Specialist · HIIT Conditioning Expert",
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Sourav Das",
      role: "Chief Nutritionist & Hypertrophy Coach",
      certs: "K11 Certified · Sports Dietetics · Macro Formulation",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
    }
  ],

  memberships: {
    monthly: {
      standard: { price: 1500, period: "per month", savings: "" },
      pro: { price: 2500, period: "per month", savings: "Most Popular" },
      vip: { price: 4500, period: "per month", savings: "1-on-1 PT Included" }
    },
    quarterly: {
      standard: { price: 3800, period: "for 3 months", savings: "Save ₹700" },
      pro: { price: 6200, period: "for 3 months", savings: "Save ₹1,300" },
      vip: { price: 11500, period: "for 3 months", savings: "Save ₹2,000" }
    },
    halfYearly: {
      standard: { price: 6800, period: "for 6 months", savings: "Save ₹2,200" },
      pro: { price: 10800, period: "for 6 months", savings: "Save ₹4,200" },
      vip: { price: 19999, period: "for 6 months", savings: "Save ₹7,000" }
    },
    annual: {
      standard: { price: 11999, period: "for 12 months", savings: "Best Value (Save ₹6,000)" },
      pro: { price: 17999, period: "for 12 months", savings: "VIP Pass (Save ₹12,000)" },
      vip: { price: 34999, period: "for 12 months", savings: "Ultimate PT Transformation" }
    }
  },

  reviews: [
    {
      quote: "Overall, a perfect place for beginners and regular fitness lovers. The equipment variety is outstanding and the 24/7 hours fit my work schedule perfectly.",
      author: "Verified Member",
      source: "Google Review · 5.0★"
    },
    {
      quote: "Clean atmosphere, supportive trainers, and great energy overall. Floor trainers are always attentive and make sure your form is 100% correct.",
      author: "Newtown Resident",
      source: "Google Review · 5.0★"
    },
    {
      quote: "A great place to work out with a friendly, supportive environment. Open 365 days near Loha Pul which makes it super convenient.",
      author: "Fitness Enthusiast",
      source: "Google Review · 5.0★"
    }
  ],

  faqs: [
    {
      q: "Is The Fitness World really open 24 hours and 365 days?",
      a: "Yes! The Fitness World at Lohar Pul, Newtown operates 24/7, 365 days a year so you can work out early in the morning, late at night, or on public holidays without restriction."
    },
    {
      q: "Can I get a 1-day free trial pass before joining?",
      a: "Absolutely. You can click the 'Claim Free Pass' button on this website to register for a complimentary 1-day trial session and experience our equipment and vibe firsthand."
    },
    {
      q: "Are diet charts and workout plans included for free?",
      a: "Yes, all members get personalized workout routines and customized nutrition diet charts created by our certified fitness coaches to support your goals."
    },
    {
      q: "Where exactly is the gym located in Newtown?",
      a: "We are located at CN129, Thakdari Rd, right near Loha Pul in Action Area I, Dhalipara, Newtown, Kolkata 700102. Easy to find and accessible with parking available."
    }
  ],

  popularTimes: {
    mon: [
      { time: "5:30 AM – 8:00 AM", status: "Moderate (Great for morning lifting)", type: "moderate" },
      { time: "8:00 AM – 11:00 AM", status: "Quiet (Zero waiting for benches)", type: "quiet" },
      { time: "5:30 PM – 9:30 PM", status: "Peak Hours (High energy, Zumba & HIIT live)", type: "peak" },
      { time: "9:30 PM – 2:00 AM", status: "Quiet (Night owl strength sessions)", type: "quiet" }
    ],
    tue: [
      { time: "5:30 AM – 8:30 AM", status: "Moderate (Cardio & Crossfit)", type: "moderate" },
      { time: "8:30 AM – 12:00 PM", status: "Quiet (Open racks available)", type: "quiet" },
      { time: "6:00 PM – 9:30 PM", status: "Peak Hours (Kickboxing & Weights)", type: "peak" },
      { time: "10:00 PM – 5:00 AM", status: "24/7 Access (Peaceful workout)", type: "quiet" }
    ],
    wed: [
      { time: "6:00 AM – 9:00 AM", status: "Moderate (Morning cardio & strength)", type: "moderate" },
      { time: "9:00 AM – 4:00 PM", status: "Quiet (Spacious & relaxed)", type: "quiet" },
      { time: "5:30 PM – 10:00 PM", status: "Peak Hours (CrossFit + Group classes)", type: "peak" },
      { time: "10:00 PM – 6:00 AM", status: "24/7 Access (Solo training)", type: "quiet" }
    ],
    thu: [
      { time: "5:30 AM – 8:30 AM", status: "Moderate", type: "moderate" },
      { time: "8:30 AM – 5:00 PM", status: "Quiet (Full equipment access)", type: "quiet" },
      { time: "6:00 PM – 9:30 PM", status: "Peak (Weight training crowd)", type: "peak" },
      { time: "10:00 PM – 5:00 AM", status: "Night Owls (Smooth burn)", type: "quiet" }
    ],
    fri: [
      { time: "6:00 AM – 9:00 AM", status: "Moderate", type: "moderate" },
      { time: "9:00 AM – 4:30 PM", status: "Quiet", type: "quiet" },
      { time: "5:30 PM – 9:30 PM", status: "Peak Energy (Weekend kickoff)", type: "peak" },
      { time: "10:00 PM – 6:00 AM", status: "24/7 Floor Open", type: "quiet" }
    ],
    sat: [
      { time: "6:00 AM – 10:30 AM", status: "Peak (Weekend morning power)", type: "peak" },
      { time: "11:00 AM – 4:00 PM", status: "Moderate (Zumba workshops)", type: "moderate" },
      { time: "5:00 PM – 9:00 PM", status: "Moderate to Peak (Strength drills)", type: "peak" },
      { time: "9:00 PM – 6:00 AM", status: "Quiet Access", type: "quiet" }
    ],
    sun: [
      { time: "6:30 AM – 11:30 AM", status: "Peak (Sunday community workouts)", type: "peak" },
      { time: "12:00 PM – 5:00 PM", status: "Quiet", type: "quiet" },
      { time: "5:30 PM – 8:30 PM", status: "Moderate", type: "moderate" },
      { time: "9:00 PM – 6:00 AM", status: "24/7 Access", type: "quiet" }
    ]
  }
};
