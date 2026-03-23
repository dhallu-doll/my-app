# ShopHub - Mini E-Commerce Application

A modern, fully-functional mini e-commerce web application built with React. This project demonstrates best practices in React development including hooks, context API for state management, routing, and responsive design.

![React](https://img.shields.io/badge/React-19.2-blue?style=flat-square)
![React Router](https://img.shields.io/badge/React%20Router-6.x-red?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 🎯 Features

- **Product Listing**: Display 8 dummy products in a responsive grid
- **Shopping Cart**: Add, remove, and manage products with quantity controls
- **LocalStorage Persistence**: Cart data is automatically saved and recovered from browser storage
- **Checkout**: Simulate payment process with success confirmation
- **Responsive Design**: Fully responsive layout for mobile, tablet, and desktop devices
- **Modern UI**: Clean, professional interface with smooth animations and transitions
- **Context API**: Global cart state management without prop drilling
- **React Router**: Client-side routing for seamless navigation

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation bar with cart count badge
│   ├── ProductList.js     # Grid display of all products
│   ├── ProductCard.js     # Individual product card component
│   └── Cart.js            # Shopping cart with item management
├── context/
│   └── CartContext.js     # Global cart state management with localStorage
├── pages/
│   ├── Home.js            # Product listing page
│   └── CartPage.js        # Shopping cart page
├── styles/
│   ├── Navbar.css         # Navigation styling
│   ├── ProductList.css    # Product grid styling
│   ├── ProductCard.css    # Product card styling
│   ├── Cart.css           # Cart page styling
│   └── Home.css           # Home page styling
├── App.js                 # Main app with routing setup
├── App.css                # Global app styles
└── index.js               # React DOM render entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory** (if not already there):
```bash
cd my-app
```

2. **Install dependencies**:
```bash
npm install
```

This will install all required packages including:
- `react` - UI library
- `react-dom` - React rendering
- `react-router-dom` - Client-side routing
- `react-scripts` - Build and development tools

3. **Start the development server**:
```bash
npm start
```

The application will automatically open in your default browser at `http://localhost:3000`

### Build for Production

To create an optimized production build:

```bash
npm run build
```

This creates a `build/` folder with minified and optimized files ready for deployment.

## 🎨 UI/UX Highlights

### Design Features
- **Gradient Color Scheme**: Modern purple-blue gradient for primary actions
- **Responsive Grid**: Products adapt to 4, 3, 2, or 1 column layout based on screen size
- **Smooth Animations**: Hover effects, fade-ins, and transitions throughout
- **Accessibility**: Semantic HTML, proper color contrast, and keyboard navigation
- **Mobile-First**: Optimized experience on all device sizes

### Key Interactions
- **Add to Cart**: Instant feedback with button animations
- **Cart Badge**: Real-time update of cart item count in navbar
- **Quantity Controls**: ± buttons for easy quantity adjustment
- **Remove Items**: Clear visual delete button for cart items
- **Checkout Flow**: Simulated payment with success message
- **Auto-Redirect**: Return to home page after successful checkout

## 💾 Data Management

### Cart Structure
```javascript
{
  id: 1,
  name: "Product Name",
  price: 2999,
  image: "https://via.placeholder.com/150",
  quantity: 2
}
```

### LocalStorage
- **Key**: `cart`
- **Format**: JSON stringified array of cart items
- **Persistence**: Automatically loaded on app launch, saved on every change

## 🛍️ Product Catalog

The application comes with 8 pre-loaded dummy products:

1. **Wireless Headphones** - ₹2,999
2. **Smart Watch** - ₹4,999
3. **USB-C Cable** - ₹599
4. **Phone Case** - ₹499
5. **Screen Protector** - ₹299
6. **Phone Stand** - ₹799
7. **Wireless Charger** - ₹1,299
8. **Power Bank** - ₹1,999

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above (4-column grid)
- **Tablet**: 768px to 1023px (3-column grid)
- **Mobile**: 480px to 767px (2-column grid)
- **Small Mobile**: Below 480px (2-column grid, optimized spacing)

## 🔧 Component Documentation

### Navbar
Displays the site logo and navigation links. Shows real-time cart item count in a badge.

**Props**: None (uses CartContext)

### ProductList
Renders a responsive grid of products.

**Props**:
- `products` (Array): Array of product objects

### ProductCard
Displays individual product with image, name, price, and add to cart button.

**Props**:
- `product` (Object): Product data object

### Cart
Manages shopping cart display, quantity adjustments, and checkout process.

**Props**: None (uses CartContext)

### CartContext
Provides global cart state and methods:
- `cart`: Array of cart items
- `addToCart(product)`: Add product or increase quantity
- `removeFromCart(id)`: Remove product from cart
- `updateQuantity(id, quantity)`: Update product quantity
- `clearCart()`: Clear entire cart

## 🎯 How It Works

1. **Browse Products**: Users land on the home page with featured products
2. **Add to Cart**: Clicking "Add to Cart" adds items or increases quantity
3. **View Cart**: Click "Cart" in navbar to view shopping cart
4. **Manage Quantity**: Use +/- buttons to adjust quantities
5. **Remove Items**: Click trash icon to remove items
6. **Checkout**: Click "Proceed to Checkout" to simulate payment
7. **Success**: Shows success message and clears cart after 3 seconds
8. **Persistence**: Cart is saved to localStorage and recovered on page refresh

## 🔄 State Management Flow

```
CartContext (Global State)
    ↓
CartProvider (Wraps App)
    ↓
Components consume via useContext
    ↓
localStorage (Persistence)
```

## 🎨 CSS Highlights

- **CSS Grid**: For responsive product layout
- **Flexbox**: For component arrangement
- **CSS Gradients**: Modern purple gradient for branding
- **Transitions**: Smooth animations for interactions
- **Media Queries**: Responsive design for all screen sizes
- **CSS Variables**: Consistent spacing and colors (can be enhanced)

## 📦 Dependencies

```json
{
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "react-router-dom": "^6.x",
  "react-scripts": "5.0.1"
}
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Future Enhancements

- Backend API integration for real products
- User authentication and accounts
- Order history and tracking
- Product search and filtering
- Customer reviews and ratings
- Wishlist functionality
- Multiple payment gateway integration
- Email notifications
- Admin dashboard for product management

## 🐛 Troubleshooting

### Cart not persisting?
- Check if localStorage is enabled in your browser
- Open DevTools → Application → LocalStorage to verify data

### Products not showing?
- Ensure placeholder images are loading (check network tab)
- Verify Home.js product data is correctly defined

### Routing not working?
- Ensure BrowserRouter is wrapping your app in App.js
- Check that react-router-dom is installed

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Development Tips

### To add more products:
Edit `src/pages/Home.js` and add new objects to the `products` array:
```javascript
{
  id: 9,
  name: "New Product",
  price: 999,
  image: "https://via.placeholder.com/150",
}
```

### To change colors:
Update gradient values in CSS files:
- Navbar: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`

### To modify cart taxes:
Edit `src/components/Cart.js` line: `(totalPrice * 0.18)` to desired tax percentage.

## 🤝 Contributing

Feel free to fork this project, make improvements, and submit pull requests. Contributions are welcome!

## 💬 Support

For issues or questions, please open an issue in the repository.

---

**Happy Shopping! 🛒**

Built with ❤️ using React
