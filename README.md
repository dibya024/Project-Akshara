# Akshara

Akshara is a social and messaging dashboard built with React and Vite. It provides a private chat workspace and a social feed in a responsive, dark interface.

## Overview

Akshara combines private conversations, community posts, contact management, profiles, settings, and media views in one application. The interface can switch between **Private** and **Social** modes.

## Features

- Private and social workspace modes
- Recent chat and contact views
- Detailed conversation panel
- Social home feed and post-owner view
- Profile and settings pages
- Media and files sections
- Login and signup dialogs
- Password visibility controls
- Resizable left and right sidebars
- React Router navigation
- Responsive layout with Lucide icons

## Interface areas

- **Left sidebar:** Workspace mode controls, navigation, profile access, authentication dialogs, and resizing
- **Main workspace:** Chats, contacts, profile, settings, media, and social content
- **Right sidebar:** Recent conversations and a resizable chat list

> Authentication, messaging, uploads, and social data are currently frontend demonstrations. The app is not connected to a backend and does not persist accounts or content.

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

The dependencies also include server-oriented packages such as Express, Mongoose, JWT, bcrypt, and Cloudinary for planned backend integration.

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Git

### Installation

```bash
npm install
```

Or clone and install the project:

```bash
git clone https://github.com/dibya024/Project-Akshara.git
cd Project-Akshara
npm install
```

### Run locally

```bash
npm run dev
```

Open the local address printed by Vite, usually:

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

### Run the linter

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
├── combinedComponents/
│   └── ParentHomePage.jsx
├── components/
│   ├── AllContacts.jsx
│   ├── DetailedChat.jsx
│   ├── MediaAndFiles.jsx
│   ├── MyProfilePage.jsx
│   ├── PrivateHomePage.jsx
│   ├── RecentChats.jsx
│   ├── RightSidebar.jsx
│   ├── Settings.jsx
│   ├── SidebarLeft.jsx
│   └── WideChatView.jsx
├── CSS/
├── socialComponents/
│   ├── HomeSocial.jsx
│   ├── PostOwnerPage.jsx
│   └── SocialHomePage.jsx
├── socialCSS/
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Frontend Routes

| Route | Page |
| --- | --- |
| `/` | Default private or social home view |
| `/myProfile` | User profile |
| `/private/all-contacts` | Private contacts |
| `/private/chats` | Private chats |
| `/private/media-and-files` | Private media and files |
| `/private/settings` | Private settings |
| `/social/media-and-files` | Social media and files |
| `/social/settings` | Social settings |
| `/social/post-owner/akshar-community` | Community post-owner page |

## Development Status

The application shell, navigation, page layouts, and interactive dialogs are implemented. Authentication, real-time messaging, media uploads, and persistent social data still require backend integration.

## Author

Dibyaranjan Sahoo

## License

For educational and demonstration use unless the repository owner specifies otherwise.
