# Social Media App

A modern, feature-rich social media application built with Next.js 16, React 19, and TypeScript. This application provides a complete social networking experience with user profiles, posts, feeds, follow/unfollow functionality, and more.

## ✨ Features

### User Management

- 🔐 **Authentication & Authorization** - Secure user authentication system
- 👤 **User Profiles** - Customizable user profiles with bio and avatar
- 👥 **Follow System** - Follow/unfollow users with real-time updates
- 📊 **Followers & Following Lists** - View and manage connections

### Content Management

- 📝 **Create Posts** - Share thoughts and updates
- 🗑️ **Delete Posts** - Remove posts with confirmation dialog
- 📰 **Timeline Feed** - View posts from followed users
- 💬 **Post Interactions** - Like, comment, and share posts

### User Experience

- 🎨 **Modern UI** - Built with Radix UI and Tailwind CSS
- 🌓 **Dark Mode** - Theme switching with next-themes
- 📱 **Responsive Design** - Mobile-first, works on all devices
- ⚡ **Optimistic Updates** - Instant UI feedback for better UX
- 🔄 **Real-time Updates** - Live data synchronization

## 🛠️ Tech Stack

### Core

- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety

### State Management & Data Fetching

- **[@tanstack/react-query](https://tanstack.com/query)** - Server state management
- **[@reduxjs/toolkit](https://redux-toolkit.js.org/)** - Client state management
- **[redux-persist](https://github.com/rt2zz/redux-persist)** - Persist Redux state

### UI & Styling

- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS
- **[Radix UI](https://www.radix-ui.com/)** - Headless UI components
- **[Lucide React](https://lucide.dev/)** - Icon library
- **[next-themes](https://github.com/pacocoursey/next-themes)** - Theme management
- **[Sonner](https://sonner.emilkowal.ski/)** - Toast notifications

### Forms & Validation

- **[React Hook Form](https://react-hook-form.com/)** - Form management
- **[Zod](https://zod.dev/)** - Schema validation
- **[@hookform/resolvers](https://github.com/react-hook-form/resolvers)** - Form validation integration

### Utilities

- **[Axios](https://axios-http.com/)** - HTTP client
- **[date-fns](https://date-fns.org/)** - Date manipulation
- **[clsx](https://github.com/lukeed/clsx)** & **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** - Class name utilities

### Development Tools

- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[TypeScript ESLint](https://typescript-eslint.io/)** - TypeScript linting

## 📁 Project Structure

```
social-media-app/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (private)/         # Protected routes
│   │   │   ├── post/          # Post management
│   │   │   ├── profile/       # User profile
│   │   │   └── [username]/    # User profile by username
│   │   ├── (public)/          # Public routes
│   │   │   └── timeline/      # Public timeline
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable components
│   │   └── ui/                # UI components
│   ├── features/              # Feature-specific code
│   ├── hooks/                 # Custom React hooks
│   │   ├── useFeed.ts        # Feed data hook
│   │   ├── useFollow.ts      # Follow/unfollow hook
│   │   └── ...
│   ├── lib/                   # Utility libraries
│   ├── providers/             # Context providers
│   ├── services/              # API services
│   │   ├── feed.service.ts   # Feed API
│   │   ├── follow.service.ts # Follow API
│   │   └── ...
│   └── types/                 # TypeScript types
│       ├── feed.type.ts
│       ├── follow.type.ts
│       └── ...
├── public/                    # Static assets
├── .env                       # Environment variables
├── components.json            # shadcn/ui config
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd social-media-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   NEXT_PUBLIC_API_URL=your_api_url_here
   ```

4. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 🧩 Key Features Implementation

### Follow/Unfollow System

The app implements a robust follow/unfollow system with:

- Optimistic UI updates for instant feedback
- Real-time follower/following count updates
- Dynamic button states (Follow ↔ Following)
- Integration across profile pages and user lists

### Post Management

- Create and delete posts with confirmation dialogs
- Rich post display with user information
- Skeleton loading states for better UX

### Feed System

- Personalized timeline based on followed users
- Infinite scroll support
- Real-time updates using React Query

## 🎨 UI Components

This project uses **shadcn/ui** components, which are:

- Built on Radix UI primitives
- Fully customizable and accessible
- Styled with Tailwind CSS

To add new components:

```bash
npx shadcn@latest add [component-name]
```

## 📝 Code Style

This project follows:

- **ESLint** rules for code quality
- **Prettier** for consistent formatting
- **TypeScript** strict mode for type safety

Run linting:

```bash
npm run lint
```

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for all new files
3. Follow the component naming conventions
4. Write meaningful commit messages
5. Test your changes before submitting

## 📄 License

This project is private and proprietary.

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

---

Built with ❤️ using Next.js and React
