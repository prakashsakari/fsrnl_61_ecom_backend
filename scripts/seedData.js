const mongoose = require('mongoose');
const Product = require('../models/Product');
const dotenv = require('dotenv');

dotenv.config({ path: './config.env' });

const mockProducts = [
  {
    name: "Nike Air Max 270",
    description: "The Nike Air Max 270 delivers unrivaled, all-day comfort. The shoe's design draws inspiration from Air Max icons, showcasing Nike's greatest innovation with its large window and fresh array of colors.",
    brand: "Nike",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 15000,
    discountedPrice: 12000,
    discountPercentage: 20,
    color: ["Black", "White", "Red", "Blue"],
    thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: true,
    stockQuantity: 50,
    tags: ["running", "comfortable", "stylish"],
    material: "Mesh and synthetic",
    weight: 300,
    dimensions: {
      length: 30,
      width: 12,
      height: 8
    }
  },
  {
    name: "Adidas Ultraboost 22",
    description: "The adidas Ultraboost 22 features a responsive Boost midsole and a Primeknit+ upper that adapts to your foot for a personalized fit. Perfect for both running and casual wear.",
    brand: "Adidas",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 18000,
    discountedPrice: 14400,
    discountPercentage: 20,
    color: ["Black", "White", "Grey", "Blue"],
    thumbnail: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400",
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: true,
    stockQuantity: 35,
    tags: ["running", "boost", "responsive"],
    material: "Primeknit and Boost",
    weight: 280,
    dimensions: {
      length: 29,
      width: 11,
      height: 7
    }
  },
  {
    name: "Puma RS-X",
    description: "The Puma RS-X is a bold, retro-inspired sneaker with a chunky sole and vibrant color combinations. Perfect for making a statement with your street style.",
    brand: "Puma",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 12000,
    discountedPrice: 9000,
    discountPercentage: 25,
    color: ["Red", "Blue", "Yellow", "Green"],
    thumbnail: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: false,
    stockQuantity: 25,
    tags: ["retro", "bold", "street style"],
    material: "Synthetic and mesh",
    weight: 320,
    dimensions: {
      length: 31,
      width: 13,
      height: 9
    }
  },
  {
    name: "New Balance 574",
    description: "The New Balance 574 is a classic lifestyle sneaker that combines comfort and style. With its ENCAP midsole technology, it provides excellent support for everyday wear.",
    brand: "New Balance",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 10000,
    discountedPrice: 8000,
    discountPercentage: 20,
    color: ["Grey", "Navy", "Brown", "Black"],
    thumbnail: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: true,
    stockQuantity: 40,
    tags: ["classic", "comfortable", "lifestyle"],
    material: "Suede and mesh",
    weight: 290,
    dimensions: {
      length: 30,
      width: 12,
      height: 8
    }
  },
  {
    name: "Converse Chuck Taylor All Star",
    description: "The iconic Converse Chuck Taylor All Star is a timeless classic. Made with canvas upper and rubber sole, it's perfect for casual everyday wear and has been a fashion staple for decades.",
    brand: "Converse",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 6000,
    discountedPrice: 4800,
    discountPercentage: 20,
    color: ["White", "Black", "Red", "Blue"],
    thumbnail: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=400",
    images: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: false,
    stockQuantity: 60,
    tags: ["classic", "iconic", "canvas"],
    material: "Canvas and rubber",
    weight: 250,
    dimensions: {
      length: 28,
      width: 10,
      height: 6
    }
  },
  {
    name: "Vans Old Skool",
    description: "The Vans Old Skool features the iconic side stripe and is made with durable canvas and suede. Perfect for skateboarding and street style, it's a versatile sneaker for any occasion.",
    brand: "Vans",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 7000,
    discountedPrice: 5600,
    discountPercentage: 20,
    color: ["Black", "White", "Navy", "Red"],
    thumbnail: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400",
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: true,
    stockQuantity: 45,
    tags: ["skate", "street style", "durable"],
    material: "Canvas and suede",
    weight: 270,
    dimensions: {
      length: 29,
      width: 11,
      height: 7
    }
  },
  {
    name: "Reebok Classic Leather",
    description: "The Reebok Classic Leather is a timeless sneaker with a clean, minimalist design. Made with premium leather upper, it offers both style and comfort for everyday wear.",
    brand: "Reebok",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 8000,
    discountedPrice: 6400,
    discountPercentage: 20,
    color: ["White", "Black", "Grey", "Navy"],
    thumbnail: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400",
    images: [
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: false,
    stockQuantity: 30,
    tags: ["classic", "leather", "minimalist"],
    material: "Premium leather",
    weight: 310,
    dimensions: {
      length: 30,
      width: 12,
      height: 8
    }
  },
  {
    name: "ASICS Gel-Kayano 28",
    description: "The ASICS Gel-Kayano 28 is a premium running shoe with advanced cushioning technology. Perfect for long-distance running and provides excellent support and comfort.",
    brand: "ASICS",
    size: ["7", "8", "9", "10", "11", "12"],
    originalPrice: 16000,
    discountedPrice: 12800,
    discountPercentage: 20,
    color: ["Black", "Blue", "Grey", "Orange"],
    thumbnail: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800"
    ],
    category: "sneakers",
    isInStock: true,
    isInExpressDelivery: true,
    stockQuantity: 20,
    tags: ["running", "cushioning", "support"],
    material: "Mesh and synthetic",
    weight: 320,
    dimensions: {
      length: 31,
      width: 13,
      height: 9
    }
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert mock products
    const products = await Product.insertMany(mockProducts);
    console.log(`Inserted ${products.length} products`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase(); 