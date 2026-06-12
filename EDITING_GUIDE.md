# 📖 COMPLETE WEBSITE EDITING GUIDE

## For Non-Technical Users - Anyone Can Do This!

Hello! This guide walks you through editing every part of your Clustrix Consulting website. **No coding required.** Just simple text changes.

---

## 🎯 Start Here: The 3 Most Important Things

### 1️⃣ Where to Edit
All files you can safely edit are in one folder: **`edit-here`**

```
📦 Your Project Folder
 └── 📁 edit-here  ← ONLY EDIT THESE FILES
     ├── siteConfig.ts
     ├── services.ts
     ├── industries.ts
     ├── navigation.ts
     └── themeConfig.ts
```

### 2️⃣ How to Open Files
1. Open **Visual Studio Code** (or Notepad)
2. Open your project folder
3. Look for the `edit-here` folder on the left side
4. Click any `.ts` file to open it

### 3️⃣ After Every Edit
1. **Save** with `Ctrl + S` (Windows) or `Cmd + S` (Mac)
2. **Refresh browser** with `F5`
3. Your changes appear instantly!

---

## 🏢 EDITING YOUR COMPANY INFORMATION

### File: `edit-here/siteConfig.ts`

This file has all your company details.

#### ✏️ Change Company Name

**Find this line:**
```
companyName: "Clustrix Consulting",
```

**Change to:**
```
companyName: "Your Company Name",
```

**Example:**
- From: `companyName: "Clustrix Consulting",`
- To: `companyName: "TechVision Solutions",`

---

#### ✏️ Change Email Address

**Find this line:**
```
email: "info@clustrixconsulting.com",
```

**Change to:**
```
email: "your-email@yourcompany.com",
```

**Important:** Replace the text between the quotes `""` but keep the quotes!

---

#### ✏️ Change Phone Number

**Find this line:**
```
phone: "+1 (555) 123-4567",
```

**Change to:**
```
phone: "+1 (555) 987-6543",
```

---

#### ✏️ Change Your Address

**Find this line:**
```
address: "123 Tech Boulevard, San Francisco, CA 94105, USA",
```

**Change to:**
```
address: "456 Main Street, New York, NY 10001, USA",
```

---

#### ✏️ Change Short Description

This is the tagline that appears in several places.

**Find this line:**
```
shortDescription: "Enterprise consulting and technology services for cloud, DevOps, security, and team augmentation",
```

**Change to:**
```
shortDescription: "Your company description goes here",
```

---

#### ✏️ Change Logo

**Steps:**
1. Get your logo image file (PNG, JPG, or SVG)
2. Put it in the `public` folder (same location as the current logo)
3. Open `edit-here/siteConfig.ts`
4. Find: `logoPath: "/logo.png",`
5. Change to: `logoPath: "/your-logo-name.png",`

**Example:**
- From: `logoPath: "/logo.png",`
- To: `logoPath: "/mycompany-logo.png",`

---

#### ✏️ Update Social Media Links

**Find this section:**
```
socialLinks: {
  linkedin: "https://linkedin.com/company/clustrix-consulting",
  twitter: "https://twitter.com/clustrixtech",
  github: "https://github.com/clustrix",
},
```

**Update each link to yours:**
```
socialLinks: {
  linkedin: "https://linkedin.com/company/yourcompany",
  twitter: "https://twitter.com/yourhandle",
  github: "https://github.com/yourname",
},
```

---

#### ✏️ Change Call-to-Action Buttons

**Find these lines:**
```
primaryCTA: "View Our Services",
contactCTA: "Contact Us",
```

**Change the button text:**
```
primaryCTA: "See What We Offer",
contactCTA: "Get in Touch",
```

---

## 🎯 EDITING YOUR SERVICES

### File: `edit-here/services.ts`

You have 6 main services. Here's how to edit them.

### Understanding Services Structure

Each service has:
- **title** - Service name (what people see)
- **slug** - URL version (no spaces, lowercase)
- **shortDescription** - Short summary (1-2 sentences)
- **fullDescription** - Full details
- **iconName** - Icon that displays
- **highlights** - 3 key features

### ✏️ Change a Service Title

**Find the service you want to change. For example:**
```
{
  title: "DevOps Solutions",
  slug: "devops",
  shortDescription: "Streamline your CI/CD pipelines...",
  fullDescription: "Our DevOps experts...",
  iconName: "Zap",
  highlights: [
    "Infrastructure as Code",
    "Automated Deployments",
    "Continuous Monitoring",
  ],
},
```

**To change the title:**
```
title: "Infrastructure & DevOps Management",
```

---

### ✏️ Change Service Description

**Short description (appears on home page):**
```
shortDescription: "Manage and optimize your IT infrastructure with modern tools and best practices",
```

**Full description (appears on services page):**
```
fullDescription: "Our team of infrastructure experts provides comprehensive management solutions. We help you deploy faster, scale efficiently, and reduce costs.",
```

---

### ✏️ Change Service Highlights (3 Key Features)

**Find the highlights section:**
```
highlights: [
  "Infrastructure as Code",
  "Automated Deployments",
  "Continuous Monitoring",
],
```

**Change to your features:**
```
highlights: [
  "24/7 Monitoring",
  "Cost Optimization",
  "Security Hardening",
],
```

---

### ✏️ Change Service Icon

**Find the iconName:**
```
iconName: "Zap",
```

**Change to any of these:**
- Zap, Users, Shield, Cloud, Code, Lock, Heart, TrendingUp, Lightbulb, Building2, Briefcase, Mail, Phone, MapPin, CheckCircle, ArrowRight

**Example:**
```
iconName: "Cloud",
```

---

### ✏️ Add a New Service or Replace One

**To replace a service, find the complete service block:**
```
{
  title: "Old Service",
  slug: "old-service",
  shortDescription: "...",
  fullDescription: "...",
  iconName: "Zap",
  highlights: ["...", "...", "..."],
},
```

**Replace with your service:**
```
{
  title: "New Service Name",
  slug: "new-service",
  shortDescription: "Short description of your service",
  fullDescription: "Long detailed description of what you offer and how you help clients",
  iconName: "Cloud",
  highlights: ["Feature 1", "Feature 2", "Feature 3"],
},
```

---

## 🏭 EDITING YOUR INDUSTRIES

### File: `edit-here/industries.ts`

You have 6 industries listed. Edit them like this.

### ✏️ Change an Industry

**Find the industry:**
```
{
  title: "SaaS",
  description: "Support for Software-as-a-Service providers including multi-tenant platforms and scaling solutions",
  iconName: "Cloud",
},
```

**Change the name and description:**
```
{
  title: "Healthcare",
  description: "Secure technology solutions for hospitals, clinics, and medical facilities complying with HIPAA regulations",
  iconName: "Heart",
},
```

---

### ✏️ Change Industry Icon

**Find iconName:**
```
iconName: "Cloud",
```

**Change to:**
```
iconName: "Heart",
```

**Available icons:** Zap, Users, Shield, Cloud, Code, Lock, Heart, TrendingUp, Lightbulb, Building2, Briefcase

---

## 🗺️ EDITING NAVIGATION MENU

### File: `edit-here/navigation.ts`

This controls the top menu of your website.

**Current menu:**
```
export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];
```

### ✏️ Change Menu Label

**Only change the `label` part. DO NOT change `href`:**

```
{ label: "Our Services", href: "/services" },
```

**Examples:**
- From: `{ label: "Services", href: "/services" }`
- To: `{ label: "What We Offer", href: "/services" }`

---

## 🎨 EDITING COLORS & THEME

### File: `edit-here/themeConfig.ts`

This file controls all your website colors.

### Understanding Hex Colors

Colors are written as hex codes like `#1e40af`. Current colors:

- **#1e40af** = Navy Blue (main color)
- **#0369a1** = Teal (secondary)
- **#0f766e** = Dark Teal (accent)

### ✏️ Change Primary Color

**Find this:**
```
primary: "#1e40af",
```

**Change to:**
```
primary: "#0066cc",
```

### ✏️ Popular Professional Colors

- Navy Blue: `#1e3a8a`
- Dark Blue: `#0066cc`
- Teal: `#0891b2`
- Green: `#059669`
- Purple: `#7c3aed`
- Red: `#dc2626`
- Orange: `#ea580c`

**Find color codes:** Visit https://htmlcolorcodes.com

---

## 🔧 HOW TO EDIT FILES

### Using Visual Studio Code (Recommended)

1. **Open VS Code**
2. **File → Open Folder**
3. **Select your project folder**
4. **Find `edit-here` folder in the left sidebar**
5. **Click any file to open**
6. **Make edits**
7. **Save with `Ctrl + S`**

### Using Notepad (Simple)

1. **Open File Explorer**
2. **Navigate to your project folder**
3. **Find the `edit-here` folder**
4. **Right-click any `.ts` file**
5. **Select "Open with → Notepad"**
6. **Make edits**
7. **Save with `Ctrl + S`**

---

## ✅ IMPORTANT EDITING RULES

### ✅ DO This:
- ✅ Edit text between quotes: `"Your text"`
- ✅ Keep commas at end of lines
- ✅ Save after every edit: `Ctrl + S`
- ✅ Only edit files in `/edit-here` folder
- ✅ Refresh browser after saving: `F5`

### ❌ DON'T Do This:
- ❌ Delete quotation marks: `""`
- ❌ Delete commas at end of lines
- ❌ Edit files outside `/edit-here`
- ❌ Delete or move entire lines
- ❌ Change indentation (spaces)

---

## 🚀 AFTER MAKING CHANGES

### Local Testing

1. **Save your file** with `Ctrl + S`
2. **Refresh browser** with `F5` or `Cmd + R`
3. **Website updates immediately!**

### Deploying to Live Website

When your changes look good locally:

1. **Open Terminal** in VS Code
2. **Run these commands:**

```bash
git add .
git commit -m "Updated website content"
git push
```

3. **Go to Vercel.com**
4. **Wait 2-5 minutes for deployment**
5. **Your live site updates automatically!**

---

## 🆘 TROUBLESHOOTING

### ❓ Changes Don't Show Up

**Solution:**
1. Make sure you saved the file (`Ctrl + S`)
2. Refresh browser (`F5`)
3. Wait 5 seconds
4. Try hard refresh (`Ctrl + Shift + R`)

---

### ❓ Website Shows Error

**Solution:**
1. Check for missing quotation marks: `""`
2. Check for missing commas: `,`
3. Undo changes: `Ctrl + Z`
4. Restart dev server

---

### ❓ I Can't Find a Setting

**Check this order:**
1. Is it company info? → Look in `siteConfig.ts`
2. Is it services? → Look in `services.ts`
3. Is it industries? → Look in `industries.ts`
4. Is it menu items? → Look in `navigation.ts`
5. Is it colors? → Look in `themeConfig.ts`

---

### ❓ Colors Look Wrong

**Check:**
1. Hex code starts with `#`: `#1e40af` ✅
2. Hex code has 6 characters: `#1e40af` ✅
3. Refresh browser
4. Clear browser cache: `Ctrl + Shift + Delete`

---

### ❓ I Made a Mistake

**Undo immediately:**
1. Press `Ctrl + Z` (before saving)

**After saving:**
1. Undo: `Ctrl + Z`
2. Save again: `Ctrl + S`
3. Refresh browser

---

## 📞 COMMON QUESTIONS

### Q: Can I add more services?

**A:** Yes! In `services.ts`:
1. Find a complete service block
2. Copy the entire `{ ... },` block
3. Paste it at the end
4. Change all the text fields
5. Save

### Q: Can I change the menu?

**A:** You can change menu labels in `navigation.ts`:
```
{ label: "Your Label", href: "/..." }
```
Only change the `label`. Keep the `href` the same.

### Q: How do I change the footer?

**A:** Footer links update automatically from your settings in `siteConfig.ts`.

### Q: Can I add a custom page?

**A:** That requires coding. Only edit content in `/edit-here` files.

---

## 📝 QUICK REFERENCE CHECKLIST

Use this for common updates:

- [ ] Company Name → `siteConfig.ts` → `companyName`
- [ ] Email → `siteConfig.ts` → `email`
- [ ] Phone → `siteConfig.ts` → `phone`
- [ ] Address → `siteConfig.ts` → `address`
- [ ] Logo → `siteConfig.ts` → `logoPath`
- [ ] Service Names → `services.ts` → `title`
- [ ] Service Descriptions → `services.ts` → `shortDescription` / `fullDescription`
- [ ] Industries → `industries.ts` → `title` / `description`
- [ ] Menu Items → `navigation.ts` → `label`
- [ ] Colors → `themeConfig.ts` → hex codes

---

## 🎓 EXAMPLE: Complete Service Edit

**Before:**
```
{
  title: "DevOps Solutions",
  slug: "devops",
  shortDescription: "Streamline your CI/CD pipelines and deployment processes.",
  fullDescription: "Our DevOps experts help you implement continuous integration and deployment.",
  iconName: "Zap",
  highlights: [
    "Infrastructure as Code",
    "Automated Deployments",
    "Continuous Monitoring",
  ],
},
```

**After:**
```
{
  title: "Cloud Infrastructure",
  slug: "cloud",
  shortDescription: "Enterprise cloud solutions for scalability and reliability.",
  fullDescription: "We design and manage robust cloud infrastructure tailored to your business needs.",
  iconName: "Cloud",
  highlights: [
    "AWS & Azure Expertise",
    "99.9% Uptime SLA",
    "Cost Optimization",
  ],
},
```

---

## 🎓 EXAMPLE: Complete Company Info Edit

**Before:**
```
companyName: "Clustrix Consulting",
tagline: "Enterprise Technology Solutions",
email: "info@clustrixconsulting.com",
phone: "+1 (555) 123-4567",
address: "123 Tech Boulevard, San Francisco, CA 94105, USA",
logoPath: "/logo.png",
```

**After:**
```
companyName: "TechVision Solutions",
tagline: "Your Technology Partner",
email: "hello@techvision.com",
phone: "+1 (212) 555-0123",
address: "789 Broadway, New York, NY 10003, USA",
logoPath: "/techvision-logo.png",
```

---

## ✨ YOU'RE READY!

You now have everything you need to edit your website. Remember:

1. **Only edit files in `/edit-here` folder**
2. **Save with `Ctrl + S`**
3. **Refresh browser with `F5`**
4. **Changes appear immediately!**

Good luck! 🚀
