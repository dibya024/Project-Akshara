# Akshara

Akshara is a responsive React interface for private messaging and social networking. It combines cookie-authenticated accounts, private chats, contact management, and a paginated social feed in a single Vite application.

## Features

- Switchable private-chat and social workspaces
- Signup, login, logout, session restoration, profile updates, and account deletion
- Contact search and contact creation
- Conversation previews and Socket.IO real-time chat
- Browser caching for recent chat messages
- Paginated social posts
- Post creation, likes, subscriptions, and account/post profile views
- Personal, professional, and post-owner profile sections
- Media, files, and settings interface
- Responsive sidebars and Lucide icons

## Technology

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4 and custom CSS
- Bootstrap 5
- Lucide React
- Socket.IO Client
- Fetch API

This repository contains the frontend and its API client modules. It does not include the backend implementation.

## Backend

The frontend expects a compatible API and Socket.IO server at:

```text
http://localhost:5000
```

Authentication and API requests use cookies, so the backend must allow credentials for both HTTP and Socket.IO requests.

| Module | Responsibility |
| --- | --- |
| `src/api/auth.js` | Signup, login, current user, logout, profile updates, account deletion |
| `src/api/contacts.js` | Contact listing, contact creation, presence |
| `src/api/conversations.js` | Conversation and latest-message loading |
| `src/api/SocialPosts.js` | Feed pagination, post creation, likes, subscriptions |

The API base URL is currently a local constant in each module:

```text
http://localhost:5000
```

Update those constants or replace them with environment variables such as `VITE_API_BASE_URL` to use another server.

### Required API areas

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `PATCH /api/auth/profileUpdates`
- `DELETE /api/auth/account`
- `GET|POST /api/contacts`
- `GET /api/contacts/:contactId/presence`
- `GET /api/conversations?user=:name`
- `GET|POST /api/SocialPosts`
- `POST|DELETE /api/SocialPosts/:postId/like`
- `POST|DELETE /api/SocialPosts/:postId/subscribe`

The chat client also requires these Socket.IO events:

- `joinChat` sent by the client
- `chatHistory` sent by the server
- `newMessage` sent by the server

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A compatible backend on port `5000` for connected features

### Install

```bash
git clone https://github.com/dibya024/Project-Akshara.git
cd Project-Akshara
npm install
```

### Run locally

Start the backend on port `5000`, then run:

```bash
npm run dev
```

Vite normally serves the application at `http://localhost:5173`.

### Build and preview

```bash
npm run build
npm run preview
```

### Lint

```bash
npm run lint
```

## Application Views

| Route | View |
| --- | --- |
| `/` | Private chat or social home |
| `/myPrivateProfile` | Private account profile |
| `/mySocialProfile` | Social profile |
| `/manage-your-posts` | Social post management |
| `/manage-your-social-account` | Social account management |
| `/private/all-contacts` | Contact list |
| `/private/media-and-files` | Private media and files |
| `/private/settings` | Private settings |
| `/social/media-and-files` | Social media and files |
| `/social/settings` | Social settings |
| `/social/post-owner-page/:userId` | Post-owner profile |
| `/social/owner-personal-page/:userId` | Owner personal profile |
| `/social/owner-professional-page/:userId` | Owner professional profile |

Reloads outside `/` are redirected to the application home.

## Project Structure

```text
src/
├── Authentication/
│   ├── LoginPage.jsx
│   ├── SignUpPage.jsx
│   └── authentication.css
├── api/
│   ├── auth.js
│   ├── contacts.js
│   ├── conversations.js
│   └── SocialPosts.js
├── combinedComponents/
│   ├── MediaAndFiles.jsx
│   ├── ParentHomePage.jsx
│   ├── RightSidebar.jsx
│   ├── Settings.jsx
│   └── SidebarLeft.jsx
├── components/
│   ├── AllContacts.jsx
│   ├── DetailedChat.jsx
│   ├── PrivateHomePage.jsx
│   ├── PrivateProfilePage.jsx
│   ├── RecentChats.jsx
│   ├── WideChatView.jsx
│   └── chatContacts.js
├── socialComponents/
│   ├── HomeSocial.jsx
│   ├── ManageYourPosts.jsx
│   ├── OwnerPersonalPage.jsx
│   ├── OwnerProfessionPage.jsx
│   ├── PostOwnerPage.jsx
│   ├── SocialHomePage.jsx
│   └── SocialProfilePage.jsx
├── utils/
│   └── chatCache.js
├── CSS/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Development Status

Authentication, contacts, conversations, social posts, profile updates, and account actions are API-backed. The media/files and settings screens are currently frontend views with representative content or local-only interactions. Real-time messaging requires a compatible Socket.IO backend.

## Author

Dibyaranjan Sahoo

## License

For educational and demonstration use unless the repository owner specifies otherwise.
