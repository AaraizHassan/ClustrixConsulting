# 🌐 Clustrix Consulting Website - Editing Guide

**For Non-Technical Users** - Complete step-by-step instructions

**🚀 Your website is deployed on Vercel at:** https://clustrixconsulting.com

---

## ⚡ The Golden Rule

✅ **EDIT ONLY FILES IN THE `/edit-here` FOLDER**

❌ **DO NOT TOUCH ANY OTHER FILES**

All content changes you need to make are in this simple folder. Everything else will break the website if you touch it.

---

## 📋 How It Works

Your website is **live on Vercel**. Here's the simple workflow:

1. **You edit files** in the `/edit-here` folder
2. **You save and push to GitHub**
3. **Vercel automatically deploys** (2-5 minutes)
4. **Your live website updates**

That's it! No complex steps needed.

---

## 🎯 Quick Start: 3 Simple Steps

### Step 1: Edit a File
- Open `/edit-here/siteConfig.ts` (or any config file)
- Change text between quotes: `"Your new text"`
- Save with `Ctrl + S`

### Step 2: Push to GitHub
- Open Terminal in VS Code
- Type: `git add .`
- Type: `git commit -m "Updated website content"`
- Type: `git push`

### Step 3: Wait for Deployment
- Vercel automatically starts deploying (watch the progress on Vercel.com)
- Wait 2-5 minutes
- Visit https://clustrixconsulting.com to see your changes!

---

## ✏️ How to Change Specific Content

### 🏢 Change Company Name

**File**: `/edit-here/siteConfig.ts`

**Find this line:**
```
companyName: "Clustrix Consulting",
```

**Change to:**
```
companyName: "Your Company Name",
```

**Then:** Save → Push to GitHub → Wait 2-5 min → Check website

---

### 📧 Change Email Address

**File**: `/edit-here/siteConfig.ts`

**Find this line:**
```
email: "info@clustrixconsulting.com",
```

**Change to:**
```
email: "your-email@yourcompany.com",
```

**Also update on Vercel:**
1. Go to Vercel.com
2. Click your project
3. Go to Settings → Environment Variables
4. Find `CONTACT_RECEIVER_EMAIL` and update it
5. Save

**Then:** Push changes → Wait for deploy

---

### ☎️ Change Phone Number

**File**: `/edit-here/siteConfig.ts`

**Find this line:**
```
phone: "+1 (555) 123-4567",
```

**Change to:**
```
phone: "+1 (555) 987-6543",
```

**Then:** Save → Push to GitHub → Wait 2-5 min

---

### 📍 Change Address

**File**: `/edit-here/siteConfig.ts`

**Find this line:**
```
address: "123 Tech Boulevard, San Francisco, CA 94105, USA",
```

**Change to:**
```
address: "Your Address Here",
```

**Then:** Save → Push to GitHub → Wait 2-5 min

---

### 🎯 Change Logo

**Steps:**
1. Get your logo file (PNG, JPG, or SVG)
2. Put it in the `/public/logo/` folder
3. Open `/edit-here/siteConfig.ts`
4. Find: `logoPath: "/logo/clustrix-logo.svg",`
5. Change to: `logoPath: "/logo/your-logo-name.png",`
6. Save and push to GitHub

**Then:** Wait 2-5 min for Vercel to deploy

---

### 🔧 Change Service Names

**File**: `/edit-here/services.ts`

**Find a service:**
```
{
  title: "DevOps Solutions",
  slug: "devops",
  shortDescription: "Streamline your CI/CD pipelines...",
  ...
},
```

**Change the title:**
```
title: "Infrastructure & DevOps Management",
```

**Then:** Save → Push → Wait for deploy

---

### 📝 Change Service Descriptions

**File**: `/edit-here/services.ts`

**Short description** (shows on home page):
```
shortDescription: "Your short description here",
```

**Full description** (shows on services page):
```
fullDescription: "Your detailed description here",
```

**Then:** Save → Push → Wait for deploy

---

### ⭐ Change Service Highlights

**File**: `/edit-here/services.ts`

**Find highlights section:**
```
highlights: [
  "Feature 1",
  "Feature 2",
  "Feature 3",
],
```

**Change to your features:**
```
highlights: [
  "Your first feature",
  "Your second feature",
  "Your third feature",
],
```

**Then:** Save → Push → Wait for deploy

---

### 🏭 Change Industries

**File**: `/edit-here/industries.ts`

**Find an industry:**
```
{
  title: "SaaS",
  description: "Support for Software-as-a-Service providers...",
  iconName: "Cloud",
},
```

**Change to:**
```
{
  title: "Your Industry",
  description: "Your industry description",
  iconName: "Cloud",
},
```

**Then:** Save → Push → Wait for deploy

---

### 🗺️ Change Navigation Menu

**File**: `/edit-here/navigation.ts`

**Current menu:**
```
{
  label: "Home",
  href: "/",
},
{
  label: "Services",
  href: "/services",
},
{
  label: "Industries",
  href: "/industries",
},
{
  label: "Contact",
  href: "/contact",
},
```

**To change menu text:**
```
{
  label: "What We Offer",  // ← Change this text
  href: "/services",        // ← Keep this the same
},
```

**Then:** Save → Push → Wait for deploy

---

### 🎨 Change Brand Colors

**File**: `/edit-here/themeConfig.ts`

**Find the colors section:**
```
primary: "#1e40af",
secondary: "#0369a1",
accent: "#0f766e",
```

**Change to your hex colors:**
```
primary: "#0066cc",
secondary: "#0891b2",
accent: "#059669",
```

**Find color codes at:** https://htmlcolorcodes.com

**Popular colors:**
- Navy Blue: `#1e3a8a`
- Dark Blue: `#0066cc`
- Teal: `#0891b2`
- Green: `#059669`
- Purple: `#7c3aed`

**Then:** Save → Push → Wait for deploy

---

## 🚀 How to Push Changes to Vercel

### Simple 3-Command Deploy

1. **Open VS Code Terminal** (View → Terminal)
2. **Type these commands** (one at a time, press Enter after each):

```bash
git add .
```

```bash
git commit -m "Updated website content"
```

```bash
git push
```

3. **Watch Vercel deploy** (2-5 minutes)
4. **Visit your website** at https://clustrixconsulting.com

---

## 📱 Monitor Your Deployment

**Track deployment progress on Vercel:**

1. Go to https://Vercel.com
2. Log in to your account
3. Click on "clustrix-consulting" project
4. You'll see:
   - ✅ Deployment successful (green checkmark)
   - ⏳ Deployment in progress (spinner)
   - ❌ Deployment failed (red X)

5. Click on any deployment to see:
   - Build logs
   - Deployment time
   - Performance metrics

---

## 🔧 Manage Contact Form Email

**Where contact form emails go is managed on Vercel:**

1. Go to https://Vercel.com
2. Log in
3. Click "clustrix-consulting" project
4. Go to "Settings" tab
5. Click "Environment Variables" (left sidebar)
6. Find `CONTACT_RECEIVER_EMAIL`
7. Click the pencil (✏️) icon to edit
8. Change the email address to yours
9. Click "Save"
10. Changes are live immediately!

---

## 🔄 Undo a Bad Change

### Method 1: Using GitHub

1. Go to GitHub.com
2. Open your repository
3. Click "Commits"
4. Find the commit before your mistake
5. Click the commit ID
6. Click "Revert"
7. Confirm the revert
8. Wait for Vercel to redeploy (2-5 min)

### Method 2: Using Vercel Rollback

1. Go to Vercel.com
2. Click your project
3. Go to "Deployments" tab
4. Find the deployment before your mistake
5. Click the three dots (•••)
6. Click "Promote to Production"
7. Your site reverts immediately!

---

## 📖 File Reference Guide

### siteConfig.ts
Contains: Company name, email, phone, address, logo, description

**Edit these:**
- `companyName`
- `email`
- `phone`
- `address`
- `logoPath`
- `shortDescription`

---

### services.ts
Contains: Your 6 main services

**Edit these per service:**
- `title` - Service name
- `shortDescription` - Short summary
- `fullDescription` - Full details
- `highlights` - Key features (3 items)
- `iconName` - Icon to display

---

### industries.ts
Contains: Industries you serve

**Edit these per industry:**
- `title` - Industry name
- `description` - What you offer to this industry
- `iconName` - Icon to display

---

### navigation.ts
Contains: Website menu items

**Edit:**
- `label` - Menu text (what people see)
- `href` - Page link (usually keep same)

---

### themeConfig.ts
Contains: Brand colors and theme settings

**Edit:**
- `primary` - Main brand color
- `secondary` - Secondary color
- `accent` - Accent color

---

## ✅ Important Rules

### DO This:
✅ Edit text between quotes: `"Your text"`
✅ Keep commas at end of lines
✅ Save after edits: `Ctrl + S`
✅ Only edit files in `/edit-here` folder
✅ Push to GitHub to deploy: `git push`

### DON'T Do This:
❌ Delete quotation marks: `""`
❌ Delete commas at line ends
❌ Edit files outside `/edit-here`
❌ Delete entire lines
❌ Change indentation/spacing

---

## 🆘 Troubleshooting

### Changes Don't Show Up After Waiting

**Try this:**
1. Hard refresh your browser: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)
2. Clear browser cache: `Ctrl + Shift + Delete`
3. Wait another 2 minutes
4. Check Vercel.com to see if deployment succeeded

---

### Website Shows an Error

**Check:**
1. Did you save the file? `Ctrl + S`
2. Did you push to GitHub? `git push`
3. Are quotation marks matched? `"text"`
4. Are commas in place at line ends? `,`
5. Wait 5-10 minutes for rebuild

---

### I Can't Push to GitHub

**Solution:**
1. Make sure you ran `git add .` first
2. Make sure you ran `git commit -m "message"` second
3. Then run `git push`
4. If still stuck, check git is installed: `git --version`

---

### Contact Form Isn't Sending Emails

**Check on Vercel:**
1. Go to Vercel.com → Your Project → Settings
2. Environment Variables
3. Is `CONTACT_RECEIVER_EMAIL` set to your email?
4. Click Save if you made changes
5. Wait 5 minutes, try again

---

## 📝 Example: Complete Edit Workflow

### Scenario: Update Company Email

**Step 1: Edit the File**
- Open `/edit-here/siteConfig.ts`
- Find: `email: "info@clustrixconsulting.com",`
- Change to: `email: "hello@mycompany.com",`
- Save: `Ctrl + S`

**Step 2: Push to GitHub**
- Open Terminal (View → Terminal)
- Type: `git add .`
- Press Enter
- Type: `git commit -m "Updated company email"`
- Press Enter
- Type: `git push`
- Press Enter

**Step 3: Wait for Vercel**
- Vercel automatically detects the push
- Website rebuilds (2-5 minutes)
- Check Vercel.com to see progress

**Step 4: Verify on Live Website**
- Go to https://clustrixconsulting.com
- Check footer and contact page
- Email now shows: hello@mycompany.com ✅

---

## 🚫 Files You Should NOT Edit

**NEVER touch these files:**
- `/app/page.tsx`
- `/app/services/page.tsx`
- `/app/industries/page.tsx`
- `/app/contact/page.tsx`
- `/app/api/contact/route.ts`
- `/components/*`
- `tsconfig.json`
- `tailwind.config.ts`
- `next.config.ts`
- `package.json`

**Only edit files inside `/edit-here/` folder!**

---

## 🎓 Understanding Your Tech Stack

**Your website uses:**
- **Next.js 15** - Framework for building fast websites
- **Vercel** - Hosting platform that auto-deploys when you push to GitHub
- **TypeScript** - Programming language (you don't need to know this)
- **Tailwind CSS** - For styling/colors

**The simple version:**
1. You edit config files
2. You push to GitHub
3. Vercel rebuilds the website
4. Your changes go live

---

## 💡 Pro Tips

**💡 Tip 1:** Always use descriptive commit messages
```bash
git commit -m "Updated services and phone number"
```
Instead of:
```bash
git commit -m "changes"
```

**💡 Tip 2:** One edit at a time is safer
- Edit one file
- Push it
- Wait for Vercel
- Then edit next file

**💡 Tip 3:** Watch Vercel deployments
- Keep Vercel.com open in another tab
- See real-time deployment progress
- Catch errors immediately

**💡 Tip 4:** Test before major changes
- If making big changes, push to a branch first
- View preview before merging to main
- Prevents live site from breaking

---

## 📞 Support

**If you get stuck:**
1. Check this guide for common issues
2. Try reverting your last change
3. Wait 5-10 minutes (deployments can take time)
4. Contact your developer for complex issues

---

## ✨ You're All Set!

**Remember the workflow:**
1. Edit files in `/edit-here/`
2. Save: `Ctrl + S`
3. Push: `git push`
4. Wait 2-5 minutes
5. Check https://clustrixconsulting.com

Your website is live and ready to be updated! 🚀

---

**Your Website:** https://clustrixconsulting.com  
**Hosting:** Vercel (Auto-deploys on GitHub push)  
**Status:** ✅ Live & Ready  
**Last Updated:** May 1, 2026
