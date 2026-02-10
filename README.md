# 👟 ZapSoe Official Store

A modern, responsive shoe e-commerce website featuring multiple brand collections, shopping cart functionality, and category-based product filtering. Built with vanilla HTML, CSS, and JavaScript.

![ZapSoe Store](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🌟 Features

- **User Authentication** - Demo login system for secure access
- **Shopping Cart** - Add, remove, and manage products with LocalStorage persistence
- **Multiple Brands** - Nike, Adidas, Converse, Vans, New Balance, Puma, Under Armour
- **Category Filtering** - Browse by Men, Women, and Kids categories
- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Checkout System** - Complete order processing workflow
- **New Arrivals Section** - Showcase latest products
- **Contact Page** - Customer support and inquiries

## 🚀 Demo

**Demo Credentials:**
- Email: `demo@zapsoe.com`
- Password: `demo123`

## 📁 Project Structure

```
ShoeShop/
├── index.html              # Login page (entry point)
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── script.js          # Core functionality
│   └── checkout.js        # Checkout logic
├── pages/
│   ├── home.html          # Home page
│   ├── brand.html         # Brand listing
│   ├── checkout.html      # Checkout page
│   ├── men.html           # Men's category
│   ├── women.html         # Women's category
│   ├── kids.html          # Kids' category
│   ├── newarrivals.html   # New arrivals
│   ├── kontak.html        # Contact page
│   └── [brand pages]      # Individual brand pages
├── img/
│   ├── women-footwear/    # Women's product images
│   └── [brand images]     # Product and logo images
├── README.md
└── LICENSE
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (Vanilla)** - No frameworks or libraries
- **LocalStorage API** - Cart data persistence
- **Font Awesome** - Icons

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/PiyushJi040/ZapSoe.git
   ```

2. **Navigate to project directory**
   ```bash
   cd ZapSoe
   ```

3. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```

4. **Access the application**
   - Open `http://localhost:8000` in your browser
   - Login with demo credentials

## 🎯 Usage

1. **Login** - Use demo credentials to access the store
2. **Browse Products** - Navigate through categories or brands
3. **Add to Cart** - Click "Add to Cart" on any product
4. **View Cart** - Click the cart icon to see selected items
5. **Checkout** - Proceed to checkout and complete your order
6. **Logout** - Use the logout button to exit

## 🌐 Pages Overview

| Page | Description |
|------|-------------|
| `index.html` | Login/Authentication page |
| `home.html` | Main landing page with featured products |
| `brand.html` | All available brands showcase |
| `men.html` | Men's footwear collection |
| `women.html` | Women's footwear collection |
| `kids.html` | Kids' footwear collection |
| `newarrivals.html` | Latest product releases |
| `checkout.html` | Order completion page |
| `kontak.html` | Contact and support |

## 🎨 Brands Featured

- Nike
- Adidas
- Converse
- Vans
- New Balance
- Puma
- Under Armour

## 📱 Responsive Breakpoints

- **Desktop**: > 1200px
- **Tablet**: 768px - 1200px
- **Mobile**: < 768px

## 🔧 Customization

### Adding New Products

Edit the respective HTML file and add a product card:

```html
<div class="product-card">
    <img src="../img/product-image.jpg" alt="Product Name">
    <h3>Product Name</h3>
    <p>Category</p>
    <p>Color/Description</p>
    <p class="price">₹X,XXX</p>
    <p>⭐️⭐️⭐️⭐️⭐️ (reviews)</p>
    <button class="add-to-cart">Add to Cart</button>
</div>
```

### Modifying Styles

Edit `css/style.css` to customize colors, fonts, and layouts.

### Updating Cart Logic

Modify `js/script.js` and `js/checkout.js` for cart functionality changes.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Piyush Ji**
- GitHub: [@PiyushJi040](https://github.com/PiyushJi040)

## 🙏 Acknowledgments

- Font Awesome for icons
- All brand logos are property of their respective owners
- Product images used for demonstration purposes

## 📧 Contact

For questions or support, please visit the contact page or open an issue on GitHub.

---

⭐️ If you like this project, please give it a star on GitHub!
