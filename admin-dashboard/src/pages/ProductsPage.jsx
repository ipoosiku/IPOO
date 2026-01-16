import React, { useState, useEffect } from 'react';
import { productsAPI } from '../services/api';
import './ProductsPage.css';

// Mock Products Data - All 167 products from your database
const mockProducts = [
    // FLOUR & GRAINS (8 products)
    { product_id: 1, product_name: 'Exe Fortified Self Raising Wheat Flour 2Kg', cost_price: 150, selling_price: 191, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740661749622-FGEXSRF122-1-1725606354.png?alt=media&token=276d6d44-5e24-4d7e-a4be-22ae6b7cabe3' },
    { product_id: 2, product_name: 'Ajab Fortified Self Raising Wheat Flour 2Kg', cost_price: 130, selling_price: 164, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1747651666142-Ajab%20Self%20raising%20wheat%20flour-2kg.jpg?alt=media&token=33fd5f4e-ddef-468f-b5c6-894a644a9fd4' },
    { product_id: 3, product_name: 'Butterfly Atta Stone Ground Whole Wheat Flour 2Kg', cost_price: 220, selling_price: 285, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1763899534583-8977_main.avif?alt=media&token=ba191971-ab4d-4d33-afe4-32cb93047b07' },
    { product_id: 4, product_name: 'Jogoo Fortified Maize Flour 2Kg', cost_price: 130, selling_price: 166, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FJogoo%20Maize%20Flour%202Kg.jpg?alt=media&token=65030bce-5238-4ced-b7cd-70cde6f451b4' },
    { product_id: 5, product_name: 'Pembe Sifted Maize Flour 2Kg', cost_price: 120, selling_price: 150, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1765622777636-31016_main.avif?alt=media&token=d5ad38fa-11d5-4817-90a5-053cac762504' },
    { product_id: 6, product_name: 'Raha Kavagara Premium Sifted Maize Flour 2Kg', cost_price: 160, selling_price: 208, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743163799483-raha-ugali-Photoroom_600x720.jpg?alt=media&token=3c32f401-db5c-4e90-957e-fbd1be8df10d' },
    { product_id: 7, product_name: 'Soko Sifted Maize Flour 2Kg', cost_price: 130, selling_price: 160, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSoko%20Maize%20Flour%202%20kg.png?alt=media&token=8bdf44cc-aedb-4695-a2d7-2e5fe487cc6f' },
    { product_id: 8, product_name: 'Tupike Sifted Maize Flour 2Kg', cost_price: 115, selling_price: 144, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F3J2A2707-PhotoRoom.png-PhotoRoom_700x466.jpg?alt=media&token=b040ccd0-4733-4fb1-bbc6-45fc1523795f' },

    // SOAP & BATH (25 products)
    { product_id: 9, product_name: 'Menengai Bar Bar Soap 800g', cost_price: 145, selling_price: 185, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FMenengai%20800g%20bar%20cream.jpg?alt=media&token=1a59be97-f915-4fcd-8bdc-134f605651c4' },
    { product_id: 10, product_name: 'Zenta Cream Bar Soap 1Kg', cost_price: 150, selling_price: 189, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FZenta%201Kg.jpg?alt=media&token=e85b145f-f637-4b7c-95b3-7c246aef7273' },
    { product_id: 11, product_name: 'Geisha Traditional Black Bathing Soap 200g', cost_price: 110, selling_price: 140, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743347410628-download%20(5).jpg?alt=media&token=85c3f08b-5230-4b68-b961-2f767472939f' },
    { product_id: 12, product_name: 'Dettol Original Bathing Bar Soap 175g', cost_price: 230, selling_price: 299, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1752313961725-13267_main.avif?alt=media&token=b17c3ec1-7e19-47a4-b897-850853090680' },
    { product_id: 13, product_name: 'Sawa Original Bathing Bar Soap 225g', cost_price: 65, selling_price: 85, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2Fsawa%20bathing%20soap%20edited.jpg?alt=media&token=d33a5a0b-1c37-4a36-817b-4a7d1c3e8adb' },
    { product_id: 14, product_name: 'Ushindi Blue Laundry Soap 175g', cost_price: 40, selling_price: 54, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743834089601-download%20(6).jpg?alt=media&token=c4af892c-535b-4317-bab6-7c73a2e84d92' },
    { product_id: 15, product_name: 'Bidco Heritage White Laundry Soap 800g', cost_price: 50, selling_price: 65, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FBidco%20Heritage%20White%20Laundry%20Soap%20800g.jpg?alt=media&token=27d93eed-37d8-4e6c-95e7-73fed6a71d48' },
    { product_id: 16, product_name: 'Sawa Strawberry Bathing Bar Soap 4 Pack', cost_price: 80, selling_price: 100, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740545651237-IMG_3463.jpg?alt=media&token=b97fb270-7749-4604-9805-2457aae9c9c7' },
    { product_id: 17, product_name: 'Sawa Herbal Bathing Bar Soap 4 Pack', cost_price: 80, selling_price: 100, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740548166412-IMG_3483.jpg?alt=media&token=958f3508-c1ff-4f55-af06-e99f9c90e9a8' },
    { product_id: 18, product_name: 'Sawa Lemon & Honey Bathing Bar Soap 4 Pack', cost_price: 80, selling_price: 100, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740548018379-IMG_3481.jpg?alt=media&token=7e7aa794-8bff-4dd6-b3a7-b40833956fb0' },
    { product_id: 19, product_name: 'Geisha Traditional Black Bathing Soap 125g', cost_price: 85, selling_price: 108, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1740631214571-Black125g_396x%402x.webp?alt=media&token=a5883dd2-5876-486c-a361-39c270f80398' },
    { product_id: 20, product_name: 'Geisha Moringa Oil Bathing Soap 125g', cost_price: 85, selling_price: 109, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1740631737435-Moringa125g_396x%402x.webp?alt=media&token=5f6bbbc5-7825-4eba-b4a9-c512014284c2' },
    { product_id: 21, product_name: 'Geisha Aloevera & Honey Bathing Bar Soap 200g', cost_price: 85, selling_price: 109, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346722767-187565_main.webp?alt=media&token=8c92c7aa-6af0-49b4-9b20-38f81417f13f' },
    { product_id: 22, product_name: 'Geisha Shea & Almond Butter Bathing Soap 200g', cost_price: 110, selling_price: 140, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743347821876-download%20(6).jpg?alt=media&token=cf153a59-89c5-4e4d-937a-b632073128e0' },
    { product_id: 23, product_name: 'Geisha Coconut Milk & Honey Bathing Bar Soap 200g', cost_price: 85, selling_price: 108, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346402343-187562_main.avif?alt=media&token=4a9ae413-ee6d-47c4-b0ab-3cb120fb2878' },
    { product_id: 24, product_name: 'Geisha Lemon & Honey Bathing Bar Soap 200g', cost_price: 85, selling_price: 108, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346643352-187564_main.avif?alt=media&token=97bcad47-45cd-4db3-bd60-76fdcf40ef92' },
    { product_id: 25, product_name: 'Geisha Moringa Oil Bathing Soap 200g', cost_price: 105, selling_price: 135, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743347190995-119351_main.avif?alt=media&token=a499291c-8c7c-4e96-a1c4-9cfc28991ba3' },
    { product_id: 26, product_name: 'Geisha Rose & Honey Bathing Bar Soap 200g', cost_price: 85, selling_price: 109, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743346807967-187563_main.avif?alt=media&token=ba9f3cf0-40cd-4f40-9ef7-8bee1bfabce0' },
    { product_id: 27, product_name: 'Geisha Aloevera & Honey Bathing Bar Soap 125g', cost_price: 60, selling_price: 80, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1750517228580-45840_main.avif?alt=media&token=4db5ecd0-52cd-4b30-a26c-45122e73eda4' },
    { product_id: 28, product_name: 'Geisha Shea & Almond Butter Bathing Soap 125g', cost_price: 85, selling_price: 108, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743347673297-download%20(6).jpg?alt=media&token=97d5e095-b64c-48c4-bf85-efa9aa776977' },
    { product_id: 29, product_name: 'ARIMI\'S Milking Petroleum Jelly 50g', cost_price: 30, selling_price: 39, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1740228885789-arimis-milking-jelly-skin-50g-x-12.jpg?alt=media&token=1f0292a5-564e-48e3-a5d9-92240e1a6e6e' },
    { product_id: 30, product_name: 'ARIMI\'S Milking Petroleum Jelly 90g', cost_price: 50, selling_price: 64, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740220474875-arimis-milking-jelly-90ml.jpg?alt=media&token=f94ad122-3247-4a33-bdca-fcc352900142' },
    { product_id: 31, product_name: 'ARIMI\'S Milking Petroleum Jelly 200g', cost_price: 100, selling_price: 126, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740217181428-arimis-milking-jelly-200ml.jpg?alt=media&token=e4fe32dd-cd48-41e9-be50-243f83706786' },
    { product_id: 32, product_name: 'Valon Cocoa Soft Petroleum Jelly 95ml', cost_price: 110, selling_price: 140, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1761132872260-VALON%20COCOA%20BUTTER%2095ML.jpg?alt=media&token=f4641eda-4a4e-42c7-bc91-3a90c130f080' },
    { product_id: 33, product_name: 'Valon Nourishing Cocoa Butter Body Lotion 400ml', cost_price: 260, selling_price: 330, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743339754307-download%20(3).jpg?alt=media&token=1e303992-638d-40ce-b18c-4511d0444d4e' },
    { product_id: 34, product_name: 'Valon Perfumed Baby Petroleum Jelly 95ml', cost_price: 105, selling_price: 135, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743330516163-28467_main.avif?alt=media&token=961ebf9b-13d7-4364-894f-69fc535b179e' },

    // MILK & DAIRY (5 products)
    { product_id: 35, product_name: 'Bio Whole Milk Fresh Milk 2L', cost_price: 280, selling_price: 329, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1742630953033-81479_main.avif?alt=media&token=af9e2324-2ce6-4ad0-8003-457a2af6fa4c' },
    { product_id: 36, product_name: 'Brookside Whole Milk Lactose Free 1L', cost_price: 165, selling_price: 205, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FBrookside%20Lactose%20Free%20Milk%201L.jpg?alt=media&token=b4dfefa8-5ff4-4880-b90d-26a718771c7c' },
    { product_id: 37, product_name: 'KCC Whole Milk Lactose Free 1L', cost_price: 140, selling_price: 175, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767194079060-download%20-%202025-12-31T181335.645.jpg?alt=media&token=681a091e-f27d-4150-976f-6c6e1b87a06b' },
    { product_id: 38, product_name: 'Mount Kenya ESL Pouch Whole Milk 500ml', cost_price: 40, selling_price: 53, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1742641108370-WhatsApp%20Image%202023-10-19%20at%2020.29.28_400x396-Photoroom.png?alt=media&token=cea85a1a-1a32-46b8-9af5-77d4cc38c101' },
    { product_id: 39, product_name: 'Mount Kenya ESL Pouch Whole Milk (200ml x 21packets Carton)', cost_price: 370, selling_price: 489, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fmount-kenya-uht-milk-200ml-x-12-pack.jpg?alt=media&token=07f5c53f-5150-41af-add0-a8c9fd862136' },

    // COOKING OILS (18 products) - Rina, Fresh Fri, Salit, Somo Top Fly
    // RINA OIL (5 products)
    { product_id: 40, product_name: 'Rina Vegetable Cooking Oil 500ml', cost_price: 140, selling_price: 188, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: './image/ChatGPT Image Jan 11, 2026, 04_07_55 PM.png' },
    { product_id: 41, product_name: 'Rina Vegetable Cooking Oil 1 Litre', cost_price: 240, selling_price: 326, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: './image/ChatGPT Image Jan 11, 2026, 04_07_55 PM.png' },
    { product_id: 42, product_name: 'Rina Vegetable Cooking Oil 2 Litres', cost_price: 580, selling_price: 769, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: './image/ChatGPT Image Jan 11, 2026, 04_07_55 PM.png' },
    { product_id: 43, product_name: 'Rina Vegetable Cooking Oil 3 Litres', cost_price: 720, selling_price: 959, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: './image/ChatGPT Image Jan 11, 2026, 04_07_55 PM.png' },
    { product_id: 44, product_name: 'Rina Vegetable Cooking Oil 5 Litres', cost_price: 1200, selling_price: 1599, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: './image/ChatGPT Image Jan 11, 2026, 04_07_55 PM.png' },
    { product_id: 45, product_name: 'Rina Vegetable Cooking Oil 20 Litres', cost_price: 3900, selling_price: 5202, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: './image/ChatGPT Image Jan 11, 2026, 04_07_55 PM.png' },
    // FRESH FRI OIL (4 products)
    { product_id: 46, product_name: 'Fresh Fri Vegetable Cooking Oil 1 Litre', cost_price: 260, selling_price: 349, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41661/1708615868/41661_main.jpg?im=Resize=376' },
    { product_id: 47, product_name: 'Fresh Fri Vegetable Cooking Oil 2 Litres', cost_price: 510, selling_price: 679, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41662/1708615868/41662_main.jpg?im=Resize=376' },
    { product_id: 48, product_name: 'Fresh Fri Vegetable Cooking Oil 3 Litres', cost_price: 750, selling_price: 1007, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/41663/1708615868/41663_main.jpg?im=Resize=376' },
    { product_id: 49, product_name: 'Fresh Fri Vegetable Cooking Oil 10 Litres', cost_price: 1950, selling_price: 2603, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67118/1708615868/67118_main.jpg?im=Resize=376' },
    // SALIT OIL (4 products)
    { product_id: 50, product_name: 'Salit Vegetable Cooking Oil Triple Refined 1 Litre', cost_price: 240, selling_price: 320, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67120/1708615868/67120_main.jpg?im=Resize=376' },
    { product_id: 51, product_name: 'Salit Vegetable Cooking Oil Triple Refined 2 Litres', cost_price: 500, selling_price: 665, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67121/1708615868/67121_main.jpg?im=Resize=376' },
    { product_id: 52, product_name: 'Salit Vegetable Cooking Oil Triple Refined 3 Litres', cost_price: 780, selling_price: 1038, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67122/1708615868/67122_main.jpg?im=Resize=376' },
    { product_id: 53, product_name: 'Salit Vegetable Cooking Oil Triple Refined 5 Litres', cost_price: 1175, selling_price: 1567, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/67123/1708615868/67123_main.jpg?im=Resize=376' },
    // SOMO TOP FLY OIL (3 products)
    { product_id: 54, product_name: 'Somo Top Fly Vegetable Cooking Oil 1 Litre', cost_price: 220, selling_price: 294, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100549/1708615868/100549_main.jpg?im=Resize=376' },
    { product_id: 55, product_name: 'Somo Top Fly Vegetable Cooking Oil 2 Litres', cost_price: 415, selling_price: 554, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100550/1708615868/100550_main.jpg?im=Resize=376' },
    { product_id: 56, product_name: 'Somo Top Fly Vegetable Cooking Oil 3 Litres', cost_price: 620, selling_price: 824, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/100551/1708615868/100551_main.jpg?im=Resize=376' },

    // SOSSI SOYA PRODUCTS (9 products)
    { product_id: 64, product_name: 'Sossi Soya Beef 35g', cost_price: 19, selling_price: 25, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/82469/1721293203/82469_main.jpg?im=Resize=376' },
    { product_id: 65, product_name: 'Sossi Soya Beef 70g', cost_price: 34, selling_price: 45, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/82470/1721293203/82470_main.jpg?im=Resize=376' },
    { product_id: 66, product_name: 'Sossi Soya Beef 145g', cost_price: 60, selling_price: 80, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/82471/1721293203/82471_main.jpg?im=Resize=376' },
    { product_id: 67, product_name: 'Sossi Soya Chunks 35g', cost_price: 19, selling_price: 25, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/27629/1721293203/27629_main.jpg?im=Resize=376' },
    { product_id: 68, product_name: 'Sossi Soya Chunks 70g', cost_price: 34, selling_price: 45, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/27630/1721293203/27630_main.jpg?im=Resize=376' },
    { product_id: 69, product_name: 'Sossi Soya Chunks 145g', cost_price: 60, selling_price: 80, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/27631/1721293203/27631_main.jpg?im=Resize=376' },
    { product_id: 70, product_name: 'Sossi Soya Mince 35g', cost_price: 19, selling_price: 25, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/27632/1721293203/27632_main.jpg?im=Resize=376' },
    { product_id: 71, product_name: 'Sossi Soya Mince 70g', cost_price: 34, selling_price: 45, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/27633/1721293203/27633_main.jpg?im=Resize=376' },
    { product_id: 72, product_name: 'Sossi Soya Mince 145g', cost_price: 60, selling_price: 80, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/27634/1721293203/27634_main.jpg?im=Resize=376' },

    // CONDIMENTS (7 products)
    { product_id: 57, product_name: 'Peptang Red Double Concentrated Tomato Paste 70g', cost_price: 50, selling_price: 62, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F70gms%20Peptang%20Tomato%20Paste%20Pouch.png?alt=media&token=212840ea-f86a-44eb-8a05-81909b2c361d' },
    { product_id: 58, product_name: 'Kensalt Table Salt 500g', cost_price: 45, selling_price: 65, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FKensalt-500g.jpeg?alt=media&token=7a093a81-391c-4025-95f6-d984f72db14c' },
    { product_id: 59, product_name: 'Kensalt Table Salt 1kg', cost_price: 90, selling_price: 120, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FKensalt%201kg.jpg?alt=media&token=c4f81076-9a33-4280-89b7-9e08a911fd90' },
    { product_id: 60, product_name: 'Royco Beef Flavour Mchuzi Mixx 70g', cost_price: 30, selling_price: 40, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743320367238-13914_main.avif?alt=media&token=58e2f72f-967a-4950-afb9-1f395b2733e1' },
    { product_id: 61, product_name: 'Royco Beef Flavour Mchuzi Mixx 200g', cost_price: 135, selling_price: 180, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743321143504-13911_main.avif?alt=media&token=ec64a1b9-7b94-4edb-a41f-4468e70db274' },
    { product_id: 62, product_name: 'Knorr Beef Flavour Seasoning Cubes (40 x 4g)', cost_price: 125, selling_price: 165, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743316773190-13887_main.avif?alt=media&token=753fc998-26b4-47ed-995a-c9bfeb52087b' },
    { product_id: 63, product_name: 'Royco Beef Flavour Seasoning Cubes (40pack x 4g)', cost_price: 113, selling_price: 150, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743319698677-85033_main.avif?alt=media&token=5ad283d9-6524-40dc-8a35-28736be7b358' },

    // HOUSEHOLD (5 products)
    { product_id: 50, product_name: 'Sokoni Steel Wool 15 pack', cost_price: 170, selling_price: 220, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSokoni%20Steel%20Wool%2015pack.jpg?alt=media&token=68532bf4-c8e4-434b-8d1b-5f6f1ba17c96' },
    { product_id: 51, product_name: 'Sokoni Steel Wool 15g', cost_price: 40, selling_price: 60, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSokoni%20SteelWool%2015g%20.jpg?alt=media&token=236fe069-77bf-4dfa-8efa-fddd58b16ac4' },
    { product_id: 52, product_name: 'Sunlight Antibacterial Dishwashing Liquid 400ml', cost_price: 140, selling_price: 185, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743344160292-160103_main.webp?alt=media&token=7efc5837-7fff-44e0-8e2b-8e3b981aa458' },
    { product_id: 53, product_name: 'Sunlight Turbo Lemon Dishwashing Liquid 400ml', cost_price: 130, selling_price: 175, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743343486588-49018_main.avif?alt=media&token=57d5e54c-e212-4764-9f6e-a593abcddead' },
    { product_id: 54, product_name: 'Sunlight Spring Sensation Handwashing Powder 500g', cost_price: 140, selling_price: 189, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743344320962-14233_main.avif?alt=media&token=84ae43c5-42d6-411a-9179-65397785bb86' },

    // BEVERAGES (8 products)
    { product_id: 55, product_name: 'Weetabix Original Weetabix 74g (Double Serve)', cost_price: 45, selling_price: 60, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2Fweetabix%2037%20g.png?alt=media&token=964e8c2b-ebbe-46a6-9f6c-1cd5144541a5' },
    { product_id: 56, product_name: 'Daima ESL Pouch Whole Milk (Carton of 500ml x 18pkts)', cost_price: 700, selling_price: 922, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FDaima%20whole%20milk%20500ml%20carton.jpg?alt=media&token=9a9b6dd5-25e0-41a5-a256-7b032b50f2d6' },
    { product_id: 57, product_name: 'Ketepa Pride Tea Leaves 250g', cost_price: 100, selling_price: 130, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F250gms%20Ketepa%20Tea%20-%20Fahari.png?alt=media&token=b4096f65-305d-4547-b7ad-fca7b5d4ed58' },
    { product_id: 58, product_name: 'Ketepa Pride Black Tea Leaves 50g', cost_price: 18, selling_price: 25, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20(97).png?alt=media&token=db25e9f5-f65b-450f-9881-0d09a17b1ac2' },
    { product_id: 59, product_name: 'MacCoffee Classic Instant Coffee 1.6g', cost_price: 7, selling_price: 10, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FMaccoffee%20Classic%20Instant%20Coffee%201.6g.jpg?alt=media&token=51f5fdea-ef1d-4a38-ac3a-ae6cf571c17b' },
    { product_id: 60, product_name: 'Nescafe Classic Instant Coffee 15g', cost_price: 67, selling_price: 90, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1760278306287-ChatGPT%20Image%20Oct%2012%2C%202025%2C%2005_10_46%20PM.jpg?alt=media&token=ee4559eb-5291-4e29-a332-fb5d59796c56' },
    { product_id: 61, product_name: 'Nescafe Classic Instant Coffee 1.5g Sachet', cost_price: 7, selling_price: 10, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FNescafe%20classic%20Instant%201.6g%20Sachet.jpg?alt=media&token=0eb4cc00-b90e-4310-9a55-e79a8990e84c' },
    { product_id: 62, product_name: 'Brookside Whole Milk Dairy Best UHT Fino (500ml x 12packets Carton)', cost_price: 540, selling_price: 720, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2FCapture1_400x354.jpg?alt=media&token=5400119b-c52f-4e19-97f7-a5422ea2e664' },

    // SPREADS (16 products)
    { product_id: 63, product_name: 'Blueband Original Margarine 1 Kg', cost_price: 450, selling_price: 585, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740629025480-Blue-Band-Medium-Fat-1Kg_396x%402x.webp?alt=media&token=f74c0535-8b88-4966-8dc3-c28caf728b3f' },
    { product_id: 64, product_name: 'Blueband Crunchy Peanut Butter 800g', cost_price: 520, selling_price: 680, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1752470085515-crunchy.JPG?alt=media&token=649554ae-8c69-42af-9c63-f1ed93be16ff' },
    { product_id: 65, product_name: 'Blueband Original Margarine 250g', cost_price: 120, selling_price: 160, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fblueband-margarine-original-500g%20(1).jpg?alt=media&token=582e80cb-c8f4-4729-81bd-c20aa50a46eb' },
    { product_id: 66, product_name: 'Blueband Smooth Peanut Butter 400g', cost_price: 240, selling_price: 313, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1730210149317-400g%20Blueband%20Peanut%20Butter-Photoroom%20x.jpg?alt=media&token=b1cd0c8e-aeb9-4412-98de-36cd6c91bedf' },
    { product_id: 67, product_name: 'Blueband Original Margarine 500g', cost_price: 230, selling_price: 299, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fblueband-margarine-original-500g.jpg?alt=media&token=d4761d0c-c711-4df7-a8c9-66b5deb65a95' },
    { product_id: 68, product_name: 'Blueband Crunchy Peanut Butter 400g', cost_price: 270, selling_price: 350, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1752469830094-crunchy.JPG?alt=media&token=cf221e03-3fea-46db-8bf5-5ba60d05b562' },
    { product_id: 69, product_name: 'Blueband With Choco Margarine 250g', cost_price: 140, selling_price: 185, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom.png-Photoroom%20-%202024-04-13T152002.771_424x281.jpg?alt=media&token=7d3eca72-77b4-478f-ac7e-292187207e34' },
    { product_id: 70, product_name: 'Blueband With Vanilla Margarine 1 Kg', cost_price: 440, selling_price: 575, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1755510985110-243796_main.avif?alt=media&token=3dcbcd9f-313a-4f7e-a674-9d6a33fd7e16' },
    { product_id: 71, product_name: 'Blueband With Vanilla Margarine 500g', cost_price: 230, selling_price: 299, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767102798953-243797_main.avif?alt=media&token=2aa0452d-8221-4a63-8879-c9718da36e31' },
    { product_id: 72, product_name: 'Blueband With Choco Margarine 500g', cost_price: 260, selling_price: 340, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20-%202024-07-22T195825.160.jpg?alt=media&token=3713b903-da54-43b9-ab9f-6eb1e5c834d9' },
    { product_id: 73, product_name: 'Blueband Smooth Peanut Butter 200g', cost_price: 150, selling_price: 200, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1730210355880-200g%20Blueband%20Peanut%20Butter-Photoroom%20v.jpg?alt=media&token=974fdf75-7334-4f4c-8b47-1fec0ea19cea' },
    { product_id: 74, product_name: 'Blueband Smooth & Creamy Peanut Butter 800g', cost_price: 530, selling_price: 695, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1747142054568-108964_main.webp?alt=media&token=97676abc-972e-4990-a2eb-3b4e748ede1b' },
    { product_id: 75, product_name: 'Blueband Low Fat Spread Margarine 250g', cost_price: 85, selling_price: 115, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FBlueband%20Low%20Fat%20Spread%20250g.jpg?alt=media&token=ccf02afb-4aaa-4e2e-9242-d6f5a3d211ed' },
    { product_id: 76, product_name: 'Blueband Low Fat Spread Margarine 1 Kg', cost_price: 290, selling_price: 380, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767102987105-212613_main.avif?alt=media&token=f5879c71-04f7-462c-9c3d-699fb3048bbc' },
    { product_id: 77, product_name: 'Blueband Low Fat Spread Margarine 500g', cost_price: 150, selling_price: 199, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1741876823790-13868_main.avif?alt=media&token=63c7c525-eabd-42cf-a838-daae27e1c527' },
    { product_id: 78, product_name: 'Prestige Vanilla Margarine 500g', cost_price: 200, selling_price: 260, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Margarine%20Vanilla-500g.jpg?alt=media&token=c87e672a-ffbd-4da9-b623-bc24d9c85b3c' },
    { product_id: 79, product_name: 'Prestige Vanilla Margarine 1 Kg', cost_price: 330, selling_price: 435, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749287253402-download%20(9)-Photoroom.png?alt=media&token=35951695-c766-4cce-a196-76829ee5d1ad' },
    { product_id: 80, product_name: 'Prestige Original Margarine 500g', cost_price: 200, selling_price: 260, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20original%20margarine%20500g.jpg?alt=media&token=0c946ad9-5596-46fb-8808-9bb834e0896a' },
    { product_id: 81, product_name: 'Prestige Original Margarine 250g', cost_price: 100, selling_price: 130, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20original%20250ml.jpg?alt=media&token=ee066a54-2b88-40e9-9c3c-19bc5b1c1837' },
    { product_id: 82, product_name: 'Prestige Original Margarine 10 Kg', cost_price: 2400, selling_price: 3185, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Original%20Margarine%2010Kg.jpg?alt=media&token=8b7c7aa1-1847-4183-9dbc-38149c1566e3' },
    { product_id: 83, product_name: 'Prestige Original Margarine 1 Kg', cost_price: 330, selling_price: 435, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Original%20Margarine%201Kg.jpg?alt=media&token=fe7c5ab4-d582-4a65-b154-4efa15096785' },
    { product_id: 84, product_name: 'Prestige Vanilla Margarine 250g', cost_price: 100, selling_price: 130, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom.png-Photoroom%20-%202024-05-22T123937.592_424x220.jpg?alt=media&token=7116e13d-0207-4d6a-9579-8371d99c305e' },

    // OTHER PRODUCTS (17 products)
    { product_id: 85, product_name: 'Indomie Beef Flavour Instant Noodles 120g', cost_price: 32, selling_price: 44, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749734956242-79081_main.avif?alt=media&token=3bd29102-d0e8-4738-bcb6-74256d4952ed' },
    { product_id: 86, product_name: 'Indomie Beef Flavour Instant Noodles (70g x 5pack)', cost_price: 100, selling_price: 135, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749734765781-124403_main.avif?alt=media&token=1bc7a525-c6c1-4721-b94a-ecf3db570d12' },
    { product_id: 87, product_name: 'Nala Chicken Flavour Instant Noodles 120g', cost_price: 28, selling_price: 40, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FNala%20Instant%20Noodle.jpg?alt=media&token=b0f46b0e-a300-4de6-9038-582af5d8e9c1' },
    { product_id: 88, product_name: 'Indomie Chicken Flavour Instant Noodles (70g x 5pack)', cost_price: 98, selling_price: 133, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749734918753-24114_main.avif?alt=media&token=0f999e92-278c-4390-80a6-bae4b67a78b0' },
    { product_id: 89, product_name: 'Indomie Supa Mojo Flavour Instant Noodles (70g x 5pack)', cost_price: 96, selling_price: 130, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749735119520-124399_main.avif?alt=media&token=356e4ea6-2253-4ff0-b463-90a87c06aee8' },
    { product_id: 90, product_name: 'Kiwi Black Shoe Polish 100ml', cost_price: 180, selling_price: 240, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F100ml%20Kiwi%20Shoe%20Polish%20-%20Black.png?alt=media&token=bd8d8fea-9491-436f-aa7f-ad6af7a18bad' },
    { product_id: 91, product_name: 'Kiwi Black Shoe Polish 40ml', cost_price: 98, selling_price: 130, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FKiwi%20Black%20Shoe%20Polish%2040ml%20or%2032g.jpg?alt=media&token=06d05e6a-611c-4330-83fe-fedbfee1e6cf' },
    { product_id: 92, product_name: 'Hanan Pakistan Long Grain (PK-386) White Rice 25kg', cost_price: 2925, selling_price: 3899, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1741337636504-WhatsApp%20Image%202025-03-04%20at%2014.26.20-Photoroom_720x597.jpg?alt=media&token=bcf3a60a-f434-4f97-b22b-729754dc0e7a' },
    { product_id: 93, product_name: 'Asanta Green Gram Polished 500g', cost_price: 78, selling_price: 104, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h35/h55/26757378342942/156762_main.jpg?im=Resize=376' },
    { product_id: 94, product_name: 'Asanta Green Gram Polished 1kg', cost_price: 155, selling_price: 207, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hf3/h5b/26757378539550/156761_main.jpg?im=Resize=376' },
    { product_id: 95, product_name: 'Clovers Pure Glucose 90g', cost_price: 20, selling_price: 27, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hd7/hdb/17013526200350/111493_main.jpg?im=Resize=376' },
    { product_id: 96, product_name: 'Knorr Chilli Beef Flavour Seasoning Cubes (6 x 8g)', cost_price: 68, selling_price: 90, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743316533893-13904_main.avif?alt=media&token=7dfcaa0d-e148-4929-bc78-205796eb82c4' },
    { product_id: 97, product_name: 'Milo Malt Energy Milk Powder 100g', cost_price: 280, selling_price: 335, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20(53).png?alt=media&token=ca83f4967-c1be-474d-8345-53170650d8e0' },
    { product_id: 98, product_name: 'Daima Vanilla Milk Drink 480ml', cost_price: 75, selling_price: 100, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1729180261436-Daima%20milk%20drink%20vanilla%20500ml.jpg?alt=media&token=add1a6e1-8912-4a43-8854-4c41d197e8eb' },
    { product_id: 99, product_name: 'Rina Vegetable Cooking Oil 2 Litres', cost_price: 580, selling_price: 769, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%20vegetable%20cooking%20oil%202%20L.png?alt=media&token=524b03ea-20c4-444f-9b69-24b0f65a683b' },
    { product_id: 100, product_name: 'Rina Vegetable Cooking Oil 5 Litres', cost_price: 1200, selling_price: 1599, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FRina%205Litres.jpg?alt=media&token=6037229e-2307-445b-894d-9a87296263ac' },
    { product_id: 101, product_name: 'Rina Vegetable Cooking Oil 3 Litres', cost_price: 720, selling_price: 959, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740215904383-rina-vegetable-cooking-oil-3l.jpg?alt=media&token=84791ab1-89a1-4d1e-b230-feceed31e2a1' },
    { product_id: 102, product_name: 'Sunlight Tropical Sensation Handwashing Powder 1 Kg', cost_price: 260, selling_price: 348, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743344858956-14228_main.jpg?alt=media&token=85febc84-e5b2-4e37-815d-af7e51c2cdb4' },
    { product_id: 103, product_name: 'Sunlight Mild & Gentle Laundry Bar Soap 175g', cost_price: 60, selling_price: 77, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1740629759277-SUNLIGHT-L-SOAP-YELLOW-175G_396x%402x.webp?alt=media&token=f1772b76-6398-44ed-ba40-649b5fbcbe3d' },

    // VALON PRODUCTS (continued)
    { product_id: 104, product_name: 'Valon Pure Petroleum Jelly 95ml', cost_price: 105, selling_price: 135, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743329937537-28459_main.avif?alt=media&token=c6c4a720-a0bd-4be8-91c4-724b44ca0e2b' },
    { product_id: 105, product_name: 'Valon Pure Petroleum Jelly 240ml', cost_price: 240, selling_price: 310, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743330029288-28460_main.avif?alt=media&token=6911def0-bc23-4c9f-a694-83f84e4c2107' },
    { product_id: 106, product_name: 'Valon Perfumed Petroleum Jelly 240ml', cost_price: 240, selling_price: 310, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743336692434-1%20(1).jpg?alt=media&token=14588604-7c4d-4277-bd6d-787bcb03461b' },
    { product_id: 107, product_name: 'Valon Soothing Aloe & Avocado Body Lotion 400ml', cost_price: 260, selling_price: 330, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743338295807-114331_Main.avif?alt=media&token=bf8d010f-22d0-4578-a358-b693580f438e' },
    { product_id: 108, product_name: 'Valon Pure Baby Petroleum Jelly 95ml', cost_price: 115, selling_price: 145, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743332377561-valon-pure-white-100ml.jpg?alt=media&token=c078e823-1c53-41cb-bf68-5f0bef4c71e1' },
    { product_id: 109, product_name: 'Valon Hydrating Milk & Shea Butter Body Lotion 400ml', cost_price: 260, selling_price: 330, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743339497474-114334_Main.avif?alt=media&token=188acddc-5291-4166-9b6d-bb51bbd265f2' },

    // ADDITIONAL BEVERAGES & CONDIMENTS (6 products)
    { product_id: 110, product_name: 'Royco Beef Flavour Mchuzi Mixx 70g', cost_price: 30, selling_price: 40, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743320367238-13914_main.avif?alt=media&token=58e2f72f-967a-4950-afb9-1f395b2733e1' },
    { product_id: 111, product_name: 'Royco Beef Flavour Mchuzi Mixx 200g', cost_price: 135, selling_price: 180, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743321143504-13911_main.avif?alt=media&token=ec64a1b9-7b94-4edb-a41f-4468e70db274' },
    { product_id: 112, product_name: 'Knorr Beef Flavour Seasoning Cubes (40 x 4g)', cost_price: 125, selling_price: 165, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743316773190-13887_main.avif?alt=media&token=753fc998-26b4-47ed-995a-c9bfeb52087b' },
    { product_id: 113, product_name: 'MacCoffee Classic Instant Coffee 1.6g', cost_price: 7, selling_price: 10, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FMaccoffee%20Classic%20Instant%20Coffee%201.6g.jpg?alt=media&token=51f5fdea-ef1d-4a38-ac3a-ae6cf571c17b' },
    { product_id: 114, product_name: 'Nescafe Classic Instant Coffee 15g', cost_price: 67, selling_price: 90, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1760278306287-ChatGPT%20Image%20Oct%2012%2C%202025%2C%2005_10_46%20PM.jpg?alt=media&token=ee4559eb-5291-4e29-a332-fb5d59796c56' },
    { product_id: 115, product_name: 'Nescafe Classic Instant Coffee 1.5g Sachet', cost_price: 7, selling_price: 10, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FNescafe%20classic%20Instant%201.6g%20Sachet.jpg?alt=media&token=0eb4cc00-b90e-4310-9a55-e79a8990e84c' },

    // ADDITIONAL SEASONING & DAIRY (3 products)
    { product_id: 116, product_name: 'Knorr Chilli Beef Flavour Seasoning Cubes (6 x 8g)', cost_price: 68, selling_price: 90, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743316533893-13904_main.avif?alt=media&token=7dfcaa0d-e148-4929-bc78-205796eb82c4' },
    { product_id: 117, product_name: 'Royco Beef Flavour Seasoning Cubes (40pack x 4g)', cost_price: 113, selling_price: 150, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743319698677-85033_main.avif?alt=media&token=5ad283d9-6524-40dc-8a35-28736be7b358' },
    { product_id: 118, product_name: 'Brookside Whole Milk Dairy Best UHT Fino (500ml x 12packets Carton)', cost_price: 540, selling_price: 720, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2FCapture1_400x354.jpg?alt=media&token=5400119b-c52f-4e19-97f7-a5422ea2e664' },

    // SHOE POLISH PRODUCTS (2 products)
    { product_id: 119, product_name: 'Kiwi Black Shoe Polish 100ml', cost_price: 180, selling_price: 240, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F100ml%20Kiwi%20Shoe%20Polish%20-%20Black.png?alt=media&token=bd8d8fea-9491-436f-aa7f-ad6af7a18bad' },
    { product_id: 120, product_name: 'Kiwi Black Shoe Polish 40ml', cost_price: 98, selling_price: 130, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FKiwi%20Black%20Shoe%20Polish%2040ml%20or%2032g.jpg?alt=media&token=06d05e6a-611c-4330-83fe-fedbfee1e6cf' },

    // PREMIUM RICE & LEGUMES (3 products)
    { product_id: 121, product_name: 'Hanan Pakistan Long Grain (PK-386) White Rice 25kg', cost_price: 2925, selling_price: 3899, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1741337636504-WhatsApp%20Image%202025-03-04%20at%2014.26.20-Photoroom_720x597.jpg?alt=media&token=bcf3a60a-f434-4f97-b22b-729754dc0e7a' },
    { product_id: 122, product_name: 'Asanta Green Gram Polished 500g', cost_price: 78, selling_price: 104, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h35/h55/26757378342942/156762_main.jpg?im=Resize=376' },
    { product_id: 123, product_name: 'Asanta Green Gram Polished 1kg', cost_price: 155, selling_price: 207, stock_status: 'in_stock', category: 'ngano-and-ugali', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hf3/h5b/26757378539550/156761_main.jpg?im=Resize=376' },

    // ADDITIONAL BEVERAGES (2 products)
    { product_id: 124, product_name: 'Clovers Pure Glucose 90g', cost_price: 20, selling_price: 27, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hd7/hdb/17013526200350/111493_main.jpg?im=Resize=376' },
    { product_id: 125, product_name: 'Milo Malt Energy Milk Powder 100g', cost_price: 280, selling_price: 335, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20(53).png?alt=media&token=ca83f4967-c1be-474d-8345-53170650d8e0' },

    // ADDITIONAL INSTANT NOODLES (1 product)
    { product_id: 126, product_name: 'Indomie Supa Mojo Flavour Instant Noodles (70g x 5pack)', cost_price: 96, selling_price: 130, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749735119520-124399_main.avif?alt=media&token=356e4ea6-2253-4ff0-b463-90a87c06aee8' },

    // ADDITIONAL CONDIMENTS (2 products)
    { product_id: 127, product_name: 'Kensalt Table Salt 500g', cost_price: 45, selling_price: 65, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FKensalt-500g.jpeg?alt=media&token=7a093a81-391c-4025-95f6-d984f72db14c' },
    { product_id: 128, product_name: 'Kensalt Table Salt 1kg', cost_price: 90, selling_price: 120, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FKensalt%201kg.jpg?alt=media&token=c4f81076-9a33-4280-89b7-9e08a911fd90' },

    // ADDITIONAL BLUEBAND PRODUCTS (4 products)
    { product_id: 129, product_name: 'Blueband Original Margarine 250g', cost_price: 120, selling_price: 160, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fblueband-margarine-original-500g%20(1).jpg?alt=media&token=582e80cb-c8f4-4729-81bd-c20aa50a46eb' },
    { product_id: 130, product_name: 'Blueband Original Margarine 500g', cost_price: 230, selling_price: 299, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2Fblueband-margarine-original-500g.jpg?alt=media&token=d4761d0c-c711-4df7-a8c9-66b5deb65a95' },
    { product_id: 131, product_name: 'Blueband With Choco Margarine 250g', cost_price: 140, selling_price: 185, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom.png-Photoroom%20-%202024-04-13T152002.771_424x281.jpg?alt=media&token=7d3eca72-77b4-478f-ac7e-292187207e34' },
    { product_id: 132, product_name: 'Blueband With Choco Margarine 500g', cost_price: 260, selling_price: 340, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20-%202024-07-22T195825.160.jpg?alt=media&token=3713b903-da54-43b9-ab9f-6eb1e5c834d9' },

    // ADDITIONAL PRESTIGE PRODUCTS (2 products)
    { product_id: 133, product_name: 'Prestige Original Margarine 250g', cost_price: 100, selling_price: 130, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20original%20250ml.jpg?alt=media&token=ee066a54-2b88-40e9-9c3c-19bc5b1c1837' },
    { product_id: 134, product_name: 'Prestige Original Margarine 10 Kg', cost_price: 2400, selling_price: 3185, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Original%20Margarine%2010Kg.jpg?alt=media&token=8b7c7aa1-1847-4183-9dbc-38149c1566e3' },

    // ADDITIONAL BEVERAGES (1 product)
    { product_id: 135, product_name: 'Daima ESL Pouch Whole Milk (Carton of 500ml x 18pkts)', cost_price: 700, selling_price: 922, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FDaima%20whole%20milk%20500ml%20carton.jpg?alt=media&token=9a9b6dd5-25e0-41a5-a256-7b032b50f2d6' },

    // ADDITIONAL TEA PRODUCTS (1 product)
    { product_id: 136, product_name: 'Ketepa Pride Tea Leaves 250g', cost_price: 100, selling_price: 130, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2F250gms%20Ketepa%20Tea%20-%20Fahari.png?alt=media&token=b4096f65-305d-4547-b7ad-fca7b5d4ed58' },

    // ADDITIONAL VALON PRODUCTS (2 products)
    { product_id: 137, product_name: 'Valon Aloe Soothe Petroleum Jelly 95ml', cost_price: 110, selling_price: 140, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1743337627347-159626_main.avif?alt=media&token=b2d47bbf-9119-4ce4-a25b-df9bca5890e9' },
    { product_id: 138, product_name: 'Valon Perfumed Petroleum Jelly 95ml', cost_price: 105, selling_price: 135, stock_status: 'in_stock', category: 'personal-care', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743339321479-KB378_3788-16_636x572.jpg?alt=media&token=9f29c0a2-df20-4196-abe0-6ee51c24d0f8' },

    // ADDITIONAL MILK PRODUCTS (1 product)
    { product_id: 139, product_name: 'Bio Whole Milk Fresh Milk 2L', cost_price: 280, selling_price: 329, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1742630953033-81479_main.avif?alt=media&token=af9e2324-2ce6-4ad0-8003-457a2af6fa4c' },

    // ADDITIONAL COOKING OILS (1 product)
    { product_id: 140, product_name: 'Salit Cooking Oil 20L', cost_price: 4500, selling_price: 5024, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hc2/h17/26930494406686/67117_main.jpg?im=Resize=376' },

    // ADDITIONAL HOUSEHOLD PRODUCTS (2 products)
    { product_id: 141, product_name: 'Sokoni Steel Wool 15 pack', cost_price: 170, selling_price: 220, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSokoni%20Steel%20Wool%2015pack.jpg?alt=media&token=68532bf4-c8e4-434b-8d1b-5f6f1ba17c96' },
    { product_id: 142, product_name: 'Sokoni Steel Wool 15g', cost_price: 40, selling_price: 60, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FSokoni%20SteelWool%2015g%20.jpg?alt=media&token=236fe069-77bf-4dfa-8efa-fddd58b16ac4' },

    // ADDITIONAL BEVERAGES (1 product)
    { product_id: 143, product_name: 'Daima Vanilla Milk Drink 480ml', cost_price: 75, selling_price: 100, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1729180261436-Daima%20milk%20drink%20vanilla%20500ml.jpg?alt=media&token=add1a6e1-8912-4a43-8854-4c41d197e8eb' },

    // ADDITIONAL BLUEBAND PRODUCTS (4 products)
    { product_id: 144, product_name: 'Blueband With Vanilla Margarine 1 Kg', cost_price: 440, selling_price: 575, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1755510985110-243796_main.avif?alt=media&token=3dcbcd9f-313a-4f7e-a674-9d6a33fd7e16' },
    { product_id: 145, product_name: 'Blueband With Vanilla Margarine 500g', cost_price: 230, selling_price: 299, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767102798953-243797_main.avif?alt=media&token=2aa0452d-8221-4a63-8879-c9718da36e31' },
    { product_id: 146, product_name: 'Blueband Low Fat Spread Margarine 1 Kg', cost_price: 290, selling_price: 380, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767102987105-212613_main.avif?alt=media&token=f5879c71-04f7-462c-9c3d-699fb3048bbc' },
    { product_id: 147, product_name: 'Blueband Low Fat Spread Margarine 500g', cost_price: 150, selling_price: 199, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2F1741876823790-13868_main.avif?alt=media&token=63c7c525-eabd-42cf-a838-daae27e1c527' },

    // ADDITIONAL PRESTIGE PRODUCTS (3 products)
    { product_id: 148, product_name: 'Prestige Original Margarine 500g', cost_price: 200, selling_price: 260, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20original%20margarine%20500g.jpg?alt=media&token=0c946ad9-5596-46fb-8808-9bb834e0896a' },
    { product_id: 149, product_name: 'Prestige Original Margarine 1 Kg', cost_price: 330, selling_price: 435, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FPrestige%20Original%20Margarine%201Kg.jpg?alt=media&token=fe7c5ab4-d582-4a65-b154-4efa15096785' },
    { product_id: 150, product_name: 'Prestige Vanilla Margarine 250g', cost_price: 100, selling_price: 130, stock_status: 'in_stock', category: 'spread', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom.png-Photoroom%20-%202024-05-22T123937.592_424x220.jpg?alt=media&token=7116e13d-0207-4d6a-9579-8371d99c305e' },

    // ADDITIONAL MILK PRODUCTS (2 products)
    { product_id: 151, product_name: 'Brookside Whole Milk Lactose Free 1L', cost_price: 165, selling_price: 205, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-shopping-app.appspot.com/o/V2%2FProductImages%2FBrookside%20Lactose%20Free%20Milk%201L.jpg?alt=media&token=b4dfefa8-5ff4-4880-b90d-26a718771c7c' },
    { product_id: 152, product_name: 'KCC Whole Milk Lactose Free 1L', cost_price: 140, selling_price: 175, stock_status: 'in_stock', category: 'milk', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1767194079060-download%20-%202025-12-31T181335.645.jpg?alt=media&token=681a091e-f27d-4150-976f-6c6e1b87a06b' },

    // ADDITIONAL COOKING OILS (2 products)
    { product_id: 153, product_name: 'Pika Vegetable Oil 2L', cost_price: 600, selling_price: 674, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/40151/1764255604/40151_main.jpg?im=Resize=376' },
    { product_id: 154, product_name: 'Rina Vegetable Oil 20L', cost_price: 4700, selling_price: 5202, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hb7/h7f/17384319385630/21020_main.jpg?im=Resize=376' },

    // URBAN BITES CRISPS (2 products)
    { product_id: 155, product_name: 'Norda Urban Bites Trendy Tomato Potato Crisps 30g', cost_price: 45, selling_price: 58, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h8b/h17/12451489677342/15249_Main.jpg?im=Resize=376' },
    { product_id: 156, product_name: 'Norda Urban Bites Assorted Potato Crisps 30g', cost_price: 42, selling_price: 55, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h8b/h17/12451489677342/15249_Main.jpg?im=Resize=376' },

    // ADDITIONAL INSTANT NOODLES (1 product)
    { product_id: 157, product_name: 'Indomie Chicken Flavour Instant Noodles (70g x 5pack)', cost_price: 98, selling_price: 133, stock_status: 'in_stock', category: 'indomie-and-spaghetti', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProduct%2FImages%2F1749734918753-24114_main.avif?alt=media&token=0f999e92-278c-4390-80a6-bae4b67a78b0' },

    // ADDITIONAL CONDIMENTS (1 product)
    { product_id: 158, product_name: 'Knorr Chilli Beef Flavour Seasoning Cubes (6 x 8g)', cost_price: 68, selling_price: 90, stock_status: 'in_stock', category: 'salad-and-fats', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FProducts%2FProductImages%2F1743316533893-13904_main.avif?alt=media&token=7dfcaa0d-e148-4929-bc78-205796eb82c4' },

    // ADDITIONAL BEVERAGES (1 product)
    { product_id: 159, product_name: 'Milo Malt Energy Milk Powder 100g', cost_price: 280, selling_price: 335, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://firebasestorage.googleapis.com/v0/b/tushop-pamoja.appspot.com/o/SKU%2FBrands%2FGalleryPhotos%2Fimage-Photoroom%20(53).png?alt=media&token=ca83f4967-c1be-474d-8345-53170650d8e0' },

    // BABY WIPES (1 product)
    { product_id: 160, product_name: 'Bella Wipes 80s', cost_price: 95, selling_price: 124, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/160959/1718110803/160959_main.jpg?im=Resize=376' },

    // SUGAR 50KG BULK (1 product - Batch 16)
    { product_id: 178, product_name: 'Sugar Bulk 50kg', cost_price: 6180, selling_price: 6280, stock_status: 'in_stock', category: 'sugar', primary_image: './image/SUGAR.jpeg' },

    // ASSORTED (1 product - Batch 17)
    { product_id: 179, product_name: 'Assorted Pack', cost_price: 500, selling_price: 600, stock_status: 'in_stock', category: 'assorted', primary_image: './image/ASSORTED.jpeg' },

    // RICE 25KG BIRYANI (1 product - Batch 18)
    { product_id: 180, product_name: 'Rice 25kg Biryani Rice', cost_price: 2250, selling_price: 2300, stock_status: 'in_stock', category: 'rice', primary_image: './image/rice.png' },

    // SOFTCARE DIAPERS (3 products - Batch 19)
    { product_id: 181, product_name: 'Softcare Low Count Diapers Small 10 Pieces', cost_price: 190, selling_price: 239, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://greenspoon.co.ke/wp-content/uploads/2024/12/greenspoon-softcare-samll-2-of-1.jpg' },
    { product_id: 182, product_name: 'Softcare Low Count Diapers Medium 9 Pieces', cost_price: 190, selling_price: 239, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://greenspoon.co.ke/wp-content/uploads/2024/08/Greenspoon-Softcae-Low-Count-Diapers-%E2%80%93-Medium-2-of-1.jpg' },
    { product_id: 183, product_name: 'Softcare Low Count Diapers Large 8 Pieces', cost_price: 190, selling_price: 239, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://greenspoon.co.ke/wp-content/uploads/2024/08/Greenspoon-Softcare-Low-Count-Diapers-%E2%80%93-Large-8-Pieces-2-of-1.jpg' },

    // DOWNY FABRIC SOFTENER (2 products - Batch 20)
    { product_id: 184, product_name: 'Downy Sunrise Fabric Softener 20ml', cost_price: 15, selling_price: 20, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/fabric-softener-concentrate/downy-sunrise-fabric-softener-20ml/p/221951' },
    { product_id: 185, product_name: 'Downy Sunrise Fresh Fabric Softener 280ml', cost_price: 150, selling_price: 198, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/fabric-softener-concentrate/downy-sunrise-fresh-pouch-300-ml/p/154267' },

    // ARIEL WASHING POWDER (3 products - Batch 21)
    { product_id: 186, product_name: 'Ariel Touch of Downy Washing Powder 200g', cost_price: 55, selling_price: 70, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/top-load/ariel-touch-of-downy-200g/p/43527' },
    { product_id: 187, product_name: 'Ariel Washing Powder 500g', cost_price: 165, selling_price: 208, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/top-load/ariel-washing-powder-500g/p/23436' },
    { product_id: 188, product_name: 'Ariel Washing Powder 1kg', cost_price: 280, selling_price: 357, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/top-load/ariel-washing-powder-1kg/p/23437' },

    // BROWN SUGAR (1 product - Batch 22)
    { product_id: 189, product_name: 'Economy Brown Sugar 1kg', cost_price: 125, selling_price: 158, stock_status: 'in_stock', category: 'sugar', primary_image: 'https://carrefour.ke/mafken/en/brown-sugar/economy-sugar-brown-1kg/p/201295' },

    // SUNLIGHT LAUNDRY DETERGENT (1 product - Batch 23)
    { product_id: 190, product_name: 'Sunlight Lavender Powder 500g', cost_price: 140, selling_price: 180, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/top-load/sunlight-lavender-powder-500g/p/93535' },

    // SUNLIGHT PINK HANDWASH POWDER (1 product - Batch 24)
    { product_id: 191, product_name: 'Sunlight Pink Handwash Powder 1kg', cost_price: 250, selling_price: 319, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/top-load/sunlight-pwd-det-eden-pink-1kg/p/14228' },

    // OMO LAUNDRY DETERGENT (1 product - Batch 25)
    { product_id: 192, product_name: 'OMO Handwash Powder 1kg', cost_price: 310, selling_price: 392, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://carrefour.ke/mafken/en/top-load/omo-washing-powder-sky-1kg/p/14163' },
    { product_id: 193, product_name: 'Princess Chunks Salmon Cat Food 405g', cost_price: 185, selling_price: 237, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://carrefour.ke/mafken/en/dry-cat-food/princess-cat-f-chunks-salmon-415g/p/163146' },
    { product_id: 194, product_name: 'Wots Fryums Yummy Tomato Rings 25g', cost_price: 30, selling_price: 40, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://carrefour.ke/mafken/en/chips/wots-fryums-yummy-tomato-rings25g/p/134155' },
  { product_id: 195, product_name: 'Biryani Rice 25KG', cost_price: 2800, selling_price: 3500, stock_status: 'in_stock', category: 'food', primary_image: 'https://mybigorder.com/product/biryani-rice-25kg' },
  { product_id: 196, product_name: 'Bigg Daddy Party Mix Lollipops 50PC', cost_price: 395, selling_price: 495, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://www.carrefour.ke/mafken/en/p/138340' },
  { product_id: 197, product_name: 'Bigg Daddy Strawberry Flavor Lollipop 50PC', cost_price: 395, selling_price: 495, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://www.carrefour.ke/mafken/en/p/138341' },
  { product_id: 198, product_name: 'Chupa Chups Original Lollipop 12g', cost_price: 15, selling_price: 20, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://www.carrefour.ke/mafken/en/p/23773' },
  { product_id: 199, product_name: 'Mara Moja Tablets 100S', cost_price: 300, selling_price: 380, stock_status: 'in_stock', category: 'healthcare', primary_image: 'https://garnetpharmacy.co.ke/wp-content/uploads/MARA-MOJA-TABLETS-100S_DSC0227_ED.jpg' },
  { product_id: 200, product_name: 'Panadol Extra 20\'S', cost_price: 220, selling_price: 280, stock_status: 'in_stock', category: 'healthcare', primary_image: 'https://www.carrefour.ke/mafken/en/p/33880' },
  { product_id: 201, product_name: 'Sawa Petroleum Jelly 250ml Original', cost_price: 195, selling_price: 250, stock_status: 'in_stock', category: 'beauty', primary_image: 'https://www.carrefour.ke/mafken/en/specialized-body-care/sawa-petroleum-jelly-250ml-original/p/236325' },
  { product_id: 202, product_name: 'Sawa Petroleum Jelly 100ml Original', cost_price: 90, selling_price: 115, stock_status: 'in_stock', category: 'beauty', primary_image: 'https://www.carrefour.ke/mafken/en/specialized-body-care/sawa-petroleum-jelly-100ml-original/p/236322' },
  { product_id: 203, product_name: 'Sawa Petroleum Jelly 250ml Men', cost_price: 195, selling_price: 250, stock_status: 'in_stock', category: 'beauty', primary_image: 'https://www.carrefour.ke/mafken/en/men-skin-care/sawa-petroleum-jelly-250ml-men/p/236327' },
  { product_id: 204, product_name: 'Sawa White Toilet Soap 250g', cost_price: 70, selling_price: 89, stock_status: 'in_stock', category: 'beauty', primary_image: 'https://www.carrefour.ke/mafken/en/beauty-soap/sawa-toilet-soap-white-250g/p/153878' },
  { product_id: 205, product_name: 'Sawa Rose Toilet Soap 250g', cost_price: 70, selling_price: 89, stock_status: 'in_stock', category: 'beauty', primary_image: 'https://www.carrefour.ke/mafken/en/beauty-soap/sawa-toilet-soap-rose-225g/p/153877' },
  { product_id: 206, product_name: 'Sawa Strawberry Toilet Soap 250g', cost_price: 70, selling_price: 89, stock_status: 'in_stock', category: 'beauty', primary_image: 'https://www.carrefour.ke/mafken/en/beauty-soap/sawa-toilet-soap-strawberry-225g/p/153880' },
  { product_id: 207, product_name: 'Sawa Honey & Lemon Bathing Soap 225g', cost_price: 70, selling_price: 90, stock_status: 'in_stock', category: 'beauty', primary_image: 'https://www.carrefour.ke/mafken/en/beauty-soap/sawa-bathing-soap-honey-lemon225g/p/222034' },
  { product_id: 208, product_name: 'Zesta Strawberry Jam 450g', cost_price: 163, selling_price: 209, stock_status: 'in_stock', category: 'food', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/130081/1748242804/130081_main.jpg' },
  { product_id: 209, product_name: 'Urban Waters Purified Drinking Water 5L', cost_price: 117, selling_price: 150, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h29/h0a/28761829670942/111064_main.jpg' },
  { product_id: 210, product_name: 'Kabarnet Water 500Mlx6', cost_price: 183, selling_price: 235, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h16/he5/51857715363870/202676_main.jpg' },
  { product_id: 211, product_name: 'My Choice Drinking Water 1L', cost_price: 37, selling_price: 48, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/180293/1749481203/180293_main.jpg' },
  { product_id: 212, product_name: 'Ariel 30G Dozen (12 Pieces)', cost_price: 82, selling_price: 105, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://kikwetumart.com/wp-content/uploads/2023/10/ARIEL-30G.jpg' },
  { product_id: 213, product_name: 'Msafi 1KG Bar Soap 1 Piece', cost_price: 117, selling_price: 150, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://kikwetumart.com/wp-content/uploads/2023/10/MSAFI-1KG-BAR.jpg' },
  { product_id: 214, product_name: 'Doffi 500G Powder 1 Piece', cost_price: 54, selling_price: 70, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://kikwetumart.com/wp-content/uploads/2023/11/DOFFI.jpg' },
  { product_id: 215, product_name: 'Doffi Passion Lemon 500g', cost_price: 54, selling_price: 70, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://kikwetumart.com/wp-content/uploads/2023/11/DOFFI.jpg' },
  { product_id: 216, product_name: 'Bidco Msafi Whitewashing Detergent Powder 1Kg', cost_price: 186, selling_price: 238, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h13/hd3/26798564900894/125709_main.jpg' },
  { product_id: 217, product_name: 'Msafi Lavender Detergent Powder 500g', cost_price: 100, selling_price: 129, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://cdn.mafrservices.com/sys-master-root/haa/hb5/32226721988638/149247_main.jpg' },
  { product_id: 218, product_name: 'Msafi Detergent Sachets Lavender 1Kg', cost_price: 186, selling_price: 238, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h17/h52/29145084788766/149248_main.jpg' },
  { product_id: 219, product_name: 'Toss Washing Powder White 1Kg', cost_price: 275, selling_price: 353, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://www.carrefour.ke/mafken/en/top-load/toss-washing-powder-white-1kg/p/21054' },
  { product_id: 220, product_name: 'Toss White Det Powder Sachet 500g', cost_price: 135, selling_price: 174, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://www.carrefour.ke/mafken/en/top-load/toss-white-det-powder-sachet-500gm/p/116757' },
  { product_id: 221, product_name: 'Toss Bright Detergent Powder 200g', cost_price: 82, selling_price: 105, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://www.carrefour.ke/mafken/en/top-load/toss-bright-deter-podwer-jar-200g/p/88932' },
  { product_id: 222, product_name: 'Toss Blue Detergent Powder 200g', cost_price: 82, selling_price: 105, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://www.carrefour.ke/mafken/en/top-load/toss-washing-powder-blue-200g/p/21050' },
  { product_id: 223, product_name: 'Toss Washing Powder Sensitive 200g', cost_price: 82, selling_price: 105, stock_status: 'in_stock', category: 'cleaning', primary_image: 'https://www.carrefour.ke/mafken/en/top-load/toss-washing-powder-sensitive-200g/p/21061' },
  { product_id: 224, product_name: 'Eno Lemon Fruit Salt 24S', cost_price: 429, selling_price: 550, stock_status: 'in_stock', category: 'healthcare', primary_image: 'https://www.carrefour.ke/mafken/en/vitamins-multivitamins/eno-lemon-fruit-salt-24-s/p/90109' },
  { product_id: 225, product_name: 'Eno Lemon Fruit Salt 4S', cost_price: 101, selling_price: 130, stock_status: 'in_stock', category: 'healthcare', primary_image: 'https://www.carrefour.ke/mafken/en/vitamins-multivitamins/eno-lemon-fruit-salt-4-s/p/89863' },
  { product_id: 226, product_name: 'Toothpick Round Tin', cost_price: 27, selling_price: 35, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hef/h18/29943126720542/69557_main.jpg' },
{ product_id: 227, product_name: 'Britannia Tiger Kreemz Vanilla Cream Biscuits 75g', cost_price: 27, selling_price: 35, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hcd/h40/51540093304862/211703_main.jpg' },
    { product_id: 228, product_name: 'Britannia Tiger Kreemz Chocolate Cream Biscuits 75g', cost_price: 31, selling_price: 40, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h61/heb/51857723654174/211700_main.jpg' },
    { product_id: 229, product_name: 'Wrigley\'s PK Menthol Flavoured Chewing Gum 280g', cost_price: 389, selling_price: 500, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://cdn.mafrservices.com/sys-master-root/h38/h35/26930402557982/37216_main.jpg' },
    { product_id: 230, product_name: 'Juicy Fruit Chewing Gum Bag 280g', cost_price: 389, selling_price: 500, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hee/hcc/26758197805086/37220_main.jpg' },
{ product_id: 231, product_name: 'Nuvita Wafer Combo', cost_price: 322, selling_price: 414, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/243112/1748239203/243112_main.jpg' },
{ product_id: 232, product_name: 'Ting Ting Strawberry Bubble Gum', cost_price: 5, selling_price: 6, stock_status: 'in_stock', category: 'snacks', primary_image: 'https://d16zmt6hgq1jhj.cloudfront.net/product/11272/Ting%20Ting%20Strawberry%20Bubble%20Gum.jpg' },
    { product_id: 233, product_name: 'Eden Tea 100Gm', cost_price: 35, selling_price: 45, stock_status: 'in_stock', category: 'food', primary_image: 'https://naivas.online/eden-tea-100gm' },
    { product_id: 234, product_name: 'Baraka Chai Tea 100G', cost_price: 30, selling_price: 39, stock_status: 'in_stock', category: 'food', primary_image: 'https://naivas.online/baraka-chai-tea-100g' },
    { product_id: 235, product_name: 'Baraka Chai Tangawizi 100Gm', cost_price: 43, selling_price: 55, stock_status: 'in_stock', category: 'food', primary_image: 'https://naivas.online/baraka-chai-tangawizi-ginger-100g' },
    { product_id: 236, product_name: 'Baraka Chai Tagged Tea Bag 25S', cost_price: 51, selling_price: 65, stock_status: 'in_stock', category: 'food', primary_image: 'https://naivas.online/baraka-chai-tagged-tea-bag-25s' },
    { product_id: 237, product_name: 'Baraka Chai Envelope Tea Bags 25S', cost_price: 59, selling_price: 75, stock_status: 'in_stock', category: 'food', primary_image: 'https://naivas.online/baraka-chai-envelope-tea-bags-25-s' },
    { product_id: 238, product_name: 'Baraka Chai Tangawizi Tea Bag 25S', cost_price: 67, selling_price: 85, stock_status: 'in_stock', category: 'food', primary_image: 'https://naivas.online/baraka-chai-tangawizi-tea-bag-25-s' },
{ product_id: 239, product_name: 'Baraka Chai Uipendayo Tea Pouch 250g', cost_price: 76, selling_price: 98, stock_status: 'in_stock', category: 'food', primary_image: 'https://naivas.online/baraka-chai-uipendayo-tea-pouch-250g' },
{ product_id: 240, product_name: 'Steam Energy Drink 400Ml', cost_price: 47, selling_price: 60, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://d16zmt6hgq1jhj.cloudfront.net/product/6493/Steam%20Energy%20Drink%20400Ml.jpeg' },
{ product_id: 241, product_name: 'Safari Lemonade 300ml', cost_price: 39, selling_price: 50, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://d16zmt6hgq1jhj.cloudfront.net/product/6388/Safari%20Lemonade%20300ml.jpeg' },
{ product_id: 242, product_name: 'Phoenix Jumbo Tissue', cost_price: 140, selling_price: 179, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://d16zmt6hgq1jhj.cloudfront.net/product/6964/Phoenix%20Jumbo%20Tissue.jpg' },
    { product_id: 243, product_name: 'Afia Fruit Drink Apple 500ml', cost_price: 62, selling_price: 80, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drink-apple-500ml' },
    { product_id: 244, product_name: 'Kevian Afia Mango 300Ml', cost_price: 47, selling_price: 60, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drink-mango-300ml' },
    { product_id: 245, product_name: 'Afia Fruit Drink Mango 500ml', cost_price: 62, selling_price: 80, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drink-mango-500ml' },
    { product_id: 246, product_name: 'Afia Fruit Drink Mixed Fruit 500ml', cost_price: 62, selling_price: 80, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drink-mixed-fruit-500ml' },
    { product_id: 247, product_name: 'Kevian Afia Multi Vitamin 300Ml', cost_price: 47, selling_price: 60, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drink-multi-vitamin-300ml' },
    { product_id: 248, product_name: 'Afia Fruit Drink Multi-Vitamin 500ml', cost_price: 62, selling_price: 80, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drink-multi-vitamin-500ml' },
    { product_id: 249, product_name: 'Afia Fruit Drinks Apple 1L', cost_price: 101, selling_price: 130, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drinks-apple-1l' },
{ product_id: 250, product_name: 'Afia Fruit Drinks Mango 1L', cost_price: 101, selling_price: 130, stock_status: 'in_stock', category: 'beverages', primary_image: 'https://naivas.online/afia-fruit-drinks-mango-1l' },
    { product_id: 251, product_name: 'Sifa Serviettes White', cost_price: 82, selling_price: 105, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://cdn.mafrservices.com/sys-master-root/ha7/h84/28104974565406/143815_main.jpg' },
    { product_id: 252, product_name: 'Tena Serviettes White 50S', cost_price: 58, selling_price: 75, stock_status: 'in_stock', category: 'stationery', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/189766/1717236003/189766_main.jpg' },
    { product_id: 253, product_name: 'Jamaa Laundry Bar Soap Cream 1kg', cost_price: 186, selling_price: 239, stock_status: 'in_stock', category: 'household', primary_image: 'https://cdn.mafrservices.com/pim-content/KEN/media/product/21042/1723107604/21042_main.jpg' },
    { product_id: 254, product_name: 'Sumo Candles 1kg', cost_price: 117, selling_price: 150, stock_status: 'in_stock', category: 'household', primary_image: 'https://kamukunji.co.ke/wp-content/uploads/2024/01/K1-1.jpg' },
    { product_id: 255, product_name: 'Kifaru Kubwa Match Boxes 60 Sticks x Pack of 10', cost_price: 31, selling_price: 40, stock_status: 'in_stock', category: 'household', primary_image: 'https://cdn.mafrservices.com/sys-master-root/hef/h9f/17328257040414/16543_main.jpg' },
    { product_id: 256, product_name: 'Kifaru Match Boxes 45 Sticks x Pack of 10', cost_price: 23, selling_price: 30, stock_status: 'in_stock', category: 'household', primary_image: 'https://cdn.mafrservices.com/sys-master-root/he5/h8d/17328323887134/16544_main.jpg' },
    { product_id: 257, product_name: 'Royco Pilau Masala Spice 50g', cost_price: 125, selling_price: 160, stock_status: 'in_stock', category: 'food', primary_image: 'https://cdn.mafrservices.com/sys-master-root/ha4/hdb/51203854860318/210948_main.jpg' }
];

const ProductsPage = () => {
    const [products, setProducts] = useState(mockProducts);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});
    const [formData, setFormData] = useState({
        product_name: '',
        description: '',
        selling_price: '',
        cost_price: '',
        stock_status: 'in_stock'
    });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            // Try to load from API, fallback to mock data
            try {
                const response = await productsAPI.getAll({ limit: 100 });
                if (response.data.data && response.data.data.length > 0) {
                    setProducts(response.data.data);
                } else {
                    setProducts(mockProducts);
                }
            } catch (apiError) {
                console.log('API unavailable, using mock data');
                setProducts(mockProducts);
            }
        } catch (error) {
            console.error('Error loading products:', error);
            setProducts(mockProducts);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await productsAPI.create(formData);
            alert('Product created successfully!');
            setFormData({
                product_name: '',
                description: '',
                selling_price: '',
                cost_price: '',
                stock_status: 'in_stock'
            });
            setShowForm(false);
            loadProducts();
        } catch (error) {
            console.error('Error creating product:', error);
            alert('Failed to create product');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await productsAPI.delete(id);
                alert('Product deleted successfully!');
                loadProducts();
            } catch (error) {
                console.error('Error deleting product:', error);
                alert('Failed to delete product');
            }
        }
    };

    const handleEditStart = (product) => {
        setEditingId(product.product_id);
        setEditData({
            cost_price: product.cost_price,
            selling_price: product.selling_price,
            stock_status: product.stock_status
        });
    };

    const handleEditSave = (productId) => {
        const updatedProducts = products.map(p => 
            p.product_id === productId 
                ? { ...p, ...editData }
                : p
        );
        setProducts(updatedProducts);
        setEditingId(null);
        alert('Product updated successfully!');
    };

    const handleEditChange = (field, value) => {
        setEditData({ ...editData, [field]: value });
    };

    return (
        <div className="products-page">
            <div className="page-header">
                <h1>Products Management</h1>
                <button 
                    className="btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? 'Cancel' : '+ Add Product'}
                </button>
            </div>

            {showForm && (
                <form className="product-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            value={formData.product_name}
                            onChange={(e) => setFormData({...formData, product_name: e.target.value})}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Cost Price (KSh)</label>
                            <input
                                type="number"
                                value={formData.cost_price}
                                onChange={(e) => setFormData({...formData, cost_price: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Selling Price (KSh)</label>
                            <input
                                type="number"
                                value={formData.selling_price}
                                onChange={(e) => setFormData({...formData, selling_price: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Stock Status</label>
                        <select
                            value={formData.stock_status}
                            onChange={(e) => setFormData({...formData, stock_status: e.target.value})}
                        >
                            <option value="in_stock">In Stock</option>
                            <option value="out_of_stock">Out of Stock</option>
                            <option value="discontinued">Discontinued</option>
                        </select>
                    </div>
                    <button type="submit" className="btn-primary">Create Product</button>
                </form>
            )}

            {loading ? (
                <div className="loading">Loading products...</div>
            ) : (
                <div className="products-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Product Name</th>
                                <th>Cost Price</th>
                                <th>Selling Price</th>
                                <th>Profit</th>
                                <th>Stock Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => {
                                const currentCostPrice = editingId === product.product_id ? editData.cost_price : product.cost_price;
                                const currentSellingPrice = editingId === product.product_id ? editData.selling_price : product.selling_price;
                                const profit = currentSellingPrice - currentCostPrice;
                                const profitMargin = currentCostPrice > 0 ? ((profit / currentCostPrice) * 100).toFixed(1) : 0;
                                
                                return (
                                    <tr key={product.product_id}>
                                        <td className="product-image-cell">
                                            {product.primary_image && (
                                                <img 
                                                    src={product.primary_image} 
                                                    alt={product.product_name}
                                                    className="product-thumbnail"
                                                    onError={(e) => {e.target.src = 'https://via.placeholder.com/60'}}
                                                />
                                            )}
                                        </td>
                                        <td className="product-name">{product.product_name}</td>
                                        <td>
                                            {editingId === product.product_id ? (
                                                <input 
                                                    type="number" 
                                                    className="edit-input"
                                                    value={editData.cost_price}
                                                    onChange={(e) => handleEditChange('cost_price', parseFloat(e.target.value))}
                                                />
                                            ) : (
                                                <span>KSh {product.cost_price}</span>
                                            )}
                                        </td>
                                        <td>
                                            {editingId === product.product_id ? (
                                                <input 
                                                    type="number" 
                                                    className="edit-input"
                                                    value={editData.selling_price}
                                                    onChange={(e) => handleEditChange('selling_price', parseFloat(e.target.value))}
                                                />
                                            ) : (
                                                <strong>KSh {product.selling_price}</strong>
                                            )}
                                        </td>
                                        <td className="profit">
                                            KSh {profit}
                                            <br/>
                                            <small>({profitMargin}%)</small>
                                        </td>
                                        <td>
                                            {editingId === product.product_id ? (
                                                <select 
                                                    className="edit-select"
                                                    value={editData.stock_status}
                                                    onChange={(e) => handleEditChange('stock_status', e.target.value)}
                                                >
                                                    <option value="in_stock">in_stock</option>
                                                    <option value="low_stock">low_stock</option>
                                                    <option value="out_of_stock">out_of_stock</option>
                                                </select>
                                            ) : (
                                                <span className={`status ${product.stock_status}`}>
                                                    {product.stock_status}
                                                </span>
                                            )}
                                        </td>
                                        <td>
                                            {editingId === product.product_id ? (
                                                <div className="action-buttons">
                                                    <button className="btn-success btn-sm" onClick={() => handleEditSave(product.product_id)}>
                                                        Save
                                                    </button>
                                                    <button className="btn-secondary btn-sm" onClick={() => setEditingId(null)}>
                                                        Cancel
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="action-buttons">
                                                    <button className="btn-primary btn-sm" onClick={() => handleEditStart(product)}>
                                                        Edit
                                                    </button>
                                                    <button className="btn-danger btn-sm" onClick={() => handleDelete(product.product_id)}>
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {products.length === 0 && <p className="no-data">No products found</p>}
                </div>
            )}
        </div>
    );
};

export default ProductsPage;
