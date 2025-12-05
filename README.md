# MiloFin

An open-source comprehensive platform for helping you navigate the stock market, IPOs, and mutual funds with confidence.

## 🚀 Features

- **Dashboard** - Overview of your investments and market activity
- **Portfolio Management** - Track and manage your investment holdings
- **Watchlist** - Monitor stocks and funds you're interested in
- **Price Alerts** - Get notified when stocks reach target prices
- **IPO Tracking** - Stay updated with upcoming and current IPOs
- **User Authentication** - Secure login, signup, and password recovery
- **Responsive Design** - Beautiful UI with collapsible sidebar
- **Universal Search** - Quick search across all assets

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.x or higher
- npm or yarn package manager

## 🚦 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/milofin.git
   cd milofin
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
milofin/
├── src/
│   ├── app/
│   │   ├── auth/           # Authentication pages
│   │   ├── console/        # Main application pages
│   │   │   ├── dashboard/  # Dashboard overview
│   │   │   ├── portfolio/  # Portfolio management
│   │   │   ├── watchlist/  # Watchlist tracking
│   │   │   ├── alerts/     # Alert management
│   │   │   └── settings/   # User settings
│   │   ├── legal/          # Legal pages (privacy, terms, cookies)
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/
│   │   ├── ui/             # shadcn/ui components
│   │   ├── console-header.tsx   # Console header
│   │   ├── console-sidebar.tsx  # Console sidebar
│   │   ├── add-holding-dialog.tsx
│   │   ├── add-watchlist-dialog.tsx
│   │   └── create-alert-dialog.tsx
│   ├── contexts/
│   │   └── sidebar-context.tsx  # Sidebar state management
│   └── lib/
│       └── utils.ts        # Utility functions
├── public/
│   └── icons/              # Application icons
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔒 Security

If you discover any security-related issues, please follow our [Security Policy](SECURITY.md).

## 📝 Code of Conduct

Please read our [Code of Conduct](CODE_OF_CONDUCT.md) to keep our community approachable and respectable.

## 📜 Changelog

See [CHANGELOG.md](CHANGELOG.md) for a history of changes to this project.

## 👨‍💻 Author

**Hrudu**

## 🌟 Open Source

MiloFin is proudly open source! We believe in:
- Transparent development
- Community-driven improvements
- Free access for everyone
- Learning and collaboration

Feel free to fork, contribute, and help make MiloFin better for everyone!

## 🙏 Acknowledgments

- Thanks to all contributors who have helped shape MiloFin
- Built with amazing open-source technologies
- Special thanks to the Next.js, React, and Tailwind CSS communities

## 📧 Contact

For questions or support, please open an issue on GitHub.

## ⭐ Show Your Support

If you find MiloFin helpful, please consider giving it a star on GitHub!

---

Made with ❤️ by Hrudu | Open Source & Free Forever
