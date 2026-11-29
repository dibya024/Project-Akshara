# Akshara

Akshara is a responsive social and messaging dashboard built with React and Vite. It combines a private chat workspace with a social-style home experience in a dark, desktop-focused interface.

## Features

- Private and social interface modes
- Resizable left and right sidebars
- Recent conversation and contact views
- Detailed chat panel
- Profile, settings, media, and files sections
- Login and signup popup dialogs
- Password visibility controls and accessible form states
- Orange and aqua visual system with mobile-friendly layouts
- Lucide icon set

## Interface

The application is organized into three main areas:

- **Left sidebar:** Navigation, account access, profile actions, and resizable width controls
- **Main workspace:** Private/social mode switcher, profiles, settings, media, contacts, and chat content
- **Right sidebar:** Recent conversations and a resizable chat-list area

Authentication is currently a frontend demonstration. Login and signup submissions do not connect to a backend or create persistent accounts yet.

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES modules)
- Tailwind CSS 4
- Custom CSS
- Lucide React
- React Router DOM
- Socket.IO client
- Bootstrap

The project also includes server-oriented dependencies such as Express, Mongoose, JWT, bcrypt, and Cloudinary, but the current UI does not require a backend for local use.

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the address shown by Vite, normally:

```text
http://localhost:5173
```

### Production build

```bash
npm run build
```

### Preview the build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
├── Authentication/
│   ├── LoginPage.jsx
│   ├── SignUpPage.jsx
│   └── authentication.css
├── components/
│   ├── AllContacts.jsx
│   ├── DetailedChat.jsx
│   ├── HomePage.jsx
│   ├── MediaAndFiles.jsx
│   ├── MyProfilePage.jsx
│   ├── RecentChats.jsx
│   ├── RightSidebar.jsx
│   ├── Settings.jsx
│   └── SidebarLeft.jsx
├── CSS/
├── socialComponents/
│   └── HomeSocial.jsx
├── socialCSS/
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Development Status

The visual workspace and navigation are implemented. Authentication, real-time messaging, media uploads, and persistent social data remain areas for backend integration.

## Author

Dibyaranjan Sahoo

## License

For educational and demonstration use unless the repository owner specifies otherwise.
