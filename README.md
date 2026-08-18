<h1 align="center">🚗 CarTrip - Premium Car Rental Platform</h1>

<p align="center">
  A full-stack car rental application featuring vehicle fleet management, secure user authentication, and integrated payment processing.
</p>

## 🛣️ About The Project

CarTrip is an end-to-end e-commerce solution for renting premium vehicles. It provides a seamless booking experience for customers and a comprehensive administrative dashboard for the business owner to manage the fleet, track reservations, and monitor revenue.

### 🛠️ Built With

* **Frontend:** Next.js 15, React, Tailwind CSS
* **Backend:** Next.js Server Actions, Node.js
* **Database & ORM:** PostgreSQL, Prisma
* **Authentication:** Clerk
* **Payments:** Stripe API

## ✨ Key Features

- **💳 Secure Checkout:** Fully integrated Stripe payment gateway to handle secure transactions and booking confirmations.
- **🔐 User Authentication:** Robust identity management using Clerk, supporting social logins and secure user sessions.
- **📊 Admin Dashboard:** Complete CRUD operations for fleet management, allowing administrators to add, edit, or remove vehicles.
- **🔍 Advanced Filtering:** Dynamic search capabilities for users to filter vehicles by type, price, and availability.
- **📱 Fully Responsive:** Optimized for both desktop and mobile viewing.

## 🧠 Architecture & Learnings

- **Payment Gateway Integration:** Working with the Stripe API taught me how to securely handle webhooks, manage checkout sessions, and ensure data consistency between the payment provider and my database.
- **Data Modeling with Prisma:** Designed relational database schemas in PostgreSQL to link Users, Vehicles, and Bookings efficiently.
- **Next.js Server Actions:** Utilized the latest Next.js features to handle form submissions and database mutations securely on the server, minimizing client-side JavaScript.

## 🚀 Getting Started

\```bash
git clone https://github.com/Osvaldorg/rental-cars.git
npm install

# Push the Prisma schema to your database
npx prisma db push

npm run dev
\```

