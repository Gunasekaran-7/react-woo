import p1_img from "./product_1.png";
import p2_img from "./product_2.png";
import p3_img from "./product_3.png";
import p4_img from "./product_4.png";
import p5_img from "./product_5.png";
import p6_img from "./product_6.png";
import p7_img from "./product_7.png";
import p8_img from "./product_8.png";
import p9_img from "./product_9.png";
import p10_img from "./product_10.png";
import p11_img from "./product_11.png";
import p12_img from "./product_12.png";
import p13_img from "./product_13.png";
import p14_img from "./product_14.png";
import p15_img from "./product_15.png";
import p16_img from "./product_16.png";
import p17_img from "./product_17.png";
import p18_img from "./product_18.png";
import p19_img from "./product_19.png";
import p20_img from "./product_20.png";
import p21_img from "./product_21.png";
import p22_img from "./product_22.png";
import p23_img from "./product_23.png";
import p24_img from "./product_24.png";
import p25_img from "./product_25.png";
import p26_img from "./product_26.png";
import p27_img from "./product_27.png";
import p28_img from "./product_28.png";
import p29_img from "./product_29.png";
import p30_img from "./product_30.png";
import p31_img from "./product_31.png";
import p32_img from "./product_32.png";
import p33_img from "./product_33.png";
import p34_img from "./product_34.png";
import p35_img from "./product_35.png";
import p36_img from "./product_36.png";

let all_product = [
  {
    id: 1,
    name: "Elegant Striped Blouse",
    category: "women",
    image: p1_img,
    new_price: 40.0,
    old_price: 80.5,
    text: "A classy striped blouse with flutter sleeves and an overlap collar that adds a modern feminine charm."
  },
  {
    id: 2,
    name: "Chic Peplum Hem Blouse",
    category: "women",
    image: p2_img,
    new_price: 55.0,
    old_price: 100.5,
    text: "Designed for elegance, this blouse blends delicate stripes with a flattering peplum hem for a refined look."
  },
  {
    id: 3,
    name: "Sophisticated Flutter Sleeve Blouse",
    category: "women",
    image: p3_img,
    new_price: 60.0,
    old_price: 100.5,
    text: "This flutter sleeve blouse brings out soft sophistication, ideal for work or casual dinners."
  },
  {
    id: 4,
    name: "Flowy Peplum Blouse",
    category: "women",
    image: p4_img,
    new_price: 100.0,
    old_price: 150.0,
    text: "Make a graceful statement with this flowy peplum blouse featuring a stylish overlap collar."
  },
  {
    id: 5,
    name: "Chic Striped Peplum Blouse",
    category: "women",
    image: p5_img,
    new_price: 675.0,
    old_price: 1700.5,
    text: "Turn heads with this peplum hem blouse, combining chic stripes and delicate sleeve detail."
  },
  {
    id: 6,
    name: "Comfortable Fashion Blouse",
    category: "women",
    image: p6_img,
    new_price: 985.0,
    old_price: 1880.5,
    text: "This blouse is where fashion meets comfort, complete with flutter sleeves and elegant tailoring."
  },
  {
    id: 7,
    name: "Ultra-Flattering Silhouette Blouse",
    category: "women",
    image: p7_img,
    new_price: 885.0,
    old_price: 1700.5,
    text: "An ultra-flattering silhouette with soft fabric and feminine sleeves for everyday elegance."
  },
  {
    id: 8,
    name: "Versatile Striped Blouse",
    category: "women",
    image: p8_img,
    new_price: 1200.0,
    old_price: 2000.5,
    text: "A versatile striped blouse perfect for both brunch dates and office meetings."
  },
  {
    id: 9,
    name: "Elegant Light Blouse",
    category: "women",
    image: p9_img,
    new_price: 885.0,
    old_price: 1000.5,
    text: "Elegant, light, and flattering — this blouse is a wardrobe staple for modern women."
  },
  {
    id: 10,
    name: "Detail-Oriented Blouse",
    category: "women",
    image: p10_img,
    new_price: 80.0,
    old_price: 190.5,
    text: "Designed with attention to detail, this blouse adds effortless class to your outfit."
  },
  {
    id: 11,
    name: "Breezy Feminine Blouse",
    category: "women",
    image: p11_img,
    new_price: 460.0,
    old_price: 800.5,
    text: "Soft stripes and fluttering sleeves give this blouse a breezy, feminine vibe."
  },
  {
    id: 12,
    name: "Romantic Peplum Blouse",
    category: "women",
    image: p12_img,
    new_price: 499.0,
    old_price: 1000.5,
    text: "Add a romantic touch to your daywear with this flowing, structured peplum blouse."
  },
  {
    id: 13,
    name: "Sleek Green Bomber Jacket",
    category: "men",
    image: p13_img,
    new_price: 65.0,
    old_price: 170.5,
    text: "This sleek green bomber jacket offers a modern zip-up design and a bold, confident vibe."
  },
  {
    id: 14,
    name: "Sharp Fit Bomber Jacket",
    category: "men",
    image: p14_img,
    new_price: 50.0,
    old_price: 100.5,
    text: "With a sharp fit and durable zip, this jacket balances street style with comfort."
  },
  {
    id: 15,
    name: "Minimal Eye-Catching Bomber",
    category: "men",
    image: p15_img,
    new_price: 425.0,
    old_price: 750.5,
    text: "Stay on-trend with this minimal yet eye-catching bomber designed for cold-weather layering."
  },
  {
    id: 16,
    name: "Casual Green Bomber Jacket",
    category: "men",
    image: p16_img,
    new_price: 945.0,
    old_price: 1100.5,
    text: "A go-to piece for any casual look, this green jacket adds attitude and versatility."
  },
  {
    id: 17,
    name: "Full-Zip Clean Finish Bomber",
    category: "men",
    image: p17_img,
    new_price: 1000.0,
    old_price: 1200.5,
    text: "Featuring a full-zip design and clean finish, this jacket is built for everyday cool."
  },
  {
    id: 18,
    name: "Structured Transitional Bomber",
    category: "men",
    image: p18_img,
    new_price: 95.0,
    old_price: 190.5,
    text: "Upgrade your outerwear with this structured bomber, ideal for transitional weather."
  },
  {
    id: 19,
    name: "Sleek Warm Bomber Jacket",
    category: "men",
    image: p19_img,
    new_price: 85.0,
    old_price: 120.5,
    text: "A wardrobe essential — sleek, warm, and crafted to complement your style."
  },
  {
    id: 20,
    name: "Motion-Ready Zippered Jacket",
    category: "men",
    image: p20_img,
    new_price: 175.0,
    old_price: 250.5,
    text: "Designed for motion and edge, this zippered jacket keeps things fresh and functional."
  },
  {
    id: 21,
    name: "Slim Fit Layering Bomber",
    category: "men",
    image: p21_img,
    new_price: 250.0,
    old_price: 500.5,
    text: "Cut for a slim fit, this bomber is built for layering over tees or hoodies effortlessly."
  },
  {
    id: 22,
    name: "Rugged Charm Green Bomber",
    category: "men",
    image: p22_img,
    new_price: 550.0,
    old_price: 1200.5,
    text: "Channel rugged charm with this green bomber, finished with clean lines and a secure zip."
  },
  {
    id: 23,
    name: "Sporty Fitted Bomber Jacket",
    category: "men",
    image: p23_img,
    new_price: 95.0,
    old_price: 120.5,
    text: "Sporty meets stylish in this fitted bomber perfect for streetwear-inspired looks."
  },
  {
    id: 24,
    name: "Lightweight Structured Jacket",
    category: "men",
    image: p24_img,
    new_price: 105.0,
    old_price: 110.5,
    text: "Lightweight yet structured, this jacket adds instant polish to any casual outfit."
  },
  {
    id: 25,
    name: "Bold Orange Colourblocked Hoodie",
    category: "kid",
    image: p25_img,
    new_price: 850.0,
    old_price: 1200.5,
    text: "A bold orange hoodie with playful colourblocking — perfect for fun-filled days out."
  },
  {
    id: 26,
    name: "Cozy Playful Hoodie",
    category: "kid",
    image: p26_img,
    new_price: 185.0,
    old_price: 200.5,
    text: "Soft, cozy, and built for play — this hoodie keeps kids stylish and snug all day long."
  },
  {
    id: 27,
    name: "Bright Breathable Hoodie",
    category: "kid",
    image: p27_img,
    new_price: 50.0,
    old_price: 120.5,
    text: "Bright and breathable, this hoodie brings energy to every adventure and outing."
  },
  {
    id: 28,
    name: "Comfortable Vibrant Hoodie",
    category: "kid",
    image: p28_img,
    new_price: 85.0,
    old_price: 120.5,
    text: "Comfort meets vibrant design in this hoodie built for all-day wear and fun."
  },
  {
    id: 29,
    name: "Sporty Color Pop Hoodie",
    category: "kid",
    image: p29_img,
    new_price: 70.0,
    old_price: 120.5,
    text: "Add a pop of color to your child’s outfit with this comfy, sporty sweatshirt."
  },
  {
    id: 30,
    name: "Warm Casual Hoodie",
    category: "kid",
    image: p30_img,
    new_price: 115.0,
    old_price: 150.5,
    text: "This hoodie is warm, easy to wear, and cool enough for school or weekend fun."
  },
  {
    id: 31,
    name: "Active Movement Hoodie",
    category: "kid",
    image: p31_img,
    new_price: 175.0,
    old_price: 190.5,
    text: "Designed for movement and warmth, this hoodie is perfect for active boys."
  },
  {
    id: 32,
    name: "Energetic Style Hoodie",
    category: "kid",
    image: p32_img,
    new_price: 75.0,
    old_price: 120.5,
    text: "An energetic mix of style and comfort — this hoodie is made for fun and freedom."
  },
  {
    id: 33,
    name: "Bright Hooded Sweatshirt",
    category: "kid",
    image: p33_img,
    new_price: 100.0,
    old_price: 120.5,
    text: "Bright orange tones and a hooded design make this sweatshirt stand out from the rest."
  },
  {
    id: 34,
    name: "Soft Kid-Approved Hoodie",
    category: "kid",
    image: p34_img,
    new_price: 85.0,
    old_price: 120.5,
    text: "Built to last and super soft, this hoodie is a kid-approved favorite for any season."
  },
  {
    id: 35,
    name: "Durable Colorful Hoodie",
    category: "kid",
    image: p35_img,
    new_price: 95.0,
    old_price: 120.5,
    text: "Durable, colorful, and ultra-cozy — this hoodie is a win for style and warmth."
  },
  {
    id: 36,
    name: "Casual Playful Hoodie",
    category: "kid",
    image: p36_img,
    new_price: 90.0,
    old_price: 120.5,
    text: "Keep it cool and casual with this playful hoodie that pairs well with anything."
  }
];

export default all_product;
