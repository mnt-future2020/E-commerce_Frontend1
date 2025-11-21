# eShop - Complete Ecommerce Platform

A comprehensive, modern ecommerce website built with Next.js 15 and Tailwind CSS, featuring a complete shopping experience with user authentication, product management, and checkout functionality.

## ✨ Features

### 🛍️ **Core Ecommerce Features**
- **Product Catalog**: Browse products with advanced filtering and sorting
- **Product Details**: Detailed product pages with ratings, reviews, and specifications
- **Shopping Cart**: Full cart management with quantity controls and pricing
- **Checkout Process**: Complete checkout flow with shipping and payment options
- **Search Functionality**: Advanced product search with real-time results
- **Wishlist**: Save favorite products for later purchase

### 👤 **User Management**
- **User Registration**: Complete signup process with validation
- **User Login**: Secure authentication with social login options
- **User Account**: Comprehensive account management dashboard
- **Password Recovery**: Forgot password functionality with email reset
- **Order History**: Track past orders and order status

### 🎨 **Modern UI/UX**
- **Responsive Design**: Optimized for all devices and screen sizes
- **Professional Design**: Clean, modern interface with consistent branding
- **Interactive Elements**: Smooth animations and hover effects
- **Accessibility**: WCAG compliant design patterns
- **Fast Performance**: Optimized loading and smooth navigation

### 📱 **Specialized Sections**
- **Brand Showcase**: Featured brand partnerships and collections
- **Category Sections**: Smartphones, Furniture, Digital Products, Kids, Fashion
- **Promotional Banners**: VR Experience, Black Friday, Gaming Cashback
- **Mobile App Promotion**: Download links and app features

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom components
- **Language**: TypeScript for type safety
- **Images**: Next.js Image optimization with Unsplash integration
- **Icons**: Heroicons and custom SVG icons
- **Fonts**: Geist Sans and Geist Mono

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ecommerce-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── app/                           # Next.js App Router pages
│   ├── (auth)/                   # Authentication pages
│   │   ├── login/                # User login
│   │   ├── register/             # User registration
│   │   └── forgot-password/      # Password recovery
│   ├── products/                 # Product pages
│   │   ├── [id]/                # Individual product details
│   │   └── page.tsx             # Product catalog
│   ├── cart/                     # Shopping cart
│   ├── checkout/                 # Checkout process
│   ├── account/                  # User account dashboard
│   ├── wishlist/                 # User wishlist
│   ├── search/                   # Search results
│   ├── blog/                     # Blog posts
│   ├── about/                    # About page
│   ├── contact/                  # Contact page
│   ├── terms/                    # Terms & conditions
│   ├── policy/                   # Return & shipping policy
│   └── layout.tsx               # Root layout
├── components/                   # Reusable React components
│   ├── Header.tsx               # Navigation header
│   ├── Footer.tsx               # Site footer
│   ├── Hero.tsx                 # Homepage hero
│   ├── CategorySection.tsx      # Category navigation
│   ├── BrandsSection.tsx        # Brand showcase
│   ├── ProductCard.tsx          # Product display card
│   ├── SmartphonesSection.tsx   # Smartphone products
│   ├── FurnitureSection.tsx     # Furniture products
│   ├── VRExperienceSection.tsx  # VR promotion
│   ├── BlackFridayBanner.tsx    # Sale banner
│   ├── AudioProductsSection.tsx # Audio products
│   ├── GamingCashbackBanner.tsx # Gaming promotion
│   ├── WatchesSection.tsx       # Watch products
│   ├── KidsSection.tsx          # Kids products
│   ├── DigitalProductsSection.tsx # Digital products
│   ├── WomensFashionSection.tsx # Women's fashion
│   ├── MobileAppSection.tsx     # App promotion
│   └── LoadingSpinner.tsx       # Loading component
├── lib/                         # Utility functions and data
│   └── data.ts                 # Mock product data
└── types/                       # TypeScript definitions
    └── index.ts                # Shared interfaces
```

## 📄 Pages Overview

### 🏠 **Main Pages**
- **Homepage** (`/`): Complete ecommerce homepage with all sections
- **Products** (`/products`): Product catalog with filtering and sorting
- **Product Details** (`/products/[id]`): Individual product pages
- **Search** (`/search`): Search results with filtering
- **Cart** (`/cart`): Shopping cart management
- **Checkout** (`/checkout`): Complete checkout process

### 👤 **User Pages**
- **Login** (`/login`): User authentication
- **Register** (`/register`): User registration
- **Account** (`/account`): User dashboard with tabs for profile, orders, addresses, settings
- **Wishlist** (`/wishlist`): Saved products
- **Forgot Password** (`/forgot-password`): Password recovery

### ℹ️ **Information Pages**
- **About** (`/about`): Company information
- **Contact** (`/contact`): Contact form and information
- **Blog** (`/blog`): Blog posts and articles
- **Terms** (`/terms`): Terms and conditions
- **Policy** (`/policy`): Return and shipping policies

## 🎨 Design System

### **Color Palette**
- **Primary**: Orange to Red gradient (`from-orange-400 to-red-500`)
- **Secondary**: Gray scale for text and backgrounds
- **Accent**: Blue for links and interactive elements
- **Success**: Green for positive actions
- **Warning**: Yellow for alerts
- **Error**: Red for errors

### **Typography**
- **Headings**: Bold, clear hierarchy
- **Body Text**: Readable, accessible font sizes
- **Interactive Elements**: Medium weight for buttons and links

### **Components**
- **Buttons**: Consistent styling with hover states
- **Cards**: Clean, shadowed containers
- **Forms**: Accessible inputs with proper validation
- **Navigation**: Clear, intuitive menu structure

## 🔧 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build optimized production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## 🚀 Deployment

The project is optimized for deployment on:

### **Recommended Platforms**
- **Vercel** (Optimal for Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**
- **DigitalOcean App Platform**

### **Environment Variables**
Create a `.env.local` file for environment-specific configurations:
```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_STRIPE_KEY=your_stripe_key
DATABASE_URL=your_database_url
```

## 🔄 Integration Guide

### **Backend Integration**
1. Replace mock data in `src/lib/data.ts` with API calls
2. Implement authentication with JWT or session management
3. Add payment processing (Stripe, PayPal, etc.)
4. Connect to database (PostgreSQL, MongoDB, etc.)
5. Implement order management system

### **State Management**
Consider adding:
- **Redux Toolkit** for complex state management
- **Zustand** for lightweight state management
- **React Query** for server state management

### **Additional Features**
- **Email Service** for notifications
- **Analytics** (Google Analytics, Mixpanel)
- **SEO Optimization** with Next.js SEO
- **Performance Monitoring** (Sentry, LogRocket)

## 📱 Mobile App

The website includes a mobile app promotion section with download links for:
- **iOS App Store**
- **Google Play Store**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Unsplash** for high-quality product images
- **Heroicons** for beautiful SVG icons

---

**eShop** - Your complete ecommerce solution built with modern web technologies. 🛍️✨