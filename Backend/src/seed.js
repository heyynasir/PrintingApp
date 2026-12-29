require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const PRODUCTS = [
  {
    name: 'Custom Couple Magic Reveal Mug',
    slug: 'custom-couple-magic-reveal-mug',
    category: 'mugs',
    tagline: 'Black when cold, reveals your unforgettable photo when hot coffee is poured!',
    price: 399,
    originalPrice: 699,
    rating: 4.9,
    reviewsCount: 384,
    badge: 'Bestseller 🔥',
    customType: 'mug',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'Transform every morning coffee into an emotional memory. Made from high-grade ceramic with thermal-sensitive pigment that reveals your high-resolution custom photo & quote seamlessly.',
    features: ['Heat Sensitive Thermal Coating', 'Glossy Ceramic Finish', '325ml Standard Capacity', 'Microwave Safe', 'High-Density Sublimation Print'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'mug',
      colors: ['#0F172A', '#FFFFFF', '#BE185D', '#1E3A8A']
    }
  },
  {
    name: 'Romantic 3D Acrylic Heart LED Night Lamp',
    slug: 'romantic-3d-acrylic-heart-led-night-lamp',
    category: 'lamps',
    tagline: 'Warm golden ambient glow with laser engraved couple portrait & custom names.',
    price: 899,
    originalPrice: 1499,
    rating: 5.0,
    reviewsCount: 512,
    badge: 'Trending Gift ❤️',
    customType: 'lamp',
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80',
    description: 'A mesmerizing centerpiece for bedrooms and anniversaries. Precision laser engraved 5mm optical grade acrylic with solid beech wood base and warm golden LED strip.',
    features: ['Solid Teak Wood Base', 'Soft Warm Glow 3000K LED', 'USB Powered with On/Off Switch', 'Ultra-Durable Optical Acrylic', 'Complimentary Luxury Gift Box'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'lamp',
      colors: ['#F59E0B', '#F43F5E', '#10B981']
    }
  },
  {
    name: 'Premium Bio-Washed Couple / Family T-Shirt',
    slug: 'premium-bio-washed-couple-family-tshirt',
    category: 'tshirts',
    tagline: '100% Combed cotton with breathable HD DTF photo printing that never fades.',
    price: 499,
    originalPrice: 899,
    rating: 4.8,
    reviewsCount: 290,
    badge: 'Popular 👕',
    customType: 'tshirt',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-soft 220 GSM super combed cotton t-shirt with Direct-to-Film (DTF) vibrancy that survives 50+ washes without cracking or fading. Perfect for pre-wedding shoots, birthdays, and anniversaries.',
    features: ['220 GSM 100% Combed Cotton', 'Bio-Washed & Pre-Shrunk', 'Seamless Double Stitching', 'Ultra HD Direct-to-Film (DTF) Print'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'tshirt',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['#FFFFFF', '#090D16', '#334155', '#B91C1C']
    }
  },
  {
    name: 'Natural Rock Slate Memorial Photo Plaque',
    slug: 'natural-rock-slate-memorial-photo-plaque',
    category: 'stone',
    tagline: 'Crafted from authentic mountain slate rock with handcrafted chiseled edges.',
    price: 649,
    originalPrice: 1199,
    rating: 4.9,
    reviewsCount: 178,
    badge: 'Luxury Stone 🗿',
    customType: 'stone',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    description: 'Raw, rustic and timeless. Real natural metamorphic rock sliced and treated with sublimation gloss layer for eternal memory preservation. Includes two sturdy desktop display stands.',
    features: ['100% Authentic Natural Slate Stone', 'Chiseled Edges (Each piece is unique)', 'Scratch & Waterproof High Gloss Finish', 'Includes 2 Desktop Display Pedestals'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'stone'
    }
  },
  {
    name: 'Royal Mahogany Mosaic / Collage Photo Frame',
    slug: 'royal-mahogany-mosaic-collage-photo-frame',
    category: 'frames',
    tagline: 'Deep grain wooden frame with crystal glass and high-density photographic paper.',
    price: 799,
    originalPrice: 1399,
    rating: 4.9,
    reviewsCount: 421,
    badge: 'Timeless 🖼️',
    customType: 'frame',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    description: 'Relive hundreds of precious memories assembled into a breathtaking mosaic or master collage. Printed on 300 GSM Fuji archival matte paper with unbreakable acrylic safety glass.',
    features: ['Solid Engineered Wood Frame', 'Archival 300 GSM Matte Photo Print', 'Wall Mount & Desktop Stand Both Included', '10-Year Anti-Fade Guarantee'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'frame',
      sizes: ['8x10 Inch', '12x18 Inch', '16x24 Inch']
    }
  },
  {
    name: 'Magic Sequin Swipe & Soft Velvet Custom Pillow',
    slug: 'magic-sequin-swipe-soft-velvet-custom-pillow',
    category: 'pillows',
    tagline: 'Swipe the shimmering gold sequins upward to magically reveal the hidden photo!',
    price: 549,
    originalPrice: 999,
    rating: 4.7,
    reviewsCount: 235,
    badge: 'Fun Surprise ✨',
    customType: 'pillow',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
    description: 'The ultimate joyful gift for birthdays and sweethearts. High-density two-toned reversible sequins that conceal and reveal your favorite photo with a simple hand stroke.',
    features: ['High-Density Reversible Gold/Black Sequins', 'Ultra Soft Breathable Satin Back', 'Includes Hypoallergenic Microfiber Cushion Filler', 'Concealed Heavy-Duty Zipper'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'pillow',
      colors: ['#E5A93C', '#E11D48', '#2563EB', '#0F172A']
    }
  },
  {
    name: 'Smart LED Temperature Display Insulated Flask',
    slug: 'smart-led-temperature-display-insulated-flask',
    category: 'bottles',
    tagline: 'Double-wall stainless steel with touch LCD cap showing live drink temperature.',
    price: 599,
    originalPrice: 1099,
    rating: 4.8,
    reviewsCount: 198,
    badge: 'Tech & Style 💧',
    customType: 'bottle',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description: 'Keep your beverages hot for 12 hours or ice-cold for 24 hours. Custom laser engraved or full-color UV printed with your name, quote or portrait.',
    features: ['Touch LCD Real-Time Temp Display', 'Food Grade 304 Stainless Steel', 'Vacuum Double-Wall Insulation', 'Leak-Proof BPA-Free Silicone Seal'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'bottle',
      colors: ['#0F172A', '#FFFFFF', '#D97706', '#0284C7']
    }
  },
  {
    name: 'Spotify Code & Acrylic Heart Metal Keychain',
    slug: 'spotify-code-acrylic-heart-metal-keychain',
    category: 'keychains',
    tagline: 'Carry your loved one and your favorite song everywhere you go.',
    price: 199,
    originalPrice: 399,
    rating: 4.9,
    reviewsCount: 650,
    badge: 'Budget Favorite 🔑',
    customType: 'keychain',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    description: 'Compact yet intensely meaningful. Laser-cut crystal acrylic with scannable Spotify song code and high-resolution couple photo encapsulated inside anti-scratch resin.',
    features: ['Crystal-Clear Diamond Edge Acrylic', 'Scannable Spotify Audio Code', 'Rust-Resistant Reinforced Chrome Ring', 'Pocket-Friendly Ultra Lightweight'],
    customOptions: {
      hasImageUpload: true,
      hasCustomText: true,
      mockupStyle: 'keychain'
    }
  }
];

async function seedDB() {
  try {
    const mongoUri = process.env.MONGO_URI;
    console.log(`[Connecting to MongoDB Atlas] ...`);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000
    });
    console.log(`[Connected Successfully to MongoDB Atlas!]`);

    await Product.deleteMany({});
    console.log(`[Cleaned existing products]`);

    const inserted = await Product.insertMany(PRODUCTS);
    console.log(`[Successfully Seeded ${inserted.length} Products into MongoDB Atlas!]`);

    process.exit(0);
  } catch (error) {
    console.error(`[Seeding Failed]:`, error.message);
    process.exit(1);
  }
}

seedDB();
