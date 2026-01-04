# Bcard - Your Digital Identity, Simplified

A modern digital business card web application built with React and Vite.

## 🚀 Features

- **Digital Business Cards**: Create and manage multiple business cards
- **QR Code Sharing**: Share your card instantly via QR code
- **Lead Management**: Track and manage your networking leads
- **Analytics Dashboard**: Monitor card views and engagement
- **Social Media Integration**: Link 24+ social media platforms
- **Theme Customization**: Personalize your card with custom colors
- **Mobile-First Design**: Optimized for mobile devices

## 📦 Quick Deploy to Vercel

### Option 1: Deploy via Vercel CLI (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Navigate to the project folder:
   ```bash
   cd bcard-app
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow the prompts - your app will be live in seconds!

### Option 2: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import this project folder
4. Vercel will auto-detect Vite and configure everything
5. Click "Deploy"

### Option 3: Deploy via GitHub

1. Push this code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project" → "Import Git Repository"
4. Select your repository
5. Click "Deploy"

## 🛠️ Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
bcard-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── vercel.json          # Vercel deployment config
└── README.md            # This file
```

## 🎨 Customization

- **Theme Color**: Edit the `themeColor` in the card data (default: #E53935)
- **Logo**: Replace the favicon.svg with your own logo
- **Branding**: Update text and images in App.jsx

## 📱 Screenshots

The app includes:
- Splash screen with animated logo
- Login/Register pages
- My Cards dashboard
- Share screen with QR code
- Lead management
- Analytics dashboard
- Card editor with shortcuts

## 🔧 Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Recharts** - Charts and analytics
- **CSS-in-JS** - Styling

## 📄 License

MIT License - feel free to use this for your projects!

---

Built with ❤️ for Bcard Digital Business Card
