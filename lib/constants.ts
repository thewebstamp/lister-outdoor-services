export const SITE = {
  name: "Lister Outdoor Services",
  tagline: "Your Property. Our Priority.",

  phone: "+1 (636) 328-6381",
  phoneHref: "tel:+16363286381",

  email: "listeroutdoorservicesllc@gmail.com",
  emailHref: "mailto:listeroutdoorservicesllc@gmail.com",

  facebook: "https://www.facebook.com/profile.php?id=61584578289972",

  location: "St. Charles, MO, United States",
  serviceArea: "St. Charles, MO & surrounding areas",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const STATS = [
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Properties Serviced" },
  { value: 100, suffix: "%", label: "Free Estimates" },
  { value: 5, suffix: "★", label: "Rated Local Service" },
];

export const SERVICES = [
  {
    category: "Lawn Care & Maintenance",
    icon: "leaf",
    color: "#4a7c59",
    items: [
      {
        name: "Lawn Mowing & Maintenance",
        description:
          "Weekly and biweekly mowing services with edging, trimming, and cleanup for a clean, professional finish.",
        slug: "lawn-maintenance",
      },
      {
        name: "Lawn Striping & Edging",
        description:
          "Professional striping and edging for a sharp, well-maintained appearance.",
        slug: "lawn-striping",
      },
      {
        name: "Seasonal Lawn Care Programs",
        description:
          "Ongoing lawn care tailored to seasonal needs for healthier grass year-round.",
        slug: "seasonal-care",
      },
    ],
    image: "lawn.jpg",
  },
  {
    category: "Landscaping & Outdoor Work",
    icon: "shovel",
    color: "#c9a84c",
    items: [
      {
        name: "Mulch Installation & Bed Refreshing",
        description:
          "Fresh mulch installation and cleanup to improve curb appeal and soil health.",
        slug: "mulch-installation",
      },
      {
        name: "Rock Installation & Bed Design",
        description:
          "Decorative rock placement and landscape bed redesign for long-lasting appeal.",
        slug: "rock-installation",
      },
      {
        name: "Topsoil & Grading",
        description:
          "Topsoil delivery, leveling, and grading for smooth and functional landscapes.",
        slug: "grading",
      },
      {
        name: "Erosion Control Solutions",
        description:
          "Soil stabilization and erosion prevention for long-term property protection.",
        slug: "erosion-control",
      },
    ],
    image: "outdoor.jpg",
  },
  {
    category: "Tree, Cleanup & Exterior Services",
    icon: "hammer",
    color: "#9a7a35",
    items: [
      {
        name: "Tree Trimming",
        description:
          "Professional trimming to maintain tree health, safety, and appearance.",
        slug: "tree-trimming",
      },
      {
        name: "Bush Trimming & Removal",
        description:
          "Shaping, trimming, or full removal of overgrown bushes and shrubs.",
        slug: "bush-trimming",
      },
      {
        name: "Full Property Cleanups",
        description:
          "Complete yard cleanup including leaves, debris, and seasonal waste removal.",
        slug: "property-cleanup",
      },
      {
        name: "Gutter Cleaning & Debris Removal",
        description:
          "Exterior maintenance including gutter clearing and debris hauling services.",
        slug: "gutter-cleaning",
      },
    ],
    image: "tree.jpg",
  },
];

export const REVIEWS = [
  {
    name: "Local Customer",
    location: "St. Charles, MO",
    rating: 5,
    text: "Very reliable and professional. They show up on time and leave everything clean and looking great every visit.",
  },
  {
    name: "Homeowner",
    location: "St. Peters, MO",
    rating: 5,
    text: "Excellent lawn care service. My yard has never looked better and communication is always easy.",
  },
  {
    name: "Property Manager",
    location: "O'Fallon, MO",
    rating: 5,
    text: "We use them for multiple properties. Always consistent, detailed, and dependable.",
  },
  {
    name: "Customer",
    location: "Wentzville, MO",
    rating: 5,
    text: "Great attention to detail and very professional. Highly recommend for landscaping and cleanup work.",
  },
];

export const TRUST_BADGES = [
  "Licensed & Insured",
  "Free Estimates",
  "Locally Owned & Operated",
  "Reliable Weekly Service",
];
