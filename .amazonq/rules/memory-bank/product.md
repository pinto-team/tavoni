# Product Overview

## Project Identity
**Taavoni Front** - A modern e-commerce frontend application for the Taavoni marketplace platform, built with Next.js 15, TypeScript, and Material-UI.

## Purpose & Value Proposition
Taavoni Front is a comprehensive e-commerce web application that provides a complete shopping experience for customers. It serves as the customer-facing interface for the Taavoni marketplace, enabling users to browse products, manage shopping carts, complete purchases, and manage their accounts. The application integrates with the Taavoni REST API to deliver real-time product data, order processing, and user management.

## Key Features & Capabilities

### Authentication & User Management
- User registration with OTP verification via mobile number
- Secure login/logout with JWT token-based authentication
- Password recovery and reset functionality
- Customer profile management (personal info, options, password updates)
- Session management with automatic token expiration handling

### Product Catalog & Discovery
- Dynamic product listing with pagination and sorting (lowest/highest price, most visited, most sales)
- Advanced product search with filters (categories, brands, price range, attributes)
- Product detail pages with comprehensive information (images, descriptions, variants, SKUs)
- Related products and recommendations
- Product reviews and ratings system
- Multi-shop marketplace support (products from different sellers)

### Shopping Experience
- Guest and authenticated shopping cart management
- Cart persistence using temp_id (UUID) for guests and customer_id for authenticated users
- Real-time cart updates and synchronization
- Product variant selection (size, color, etc.)
- Quantity management and stock validation

### Checkout & Orders
- Multi-step checkout flow (cart → shipment → payment)
- Address management (create, update, delete, select shipping address)
- Multiple payment methods support (online payment, wallet, cash on delivery)
- Discount code application
- Order insurance options
- Order creation and tracking
- Order history and status updates
- Order notes and customer communication

### Content & Information
- Blog/post system with categories and tags
- Static pages (about, terms, privacy policy)
- FAQ section
- Brand pages and listings
- Product category pages with mega menu navigation
- Regional content support

### Customer Dashboard
- Order history and tracking
- Address book management
- Profile settings and preferences
- Transaction history
- Notification center
- Support ticket system (create, view, respond to tickets)

### Additional Features
- Fully responsive design for mobile, tablet, and desktop
- RTL (Right-to-Left) support for Persian language
- Internationalization (i18n) with Persian translations
- Real-time notifications via WebSocket (Pusher)
- File upload functionality (profile images, ticket attachments)
- Search history tracking
- Product comparison and wishlist capabilities
- Dynamic homepage with banners, featured products, and promotional content

## Target Users & Use Cases

### Primary Users
- **Customers**: End-users shopping for products across multiple categories
- **Guest Shoppers**: Non-authenticated users browsing and adding items to cart
- **Registered Users**: Authenticated customers with full account features

### Key Use Cases
1. **Product Discovery**: Browse categories, search products, filter by attributes
2. **Shopping Journey**: Add to cart → checkout → payment → order confirmation
3. **Account Management**: Register, login, manage profile and addresses
4. **Order Tracking**: View order history, track shipments, add notes
5. **Customer Support**: Create support tickets, communicate with support team
6. **Content Consumption**: Read blog posts, view brand pages, access FAQs

## Technical Highlights
- Built on Next.js 15 App Router for optimal performance and SEO
- TypeScript for type safety and developer experience
- Material-UI (MUI) for consistent, accessible UI components
- React Context API for state management (Auth, Cart, Settings, ShopData)
- Axios for HTTP requests with interceptors for auth and error handling
- React Query (@tanstack/react-query) for server state management
- Comprehensive API integration with Taavoni backend
- Docker support for containerized deployment
