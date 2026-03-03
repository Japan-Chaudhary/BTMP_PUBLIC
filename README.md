# Bus Management System

A comprehensive web-based bus management system designed to streamline bus operations, scheduling, and administration. This system provides an efficient solution for managing bus fleets, routes, bookings, and related operations.

## Features

- **Bus Fleet Management** - Add, update, and manage bus information
- **Route Management** - Create and manage bus routes with schedules
- **Booking System** - Handle Students bookings and reservations
- **Student Bus Pass** - Handle Student`s Digital Pass and Payments
- **Reporting & Analytics** - Generate reports for operational insights
- **User Authentication** - Secure login system for administrators, students and staff

> **Note:** This version does not include live bus tracking functionality.

## Tech Stack

- **Frontend:** React.js / Next.js
- **Backend:** Node.js with Express
- **Database:** MongoDB
- **Package Manager:** npm

## Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v23.x or higher)
- **npm** (v10.x or higher)
- **Git** (latest version)
- **Database** (MongoDB)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Japan-Chaudhary/BTMP_PUBLIC.git
cd BTMP_PUBLIC
```

### 2. Install Dependencies

Install all required npm packages by running:

```bash
npm install
```

**What this does:** Downloads and installs all the project dependencies listed in `package.json`, including frontend libraries, backend frameworks, and utility packages.

### 3. Environment Configuration

Create a `.env` file in the root directory and configure your environment variables:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://127.0.0.1:27017/bus_transport_db
# JWT Secret (Generate a random string)
JWT_SECRET=your_key
JWT_EXPIRES_IN=7d
# Email Configuration (Gmail SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=youremail@gmail.com
SMTP_PASSWORD=xyz private key
SMTP_FROM=noreply@bus-transport.com
# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=Bus Transportation Management System
NODE_ENV=development
# Password Reset Token Expiry (in hours)
RESET_TOKEN_EXPIRY=1
# Add other environment variables as needed
```

### 4. Run the Development Server

Start the development server with:

```bash
npm run dev
```

**What this does:** Starts the application in development mode with hot-reload enabled. The server typically runs on `http://localhost:3000` (or the port specified in your configuration).

### 5. Access the Application

Open your browser and navigate to:

```
http://localhost:3000
```

---

## Git Workflow & Collaboration Guide

To ensure smooth collaboration and avoid code conflicts, please follow this workflow carefully:

### Before Starting Your Work

#### Step 1: Fetch the Latest Changes

Always fetch the latest updates from the remote repository:

```bash
git fetch origin main
```

**What this does:** Downloads the latest changes from the remote `main` branch without merging them into your local code.

#### Step 2: Pull the Latest Code

Merge the fetched changes into your local branch:

```bash
git pull origin main
```

**What this does:** Merges the latest changes from the remote `main` branch into your current local branch.

#### Step 3: Accept Incoming Changes

If there are conflicts:

- Review the conflicts in your code editor
- Accept the incoming changes where appropriate
- Resolve any merge conflicts manually
- Test the code to ensure everything works correctly

---

### Working on Your Task

#### Step 1: Create a New Branch

Create a feature branch for your work:

```bash
git checkout -b feature/your-feature-name
```

**Branch naming conventions:**

- `feature/feature-name` - for new features
- `bugfix/bug-description` - for bug fixes
- `hotfix/critical-issue` - for urgent fixes
- `enhancement/improvement-name` - for enhancements

#### Step 2: Make Your Changes

Write your code, commit frequently with clear messages:

```bash
git add .
git commit -m "Add: brief description of what you added"
```

**Good commit message examples:**

- `Add: user authentication module`
- `Fix: booking date validation error`
- `Update: dashboard UI components`
- `Remove: deprecated API endpoints`

---

### After Completing Your Work

#### Step 1: Push Your Branch

Push your branch to the remote repository:

```bash
git push origin feature/your-feature-name
```

#### Step 2: Create a Pull Request (PR)

1. Go to the GitHub repository
2. Click on **"Pull Requests"** tab
3. Click **"New Pull Request"**
4. Select your branch to merge into `main`
5. Add a descriptive title and detailed description of your changes
6. Request reviewers (if applicable)
7. Click **"Create Pull Request"**

#### Step 3: PR Guidelines

Your Pull Request should include:

- **Clear title** describing the feature/fix
- **Detailed description** of changes made
- **List of files changed** (automatically shown by GitHub)
- **Screenshots** (if UI changes were made)
- **Testing notes** - how you tested the changes

#### Step 4: Address Review Comments

- Respond to reviewer feedback
- Make requested changes
- Push additional commits to the same branch
- Re-request review once changes are made

#### Step 5: Merge the PR

Once approved:

- The PR can be merged by maintainers
- Delete the feature branch after merging (optional but recommended)

---

## Common Git Commands Reference

```bash
# Check current branch and status
git status

# View commit history
git log --oneline

# Switch to a different branch
git checkout branch-name

# View all branches
git branch -a

# Discard local changes
git checkout -- filename

# Update your branch with latest main
git pull origin main

# Stash changes temporarily
git stash
git stash pop  # to retrieve stashed changes
```

---

## Contributing Guidelines

1. **Always create a new branch** for your work - never commit directly to `main`
2. **Keep commits atomic** - one logical change per commit
3. **Write clear commit messages** - explain what and why, not how
4. **Update documentation** - if you add/change features
5. **Test your code** - ensure everything works before pushing
6. **Keep PRs focused** - one feature/fix per PR
7. **Respect code reviews** - address feedback constructively

---

## Troubleshooting

### Port Already in Use

```bash
# Kill the process using the port
npx kill-port 3000
# Or use a different port
PORT=3001 npm run dev
```

### Node Modules Issues

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Merge Conflicts

```bash
# Abort merge and start fresh
git merge --abort
git pull origin main
```

---

**Happy Coding! 🚀**

Remember: Communication is key - if you're unsure about anything, don't hesitate to ask in the team chat or create a discussion thread!
