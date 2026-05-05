# Kigali Tech Store

A full-featured e-commerce Single Page Application (SPA) built with Vue 3, featuring a Kigali/Rwanda-themed design. This project was developed for Level 3 Software Development Industrial Attachment.

## Features

- **Product Catalog**: Browse and search products from Fake Store API
- **Shopping Cart**: Add items, adjust quantities, and persist to localStorage
- **Wishlist**: Save favorite products for later
- **User Authentication**: Registration and login with localStorage persistence
- **Checkout**: Mock Stripe payment integration
- **Order History**: View past orders in user profile
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Kigali Theme**: Colors inspired by the Rwanda flag (blue, yellow, green)

## Tech Stack

- **Frontend**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Routing**: Vue Router 4
- **State Management**: Pinia
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **Payment**: @stripe/stripe-js (mock implementation)
- **API**: Fake Store API (https://fakestoreapi.com)

## Project Structure

```
src/
  assets/
  components/
    layout/
      Navbar.vue
      Footer.vue
    products/
      ProductCard.vue
    cart/
      CartItem.vue
    wishlist/
      WishlistItem.vue
    ui/
      LoadingSpinner.vue
      ToastNotification.vue
  composables/
    useToast.js
    useLocalStorage.js
  router/
    index.js
  services/
    api.js
    stripe.js
  stores/
    products.js
    cart.js
    wishlist.js
    auth.js
    orders.js
  views/
    Home.vue
    products/
      Products.vue
      ProductDetail.vue
    Cart.vue
    Wishlist.vue
    Checkout.vue
    auth/
      Login.vue
      Register.vue
    profile/
      Profile.vue
      Orders.vue
      Wishlist.vue
    NotFound.vue
  App.vue
  main.js
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/cyiza2007/kigali-tech-store.git
cd kigali-tech-store
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your Stripe public key to `.env`:
```
VITE_STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key_here
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Available Routes

- `/` - Home page
- `/products` - Product listing with filters
- `/products/:category` - Products by category
- `/products/:id` - Product details
- `/cart` - Shopping cart
- `/wishlist` - Wishlist
- `/checkout` - Checkout (requires authentication)
- `/login` - Login
- `/register` - Registration
- `/profile` - User profile (requires authentication)
- `/profile/orders` - Order history
- `/profile/wishlist` - Wishlist in profile

## Features Implementation

### Authentication
- Fake authentication system using localStorage
- User registration with email validation
- Login with email/password
- Protected routes with navigation guards

### Shopping Cart
- Add/remove items
- Increase/decrease quantities
- Persistent storage in localStorage
- Tax calculation (18%)
- Fixed shipping fee (2000 RWF)

### Payment
- Mock Stripe integration
- Test mode payment simulation
- Order creation and storage

### State Management
- Pinia stores for products, cart, wishlist, auth, and orders
- LocalStorage persistence for cart, wishlist, auth, and orders

## Deployment

### Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add environment variables in Netlify dashboard

### Vercel

1. Push your code to GitHub
2. Import your repository to Vercel
3. Configure build settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add environment variables

## Environment Variables

- `VITE_STRIPE_PUBLIC_KEY` - Your Stripe public key for payment processing

## API Used

- **Fake Store API**: https://fakestoreapi.com
  - Products endpoint: `/products`
  - Categories endpoint: `/products/categories`
  - Product details: `/products/:id`
  - Products by category: `/products/category/:category`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes as part of the Level 3 Software Development Industrial Attachment.

## Author

Developed as an industrial attachment project.

## Acknowledgments

- Fake Store API for providing product data
- Vue.js team for the excellent framework
- Tailwind CSS for the utility-first CSS framework
- Stripe for the payment integration solution
