# MEYRAZ – Colouring World 🌷

MEYRAZ is a personal project I'm currently working on. The idea is to build a creative website around colouring books, digital art and a small fictional world where people can explore, create and have fun.

I wanted to build something beyond a regular website and use it as an opportunity to learn full-stack web development by actually building a project from scratch.

## What is MEYRAZ?

The plan is to bring a few different things together in one place:

- **Bookshop:** A place to explore colouring books, browse collections and find books available on Amazon.
- **The Village:** A fictional storybook world with 10 districts and 12 characters. I'm developing its interactive game separately and plan to connect it to this website later.
- **Creative Studio:** A space where users can colour illustrations and create their own artwork.
- **Freebies:** Free colouring pages, printable activities and puzzles.
- **Community:** A place to share and explore artwork created by other users.
- **My World:** A personal dashboard for profiles, favourites, saved artwork and progress.

These features are being developed gradually. Not everything is functional yet.

## Technologies I'm Using

I'm using this project to get practical experience with:

- **React.js** – Building the frontend and reusable components.
- **Vite** – Frontend development environment.
- **Node.js** – Backend runtime.
- **Express.js** – Building the backend and REST APIs.
- **MongoDB** – Database.
- **Mongoose** – Working with MongoDB.
- **CSS** – Styling and responsive layouts.
- **Git & GitHub** – Version control and project management.

I also plan to explore Docker, GitHub Actions and AWS as the project develops.

## Project Structure

```text
colouring_book/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│
├── .gitignore
└── README.md
```

## Current Progress

Some of the work completed so far:

- Initial React and Vite setup.
- Homepage with multiple sections.
- Navigation bar and responsive styling foundation.
- Separate pages for the main website sections.
- React Router configuration.
- Initial Bookshop interface.
- Search and category filtering for sample books.

## What's Next?

My next focus is on making the website functional rather than just building its UI.

Some things I plan to work on:

- Connecting the backend with MongoDB.
- Creating REST APIs using Express.
- Adding book data and management.
- Implementing user authentication.
- Developing the Creative Studio.
- Building the Community and user dashboard.
- Integrating the Village game.
- Exploring deployment and DevOps practices.

## Running the Project Locally

You'll need Node.js and npm installed.

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Move into the project:

```bash
cd colouring_book
```

Install frontend dependencies:

```bash
cd client
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## A Note

This is an ongoing personal learning project. I'm building it one part at a time, experimenting with different technologies and improving things as I go.

The goal is to learn by building something I actually enjoy creating.

**MEYRAZ – A little world of colour and creativity.** ♡
