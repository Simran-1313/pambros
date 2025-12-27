
import { Product, Review } from './types';

export const COLORS = {
  primary: '#ef811a',
  secondary: '#4bd0ef',
  teal: '#71c3bd',
  accent: '#f8d152',
  background: '#fbfbfb',
  text: '#333333'
};

export const PRODUCTS: Product[] = [
  {
    id: 'hip-joint-support',
    name: 'Hip + Joint Support Chews',
    tagline: 'Restore Vitality & Ease Movement',
    price: 38.00,
    subscriptionPrice: 30.40,
    image: 'https://pambros.com/cdn/shop/files/pambros-hip-joint-dog-supplements.png?v=1710321876',
    category: 'Mobility',
    rating: 4.9,
    reviewsCount: 2450,
    benefits: ['Supports Cartilage Health', 'Relieves Joint Stiffness', 'Promotes Healthy Synovial Fluid'],
    description: 'Our #1 best-seller for dogs. A high-potency formula with Glucosamine, Chondroitin, and Organic Flaxseed Oil to keep your pup moving freely through the years.',
    ingredients: [
      { name: 'Glucosamine HCl', amount: '500mg', benefit: 'Joint Structure' },
      { name: 'Chondroitin', amount: '200mg', benefit: 'Shock Absorption' },
      { name: 'Organic Flaxseed Oil', amount: '100mg', benefit: 'Omega-3 Support' }
    ]
  },
  {
    id: 'wild-alaskan-salmon-oil',
    name: 'Wild Alaskan Salmon Oil',
    tagline: 'Glow from the Inside Out',
    price: 29.00,
    subscriptionPrice: 23.20,
    image: 'https://pambros.com/cdn/shop/files/salmon-oil-pambros.png?v=1710321876',
    category: 'Skin & Coat',
    rating: 4.9,
    reviewsCount: 1540,
    benefits: ['Shiny, Soft Coat', 'Reduced Shedding', 'Supports Heart Health for Dogs & Cats'],
    description: 'Pure, sustainably caught Wild Alaskan Salmon Oil. Rich in Omega-3 fatty acids EPA and DHA. Perfect for both dogs and cats to reduce inflammation and shine.',
    ingredients: [
      { name: 'Wild Salmon Oil', amount: '100%', benefit: 'Omega-3 Fatty Acids' },
      { name: 'Mixed Tocopherols', amount: '0.1%', benefit: 'Natural Preservative' }
    ]
  },
  {
    id: 'feline-gut-immunity',
    name: 'Feline Gut + Immunity',
    tagline: 'Targeted Digestive Care for Cats',
    price: 32.00,
    subscriptionPrice: 25.60,
    image: 'https://pambros.com/cdn/shop/files/pambros-probiotics-dog-supplements.png?v=1710321876',
    category: 'Cat Care',
    rating: 4.8,
    reviewsCount: 1120,
    benefits: ['Reduces Hairballs', 'Supports Healthy Litter Box Habits', 'Boosts Natural Defenses'],
    description: 'A specialized feline formula featuring prebiotic fiber and cat-specific probiotic strains to optimize digestion and reduce hairball frequency.',
    ingredients: [
      { name: 'Probiotic Blend', amount: '2B CFU', benefit: 'Gut Flora' },
      { name: 'Psyllium Husk', amount: '150mg', benefit: 'Hairball Control' },
      { name: 'L-Lysine', amount: '100mg', benefit: 'Immune Support' }
    ]
  },
  {
    id: 'multi-pet-vitality-bundle',
    name: 'Multi-Pet Vitality Bundle',
    tagline: 'Complete Wellness for Your Whole Pack',
    price: 85.00,
    subscriptionPrice: 68.00,
    image: 'https://pambros.com/cdn/shop/files/pambros-bundle-pack.png?v=1710321876',
    category: 'Bundles',
    rating: 5.0,
    reviewsCount: 1200,
    isBundle: true,
    benefits: ['Joint, Gut & Coat Support', 'Best Value for Dogs & Cats', 'Free Priority Shipping'],
    description: 'The ultimate toolkit for multi-pet homes. Features our best-selling supplements to ensure every tail—dog or cat—stays wagging and healthy.',
    ingredients: []
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Eleanor W.',
    rating: 5,
    text: 'Barney was struggling with the stairs for months. After 3 weeks on Pambros Hip + Joint, he is racing me to the top! Truly life-changing.',
    date: 'March 2024',
    petName: 'Barney (Golden Retriever)',
    verified: true
  },
  {
    id: '2',
    author: 'Mark S.',
    rating: 5,
    text: 'Finally a probiotic that works for my cat, Whiskers. No more upset stomachs or finicky eating. And she loves the salmon flavor!',
    date: 'February 2024',
    petName: 'Whiskers (Persian Cat)',
    verified: true
  },
  {
    id: '3',
    author: 'Jessica L.',
    rating: 5,
    text: 'My vet recommended Pambros for my senior Lab. The difference in her mobility is night and day. She is so much happier and more active!',
    date: 'April 2024',
    petName: 'Bella (Senior Lab)',
    verified: true
  }
];

export const BLOG_POSTS = [
  {
    id: '1',
    title: 'Joint Health: Not Just for Dogs!',
    excerpt: 'Many cat owners miss the signs of feline arthritis. Learn how to keep your cat agile and jumping high as they age.',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
    date: 'May 14, 2024',
    category: 'Cat Care'
  },
  {
    id: '2',
    title: 'The Secret to a Glossy Coat',
    excerpt: 'Whether you have a Golden Retriever or a Persian Cat, Salmon Oil is the magic ingredient for a healthy shine.',
    image: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&q=80&w=800',
    date: 'May 08, 2024',
    category: 'Nutrition'
  },
  {
    id: '3',
    title: '5 Ways to Reduce Pet Anxiety at Home',
    excerpt: 'From calming music to specialized supplements, help your dogs and cats feel safe and secure during transitions.',
    image: 'https://images.unsplash.com/photo-1548191265-cc70d3d45ba1?auto=format&fit=crop&q=80&w=800',
    date: 'May 02, 2024',
    category: 'General Health'
  }
];

export const HOME_FAQS = [
  {
    q: "Are these supplements safe for both dogs and cats?",
    a: "Many of our products, like our Wild Alaskan Salmon Oil, are perfectly formulated for both. Specific chews are tailored for the unique physiological needs of each species. Please check the product label for details."
  },
  {
    q: "How many chews should I give my pet?",
    a: "Dosage is weight-based. For dogs: Under 25 lbs: 1 chew. For cats: 1 chew daily is typically sufficient. Always follow the weight-based chart on the jar for optimal results."
  },
  {
    q: "When will I see results?",
    a: "Most pet parents notice a visible improvement in energy, movement, or coat shine within 3-4 weeks of consistent daily use."
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Absolutely! There are no commitments. You can skip, pause, or cancel through your customer portal with one click."
  }
];
