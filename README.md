# 🛒 SokoHub - Full-Stack M-Pesa Marketplace

SokoHub is a modern, full-stack marketplace where users can buy and sell items. It features real-time image uploads, user authentication, and seamless M-Pesa STK Push integration for account registration.

## 🚀 Tech Stack

- **Frontend:** Next.js 16 (App Router, Turbopack), React, Tailwind CSS, Lucide React (Icons)
- **Backend:** Next.js API Routes, Axios
- **Database & Auth:** Supabase (PostgreSQL, Row Level Security, Auth, Storage)
- **Payments:** Safaricom Daraja API (M-Pesa STK Push)

## ✨ Key Features

- **User Authentication:** Secure signup and login using Supabase Auth.
- **M-Pesa Integration:** Users pay a KES 50 registration fee via STK Push to unlock selling capabilities.
- **Image Uploads:** Sellers can upload product images which are securely stored in Supabase Storage.
- **Database Security:** Full Row Level Security (RLS) policies implemented to protect user data.
- **Modern UI:** Beautiful, responsive design built with Tailwind CSS and React Hot Toast for notifications.

## 🛠️ Local Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/Oohboychild/mpesa-marketplace.git