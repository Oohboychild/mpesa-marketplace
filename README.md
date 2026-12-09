# 🛍️ SokoHub — Buy. Sell. Grow.

### Your Marketplace. Your Opportunity.

SokoHub is a modern, full-stack online marketplace designed to connect buyers and sellers through a simple, secure and accessible digital platform.

Built with Next.js, Supabase and Safaricom Daraja API, SokoHub enables users to discover products, create accounts and become sellers through a one-time **KSh 50 registration payment** powered by M-Pesa STK Push.

The platform combines modern frontend engineering, secure backend architecture, cloud-based image storage and integrated mobile payments to deliver a seamless marketplace experience.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [How It Works](#-how-it-works)
- [M-Pesa Payment Integration](#-m-pesa-payment-integration)
- [Database and Security](#-database-and-security)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [Project Structure](#-project-structure)
- [Security Considerations](#-security-considerations)
- [Future Improvements](#-future-improvements)
- [Contributing](#-contributing)
- [Developer](#-developer)
- [License](#-license)

---

## 🌐 Overview

Traditional online marketplaces can be complicated, expensive or inaccessible to individuals looking to start selling online.

SokoHub aims to simplify that experience by providing a centralized platform where users can browse products and sellers can showcase their items to potential customers.

The platform introduces a straightforward seller registration model, requiring a one-time KSh 50 payment to unlock selling capabilities.

### Project Objectives

- Create an accessible digital marketplace for buyers and sellers.
- Simplify the process of listing and discovering products.
- Integrate M-Pesa payments into the seller registration process.
- Provide secure user authentication and data management.
- Build a scalable foundation for future marketplace functionality.

---

## ✨ Features

### 🔐 Authentication and User Management

- Secure user registration and login.
- Supabase-powered authentication.
- Session management.
- User-specific marketplace functionality.
- Protected application resources.

### 🛒 Marketplace

- Browse available product listings.
- Discover products uploaded by sellers.
- Display product information and images.
- Support a marketplace experience for buyers and sellers.

### 🏪 Seller Registration

- One-time KSh 50 seller registration fee.
- M-Pesa STK Push payment integration.
- Seller access unlocked following successful payment verification.
- Registration status management.

### 💳 M-Pesa Integration

- Safaricom Daraja API integration.
- STK Push payment initiation.
- Phone-number-based payment requests.
- Server-side payment processing.
- Payment callback handling.
- Transaction status management.

### 📸 Product Image Management

- Upload product images.
- Cloud-based image storage using Supabase Storage.
- Secure storage access through configured policies.
- Associate uploaded images with product listings.

### 🗄️ Database Management

- PostgreSQL relational database.
- Supabase database integration.
- Structured user and product information.
- Seller registration and payment records.
- Database access control using Row Level Security.

### 📱 Modern User Interface

- Responsive layouts.
- Modern interface design.
- Tailwind CSS styling.
- Lucide React icons.
- Interactive user experiences.
- Toast notifications using React Hot Toast.

---

## 🧰 Technology Stack

SokoHub is built using modern web technologies selected for performance, scalability, maintainability and developer experience.

| Category | Technology |
|---|---|
| Framework | Next.js 16 |
| Frontend Library | React |
| Language | TypeScript / JavaScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Backend | Next.js API Routes |
| HTTP Client | Axios |
| Database | PostgreSQL |
| Backend Services | Supabase |
| Authentication | Supabase Auth |
| File Storage | Supabase Storage |
| Database Security | Row Level Security |
| Payment Gateway | Safaricom Daraja API |
| Payment Method | M-Pesa STK Push |
| Notifications | React Hot Toast |
| Development Server | Next.js / Turbopack |

---

## 🏗️ Application Architecture

SokoHub follows a full-stack architecture that separates user-facing functionality, application logic, database operations and external payment services.

### Architecture Components

**1. Frontend Layer**

Built with Next.js and React, this layer handles the user interface, product discovery, authentication screens and seller interactions.

**2. Backend Layer**

Next.js API routes handle server-side operations, payment requests, callbacks and communication with external services.

**3. Authentication Layer**

Supabase Auth manages user registration, login and authentication sessions.

**4. Database Layer**

PostgreSQL stores application data, including user information, product listings and relevant transaction records.

**5. Storage Layer**

Supabase Storage provides cloud-based storage for product images.

**6. Payment Layer**

Safaricom Daraja API facilitates M-Pesa STK Push requests and payment confirmation.

---

## 🔄 How It Works

### Buyer Journey

1. A user visits SokoHub.
2. The user creates an account or logs in.
3. The user explores available products.
4. The user views product information and images.

### Seller Journey

1. A user creates an account or logs in.
2. The user initiates seller registration.
3. The platform requests a KSh 50 M-Pesa payment.
4. The user receives an STK Push prompt.
5. The user completes the payment using their M-Pesa PIN.
6. Safaricom sends the transaction callback.
7. The backend processes and verifies the payment result.
8. The user's seller registration status is updated.
9. The user gains access to seller functionality.
10. The seller can upload products and publish listings.

---

## 💳 M-Pesa Payment Integration

One of SokoHub's core features is its integration with Safaricom's Daraja API.

The platform uses the M-Pesa STK Push functionality to simplify seller registration payments.

### Payment Workflow

```mermaid
flowchart TD
    A[User Initiates Seller Registration] --> B[Backend Creates STK Push Request]
    B --> C[Safaricom Daraja API]
    C --> D[STK Push Sent to User's Phone]
    D --> E[User Enters M-Pesa PIN]
    E --> F[Safaricom Processes Payment]
    F --> G[Payment Callback]
    G --> H[Backend Verifies Transaction]
    H --> I{Payment Successful?}
    I -->|Yes| J[Activate Seller Access]
    I -->|No| K[Keep Seller Access Locked]
```

### Payment Details

| Item | Description |
|---|---|
| Payment Provider | Safaricom |
| API | Daraja API |
| Payment Method | M-Pesa STK Push |
| Registration Fee | KSh 50 |
| Payment Purpose | Seller Registration |
| Environment | Sandbox / Production |

**Important:** Seller privileges should only be granted after successful server-side payment verification. A payment initiation response alone should never be treated as proof of payment.

---

## 🔒 Database and Security

Security and data integrity are important considerations in SokoHub's architecture.

The application uses Supabase services and PostgreSQL security features to manage access to application resources.

### Security Implementation

- Supabase authentication for user identity management.
- PostgreSQL Row Level Security policies.
- Protected database operations.
- Controlled access to uploaded product images.
- Server-side handling of payment credentials.
- Environment variables for sensitive configuration.
- Payment callback validation and transaction verification.

### Data Protection

Database policies should ensure that:

- Users can only modify records they are authorized to access.
- Sellers can manage their own product listings.
- Unauthorized users cannot access protected seller functionality.
- Sensitive payment information is not exposed to the frontend.

---

## 🚀 Getting Started

Follow the instructions below to set up SokoHub on your local development environment.

### Prerequisites

Before installing the project, ensure you have:

- [Node.js](https://nodejs.org/) installed.
- npm installed.
- [Git](https://git-scm.com/) installed.
- A [Supabase](https://supabase.com/) account.
- A [Safaricom Daraja Developer](https://developer.safaricom.co.ke/) account.

### 1. Clone the Repository

```bash
git clone https://github.com/Oohboychild/mpesa-marketplace.git
```

### 2. Navigate to the Project Directory

```bash
cd mpesa-marketplace
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

Add the environment variables required by your application.

---

## ⚙️ Environment Configuration

The following is an example configuration template.

```env
# ==================================
# SUPABASE CONFIGURATION
# ==================================

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# ==================================
# SAFARICOM DARAJA API
# ==================================

MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_SHORTCODE=
MPESA_PASSKEY=
MPESA_CALLBACK_URL=
MPESA_ENVIRONMENT=sandbox
```

### Environment Variable Description

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public client key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side Supabase service key |
| `MPESA_CONSUMER_KEY` | Daraja API consumer key |
| `MPESA_CONSUMER_SECRET` | Daraja API consumer secret |
| `MPESA_SHORTCODE` | M-Pesa business shortcode |
| `MPESA_PASSKEY` | STK Push passkey |
| `MPESA_CALLBACK_URL` | Payment callback endpoint |
| `MPESA_ENVIRONMENT` | Daraja environment configuration |

**Security Notice:**

- Never commit `.env.local` to GitHub.
- Never expose your Supabase service-role key.
- Never expose your Daraja consumer secret or passkey.
- Keep sensitive credentials strictly on the server side.
- Use sandbox credentials during development.

Use the exact variable names configured in your source code. The names above are a documentation template and should be adjusted if your implementation differs.

---

## ▶️ Running the Application

Once dependencies and environment variables are configured, start the development server.

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

To run the development server with Turbopack, use the script configured in your `package.json`.

---

## 📁 Project Structure

The application follows a Next.js App Router structure.

An illustrative project structure is shown below. Actual directories may differ depending on the implementation.

```text
sokohub/
│
├── public/
│   └── assets/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── mpesa/
│   │   │
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── seller/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── marketplace/
│   │   └── shared/
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   └── mpesa/
│   │
│   └── types/
│
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🛣️ Future Improvements

SokoHub is designed with room for further development and expansion.

Potential future improvements include:

- 🛍️ Shopping cart and checkout functionality.
- 📦 Order management and tracking.
- 💰 Direct M-Pesa payments for product purchases.
- ⭐ Product ratings and customer reviews.
- 💬 Buyer-seller messaging.
- 🔍 Advanced product search and filtering.
- ❤️ Wishlist and saved products.
- 📊 Seller analytics and dashboard.
- 🔔 Real-time order and payment notifications.
- 🛡️ Advanced marketplace moderation and administration.
- 🚀 Production deployment and performance optimization.

---

## 🤝 Contributing

Contributions, suggestions and improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "Add: your feature description"
```

4. Push your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request describing your changes.

---

## 👨‍💻 Developer

### Built by Prime Devs

**Prime Devs** is a technology and software development company focused on designing, developing and delivering modern digital solutions.

We transform ideas into powerful digital experiences through innovation, thoughtful engineering and reliable software.

**Turning Ideas into Powerful Digital Experiences.**

---

## 📄 License

No license has currently been specified for this project.

A suitable open-source or proprietary license should be selected before redistributing the software.

---

## 🛍️ SokoHub — Your Marketplace. Your Opportunity.

**Buy. Sell. Grow.**

*Innovating Today. Building Tomorrow.*