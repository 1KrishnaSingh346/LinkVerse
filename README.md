# LinkVerse

LinkVerse is a simple link-in-bio web application where users can create a personal page to organize and share all their important links in one place.

Instead of sharing multiple URLs, users can share a single profile link that contains everything — social links, portfolio, or any custom links.

---

## Live Demo

[View Live Application](https://linkverse-dev.vercel.app)

---

## What this project does

The goal of this project is to make link sharing simple and centralized.

A user can:

* create an account
* add and manage links
* get a public profile page
* share that profile with others

Anyone with the profile link can view the links without logging in.

---

## Features

* Authentication using email/password and Google OAuth
* Unique username for each user
* Public profile page based on username
* Add and delete links from dashboard
* Shareable profile URL
* Responsive UI for mobile and desktop

---

## Tech Stack

* Next.js (App Router)
* MongoDB with Mongoose
* NextAuth for authentication
* Tailwind CSS for styling

---

## Application Flow

1. User registers using email/password or Google
2. A unique username is created
3. User logs in and accesses the dashboard
4. User adds links (title + URL)
5. A public profile is generated at `/u/username`
6. Anyone can visit that page and access all links

---

## Setup Instructions

Clone the repository:

```
git clone https://github.com/1KrishnaSingh346/LinkVerse.git
cd LinkVerse
```

Install dependencies:

```
npm install
```

Create a `.env.local` file and add:

```
MONGODB_URI=your_mongodb_uri
NEXTAUTH_SECRET=your_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_URL=your_nextauth_url
```

Run the project:

```
npm run dev
```

---

## Notes

This project was built as a full-stack application to practice authentication, database integration, and building a real-world product using Next.js.

Future improvements can include analytics, custom domains, and profile customization.
