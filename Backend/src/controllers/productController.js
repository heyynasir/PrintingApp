const Product = require('../models/Product');

// Fallback initial seeds if database is fresh
const INITIAL_PRODUCTS = [
  {
    name: 'Custom Couple Magic Reveal Mug',
    category: 'mugs',
    tagline: 'Black when cold, reveals your unforgettable photo when hot coffee is poured!',
    price: 399,
    originalPrice: 699,
    rating: 4.9,
    reviewsCount: 384,
    badge: 'Bestseller 🔥',
    customType: 'mug',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'Transform every morning coffee into an emotional memory. High-grade thermal-sensitive ceramic.',
    features: ['Heat Sensitive Thermal Coating', 'Glossy Ceramic Finish', '325ml Standard Capacity']
  },
  {
    name: 'Romantic 3D Acrylic Heart LED Night Lamp',
    category: 'lamps',
    tagline: 'Warm golden ambient glow with laser engraved couple portrait & custom names.',
    price: 899,
    originalPrice: 1499,
    rating: 5.0,
    reviewsCount: 512,
    badge: 'Trending Gift ❤️',
    customType: 'lamp',
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=800&q=80',
    description: 'A mesmerizing centerpiece for bedrooms and anniversaries.',
    features: ['Solid Beech Wood Base', 'Soft Warm Glow 3000K LED', 'USB Powered']
  },
  {
    name: 'Premium Bio-Washed Couple / Family T-Shirt',
    category: 'tshirts',
    tagline: '100% Combed cotton with breathable HD DTF photo printing that never fades.',
    price: 499,
    originalPrice: 899,
    rating: 4.8,
    reviewsCount: 290,
    badge: 'Popular 👕',
    customType: 'tshirt',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-soft 220 GSM super combed cotton t-shirt with DTF print.',
    features: ['220 GSM 100% Combed Cotton', 'Bio-Washed & Pre-Shrunk']
  },
  {
    name: 'Natural Rock Slate Memorial Photo Plaque',
    category: 'stone',
    tagline: 'Crafted from authentic mountain slate rock with handcrafted chiseled edges.',
    price: 649,
    originalPrice: 1199,
    rating: 4.9,
    reviewsCount: 178,
    badge: 'Luxury Stone 🗿',
    customType: 'stone',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    description: 'Real natural metamorphic rock sliced and treated with sublimation gloss layer.',
    features: ['100% Authentic Natural Slate Stone', 'Chiseled Edges']
  }
];

// @desc    Get all products with filtering, search & pagination
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
  try {
    const { category, search, sort, page = 1, limit = 20 } = req.query;

    const query = { isAvailable: true };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    let sortBy = { createdAt: -1 };
    if (sort === 'price-low') sortBy = { price: 1 };
    if (sort === 'price-high') sortBy = { price: -1 };
    if (sort === 'rating') sortBy = { rating: -1 };

    let products = [];
    try {
      products = await Product.find(query)
        .sort(sortBy)
        .limit(Number(limit))
        .skip((Number(page) - 1) * Number(limit))
        .lean();
    } catch (dbErr) {
      // In-memory fallback if Mongo is connecting or not yet populated
      products = INITIAL_PRODUCTS;
    }

    if (!products || products.length === 0) {
      products = INITIAL_PRODUCTS;
    }

    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single product by ID or slug
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new product (Admin)
// @route   POST /api/products
// @access  Private/Admin
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

