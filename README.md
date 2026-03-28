# 100XAI - AI Marketing SaaS Platform

A modern, production-ready SaaS website for an AI-powered marketing automation platform.

## Features

### Pages
- **Home** - Stunning hero section with features, stats, and benefits
- **Pricing** - Three-tier pricing plans (Starter, Pro, Enterprise)
- **Features** - Comprehensive feature showcase with AI capabilities
- **Dashboard** - Full analytics dashboard with charts and metrics
- **Login/Signup** - Authentication pages with social login options
- **Contact** - Contact form with business information

### Technology Stack
- **React 18** with TypeScript
- **React Router 7** for navigation
- **Tailwind CSS v4** for styling
- **Motion** (Framer Motion) for animations
- **Recharts** for data visualization
- **Lucide React** for icons
- **Radix UI** components for accessible UI

### Key Features
- 🎨 Modern dark theme with gradient accents
- 📱 Fully responsive design
- ⚡ Fast and optimized performance
- 🎭 Smooth animations and transitions
- 📊 Interactive analytics dashboard
- 🔐 Authentication UI (mock implementation)
- 💳 Pricing page with 3 tiers
- 📧 Contact form with toast notifications

## Pages Overview

### Home Page
- Hero section with CTA buttons
- Statistics showcase (100X Growth, 10K+ Users, etc.)
- Feature cards highlighting AI capabilities
- How it works section
- Benefits showcase
- Call-to-action section

### Pricing Page
- Starter Plan: $49/month
- Pro Plan: $99/month (Most Popular)
- Enterprise Plan: $299/month
- All plans include 14-day free trial

### Dashboard
- Revenue & leads analytics chart
- Traffic sources pie chart
- Channel performance bar chart
- Recent campaigns overview
- Real-time statistics cards

## Mock Data & Backend

This is a frontend-only implementation with mock data. In a production environment, you would need to:

1. **Backend API** - Implement REST or GraphQL API endpoints
2. **Database** - Use PostgreSQL, MongoDB, or similar
3. **Authentication** - Implement JWT/OAuth authentication
4. **Payment Processing** - Integrate Stripe or similar
5. **Email Service** - Set up transactional emails

### Suggested Backend Stack
- Node.js/Express or Next.js API routes
- Supabase for database + auth
- Stripe for payments
- SendGrid/Resend for emails

## Development

The project uses Vite for fast development and building.

```bash
npm install
npm run dev
```

## Customization

### Colors
The app uses a dark theme with blue and purple gradients. To customize:
- Edit `/src/styles/theme.css` for color variables
- Gradient classes: `from-blue-500 to-purple-600`

### Content
- Update company info in `/src/app/components/Contact.tsx`
- Modify pricing tiers in `/src/app/components/Pricing.tsx`
- Change features in `/src/app/components/Features.tsx`

## Production Deployment

This app is ready to be deployed to:
- **Vercel** (recommended for React apps)
- **Netlify**
- **AWS Amplify**
- Any static hosting service

## Notes

- All images use Unsplash via the ImageWithFallback component
- Forms have mock submission handlers (console.log)
- Authentication redirects to dashboard without actual auth
- Dashboard uses static mock data for demonstrations

## License

This is a demo project created for illustrative purposes.
