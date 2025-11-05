# Wishful Linking 🎁

A modern wishlist application that lets you curate, save, and share your favorite jewelry pieces with friends and family. Perfect for birthdays, holidays, and special occasions.

## ✨ Features

- **Browse Products**: Explore a curated collection of jewelry pieces with beautiful imagery
- **Smart Filtering**: Filter products by category (rings, necklaces, earrings, bracelets, etc.)
- **Wishlist Management**: Add and remove items from your personal wishlist
- **Local Storage**: Your wishlist persists in the browser until you're ready to save
- **Share Wishlists**: Generate unique shareable links for your saved wishlists
- **Public View**: Recipients can view your wishlist and purchase items directly
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop devices
- **Toast Notifications**: Real-time feedback for all actions

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) (Icons)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)
- **Testing**: [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/react)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0 or higher
- **npm**: v9.0 or higher (or yarn/pnpm/bun)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/wishful-linking.git
cd wishful-linking
```

### 2. Install Dependencies

```bash
npm install
```

Or using your preferred package manager:

```bash
# Using yarn
yarn install

# Using pnpm
pnpm install

# Using bun
bun install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory with the provided credentials:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=<provided_in_email>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<provided_in_email>
\`\`\`

### 4. Run the Development Server

```bash
npm run dev
```

Or using your preferred package manager:

```bash
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## 🏗️ Project Structure

```
wishful-linking/
├── app/
│   ├── components/          # React components
│   │   ├── banner.tsx
│   │   ├── filter-section/  # Category filtering
│   │   ├── product-card/    # Product display
│   │   ├── ui/              # Reusable UI components
│   │   └── ...
│   ├── hooks/               # Custom React hooks
│   │   ├── use-carousel-scroll/
│   │   └── use-get-products/
│   ├── lib/                 # Utilities and helpers
│   │   ├── supabase-client.ts
│   │   ├── helpers.ts
│   │   └── utils.ts
│   ├── providers/           # Context providers
│   │   └── wishlist-provider.tsx
│   ├── types/               # TypeScript types
│   │   └── products.ts
│   ├── wishlist/            # Wishlist pages
│   │   ├── [id]/           # Public wishlist view
│   │   └── new/            # Create new wishlist
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── public/
│   └── images/             # Product and filter images
├── jest.config.mjs         # Jest configuration
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── package.json
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests
- `npm run test:watch` - Run Jest in watch mode

## 🎨 Key Features Explained

### Wishlist Management

- Items are stored in local storage until saved
- When saved, a unique shareable link is generated using nanoid
- Wishlists are stored in Supabase for persistence

### Product Filtering

- Interactive carousel-based category filter
- Real-time filtering without page reloads
- Smooth animations and transitions

### Sharing

- Each wishlist gets a unique URL: `/wishlist/[id]`
- Copy-to-clipboard functionality
- Public viewing without authentication

## 💡 Future Enhancements

- User authentication
- Product recommendations based on wishlist products
- Price tracking
- Multiple wishlist support
