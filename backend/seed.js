const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected');
  return seedProducts();
}).catch(err => console.error(err));

async function seedProducts() {
  await Product.deleteMany();

  const products = [
  // 10 Electronics
  {
    name: "Apple AirPods Pro",
    price: 24900,
    offerPrice: 21900,
    description: "Active noise cancellation for immersive sound.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MWP22?wid=1000&hei=1000&fmt=jpeg&qlt=95&.v=1591634795000",
    category: "electronics",
    brand: "Apple",
    stock: 50,
    ratings: 4.7
  },
  {
    name: "Samsung 43-inch Smart TV",
    price: 32999,
    offerPrice: 29999,
    description: "Crystal UHD 4K Display with Smart TV features.",
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/ua43au7700uxtl/gallery/in-uhd-au7700-ua43au7700uxtl-frontblack-464497305?$650_519_PNG$",
    category: "electronics",
    brand: "Samsung",
    stock: 30,
    ratings: 4.5
  },
  {
    name: "Anker PowerCore 10000mAh Power Bank",
    price: 2199,
    offerPrice: 1899,
    description: "Compact and portable power bank with high-speed charging.",
    image: "https://m.media-amazon.com/images/I/61mEX1axH1L._SL1500_.jpg",
    category: "electronics",
    brand: "Anker",
    stock: 100,
    ratings: 4.6
  },
  {
    name: "Logitech MX Master 3 Wireless Mouse",
    price: 9999,
    offerPrice: 8999,
    description: "Advanced wireless mouse with ergonomic design.",
    image: "https://resource.logitech.com/w_1200,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-3/gallery/mx-master-3-gallery-1.png?v=1",
    category: "electronics",
    brand: "Logitech",
    stock: 70,
    ratings: 4.8
  },
  {
    name: "Corsair K70 RGB Mechanical Gaming Keyboard",
    price: 13999,
    offerPrice: 12999,
    description: "High-performance keyboard with Cherry MX switches.",
    image: "https://cdn.mos.cms.futurecdn.net/k7mYEKUDrdY66M37LUPE2D.jpg",
    category: "electronics",
    brand: "Corsair",
    stock: 40,
    ratings: 4.7
  },
  {
    name: "OnePlus Nord 2T 5G",
    price: 29999,
    offerPrice: 27999,
    description: "Powerful smartphone with MediaTek Dimensity 1300.",
    image: "https://image01.oneplus.net/ebp/202205/18/1-m00-17-cb-rb8bwl-bfemaov9zbuauhivaae8iyj3ac4368_840_840.png",
    category: "electronics",
    brand: "OnePlus",
    stock: 60,
    ratings: 4.4
  },
  {
    name: "JBL Flip 6 Portable Bluetooth Speaker",
    price: 8999,
    offerPrice: 7999,
    description: "Waterproof, durable speaker with powerful sound.",
    image: "https://images.jbl.com/is/image/JBLTECH/flp6blk-main-001-1605x1605.jpg",
    category: "electronics",
    brand: "JBL",
    stock: 85,
    ratings: 4.5
  },
  {
    name: "Apple Watch Series 7",
    price: 41900,
    offerPrice: 39900,
    description: "Smartwatch with fitness tracking and ECG.",
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MKN83_VW_34FR+watch-41-alum-midnight-cell-7s_VW_34FR_WF_CO_GEO_IN?wid=940&hei=1112&fmt=png-alpha&.v=1632171065000",
    category: "electronics",
    brand: "Apple",
    stock: 70,
    ratings: 4.9
  },
  {
    name: "Seagate Portable 1TB External Hard Drive",
    price: 4299,
    offerPrice: 3999,
    description: "USB 3.0 external hard drive for fast data transfer.",
    image: "https://images-na.ssl-images-amazon.com/images/I/41q8N34MeQL._SX522_.jpg",
    category: "electronics",
    brand: "Seagate",
    stock: 90,
    ratings: 4.3
  },
  {
    name: "Logitech C920 HD Pro Webcam",
    price: 6499,
    offerPrice: 5999,
    description: "Full HD webcam for streaming and video conferencing.",
    image: "https://m.media-amazon.com/images/I/71asZLJDAHL._SL1500_.jpg",
    category: "electronics",
    brand: "Logitech",
    stock: 50,
    ratings: 4.6
  },

  // 10 Fashion
  {
    name: "Levi's Men's 511 Slim Fit Jeans",
    price: 3499,
    offerPrice: 2999,
    description: "Comfortable slim fit denim jeans.",
    image: "https://lsco.scene7.com/is/image/lsco/005114711-front-pdp?$grid_desktop$",
    category: "fashion",
    brand: "Levi's",
    stock: 100,
    ratings: 4.4
  },
  {
    name: "Zara Women's Floral Midi Dress",
    price: 4999,
    offerPrice: 4499,
    description: "Elegant floral print midi dress.",
    image: "https://static.zara.net/photos///2023/V/0/1/p/6456/457/710/2/w/560/6456457710_1_1_1.jpg?ts=1683136115706",
    category: "fashion",
    brand: "Zara",
    stock: 80,
    ratings: 4.5
  },
  {
    name: "Nike Air Max Sneakers",
    price: 8999,
    offerPrice: 8499,
    description: "Popular sneakers with cushioned sole.",
    image: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/c8b1ff9b-8b96-4e9a-a9e6-09a03d3b7a08/air-max-270-mens-shoes-KkLcGR.png",
    category: "fashion",
    brand: "Nike",
    stock: 60,
    ratings: 4.7
  },
  {
    name: "Fossil Men's Leather Wallet",
    price: 2599,
    offerPrice: 2199,
    description: "Premium genuine leather wallet.",
    image: "https://fossil.scene7.com/is/image/FossilPartners/MSW2171001_main?$sfcc_fos_large$",
    category: "fashion",
    brand: "Fossil",
    stock: 120,
    ratings: 4.3
  },
  {
    name: "Ray-Ban Wayfarer Sunglasses",
    price: 7999,
    offerPrice: 6999,
    description: "Classic sunglasses with UV protection.",
    image: "https://images.ray-ban.com/is/image/RayBan/8052891266918_1.jpg",
    category: "fashion",
    brand: "Ray-Ban",
    stock: 90,
    ratings: 4.6
  },
  {
    name: "H&M Men's Leather Belt",
    price: 999,
    offerPrice: 899,
    description: "Stylish and durable leather belt.",
    image: "https://lp2.hm.com/hmgoepprod?set=source[/43/c6/43c6a00a19c720bde45d0bfad9865e6f2900f408.jpg],origin[dam],category[],type[LOOKBOOK],res[m],hmver[1]&call=url[file:/product/main]",
    category: "fashion",
    brand: "H&M",
    stock: 100,
    ratings: 4.1
  },
  {
    name: "Michael Kors Women's Handbag",
    price: 14999,
    offerPrice: 13999,
    description: "Elegant handbag with premium material.",
    image: "https://m.media-amazon.com/images/I/81wlq9xPv7L._AC_UX679_.jpg",
    category: "fashion",
    brand: "Michael Kors",
    stock: 70,
    ratings: 4.7
  },
  {
    name: "Uniqlo Cotton T-Shirt",
    price: 899,
    offerPrice: null,
    description: "Soft cotton t-shirt in multiple colors.",
    image: "https://im.uniqlo.com/global-cms/spa/res0c195f9df5d5bb21a28d06f3b8d96f93.jpg",
    category: "fashion",
    brand: "Uniqlo",
    stock: 200,
    ratings: 4.3
  },
  {
    name: "Adidas Sports Jacket",
    price: 4999,
    offerPrice: 4599,
    description: "Lightweight windproof jacket for sports.",
    image: "https://assets.adidas.com/images/w_600,f_auto,q_auto/59a1b33b0a654490b8c9ab79010c91dc_9366/adidas_own_the_run_jacket_black_GT6390_01_laydown.jpg",
    category: "fashion",
    brand: "Adidas",
    stock: 50,
    ratings: 4.5
  },
  {
    name: "Zara Fashion Scarf",
    price: 1299,
    offerPrice: 1099,
    description: "Soft and stylish scarf for all seasons.",
    image: "https://static.zara.net/photos///2023/V/0/1/p/9631/716/800/2/w/560/9631716800_1_1_1.jpg?ts=1683772978858",
    category: "fashion",
    brand: "Zara",
    stock: 80,
    ratings: 4.2
  },

  // 5 Home Decor
  {
    name: "Philips Hue White Table Lamp",
    price: 4999,
    offerPrice: 4499,
    description: "Smart table lamp with adjustable brightness.",
    image: "https://images.philips.com/is/image/PhilipsConsumer/929002231102_PHILIPS-Hue-white-table-lamp-Base-Black-929002231102-AMB-Global-001?$jpglarge$&wid=960",
    category: "home decor",
    brand: "Philips",
    stock: 60,
    ratings: 4.5
  },
  {
    name: "IKEA Decorative Wall Art",
    price: 2500,
    offerPrice: 2300,
    description: "Minimalist wall art for modern interiors.",
    image: "https://www.ikea.com/in/en/images/products/small-collection-005__0905510_PE737453_S5.JPG?f=s",
    category: "home decor",
    brand: "IKEA",
    stock: 40,
    ratings: 4.6
  },
  {
    name: "Costa Ceramic Indoor Plant Pot",
    price: 899,
    offerPrice: null,
    description: "Stylish ceramic pot suitable for indoor plants.",
    image: "https://cdn.shopify.com/s/files/1/0045/8203/3000/products/Handmade-Pottery-Planter-_-Indigo-Pink-Pot-_-Flower-Pot-_-Indoor-Garden-_-Costa-SHops_1800x1800.jpg?v=1641330704",
    category: "home decor",
    brand: "Costa",
    stock: 100,
    ratings: 4.4
  },
  {
    name: "Urban Ladder Cushion Set",
    price: 1599,
    offerPrice: 1399,
    description: "Set of 4 cushions with soft covers.",
    image: "https://cdn.urbanladder.com/media/catalog/product/cache/2/image/500x500/9df78eab33525d08d6e5fb8d27136e95/l/a/lazy-cushion-cover_1.jpg",
    category: "home decor",
    brand: "Urban Ladder",
    stock: 70,
    ratings: 4.3
  },
  {
    name: "Seiko Classic Wooden Wall Clock",
    price: 2999,
    offerPrice: 2799,
    description: "Elegant wooden wall clock with antique finish.",
    image: "https://cdn.shopify.com/s/files/1/0228/5415/products/wooden-wall-clock-03_bbbb472f-7df4-4f89-96ad-e62a220c17e8_1400x.jpg?v=1585188734",
    category: "home decor",
    brand: "Seiko",
    stock: 50,
    ratings: 4.6
  },

  // 5 Books
  {
    name: "The Alchemist by Paulo Coelho",
    price: 399,
    offerPrice: 349,
    description: "Inspirational novel about following your dreams.",
    image: "https://images-na.ssl-images-amazon.com/images/I/51Z0nLAfLmL._SX320_BO1,204,203,200_.jpg",
    category: "books",
    brand: "HarperOne",
    stock: 120,
    ratings: 4.7
  },
  {
    name: "Atomic Habits by James Clear",
    price: 499,
    offerPrice: 449,
    description: "Proven strategies to build good habits and break bad ones.",
    image: "https://images-na.ssl-images-amazon.com/images/I/51-nXsSRfZL._SX329_BO1,204,203,200_.jpg",
    category: "books",
    brand: "Avery",
    stock: 80,
    ratings: 4.8
  },
  {
    name: "Dune by Frank Herbert",
    price: 599,
    offerPrice: 549,
    description: "Classic science fiction novel set in a desert world.",
    image: "https://images-na.ssl-images-amazon.com/images/I/41bM5JwkkPL._SX324_BO1,204,203,200_.jpg",
    category: "books",
    brand: "Ace",
    stock: 70,
    ratings: 4.6
  },
  {
    name: "The Joy of Cooking by Irma S. Rombauer",
    price: 399,
    offerPrice: 379,
    description: "Essential cookbook with recipes for all occasions.",
    image: "https://images-na.ssl-images-amazon.com/images/I/51gB7dXwZZL._SX376_BO1,204,203,200_.jpg",
    category: "books",
    brand: "Scribner",
    stock: 100,
    ratings: 4.4
  },
  {
    name: "Steve Jobs by Walter Isaacson",
    price: 799,
    offerPrice: 749,
    description: "Biography of Apple co-founder Steve Jobs.",
    image: "https://images-na.ssl-images-amazon.com/images/I/41DNuUADQ9L._SX331_BO1,204,203,200_.jpg",
    category: "books",
    brand: "Simon & Schuster",
    stock: 60,
    ratings: 4.7
  }
];

  await Product.insertMany(products);
  console.log('🌟 Products inserted successfully!');
  process.exit();
}
