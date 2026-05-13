# DagnewCart E-commerce Website

A modern, responsive e-commerce website built with HTML, CSS, and JavaScript. Features a clean UI with product catalog, shopping cart, wishlist, and user account management.

## Features

- **Product Catalog**: Browse products by categories with detailed information, ratings, and reviews
- **Shopping Cart**: Add/remove items, update quantities, and persist cart data locally
- **Wishlist and Compare**: Save favorite items and compare products side-by-side
- **User Authentication**: Simulated login/register with user profiles
- **Search Functionality**: Search products with category filters and trending suggestions
- **Currency and Language Support**: Switch between currencies (USD, EUR, GBP, JPY) and languages
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark Mode Support**: Toggle between light and dark themes
- **Hero Slider**: Dynamic product showcases with countdown timers and features
- **Flash Sales**: Time-limited offers with countdown timers
- **Newsletter Subscription**: Email signup with validation
- **Social Login**: Simulated Google and Facebook login options
- **Toast Notifications**: Real-time feedback for user actions
- **Back to Top**: Smooth scrolling navigation

## Project Structure

### Files Overview

- **`index.html`**: Main HTML structure containing the entire website layout, including header, navigation, hero section, product grids, footer, and modals
- **`script.js`**: JavaScript file handling all interactive functionality, data management, and UI updates
- **`style.css`**: CSS stylesheet defining the visual design, responsive layouts, and animations
- **`README.md`**: This documentation file

### Detailed File Breakdown

#### index.html
The main HTML file includes:
- **Head Section**: Meta tags, title, external font and icon links, and CSS import
- **Preloader**: Loading animation shown on page load
- **Announcement Bar**: Promotional messages with close functionality
- **Top Header**: Currency/language selectors and utility links
- **Main Header**: Logo, search bar with suggestions, and user action buttons (wishlist, compare, cart, account)
- **Navigation**: Mega menu with categories and promotional banners
- **Hero Section**: Dynamic slider showcasing featured products with countdowns
- **Features Banner**: Key selling points (free shipping, returns, etc.)
- **Categories Section**: Grid of product categories
- **Flash Sale Section**: Limited-time offers with countdown
- **Featured Products**: Filterable product grid
- **Promo Banner**: Call-to-action banner
- **New Arrivals**: Latest products section
- **Testimonials**: Customer reviews slider
- **Brands Section**: Partner brands display
- **Newsletter**: Email subscription form
- **Footer**: Comprehensive site links, contact info, and social media
- **Modals**: Shopping cart sidebar, quick view modal, login/register modal
- **Back to Top Button**: Scroll-to-top functionality
- **Toast Container**: Notification system

#### script.js
The JavaScript file contains:
- **Global Variables**: Cart, wishlist, compare lists, user preferences, and product data
- **Currency Exchange Rates**: Static rates for multi-currency support
- **Product Data**: Array of product objects with details, pricing, and specifications
- **Initialization Functions**: DOM ready handlers, preloader management
- **UI Functions**: Modal controls, sidebar toggles, form validations
- **Cart Management**: Add/remove/update items, calculate totals, persist to localStorage
- **Search and Filter**: Product search, category filtering, trending suggestions
- **Hero Slider**: Auto-play, manual navigation, countdown timers
- **User Authentication**: Simulated login/register with localStorage persistence
- **Theme Management**: Dark/light mode toggle with preference saving
- **Notification System**: Toast messages for user feedback
- **Responsive Handlers**: Mobile menu, touch events, viewport adjustments
- **Data Persistence**: All user data saved to browser localStorage

#### style.css
The CSS file includes:
- **CSS Variables**: Color palette, spacing, transitions, and breakpoints
- **Reset and Base Styles**: Box-sizing, typography, and global resets
- **Layout Components**: Container, grid systems, flexbox utilities
- **Header Styles**: Top header, main header, navigation with mega menus
- **Hero Section**: Slider animations, overlay effects, countdown styling
- **Product Grids**: Card layouts, hover effects, responsive grids
- **Modals and Sidebars**: Overlay backgrounds, animations, form styling
- **Buttons and Forms**: Consistent button styles, input designs, validation states
- **Footer and Newsletter**: Multi-column layouts, social links
- **Responsive Design**: Media queries for tablet and mobile breakpoints
- **Animations**: Loading spinners, slide transitions, hover effects
- **Accessibility**: Focus states, screen reader support, high contrast options

## Technologies Used

- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Flexbox, Grid, CSS Variables, and animations
- **JavaScript (ES6+)**: Modern JS features, DOM manipulation, localStorage
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Poppins and Montserrat font families
- **Unsplash Images**: High-quality product and banner images

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/DAVM-2119/E-COMMERCE.git
   ```
2. Navigate to the project directory:
   ```bash
   cd ecommerce
   ```
3. Open `index.html` in a web browser (no server required for front-end demo)

## Usage

- **Browsing**: Use the navigation menu or search bar to explore products
- **Shopping**: Click "Add to Cart" on products, view cart via the cart icon
- **Account**: Click "Sign In" to access simulated user features
- **Customization**: Change currency/language in the top header
- **Mobile**: The site is fully responsive - test on different screen sizes

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- Backend API integration
- Payment gateway implementation
- User authentication with real accounts
- Product reviews and ratings system
- Inventory management
- Order tracking
- Multi-language support with translations
- Progressive Web App (PWA) features
