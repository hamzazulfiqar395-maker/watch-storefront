/*
SVESTON WATCHES - Complete Product Database
52 Premium Watch Products with ratings, reviews, badges & stock info
Categories: Men, Women, Smart
Full e-commerce features included
*/

const products = [
  // Men's Watches
  {id:1, name:"Sveston Classic Chronograph", category:"Men", price:4500, oldPrice:6000, image:"../images/watch-1.jpg", description:"Elegant chronograph watch with black leather strap and precision movement.", rating:4.6, reviews:99, badge:"17% OFF", stock:15},
  {id:2, name:"Sveston Ultimate Sport", category:"Men", price:3200, oldPrice:4500, image:"../images/watch-2.jpg", description:"Sporty timepiece with water-resistant case and rotating bezel.", rating:4.8, reviews:124, badge:"22% OFF", stock:20},
  {id:3, name:"Sveston Vintage Heritage", category:"Men", price:5200, oldPrice:7000, image:"../images/watch-3.jpg", description:"Classic vintage-inspired watch with brown leather band.", rating:4.5, reviews:87, badge:"25% OFF", stock:10},
  {id:4, name:"Sveston Steel Aviator", category:"Men", price:3800, oldPrice:5200, image:"../images/watch-4.jpg", description:"Stainless steel aviator watch with date window and luminous hands.", rating:4.7, reviews:112, badge:"27% OFF", stock:18},
  {id:5, name:"Sveston Prestige Black", category:"Men", price:6200, oldPrice:8500, image:"../images/watch-5.jpg", description:"Premium black dial watch with sapphire crystal and bracelet.", rating:4.9, reviews:156, badge:"27% OFF", stock:8},
  {id:6, name:"Sveston Bold Executive", category:"Men", price:4800, oldPrice:6500, image:"../images/watch-6.jpg", description:"Professional executive watch with textured dial and metal strap.", rating:4.4, reviews:76, badge:"26% OFF", stock:12},
  {id:7, name:"Sveston Marine Teal", category:"Men", price:3900, oldPrice:5500, image:"../images/watch-7.jpg", description:"Water-resistant dive watch with teal dial and compass bezel.", rating:4.6, reviews:98, badge:"29% OFF", stock:14},
  {id:8, name:"Sveston Golden Hour", category:"Men", price:7200, oldPrice:9500, image:"../images/watch-8.jpg", description:"Luxurious gold-plated watch with leather strap and moonphase.", rating:4.8, reviews:143, badge:"24% OFF", stock:6},
  {id:9, name:"Sveston Urban Minimal", category:"Men", price:2800, oldPrice:3800, image:"../images/watch-9.jpg", description:"Minimalist design with clean dial and comfortable synthetic band.", rating:4.3, reviews:64, badge:"26% OFF", stock:22},
  {id:10, name:"Sveston Midnight Rider", category:"Men", price:5500, oldPrice:7200, image:"../images/watch-10.jpg", description:"Black dial with white markers and matching black leather strap.", rating:4.7, reviews:119, badge:"24% OFF", stock:11},
  // Women's Watches
  {id:11, name:"Sveston Rose Garden", category:"Women", price:3500, oldPrice:4800, image:"../images/watch-11.jpg", description:"Elegant rose gold watch with diamond markers and pink leather band.", rating:4.8, reviews:132, badge:"27% OFF", stock:16},
  {id:12, name:"Sveston Pearl Elegance", category:"Women", price:4200, oldPrice:5800, image:"../images/watch-12.jpg", description:"Pearl white dial with mother-of-pearl inlay and bracelet.", rating:4.9, reviews:157, badge:"28% OFF", stock:9},
  {id:13, name:"Sveston Sapphire Dream", category:"Women", price:5800, oldPrice:7800, image:"../images/watch-13.jpg", description:"Sapphire blue dial with crystal-set bezel and matching bracelet.", rating:4.6, reviews:105, badge:"26% OFF", stock:7},
  {id:14, name:"Sveston Moonlight Silver", category:"Women", price:3800, oldPrice:5200, image:"../images/watch-14.jpg", description:"Silver case with moonstone dial and adjustable mesh band.", rating:4.7, reviews:120, badge:"27% OFF", stock:13},
  {id:15, name:"Sveston Coral Sunset", category:"Women", price:3200, oldPrice:4500, image:"../images/watch-15.jpg", description:"Coral dial watch with gold accents and leather strap.", rating:4.5, reviews:89, badge:"29% OFF", stock:17},
  {id:16, name:"Sveston Lavender Charm", category:"Women", price:2900, oldPrice:4000, image:"../images/watch-16.jpg", description:"Lavender dial with delicate bezel and purple leather band.", rating:4.4, reviews:77, badge:"28% OFF", stock:19},
  {id:17, name:"Sveston Emerald Luxury", category:"Women", price:6500, oldPrice:8800, image:"../images/watch-17.jpg", description:"Emerald green dial with diamond bezel and gold bracelet.", rating:4.8, reviews:145, badge:"26% OFF", stock:5},
  {id:18, name:"Sveston Cherry Blossom", category:"Women", price:3100, oldPrice:4200, image:"../images/watch-18.jpg", description:"Soft pink dial with flower markers and white leather band.", rating:4.6, reviews:96, badge:"26% OFF", stock:18},
  {id:19, name:"Sveston Midnight Pearl", category:"Women", price:4500, oldPrice:6200, image:"../images/watch-19.jpg", description:"Black dial with pearl accents and stainless steel bracelet.", rating:4.7, reviews:128, badge:"27% OFF", stock:10},
  {id:20, name:"Sveston Golden Petite", category:"Women", price:4800, oldPrice:6500, image:"../images/watch-20.jpg", description:"Small elegant watch with gold case and diamond crown.", rating:4.9, reviews:162, badge:"26% OFF", stock:8},
  // Smart Watches
  {id:21, name:"Sveston Smart Pulse Pro", category:"Smart", price:8500, oldPrice:11000, image:"../images/watch-21.jpg", description:"Advanced fitness tracker with heart rate monitor and sleep tracking.", rating:4.7, reviews:134, badge:"23% OFF", stock:12},
  {id:22, name:"Sveston Connected Elite", category:"Smart", price:9200, oldPrice:12000, image:"../images/watch-22.jpg", description:"Smartwatch with AMOLED display, GPS, and 7-day battery.", rating:4.8, reviews:147, badge:"23% OFF", stock:9},
  {id:23, name:"Sveston Fitness Beast", category:"Smart", price:7800, oldPrice:10000, image:"../images/watch-23.jpg", description:"Sports smartwatch with 100+ exercise modes and water resistance.", rating:4.6, reviews:118, badge:"22% OFF", stock:14},
  {id:24, name:"Sveston Health Guard", category:"Smart", price:8200, oldPrice:10800, image:"../images/watch-24.jpg", description:"Health monitoring smartwatch with SpO2 and stress detection.", rating:4.7, reviews:139, badge:"24% OFF", stock:11},
  {id:25, name:"Sveston Urban Connect", category:"Smart", price:6500, oldPrice:8500, image:"../images/watch-25.jpg", description:"Lightweight smartwatch with notifications and music control.", rating:4.5, reviews:101, badge:"24% OFF", stock:16},
  {id:26, name:"Sveston Adventure X", category:"Smart", price:9800, oldPrice:13000, image:"../images/watch-26.jpg", description:"Rugged smartwatch with GPS, altimeter, and 14-day battery.", rating:4.8, reviews:152, badge:"25% OFF", stock:7},
  {id:27, name:"Sveston Classic Touch", category:"Smart", price:5800, oldPrice:7500, image:"../images/watch-27.jpg", description:"Hybrid smartwatch with traditional dial and digital touch screen.", rating:4.4, reviews:82, badge:"23% OFF", stock:13},
  {id:28, name:"Sveston Fashion Smart", category:"Smart", price:6800, oldPrice:8800, image:"../images/watch-28.jpg", description:"Stylish smartwatch with customizable watch faces and themes.", rating:4.6, reviews:109, badge:"23% OFF", stock:15},
  {id:29, name:"Sveston Pro Athlete", category:"Smart", price:10500, oldPrice:13500, image:"../images/watch-29.jpg", description:"Professional sports watch with VO2 max calculation and training plans.", rating:4.9, reviews:168, badge:"22% OFF", stock:6},
  {id:30, name:"Sveston Everyday Companion", category:"Smart", price:5200, oldPrice:6800, image:"../images/watch-30.jpg", description:"Budget-friendly smartwatch with essential fitness and health features.", rating:4.3, reviews:71, badge:"24% OFF", stock:20},
  // More Men's Watches
  {id:31, name:"Sveston Titanium Force", category:"Men", price:7500, oldPrice:10000, image:"../images/watch-31.jpg", description:"Lightweight titanium case with precision Japanese movement.", rating:4.8, reviews:141, badge:"25% OFF", stock:8},
  {id:32, name:"Sveston Canvas Adventure", category:"Men", price:2600, oldPrice:3500, image:"../images/watch-32.jpg", description:"Casual watch with canvas band and water-resistant case.", rating:4.2, reviews:58, badge:"26% OFF", stock:25},
  {id:33, name:"Sveston Sunset Gold", category:"Men", price:6800, oldPrice:9000, image:"../images/watch-33.jpg", description:"Warm gold tone with champagne dial and leather strap.", rating:4.7, reviews:125, badge:"24% OFF", stock:9},
  {id:34, name:"Sveston Dual Time Zone", category:"Men", price:5500, oldPrice:7200, image:"../images/watch-34.jpg", description:"GMT watch with dual time zone display and rotating bezel.", rating:4.6, reviews:103, badge:"24% OFF", stock:12},
  {id:35, name:"Sveston Heritage Classic", category:"Men", price:4200, oldPrice:5800, image:"../images/watch-35.jpg", description:"Timeless design inspired by vintage models with modern movement.", rating:4.5, reviews:92, badge:"28% OFF", stock:14},
  {id:36, name:"Sveston Blue Lagoon", category:"Men", price:4100, oldPrice:5500, image:"../images/watch-36.jpg", description:"Deep blue dial with white accents and metal bracelet.", rating:4.4, reviews:79, badge:"25% OFF", stock:16},
  {id:37, name:"Sveston Carbon Fiber", category:"Men", price:8200, oldPrice:11000, image:"../images/watch-37.jpg", description:"Ultra-modern carbon fiber case with digital-analog hybrid display.", rating:4.8, reviews:148, badge:"25% OFF", stock:7},
  {id:38, name:"Sveston Gentleman's Pride", category:"Men", price:5900, oldPrice:7800, image:"../images/watch-38.jpg", description:"Formal dress watch with white dial and crocodile leather strap.", rating:4.7, reviews:130, badge:"24% OFF", stock:10},
  {id:39, name:"Sveston Storm Black", category:"Men", price:3500, oldPrice:4800, image:"../images/watch-39.jpg", description:"Military-style watch with storm gray dial and rubber band.", rating:4.5, reviews:85, badge:"27% OFF", stock:19},
  {id:40, name:"Sveston Compass Navigator", category:"Men", price:4700, oldPrice:6300, image:"../images/watch-40.jpg", description:"Adventure watch with integrated compass and expedition bezel.", rating:4.6, reviews:107, badge:"25% OFF", stock:13},
  // More Women's Watches
  {id:41, name:"Sveston Diamond Sparkle", category:"Women", price:7200, oldPrice:9500, image:"../images/watch-41.jpg", description:"Luxury watch with diamond bezel and crystal dial.", rating:4.9, reviews:164, badge:"24% OFF", stock:5},
  {id:42, name:"Sveston Velvet Night", category:"Women", price:4400, oldPrice:5900, image:"../images/watch-42.jpg", description:"Deep purple dial with velvet texture and gold accents.", rating:4.6, reviews:110, badge:"25% OFF", stock:11},
  {id:43, name:"Sveston Petite Gold", category:"Women", price:5500, oldPrice:7200, image:"../images/watch-43.jpg", description:"Small elegant gold watch with mother-of-pearl dial.", rating:4.8, reviews:137, badge:"24% OFF", stock:8},
  {id:44, name:"Sveston Turquoise Bliss", category:"Women", price:3600, oldPrice:4900, image:"../images/watch-44.jpg", description:"Vibrant turquoise dial with silver case and leather band.", rating:4.5, reviews:93, badge:"27% OFF", stock:15},
  {id:45, name:"Sveston Bronze Beauty", category:"Women", price:4100, oldPrice:5600, image:"../images/watch-45.jpg", description:"Bronze-toned case with caramel dial and mesh strap.", rating:4.6, reviews:102, badge:"27% OFF", stock:12},
  {id:46, name:"Sveston Crystal Cascade", category:"Women", price:6800, oldPrice:9000, image:"../images/watch-46.jpg", description:"Crystal-set bezel and bracelet with silver dial.", rating:4.8, reviews:151, badge:"24% OFF", stock:6},
  {id:47, name:"Sveston Mint Fresh", category:"Women", price:2800, oldPrice:3800, image:"../images/watch-47.jpg", description:"Fresh mint green dial with gold hands and leather strap.", rating:4.4, reviews:74, badge:"26% OFF", stock:20},
  {id:48, name:"Sveston Ruby Red", category:"Women", price:3900, oldPrice:5200, image:"../images/watch-48.jpg", description:"Deep ruby red dial with gold case and luxury bracelet.", rating:4.7, reviews:123, badge:"25% OFF", stock:14},
  {id:49, name:"Sveston Romantic Pink", category:"Women", price:3300, oldPrice:4500, image:"../images/watch-49.jpg", description:"Soft romantic pink with pearl accents and silk strap.", rating:4.5, reviews:88, badge:"27% OFF", stock:17},
  {id:50, name:"Sveston Timeless Beauty", category:"Women", price:5200, oldPrice:7000, image:"../images/watch-50.jpg", description:"Classic elegant watch suitable for any occasion.", rating:4.6, reviews:114, badge:"26% OFF", stock:9},
  // Additional Smart Watches
  {id:51, name:"Sveston Vision Max", category:"Smart", price:10200, oldPrice:13500, image:"../images/watch-51.jpg", description:"Large AMOLED display with premium build quality.", rating:4.8, reviews:155, badge:"24% OFF", stock:6},
  {id:52, name:"Sveston Mini Tracker", category:"Smart", price:4500, oldPrice:6000, image:"../images/watch-52.jpg", description:"Compact fitness tracker with basic health monitoring.", rating:4.3, reviews:67, badge:"25% OFF", stock:21}
];
