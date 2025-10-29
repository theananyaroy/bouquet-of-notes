# 🌷 Bouquet of Notes

A warm, pastel-themed interactive board where people can share short pieces of advice or thoughts — like pinning little love letters on a wall. Built with **React**, **Supabase**, and **Tailwind CSS**, this app blends simplicity with a soft, cozy aesthetic.

---

## ✨ Features

* 🧣 **Anonymous Notes** – Anyone can share advice or thoughts anonymously.
* 💖 **Live Reactions** – Tap to like notes you connect with (real-time updates).
* 🎨 **Draggable Notes** – Move notes freely around the board.
* 💐 **Random Pastel Colors** – Each note appears in a gentle pastel tone.
* 🍁 **Supabase Backend** – All notes are stored and synced in real time.
* 🌸 **Responsive Design** – Works smoothly on phones, tablets, and desktops.

---

## 🛠️ Tech Stack

| Layer         | Technology                         |
| ------------- | ---------------------------------- |
| Frontend      | React + TypeScript                 |
| Styling       | Tailwind CSS                       |
| Backend       | Supabase (PostgreSQL + Realtime)   |
| Hosting       | Vercel                             |
| UI Components | shadcn/ui + Lucide Icons           |
| Animation     | Framer Motion (for subtle effects) |

---

## 🐞Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/theananyaroy/bouquet-of-notes.git
cd bouquet-of-notes
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root and add your Supabase keys:

```bash
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

> You can find these under **Project Settings → API → Project URL & anon key** in Supabase.

### 4. Run the development server

```bash
npm run dev
```


## 🌼 Deployment

This app is ready to deploy on **Vercel**:

1. Push your project to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Add the two environment variables (same as `.env.local`).
4. Click **Deploy** — your live app will be ready in seconds.

---

## 💡 Future Ideas

* ✏️ Edit or delete notes
* 🔒 Optional user login
* 💬 Comment threads under each note
* 🌙 Dark / light mode toggle
