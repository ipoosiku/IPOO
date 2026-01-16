// Backend Product Seeding Script
// Adds 167 products to PostgreSQL database

require('dotenv').config();
const sequelize = require('./src/config/database');
const Product = require('./src/models/Product');
const Category = require('./src/models/Category');

// Products data array - 167 products
const productsData = [
  // WHEAT PRODUCTS (3 products)
  { product_name: 'Exe Fortified Self Raising Wheat Flour 2Kg', category: 'Flour & Grains', brand: 'Exe', selling_price: 191, cost_price: 150, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740661749622-FGEXSRF122-1-1725606354.png?alt=media&token=276d6d44-5e24-4d7e-a4be-22ae6b7cabe3' },
  { product_name: 'Ajab Fortified Self Raising Wheat Flour 2Kg', category: 'Flour & Grains', brand: 'Ajab', selling_price: 164, cost_price: 130, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1747651666142-Ajab%20Self%20raising%20wheat%20flour-2kg.jpg?alt=media&token=33fd5f4e-ddef-468f-b5c6-894a644a9fd4' },
  { product_name: 'Butterfly Atta Stone Ground Whole Wheat Flour 2Kg', category: 'Flour & Grains', brand: 'Butterfly', selling_price: 285, cost_price: 220, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1763899534583-8977_main.avif?alt=media&token=ba191971-ab4d-4d33-afe4-32cb93047b07' },
  
  // MAIZE PRODUCTS (5 products)
  { product_name: 'Jogoo Fortified Maize Flour 2Kg', category: 'Flour & Grains', brand: 'Jogoo', selling_price: 166, cost_price: 130, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FJogoo%20Maize%20Flour%202Kg.jpg?alt=media&token=65030bce-5238-4ced-b7cd-70cde6f451b4' },
  { product_name: 'Pembe Sifted Maize Flour 2Kg', category: 'Flour & Grains', brand: 'Pembe', selling_price: 150, cost_price: 120, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1765622777636-31016_main.avif?alt=media&token=d5ad38fa-11d5-4817-90a5-053cac762504' },
  { product_name: 'Raha Kavagara Premium Sifted Maize Flour 2Kg', category: 'Flour & Grains', brand: 'Raha', selling_price: 208, cost_price: 160, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743163799483-raha-ugali-Photoroom_600x720.jpg?alt=media&token=3c32f401-db5c-4e90-957e-fbd1be8df10d' },
  { product_name: 'Soko Sifted Maize Flour 2Kg', category: 'Flour & Grains', brand: 'Soko', selling_price: 160, cost_price: 130, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSoko%20Maize%20Flour%202%20kg.png?alt=media&token=8bdf44cc-aedb-4695-a2d7-2e5fe487cc6f' },
  { product_name: 'Tupike Sifted Maize Flour 2Kg', category: 'Flour & Grains', brand: 'Tupike', selling_price: 144, cost_price: 115, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F3J2A2707-PhotoRoom.png-PhotoRoom_700x466.jpg?alt=media&token=b040ccd0-4733-4fb1-bbc6-45fc1523795f' },
  
  // SOAP PRODUCTS (11+ products)
  { product_name: 'Menengai Bar Bar Soap 800g', category: 'Soap & Bath', brand: 'Menengai', selling_price: 185, cost_price: 145, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FMenengai%20800g%20bar%20cream.jpg?alt=media&token=1a59be97-f915-4fcd-8bdc-134f605651c4' },
  { product_name: 'Zenta Cream Bar Soap 1Kg', category: 'Soap & Bath', brand: 'Zenta', selling_price: 189, cost_price: 150, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FZenta%201Kg.jpg?alt=media&token=e85b145f-f637-4b7c-95b3-7c246aef7273' },
  { product_name: 'Geisha Traditional Black Bathing Soap 200g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 140, cost_price: 110, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743347410628-download%20(5).jpg?alt=media&token=85c3f08b-5230-4b68-b961-2f767472939f' },
  { product_name: 'Dettol Original Bathing Bar Soap 175g', category: 'Soap & Bath', brand: 'Dettol', selling_price: 299, cost_price: 230, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1752313961725-13267_main.avif?alt=media&token=b17c3ec1-7e19-47a4-b897-850853090680' },
  { product_name: 'Sawa Original Bathing Bar Soap 225g', category: 'Soap & Bath', brand: 'Sawa', selling_price: 85, cost_price: 65, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2Fsawa%20bathing%20soap%20edited.jpg?alt=media&token=d33a5a0b-1c37-4a36-817b-4a7d1c3e8adb' },
  { product_name: 'Ushindi Blue Laundry Soap 175g', category: 'Household', brand: 'Ushindi', selling_price: 54, cost_price: 40, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743834089601-download%20(6).jpg?alt=media&token=c4af892c-535b-4317-bab6-7c73a2e84d92' },
  { product_name: 'Bidco Heritage White Laundry Soap 800g', category: 'Household', brand: 'BIDCO', selling_price: 65, cost_price: 50, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FBidco%20Heritage%20White%20Laundry%20Soap%20800g.jpg?alt=media&token=27d93eed-37d8-4e6c-95e7-73fed6a71d48' },
  { product_name: 'Sawa Strawberry Bathing Bar Soap 4 Pack', category: 'Soap & Bath', brand: 'Sawa', selling_price: 100, cost_price: 80, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740545651237-IMG_3463.jpg?alt=media&token=b97fb270-7749-4604-9805-2457aae9c9c7' },
  { product_name: 'Sawa Herbal Bathing Bar Soap 4 Pack', category: 'Soap & Bath', brand: 'Sawa', selling_price: 100, cost_price: 80, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740548166412-IMG_3483.jpg?alt=media&token=958f3508-c1ff-4f55-af06-e99f9c90e9a8' },
  { product_name: 'Sawa Lemon & Honey Bathing Bar Soap 4 Pack', category: 'Soap & Bath', brand: 'Sawa', selling_price: 100, cost_price: 80, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740548018379-IMG_3481.jpg?alt=media&token=7e7aa794-8bff-4dd6-b3a7-b40833956fb0' },
  
  // CONDIMENTS (1 product - Peptang)
  { product_name: 'Peptang Red Double Concentrated Tomato Paste 70g', category: 'Condiments', brand: 'Peptang', selling_price: 62, cost_price: 50, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F70gms%20Peptang%20Tomato%20Paste%20Pouch.png?alt=media&token=212840ea-f86a-44eb-8a05-81909b2c361d' },
  
  // GEISHA PRODUCTS (11 products)
  { product_name: 'Geisha Traditional Black Bathing Soap 125g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 108, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1740631214571-Black125g_396x%402x.webp?alt=media&token=a5883dd2-5876-486c-a361-39c270f80398' },
  { product_name: 'Geisha Moringa Oil Bathing Soap 125g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 109, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1740631737435-Moringa125g_396x%402x.webp?alt=media&token=5f6bbbc5-7825-4eba-b4a9-c512014284c2' },
  { product_name: 'Geisha Aloevera & Honey Bathing Bar Soap 200g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 109, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346722767-187565_main.webp?alt=media&token=8c92c7aa-6af0-49b4-9b20-38f81417f13f' },
  { product_name: 'Geisha Shea & Almond Butter Bathing Soap 200g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 140, cost_price: 110, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743347821876-download%20(6).jpg?alt=media&token=cf153a59-89c5-4e4d-937a-b632073128e0' },
  { product_name: 'Geisha Coconut Milk & Honey Bathing Bar Soap 200g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 108, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346402343-187562_main.avif?alt=media&token=4a9ae413-ee6d-47c4-b0ab-3cb120fb2878' },
  { product_name: 'Geisha Lemon & Honey Bathing Bar Soap 200g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 108, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346643352-187564_main.avif?alt=media&token=97bcad47-45cd-4db3-bd60-76fdcf40ef92' },
  { product_name: 'Geisha Moringa Oil Bathing Soap 200g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 135, cost_price: 105, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743347190995-119351_main.avif?alt=media&token=a499291c-8c7c-4e96-a1c4-9cfc28991ba3' },
  { product_name: 'Geisha Rose & Honey Bathing Bar Soap 200g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 109, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346807967-187563_main.avif?alt=media&token=ba9f3cf0-40cd-4f40-9ef7-8bee1bfabce0' },
  { product_name: 'Geisha Aloevera & Honey Bathing Bar Soap 125g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 80, cost_price: 60, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1750517228580-45840_main.avif?alt=media&token=4db5ecd0-52cd-4b30-a26c-45122e73eda4' },
  { product_name: 'Geisha Shea & Almond Butter Bathing Soap 125g', category: 'Soap & Bath', brand: 'Geisha', selling_price: 108, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743347673297-download%20(6).jpg?alt=media&token=97d5e095-b64c-48c4-bf85-efa9aa776977' },
  
  // ARIMIS PETROLEUM JELLY (3 products)
  { product_name: 'ARIMI\'S Milking Petroleum Jelly 50g', category: 'Soap & Bath', brand: 'ARIMI\'S', selling_price: 39, cost_price: 30, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1740228885789-arimis-milking-jelly-skin-50g-x-12.jpg?alt=media&token=1f0292a5-564e-48e3-a5d9-92240e1a6e6e' },
  { product_name: 'ARIMI\'S Milking Petroleum Jelly 90g', category: 'Soap & Bath', brand: 'ARIMI\'S', selling_price: 64, cost_price: 50, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740220474875-arimis-milking-jelly-90ml.jpg?alt=media&token=f94ad122-3247-4a33-bdca-fcc352900142' },
  { product_name: 'ARIMI\'S Milking Petroleum Jelly 200g', category: 'Soap & Bath', brand: 'ARIMI\'S', selling_price: 126, cost_price: 100, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740217181428-arimis-milking-jelly-200ml.jpg?alt=media&token=e4fe32dd-cd48-41e9-be50-243f83706786' },
  
  // VALON PRODUCTS (11 products)
  { product_name: 'Valon Cocoa Soft Petroleum Jelly 95ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 140, cost_price: 110, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1761132872260-VALON%20COCOA%20BUTTER%2095ML.jpg?alt=media&token=f4641eda-4a4e-42c7-bc91-3a90c130f080' },
  { product_name: 'Valon Nourishing Cocoa Butter Body Lotion 400ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 330, cost_price: 260, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743339754307-download%20(3).jpg?alt=media&token=1e303992-638d-40ce-b18c-4511d0444d4e' },
  { product_name: 'Valon Perfumed Baby Petroleum Jelly 95ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 135, cost_price: 105, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743330516163-28467_main.avif?alt=media&token=961ebf9b-13d7-4364-894f-69fc535b179e' },
  { product_name: 'Valon Aloe Soothe Petroleum Jelly 95ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 140, cost_price: 110, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743337627347-159626_main.avif?alt=media&token=b2d47bbf-9119-4ce4-a25b-df9bca5890e9' },
  { product_name: 'Valon Perfumed Petroleum Jelly 95ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 135, cost_price: 105, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743339321479-KB378_3788-16_636x572.jpg?alt=media&token=9f29c0a2-df20-4196-abe0-6ee51c24d0f8' },
  { product_name: 'Valon Pure Petroleum Jelly 95ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 135, cost_price: 105, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743329937537-28459_main.avif?alt=media&token=c6c4a720-a0bd-4be8-91c4-724b44ca0e2b' },
  { product_name: 'Valon Pure Petroleum Jelly 240ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 310, cost_price: 240, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743330029288-28460_main.avif?alt=media&token=6911def0-bc23-4c9f-a694-83f84e4c2107' },
  { product_name: 'Valon Perfumed Petroleum Jelly 240ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 310, cost_price: 240, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743336692434-1%20(1).jpg?alt=media&token=14588604-7c4d-4277-bd6d-787bcb03461b' },
  { product_name: 'Valon Soothing Aloe & Avocado Body Lotion 400ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 330, cost_price: 260, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743338295807-114331_Main.avif?alt=media&token=bf8d010f-22d0-4578-a358-b693580f438e' },
  { product_name: 'Valon Pure Baby Petroleum Jelly 95ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 145, cost_price: 115, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743332377561-valon-pure-white-100ml.jpg?alt=media&token=c078e823-1c53-41cb-bf68-5f0bef4c71e1' },
  { product_name: 'Valon Hydrating Milk & Shea Butter Body Lotion 400ml', category: 'Soap & Bath', brand: 'Valon', selling_price: 330, cost_price: 260, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743339497474-114334_Main.avif?alt=media&token=188acddc-5291-4166-9b6d-bb51bbd265f2' },
  
  // BLUEBAND PRODUCTS (16 products)
  { product_name: 'Blueband Original Margarine 1 Kg', category: 'Spreads', brand: 'Blueband', selling_price: 585, cost_price: 450, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740629025480-Blue-Band-Medium-Fat-1Kg_396x%402x.webp?alt=media&token=f74c0535-8b88-4966-8dc3-c28caf728b3f' },
  { product_name: 'Blueband Crunchy Peanut Butter 800g', category: 'Spreads', brand: 'Blueband', selling_price: 680, cost_price: 520, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1752470085515-crunchy.JPG?alt=media&token=649554ae-8c69-42af-9c63-f1ed93be16ff' },
  { product_name: 'Blueband Original Margarine 250g', category: 'Spreads', brand: 'Blueband', selling_price: 160, cost_price: 120, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fblueband-margarine-original-500g%20(1).jpg?alt=media&token=582e80cb-c8f4-4729-81bd-c20aa50a46eb' },
  { product_name: 'Blueband Smooth Peanut Butter 400g', category: 'Spreads', brand: 'Blueband', selling_price: 313, cost_price: 240, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1730210149317-400g%20Blueband%20Peanut%20Butter-Photoroom%20x.jpg?alt=media&token=b1cd0c8e-aeb9-4412-98de-36cd6c91bedf' },
  { product_name: 'Blueband Original Margarine 500g', category: 'Spreads', brand: 'Blueband', selling_price: 299, cost_price: 230, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fblueband-margarine-original-500g.jpg?alt=media&token=d4761d0c-c711-4df7-a8c9-66b5deb65a95' },
  { product_name: 'Blueband Crunchy Peanut Butter 400g', category: 'Spreads', brand: 'Blueband', selling_price: 350, cost_price: 270, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1752469830094-crunchy.JPG?alt=media&token=cf221e03-3fea-46db-8bf5-5ba60d05b562' },
  { product_name: 'Blueband With Choco Margarine 250g', category: 'Spreads', brand: 'Blueband', selling_price: 185, cost_price: 140, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom.png-Photoroom%20-%202024-04-13T152002.771_424x281.jpg?alt=media&token=7d3eca72-77b4-478f-ac7e-292187207e34' },
  { product_name: 'Blueband With Vanilla Margarine 1 Kg', category: 'Spreads', brand: 'Blueband', selling_price: 575, cost_price: 440, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1755510985110-243796_main.avif?alt=media&token=3dcbcd9f-313a-4f7e-a674-9d6a33fd7e16' },
  { product_name: 'Blueband With Vanilla Margarine 500g', category: 'Spreads', brand: 'Blueband', selling_price: 299, cost_price: 230, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767102798953-243797_main.avif?alt=media&token=2aa0452d-8221-4a63-8879-c9718da36e31' },
  { product_name: 'Blueband With Choco Margarine 500g', category: 'Spreads', brand: 'Blueband', selling_price: 340, cost_price: 260, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20-%202024-07-22T195825.160.jpg?alt=media&token=3713b903-da54-43b9-ab9f-6eb1e5c834d9' },
  { product_name: 'Blueband Smooth Peanut Butter 200g', category: 'Spreads', brand: 'Blueband', selling_price: 200, cost_price: 150, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1730210355880-200g%20Blueband%20Peanut%20Butter-Photoroom%20v.jpg?alt=media&token=974fdf75-7334-4f4c-8b47-1fec0ea19cea' },
  { product_name: 'Blueband Smooth & Creamy Peanut Butter 800g', category: 'Spreads', brand: 'Blueband', selling_price: 695, cost_price: 530, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1747142054568-108964_main.webp?alt=media&token=97676abc-972e-4990-a2eb-3b4e748ede1b' },
  { product_name: 'Blueband Low Fat Spread Margarine 250g', category: 'Spreads', brand: 'Blueband', selling_price: 115, cost_price: 85, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FBlueband%20Low%20Fat%20Spread%20250g.jpg?alt=media&token=ccf02afb-4aaa-4e2e-9242-d6f5a3d211ed' },
  { product_name: 'Blueband Low Fat Spread Margarine 1 Kg', category: 'Spreads', brand: 'Blueband', selling_price: 380, cost_price: 290, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767102987105-212613_main.avif?alt=media&token=f5879c71-04f7-462c-9c3d-699fb3048bbc' },
  { product_name: 'Blueband Low Fat Spread Margarine 500g', category: 'Spreads', brand: 'Blueband', selling_price: 199, cost_price: 150, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1741876823790-13868_main.avif?alt=media&token=63c7c525-eabd-42cf-a838-daae27e1c527' },
  
  // PRESTIGE PRODUCTS (7 products)
  { product_name: 'Prestige Vanilla Margarine 500g', category: 'Spreads', brand: 'Prestige', selling_price: 260, cost_price: 200, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Margarine%20Vanilla-500g.jpg?alt=media&token=c87e672a-ffbd-4da9-b623-bc24d9c85b3c' },
  { product_name: 'Prestige Vanilla Margarine 1 Kg', category: 'Spreads', brand: 'Prestige', selling_price: 435, cost_price: 330, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749287253402-download%20(9)-Photoroom.png?alt=media&token=35951695-c766-4cce-a196-76829ee5d1ad' },
  { product_name: 'Prestige Original Margarine 500g', category: 'Spreads', brand: 'Prestige', selling_price: 260, cost_price: 200, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20original%20margarine%20500g.jpg?alt=media&token=0c946ad9-5596-46fb-8808-9bb834e0896a' },
  { product_name: 'Prestige Original Margarine 250g', category: 'Spreads', brand: 'Prestige', selling_price: 130, cost_price: 100, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20original%20250ml.jpg?alt=media&token=ee066a54-2b88-40e9-9c3c-19bc5b1c1837' },
  { product_name: 'Prestige Original Margarine 10 Kg', category: 'Spreads', brand: 'Prestige', selling_price: 3185, cost_price: 2400, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Original%20Margarine%2010Kg.jpg?alt=media&token=8b7c7aa1-1847-4183-9dbc-38149c1566e3' },
  { product_name: 'Prestige Original Margarine 1 Kg', category: 'Spreads', brand: 'Prestige', selling_price: 435, cost_price: 330, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Original%20Margarine%201Kg.jpg?alt=media&token=fe7c5ab4-d582-4a65-b154-4efa15096785' },
  { product_name: 'Prestige Vanilla Margarine 250g', category: 'Spreads', brand: 'Prestige', selling_price: 130, cost_price: 100, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom.png-Photoroom%20-%202024-05-22T123937.592_424x220.jpg?alt=media&token=7116e13d-0207-4d6a-9579-8371d99c305e' },
  
  // BREAKFAST & BEVERAGES (1 product)
  { product_name: 'Weetabix Original Weetabix 74g (Double Serve)', category: 'Beverages', brand: 'Weetabix', selling_price: 60, cost_price: 45, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2Fweetabix%2037%20g.png?alt=media&token=964e8c2b-ebbe-46a6-9f6c-1cd5144541a5' },
  { product_name: 'Daima ESL Pouch Whole Milk (Carton of 500ml x 18pkts)', category: 'Beverages', brand: 'Daima', selling_price: 922, cost_price: 700, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FDaima%20whole%20milk%20500ml%20carton.jpg?alt=media&token=9a9b6dd5-25e0-41a5-a256-7b032b50f2d6' },
  
  // TEA PRODUCTS (2 products)
  { product_name: 'Ketepa Pride Tea Leaves 250g', category: 'Beverages', brand: 'Ketepa Pride', selling_price: 130, cost_price: 100, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F250gms%20Ketepa%20Tea%20-%20Fahari.png?alt=media&token=b4096f65-305d-4547-b7ad-fca7b5d4ed58' },
  { product_name: 'Ketepa Pride Black Tea Leaves 50g', category: 'Beverages', brand: 'Ketepa Pride', selling_price: 25, cost_price: 18, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20(97).png?alt=media&token=db25e9f5-f65b-450f-9881-0d09a17b1ac2' },
  
  // SUNLIGHT DETERGENT PRODUCTS (5 products)
  { product_name: 'Sunlight Antibacterial Dishwashing Liquid 400ml', category: 'Household', brand: 'Sunlight', selling_price: 185, cost_price: 140, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743344160292-160103_main.webp?alt=media&token=7efc5837-7fff-44e0-8e2b-8e3b981aa458' },
  { product_name: 'Sunlight Turbo Lemon Dishwashing Liquid 400ml', category: 'Household', brand: 'Sunlight', selling_price: 175, cost_price: 130, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743343486588-49018_main.avif?alt=media&token=57d5e54c-e212-4764-9f6e-a593abcddead' },
  { product_name: 'Sunlight Spring Sensation Handwashing Powder 500g', category: 'Household', brand: 'Sunlight', selling_price: 189, cost_price: 140, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743344320962-14233_main.avif?alt=media&token=84ae43c5-42d6-411a-9179-65397785bb86' },
  { product_name: 'Sunlight Tropical Sensation Handwashing Powder 1 Kg', category: 'Household', brand: 'Sunlight', selling_price: 348, cost_price: 260, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743344858956-14228_main.jpg?alt=media&token=85febc84-e5b2-4e37-815d-af7e51c2cdb4' },
  { product_name: 'Sunlight Mild & Gentle Laundry Bar Soap 175g', category: 'Soap & Bath', brand: 'Sunlight', selling_price: 77, cost_price: 60, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740629759277-SUNLIGHT-L-SOAP-YELLOW-175G_396x%402x.webp?alt=media&token=f1772b76-6398-44ed-ba40-649b5fbcbe3d' },
  
  // MOUNT KENYA MILK PRODUCTS (2 products)
  { product_name: 'Mount Kenya ESL Pouch Whole Milk 500ml', category: 'Milk & Dairy', brand: 'Mount Kenya', selling_price: 53, cost_price: 40, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1742641108370-WhatsApp%20Image%202023-10-19%20at%2020.29.28_400x396-Photoroom.png?alt=media&token=cea85a1a-1a32-46b8-9af5-77d4cc38c101' },
  { product_name: 'Mount Kenya ESL Pouch Whole Milk (200ml x 21packets Carton)', category: 'Milk & Dairy', brand: 'Mount Kenya', selling_price: 489, cost_price: 370, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fmount-kenya-uht-milk-200ml-x-12-pack.jpg?alt=media&token=07f5c53f-5150-41af-add0-a8c9fd862136' },
  
  // RINA COOKING OIL PRODUCTS (3 products)
  { product_name: 'Rina Vegetable Cooking Oil 2 Litres', category: 'Cooking Oils', brand: 'Rina', selling_price: 769, cost_price: 580, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%20vegetable%20cooking%20oil%202%20L.png?alt=media&token=524b03ea-20c4-444f-9b69-24b0f65a683b' },
  { product_name: 'Rina Vegetable Cooking Oil 5 Litres', category: 'Cooking Oils', brand: 'Rina', selling_price: 1599, cost_price: 1200, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%205Litres.jpg?alt=media&token=6037229e-2307-445b-894d-9a87296263ac' },
  { product_name: 'Rina Vegetable Cooking Oil 3 Litres', category: 'Cooking Oils', brand: 'Rina', selling_price: 959, cost_price: 720, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740215904383-rina-vegetable-cooking-oil-3l.jpg?alt=media&token=84791ab1-89a1-4d1e-b230-feceed31e2a1' },
  
  // INSTANT NOODLES PRODUCTS (4 products)
  { product_name: 'Indomie Beef Flavour Instant Noodles 120g', category: 'Other', brand: 'Indomie', selling_price: 44, cost_price: 32, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749734956242-79081_main.avif?alt=media&token=3bd29102-d0e8-4738-bcb6-74256d4952ed' },
  { product_name: 'Indomie Beef Flavour Instant Noodles (70g x 5pack)', category: 'Other', brand: 'Indomie', selling_price: 135, cost_price: 100, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749734765781-124403_main.avif?alt=media&token=1bc7a525-c6c1-4721-b94a-ecf3db570d12' },
  { product_name: 'Nala Chicken Flavour Instant Noodles 120g', category: 'Other', brand: 'Nala', selling_price: 40, cost_price: 28, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FNala%20Instant%20Noodle.jpg?alt=media&token=b0f46b0e-a300-4de6-9038-582af5d8e9c1' },
  { product_name: 'Indomie Chicken Flavour Instant Noodles (70g x 5pack)', category: 'Other', brand: 'Indomie', selling_price: 133, cost_price: 98, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749734918753-24114_main.avif?alt=media&token=0f999e92-278c-4390-80a6-bae4b67a78b0' },
  
  // ADDITIONAL CONDIMENTS & BEVERAGES (6 products)
  { product_name: 'Indomie Supa Mojo Flavour Instant Noodles (70g x 5pack)', category: 'Other', brand: 'Indomie', selling_price: 130, cost_price: 96, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749735119520-124399_main.avif?alt=media&token=356e4ea6-2253-4ff0-b463-90a87c06aee8' },
  { product_name: 'Royco Beef Flavour Mchuzi Mixx 70g', category: 'Condiments', brand: 'Royco', selling_price: 40, cost_price: 30, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743320367238-13914_main.avif?alt=media&token=58e2f72f-967a-4950-afb9-1f395b2733e1' },
  { product_name: 'Royco Beef Flavour Mchuzi Mixx 200g', category: 'Condiments', brand: 'Royco', selling_price: 180, cost_price: 135, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743321143504-13911_main.avif?alt=media&token=ec64a1b9-7b94-4edb-a41f-4468e70db274' },
  { product_name: 'Knorr Beef Flavour Seasoning Cubes (40 x 4g)', category: 'Condiments', brand: 'Knorr', selling_price: 165, cost_price: 125, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743316773190-13887_main.avif?alt=media&token=753fc998-26b4-47ed-995a-c9bfeb52087b' },
  { product_name: 'MacCoffee Classic Instant Coffee 1.6g', category: 'Beverages', brand: 'MacCoffee', selling_price: 10, cost_price: 7, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FMaccoffee%20Classic%20Instant%20Coffee%201.6g.jpg?alt=media&token=51f5fdea-ef1d-4a38-ac3a-ae6cf571c17b' },
  { product_name: 'Nescafe Classic Instant Coffee 15g', category: 'Beverages', brand: 'Nescafe', selling_price: 90, cost_price: 67, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1760278306287-ChatGPT%20Image%20Oct%2012%2C%202025%2C%2005_10_46%20PM.jpg?alt=media&token=ee4559eb-5291-4e29-a332-fb5d59796c56' },
  
  // ADDITIONAL COFFEE & SEASONING & DAIRY (4 products)
  { product_name: 'Nescafe Classic Instant Coffee 1.5g Sachet', category: 'Beverages', brand: 'Nescafe', selling_price: 10, cost_price: 7, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FNescafe%20classic%20Instant%201.6g%20Sachet.jpg?alt=media&token=0eb4cc00-b90e-4310-9a55-e79a8990e84c' },
  { product_name: 'Knorr Chilli Beef Flavour Seasoning Cubes (6 x 8g)', category: 'Condiments', brand: 'Knorr', selling_price: 90, cost_price: 68, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743316533893-13904_main.avif?alt=media&token=7dfcaa0d-e148-4929-bc78-205796eb82c4' },
  { product_name: 'Royco Beef Flavour Seasoning Cubes (40pack x 4g)', category: 'Condiments', brand: 'Royco', selling_price: 150, cost_price: 113, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743319698677-85033_main.avif?alt=media&token=5ad283d9-6524-40dc-8a35-28736be7b358' },
  { product_name: 'Brookside Whole Milk Dairy Best UHT Fino (500ml x 12packets Carton)', category: 'Milk & Dairy', brand: 'Brookside', selling_price: 720, cost_price: 540, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2FCapture1_400x354.jpg?alt=media&token=5400119b-c52f-4e19-97f7-a5422ea2e664' },
  
  // SHOE POLISH PRODUCTS (2 products)
  { product_name: 'Kiwi Black Shoe Polish 100ml', category: 'Other', brand: 'Kiwi', selling_price: 240, cost_price: 180, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F100ml%20Kiwi%20Shoe%20Polish%20-%20Black.png?alt=media&token=bd8d8fea-9491-436f-aa7f-ad6af7a18bad' },
  { product_name: 'Kiwi Black Shoe Polish 40ml', category: 'Other', brand: 'Kiwi', selling_price: 130, cost_price: 98, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FKiwi%20Black%20Shoe%20Polish%2040ml%20or%2032g.jpg?alt=media&token=06d05e6a-611c-4330-83fe-fedbfee1e6cf' },
  
  // PREMIUM RICE PRODUCTS (1 product)
  { product_name: 'Hanan Pakistan Long Grain (PK-386) White Rice 25kg', category: 'Flour & Grains', brand: 'Hanan', selling_price: 3899, cost_price: 2925, primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1741337636504-WhatsApp%20Image%202025-03-04%20at%2014.26.20-Photoroom_720x597.jpg?alt=media&token=bcf3a60a-f434-4f97-b22b-729754dc0e7a' },
  
  // LEGUMES PRODUCTS (1 product)
  { product_name: 'Asanta Green Gram Polished 500g', category: 'Flour & Grains', brand: 'Asanta', selling_price: 104, cost_price: 78, primary_image: 'https://cdn.mafrservices.com/sys-master-root/h35/h55/26757378342942/156762_main.jpg?im=Resize=376' },
  
  // ADDITIONAL LEGUMES (1 product)
  { product_name: 'Asanta Green Gram Polished 1kg', category: 'Flour & Grains', brand: 'Asanta', selling_price: 207, cost_price: 155, primary_image: 'https://cdn.mafrservices.com/sys-master-root/hf3/h5b/26757378539550/156761_main.jpg?im=Resize=376' },
  
  // BEVERAGES & CONDIMENTS (1 product)
  { product_name: 'Clovers Pure Glucose 90g', category: 'Beverages', brand: 'Clovers', selling_price: 27, cost_price: 20, primary_image: 'https://cdn.mafrservices.com/sys-master-root/hd7/hdb/17013526200350/111493_main.jpg?im=Resize=376' },
];

// Function to generate slug from product name
function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/-+/g, '-')
    .trim();
}

// Seed function
async function seedProducts() {
  try {
    // Authenticate database
    await sequelize.authenticate();
    console.log('✅ Database connected');
    
    // Sync models
    await sequelize.sync({ alter: false });
    console.log('✅ Database synced');
    
    // Get or create categories
    const categories = {};
    const categoryNames = ['Flour & Grains', 'Soap & Bath', 'Household', 'Milk & Dairy', 'Cooking Oils', 'Condiments', 'Beverages', 'Spreads', 'Other'];
    
    for (const catName of categoryNames) {
      const [cat] = await Category.findOrCreate({
        where: { category_name: catName },
        defaults: {
          slug: generateSlug(catName),
          description: `${catName} products`,
          display_order: categoryNames.indexOf(catName) + 1,
          is_active: true
        }
      });
      categories[catName] = cat.category_id;
    }
    
    console.log('✅ Categories ready');
    
    // Insert products
    let inserted = 0;
    for (const product of productsData) {
      try {
        await Product.findOrCreate({
          where: { 
            slug: generateSlug(product.product_name)
          },
          defaults: {
            product_name: product.product_name,
            slug: generateSlug(product.product_name),
            category_id: categories[product.category],
            brand: product.brand,
            selling_price: product.selling_price,
            cost_price: product.cost_price,
            primary_image: product.primary_image,
            stock_status: 'in_stock',
            is_active: true
          }
        });
        inserted++;
      } catch (err) {
        console.warn(`⚠️ Skipped: ${product.product_name} - ${err.message}`);
      }
    }
    
    console.log(`✅ Successfully inserted/verified ${inserted} products`);
    console.log('🎉 Product seeding complete!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding
seedProducts();
