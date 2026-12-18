// Update this file with the studio's verified details before launch.
export const config = {
  businessName: "Dad's Car Spa",
  tagline: "Thoughtful car care. A finish that feels brand new.",
  heroImage: "/images/studio-blue-car.webp",
  heroImageAlt: "Blue SUV inside Dad's Car Spa detailing workshop",
  phone: "+91 82910 73115",
  whatsappNumber: "918291073115", // International format, no spaces or punctuation.
  address: "7, Garden Estate Road, Kokanipada, Thane, Maharashtra 400610, India",
  countryCode: "IN",
  locationLabel: "Thane, Maharashtra",
  studioIntro:
    "From a thorough wash to careful interior cleaning and polishing, Dad's Car Spa gives every car the attention it deserves.",
  coordinates: { latitude: 19.2328067, longitude: 72.968525 },
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=72.948%2C19.221%2C72.989%2C19.244&layer=mapnik&marker=19.2328067%2C72.968525",
  mapLink:
    "https://www.google.com/maps/place/Dad's+Car+Spa/@19.2328067,72.9659501,831m/data=!3m1!1e3!4m8!3m7!1s0x3be7bbcc256a4141:0x844fdd35de55bcce!8m2!3d19.2328067!4d72.968525!9m1!1b1!16s%2Fg%2F11j7ym4q1w!5m1!1e2?entry=ttu",
  openingHours: "Message or call us for current opening hours.",
  openingHoursSchema: [],
  // Replace with the business website domain when it is available.
  websiteUrl: "https://example.com",
  websiteBy: "Your Studio Name",
  services: [
    {
      name: "Full body wash",
      description: "A careful exterior wash to bring back a clean, fresh finish.",
      icon: "car",
    },
    {
      name: "Deep interior cleaning",
      description: "Seats, carpets and cabin surfaces cleaned with care.",
      icon: "interior",
    },
    {
      name: "Car polishing",
      description: "Restore gloss and give your paintwork a smoother finish.",
      icon: "sparkles",
    },
    {
      name: "Ceramic coating",
      description: "An extra layer of shine and protection for your vehicle.",
      icon: "shield",
    },
    {
      name: "Engine detailing",
      description: "A careful clean for a tidier, well-presented engine bay.",
      icon: "sparkles",
    },
    {
      name: "Car & bike care",
      description: "Detailing options for both cars and two-wheelers.",
      icon: "car",
    },
  ],
  howItWorks: [
    {
      title: "Tell us about your car",
      description: "Share your vehicle and what you have in mind.",
      icon: "message",
    },
    {
      title: "Get a clear quote",
      description: "We’ll recommend the right service and price.",
      icon: "quote",
    },
    {
      title: "Choose your time",
      description: "Find a studio appointment that works for you.",
      icon: "calendar",
    },
    {
      title: "Enjoy the details",
      description: "Pick up your car, cared for from every angle.",
      icon: "check",
    },
  ],
  studioPhotos: [
    {
      src: "/images/studio-blue-car.webp",
      alt: "Blue SUV inside the detailing workshop",
      label: "In the workshop",
    },
    {
      src: "/images/studio-red-interior.webp",
      alt: "Open boot of a red hatchback during interior cleaning",
      label: "Interior care",
    },
  ],
  // Only two genuine reviews were supplied. The UI stays hidden until three are available.
  reviews: [
    {
      name: "Shantanu Salunkhe",
      rating: 5,
      text: "The level of deep cleaning and internal cleaning was awesome. Hats off. Also wax coating and external washing was spot on. This place is owner by Mr. Mittal. He is very nice person and we had a good discussion about various sectors also. Unfortunately I don’t have before photos. But the seats covers were a mess and now you can see the photos. It’s like brand new. His crew is also very good and completes all tasks in a very nice and mannerly way. All above things were done in a very reasonable price and he also provided best rates..",
    },
    {
      name: "Pravin Jadhav",
      rating: 5,
      text: "I gave my car to Dad's car spa for the car polishing here i don't know how they do it. So it was just for trial bases but after that I was super amazed that the way they did it I was so happy their work is so nice and best i would say they see every small thing and repair it. And the rate is also so comfortable. Thank you so much for this nice treatment will be connected forever.",
    },
  ] as { name: string; rating: number; text: string }[],
  whyChooseUs: [
    {
      title: "Careful cleaning",
      description: "A thorough approach to the details inside and out.",
    },
    {
      title: "Cars and bikes",
      description: "Bring in your car or two-wheeler for detailing care.",
    },
    {
      title: "Friendly service",
      description: "Get in touch directly to discuss the work your vehicle needs.",
    },
    {
      title: "Fair rates",
      description: "Ask for a service recommendation and a clear price.",
    },
  ],
  faq: [
    {
      question: "How much does detailing cost?",
      answer:
        "Pricing depends on your vehicle, its condition and the service you have in mind. Tell us a little about your car and we’ll provide a clear, no-obligation quote.",
    },
    {
      question: "How long will my appointment take?",
      answer:
        "Timing varies by service and vehicle condition. We’ll confirm an estimated turnaround when we discuss your quote and booking.",
    },
    {
      question: "What should I book for my car?",
      answer:
        "Share your vehicle and what you’d like to improve. We’ll recommend the right service—there’s no need to guess.",
    },
    {
      question: "Do I need to leave my car overnight?",
      answer:
        "Some treatments need additional curing time. We’ll let you know in advance whether your particular service requires an overnight stay.",
    },
    {
      question: "Do you work on every make and model?",
      answer:
        "Get in touch with your vehicle’s make and model and we’ll confirm how we can help.",
    },
    {
      question: "How do I book an appointment?",
      answer:
        "Message us on WhatsApp with your vehicle and the service you’re interested in. We’ll help you choose a time that works.",
    },
  ],
  social: {
    instagram: "",
    facebook: "",
  },
  previewNotice:
    "Sample imagery — to be replaced with studio's actual photos.",
} as const;
