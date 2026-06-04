# PopX - Premium Account Management Platform

A modern, fully-responsive React application built with cutting-edge technologies for seamless user authentication and account management.

## 🌟 Features

- **Pixel-Perfect Design**: Matches the provided Adobe XD design specifications exactly
- **Smooth Navigation**: Seamless page transitions with React Router
- **Responsive Layout**: Mobile-first design with centered viewport on all screen sizes
- **Form Validation**: Comprehensive form validation on signup and login
- **Local Storage**: Persistent user session management
- **Modern UI**: Built with Tailwind CSS for elegant, maintainable styling
- **Interactive Elements**: Floating animations and hover effects for enhanced UX
- **Professional Code**: Clean, well-organized, and thoroughly documented code

## 📱 Pages

1. **Welcome Screen** (`/`)
   - Welcome message with PopX branding
   - Decorative numbered circles animation
   - Call-to-action buttons for signup and login

2. **Login Screen** (`/login`)
   - Email and password input fields
   - Form validation
   - Navigation to signup page
   - Redirect to account settings on successful login

3. **Signup Screen** (`/signup`)
   - Comprehensive registration form
   - Full Name, Phone Number, Email, Password fields
   - Company Name input
   - Agency question with radio buttons
   - Form validation with required field indicators
   - Redirect to account settings on successful signup

4. **Account Settings** (`/account-settings`)
   - User profile display with avatar
   - User information (name, email)
   - Edit profile and logout buttons
   - Protected route (redirects to home if not logged in)

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/popx-app.git
   cd popx-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The application will open at `http://localhost:3000`

## 🚀 Deployment

### Deploying to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect it's a React app
   - Click "Deploy"

3. **Your app is live!**
   Vercel will provide you with a live URL

### Alternative: Build and Deploy Locally

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📁 Project Structure

```
popx-app/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Welcome.jsx
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   └── AccountSettings.jsx
│   ├── App.js
│   ├── index.css
│   └── index.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## 🎨 Design System

### Colors
- **Primary**: `#1F3A93` (Deep Blue)
- **Secondary**: `#C9A961` (Gold/Amber)
- **Light Gray**: `#F5F5F5`
- **Dark Gray**: `#6B7280`
- **Border Gray**: `#E5E7EB`

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Heading Sizes**: 32px (h1), 24px (h2)
- **Body Text**: 14px-16px

### Components
- **Buttons**: Full-width with hover effects
- **Input Fields**: Bordered with focus states
- **Radio Buttons**: Custom styled with label text
- **Decorative Elements**: Animated floating circles

## 🔐 User Session Management

The application uses browser's `localStorage` to maintain user sessions:

```javascript
// User data structure
{
  fullName: string,
  email: string,
  phoneNumber: string,
  password: string,
  companyName: string,
  isAgency: 'yes' | 'no',
  isLoggedIn: boolean
}
```

## 🌐 Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## 📄 Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner in interactive watch mode

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ for premium user experiences.

## 🙏 Acknowledgments

- Design inspiration from Adobe XD mockups
- Built with modern React best practices
- Styled with Tailwind CSS utility classes

## 📞 Support

For support, email support@popx.com or open an issue on GitHub.

---

**Repository**: [https://github.com/yourusername/popx-app](https://github.com/yourusername/popx-app)
