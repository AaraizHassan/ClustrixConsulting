# Clustrix Consulting Website

A modern, production-ready consulting company website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file (copy from `.env.example`):
```bash
cp .env.example .env.local
```

3. Update environment variables:
```bash
CONTACT_RECEIVER_EMAIL=your-email@company.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Local Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The site will auto-reload when you edit files.

### Testing Locally

1. Visit all pages:
   - Home: http://localhost:3000/
   - Services: http://localhost:3000/services
   - About: http://localhost:3000/about
   - Industries: http://localhost:3000/industries
   - Contact: http://localhost:3000/contact

2. Test dark/light theme toggle in the header

3. Test responsive design:
   - Desktop (1920px+)
   - Tablet (768px)
   - Mobile (375px)

4. Test contact form submission

### Production Build

Build the application:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## 📁 Project Structure

```
/app                    # Next.js App Router pages
  /api                  # API routes (contact form)
  /about                # About page
  /services             # Services page
  /industries           # Industries page
  /contact              # Contact page
  layout.tsx            # Root layout with theme provider
  page.tsx              # Home page

/components             # Reusable React components
  Header.tsx            # Navigation header
  Footer.tsx            # Footer with contact info
  HeroSection.tsx       # Home page hero
  ServiceCard.tsx       # Service display card
  IndustryCard.tsx      # Industry card
  ContactForm.tsx       # Contact form component
  ... (other components)

/edit-here              # EDITABLE CONFIG FILES (for non-technical users)
  siteConfig.ts         # Company info, contact, social links
  services.ts           # Service definitions
  industries.ts         # Industry definitions
  navigation.ts         # Navigation menu items
  themeConfig.ts        # Brand colors

/public                 # Static assets
  /logo                 # Logo files
  /images               # Images and graphics
  favicon.ico           # Favicon

/styles
  globals.css           # Global styles and animations

/lib                    # Utility functions

.env.example            # Environment variables template
.env.local              # Local environment variables (git ignored)
.eslintrc.json          # ESLint configuration
tsconfig.json           # TypeScript configuration
tailwind.config.ts      # Tailwind CSS configuration
next.config.ts          # Next.js configuration
```

## ✏️ Editing Content

### For Non-Technical Users

**DO NOT edit page files directly.** Instead, edit files in `/edit-here/`:

#### Changing Company Information
Edit `/edit-here/siteConfig.ts`:
- Phone number
- Email address
- Physical address
- Social media links
- Logo path
- Company name
- Tagline

#### Changing Services
Edit `/edit-here/services.ts` to update:
- Service titles
- Descriptions
- Icons
- Highlights

#### Changing Industries
Edit `/edit-here/industries.ts` to modify:
- Industry titles
- Descriptions
- Icons

#### Changing Navigation Menu
Edit `/edit-here/navigation.ts` to:
- Add/remove menu items
- Change menu text
- Update links

#### Brand Colors
Edit `/edit-here/themeConfig.ts` to:
- Change brand colors
- Update theme settings

## 🎨 Design Features

- **Dark/Light Mode**: Toggle in header, persists across sessions
- **Responsive**: Works perfectly on mobile, tablet, and desktop
- **Animations**: Smooth scroll animations and gradient effects
- **Glassmorphism**: Modern card designs with backdrop blur
- **Performance**: Optimized images, code splitting, lazy loading
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## 🔧 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: lucide-react
- **Theme**: next-themes
- **Package Manager**: npm

## 📝 Environment Variables

Copy `.env.example` to `.env.local` and update:

```
CONTACT_RECEIVER_EMAIL=your-email@company.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000 (for dev, use production URL for deployment)
```

## 🚢 Deployment

### Deploy to Vercel

1. Push code to GitHub/GitLab/Bitbucket
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Set environment variables:
   - `CONTACT_RECEIVER_EMAIL`: Your email address
   - `NEXT_PUBLIC_SITE_URL`: Your production URL (e.g., https://clustrixconsulting.com)
5. Deploy

### Custom Domain

1. Go to Vercel project settings
2. Add custom domain
3. Follow DNS configuration steps

## 📧 Contact Form Setup

The contact form is fully functional. To set up email delivery:

1. **Option 1: Resend** (Recommended)
   - Sign up at [resend.com](https://resend.com)
   - Add `RESEND_API_KEY` to environment
   - Uncomment email sending code in `/app/api/contact/route.ts`

2. **Option 2: SendGrid**
   - Sign up at [sendgrid.com](https://sendgrid.com)
   - Use SendGrid API for email

3. **Option 3: Mailgun**
   - Similar setup to SendGrid

For development, form submissions are logged to console.

## 🔍 Performance & SEO

- Next.js automatic code splitting
- Image optimization with next/image
- SEO metadata on all pages
- Sitemap ready (add sitemap generator)
- Mobile-friendly responsive design
- Fast page load times

## 🆘 Troubleshooting

**Dev server won't start:**
- Delete `.next` folder
- Run `npm install` again
- Try `npm run dev`

**Styles not loading:**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server

**Dark mode not working:**
- Check browser console for errors
- Clear local storage
- Make sure next-themes is installed

**Contact form not working:**
- Check browser console for errors
- Verify API endpoint exists
- Check environment variables

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 📄 License

All rights reserved © 2026 Clustrix Consulting

---

**Questions or need help?** Check the `WEBSITE_EDITING_GUIDE.md` for detailed instructions on updating content.
