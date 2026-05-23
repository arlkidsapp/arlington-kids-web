# Arlington Kids Website — Complete Setup Guide

## 🎯 What You're Building

A modern website that:
- ✅ Auto-updates daily with new events
- ✅ Shows 50+ curated places
- ✅ Works on phones, tablets, computers
- ✅ Costs $0/year
- ✅ Lets users save favorites
- ✅ You approve all events first

## 📁 Three Pieces of the Puzzle

```
1. Scraper Pipeline (you have this!)
   → Runs on GitHub Actions daily
   → Filters events with AI
   → Sends you HTML report

2. Data Repository (you'll create this)
   → Public GitHub repo
   → Stores approved JSON files
   → Website fetches from here

3. Website (the new code I just built!)
   → Hosted free on Vercel
   → Auto-refreshes from data repo
   → Beautiful, modern design
```

---

## 🚀 Setup Process (Total: ~3 hours)

### Phase 1: Prepare Your Files (15 mins)
### Phase 2: Set Up GitHub Repos (45 mins)
### Phase 3: Set Up Automation (45 mins)
### Phase 4: Deploy Website (30 mins)
### Phase 5: Test Everything (30 mins)

---

## PHASE 1: Prepare Your Files (15 mins)

### What You Need:
- ✅ The scraper code (you have)
- ✅ The website code (I just created!)
- ✅ Your `approved_events.json` (from scraper)
- ✅ Your `explore_places_final.json` (54 places)
- ✅ An empty `restaurants.json` (just `[]`)

### Download the Website Files

I've created all the website files in this folder structure:

```
arlington-kids-web/
├── app/                     (all pages)
├── components/              (reusable UI)
├── lib/                     (data fetching, types)
├── package.json
├── README.md
└── ...config files
```

**You'll get these files at the end - just like the iOS code!**

---

## PHASE 2: Set Up GitHub Repos (45 mins)

You need THREE repos total. Let's create them one at a time.

### Repo 1: arlington-kids-data (PUBLIC)

**This stores your JSON files.**

1. Go to https://github.com/new
2. **Repository name:** `arlington-kids-data`
3. **Description:** "Data files for Arlington Kids website"
4. **Public** ✅
5. ✅ Add README
6. Click "Create repository"

**Upload your JSON files:**

1. Click "Add file" → "Upload files"
2. Drag in:
   - `approved_events.json`
   - `explore_places_final.json`  
   - `restaurants.json` (with just `[]`)
3. Commit message: "Initial data files"
4. Click "Commit changes"

**Save your raw URLs** - you'll see them when you click each file:
```
https://raw.githubusercontent.com/YOUR-USERNAME/arlington-kids-data/main/approved_events.json
```

---

### Repo 2: arlington-kids-pipeline (PRIVATE)

**This stores your scraper code.**

1. Go to https://github.com/new
2. **Repository name:** `arlington-kids-pipeline`
3. **Description:** "Scraper and AI filter for Arlington Kids"
4. **Private** ✅ (contains your code)
5. ✅ Add README
6. Click "Create repository"

**Upload your scraper:**

```bash
cd ~/ArlingtonKidsApp

# Create .gitignore FIRST (very important!)
cat > .gitignore << 'EOF'
# Secrets - NEVER upload these!
config.json
.env
*.key

# Python
__pycache__/
*.pyc
venv/

# Outputs
data/event_report_*.html
data/*.log

# System
.DS_Store
EOF

# Create requirements.txt
pip3 freeze > requirements.txt

# Initialize git and push
git init
git add .
git commit -m "Initial scraper code"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/arlington-kids-pipeline.git
git push -u origin main
```

**⚠️ DOUBLE CHECK:** Go to your repo on GitHub and verify `config.json` is NOT there!

---

### Repo 3: arlington-kids-web (PUBLIC)

**This is the website code I just created.**

1. Go to https://github.com/new
2. **Repository name:** `arlington-kids-web`
3. **Description:** "Arlington Kids website"
4. **Public** ✅ (so Vercel can find it)
5. ✅ Add README
6. Click "Create repository"

**Upload the website code I created for you:**

You'll have a folder called `arlington-kids-web` after downloading. Push it to GitHub:

```bash
cd ~/Downloads/arlington-kids-web

# Initialize and push
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/arlington-kids-web.git
git push -u origin main
```

---

## PHASE 3: Set Up Automation (45 mins)

This makes the scraper run daily!

### Step 1: Update lib/data.ts in Website Repo

**Critical:** Edit this file with YOUR GitHub username:

`arlington-kids-web/lib/data.ts` line 5:
```typescript
const GITHUB_USERNAME = 'YOUR-USERNAME';  // ← Change this!
```

Push the change:
```bash
cd ~/Downloads/arlington-kids-web
# Edit lib/data.ts
git add lib/data.ts
git commit -m "Configure GitHub username"
git push
```

---

### Step 2: Add Workflow File to Pipeline Repo

In your pipeline repo (where scraper lives):

```bash
cd ~/ArlingtonKidsApp

# Create workflow folder
mkdir -p .github/workflows

# Create the workflow file
# (I created this for you - copy from website files)
```

The file `daily-scrape.yml` I created — **edit it to add your username** where it says `YOUR-USERNAME`.

Then push:
```bash
git add .github/workflows/daily-scrape.yml
git commit -m "Add automated daily scrape"
git push
```

---

### Step 3: Create Personal Access Token

The workflow needs permission to push to the data repo.

1. Go to https://github.com/settings/tokens/new
2. Note: "Arlington Kids Pipeline"
3. Expiration: 1 year (or no expiration)
4. Scopes: Check ✅ **repo** (full control)
5. Click "Generate token"
6. **COPY IT NOW** - you can't see it again!

---

### Step 4: Add Secrets to Pipeline Repo

In your `arlington-kids-pipeline` repo:

1. Settings → Secrets and variables → Actions
2. Click "New repository secret" for each:

**Required Secrets:**

| Secret Name | Value |
|-------------|-------|
| `ANTHROPIC_API_KEY` | Your Claude API key |
| `EVENTBRITE_API_KEY` | Eventbrite key (or blank) |
| `DATA_REPO_TOKEN` | The token you just created |
| `EMAIL_USERNAME` | your-email@gmail.com |
| `EMAIL_PASSWORD` | Gmail app password* |
| `NOTIFICATION_EMAIL` | your-email@gmail.com |

*Get Gmail app password at: https://myaccount.google.com/apppasswords

---

### Step 5: Test the Workflow

1. Go to your `arlington-kids-pipeline` repo
2. Click "Actions" tab
3. You'll see "Daily Arlington Kids Event Scrape"
4. Click it
5. Click "Run workflow" (right side)
6. Click green "Run workflow" button
7. Refresh and watch it run!

**Success signs:**
- ✅ All green checkmarks
- ✅ Email arrives in your inbox
- ✅ Data repo gets updated automatically

---

## PHASE 4: Deploy Website (30 mins)

This puts your website on the internet!

### Step 1: Sign Up for Vercel

1. Go to https://vercel.com
2. Click "Sign Up"
3. Sign up with GitHub (one click!)
4. Authorize Vercel to access your repos

---

### Step 2: Deploy

1. Click "Add New..." → "Project"
2. Find `arlington-kids-web` in the list
3. Click "Import"
4. **Don't change any settings** - Vercel auto-detects Next.js
5. Click "Deploy"
6. Wait 1-2 minutes
7. **Done!** Your site is live!

You'll get a URL like:
```
https://arlington-kids-web.vercel.app
```

---

### Step 3: (Optional) Custom Domain

If you want `arlingtonkids.com`:

1. Buy domain at Namecheap.com (~$12/year)
2. In Vercel project: Settings → Domains
3. Add your domain
4. Vercel shows DNS settings
5. Add those at Namecheap
6. Wait 1-24 hours for DNS to propagate
7. Done! Your site is at your custom domain!

---

## PHASE 5: Test Everything (30 mins)

### Test the Full Pipeline

**1. Test data updates:**

Make a small change to `explore_places_final.json` in your data repo (e.g., add a typo).

Wait 1 hour, then visit your website. The change should appear!

Or force refresh: visit `https://your-site.vercel.app/api/revalidate` (advanced)

**2. Test the scraper:**

1. Go to pipeline repo → Actions
2. Click "Run workflow" manually
3. Wait for it to complete
4. Check that data repo updated
5. Check email for HTML report
6. Visit website to see new events

**3. Test on your phone:**

- Open website on phone
- Check it looks good
- Try favoriting something
- Visit favorites page
- Tap "Get directions" on an event
- Should open Maps app

---

## 🎉 You're Done!

### What You Have Now:

✅ **Beautiful website** at vercel.app (or custom domain)
✅ **Automated daily scraping** at 6 AM
✅ **AI filtering** for quality events  
✅ **Email reports** to review
✅ **50+ curated places** ready to browse
✅ **Mobile-friendly** design
✅ **Free hosting** forever
✅ **No App Store hassles**

### Your Daily Routine:

**Morning (5 mins):**
1. ☕ Drink coffee
2. 📧 Check email from "Arlington Kids Bot"
3. 👀 Review the HTML report
4. ✅ If everything looks good, done!

**If you want to override AI:**
1. Edit `approved_events.json` in data repo
2. Add/remove events as needed
3. Push to GitHub
4. Website updates within 1 hour

---

## 📝 Customization

### Update Website Content:

**Change colors/fonts:**
- Edit `app/globals.css`
- Edit `tailwind.config.ts`

**Add new pages:**
- Create folder in `app/`
- Add `page.tsx` file

**Change copy/text:**
- Edit pages in `app/`

### Update Data:

**Events** (automated):
- GitHub Actions handles this!

**Places** (manual):
- Edit `arlington-kids-data/explore_places_final.json`
- Push to GitHub
- Updates in 1 hour

**Restaurants** (manual):
- Edit `arlington-kids-data/restaurants.json`
- Push to GitHub
- Updates in 1 hour

---

## 🆘 Troubleshooting

### "Website shows no events"

**Check:**
1. Is `lib/data.ts` updated with your username?
2. Does data repo have files?
3. Are URLs accessible? (try `https://raw.githubusercontent.com/USER/arlington-kids-data/main/approved_events.json`)

### "GitHub Actions failed"

**Check:**
1. All 6 secrets added?
2. Personal access token has `repo` scope?
3. Token didn't expire?
4. Look at error logs in Actions tab

### "Vercel deployment failed"

**Check:**
1. `package.json` is in repo
2. No syntax errors in code
3. Look at deployment logs in Vercel

### "Email not sending"

**Check:**
1. Using Gmail app password (NOT regular password)
2. 2-factor auth enabled on Gmail
3. App password created specifically for this

---

## 💰 Total Costs

| Item | Cost |
|------|------|
| GitHub | Free |
| Vercel hosting | Free |
| GitHub Actions | Free (under 2000 mins/month) |
| Anthropic Claude API | ~$1-2/month |
| Domain (optional) | ~$12/year |
| **Total** | **$12-36/year** |

---

## 🚀 What's Next?

### Week 1: Soft Launch
- Share with 5-10 friends
- Get feedback
- Fix any issues

### Week 2-3: Public Launch  
- Post in Arlington Facebook groups
- Reddit r/Arlington
- NextDoor
- Local family blogs

### Month 1+: Grow
- Add Google Analytics
- Track popular events
- Add more cities (if requested!)
- Build iOS app (uses same backend!)

---

## 📚 Resources

- **Vercel docs:** https://vercel.com/docs
- **Next.js docs:** https://nextjs.org/docs
- **Tailwind docs:** https://tailwindcss.com/docs
- **GitHub Actions docs:** https://docs.github.com/actions

---

## 🎯 Summary

You now have:
- ✅ A modern, beautiful website
- ✅ Fully automated data updates
- ✅ Manual review approval workflow
- ✅ Free hosting forever
- ✅ Mobile-friendly design
- ✅ Foundation for years of operation

**Daily work:** ~5 minutes  
**Monthly cost:** $1-3  
**Reach:** Anyone in the world  

🎉 Time to launch! Share it with Arlington families!
