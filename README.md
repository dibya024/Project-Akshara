# Akshara

Akshara is a responsive React interface for private messaging and social networking. It combines cookie-authenticated accounts, private chats, contact management, and a paginated social feed in a single Vite application.

## Features

- Cookie-based signup, login, session restoration, logout, profile updates, and account deletion
- Private chat workspace with contacts and conversation history
- Detailed contact profiles with verification, shared media, social links, and deleted-chat history
- Editable per-contact relationship labels saved in the browser
- Alphabetically sorted contacts and shortcuts to start a conversation
- Socket.IO real-time messages, connection status, chat history, and message deletion events
- Browser caching for recent chat messages
- Social feed with cursor-based pagination
- Social post creation, likes, subscriptions, and owner profile views
- Personal, professional, and post-owner profile sections
- Responsive private and social sidebars
- Collapsible, resizable chat sidebar with keyboard-accessible controls
- Media, files, and settings views
- Lucide icons and custom responsive CSS

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Routing | React Router DOM 7 |
| Build tooling | Vite 8 |
| Styling | Tailwind CSS 4, Bootstrap 5, and custom CSS |
| Real-time chat | Socket.IO Client |
| HTTP | Fetch API |
| Icons | Lucide React |

This repository contains the frontend and API client modules. It does not contain the backend implementation or database setup.

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A compatible backend at `http://localhost:5000`
- MongoDB or another database implementation supported by the backend

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/dibya024/Project-Akshara.git
cd Project-Akshara
npm install
```

### 2. Start the frontend

```bash
npm run dev
```

Vite serves the application at `http://localhost:5173` by default.

Before using authenticated, chat, contact, or social features, start a compatible backend on `http://localhost:5000`.

### 3. Build and preview

```bash
npm run build
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Backend Connection

The frontend currently uses `http://localhost:5000` as a hardcoded API and Socket.IO address in:

- `src/App.jsx`
- `src/api/auth.js`
- `src/api/contacts.js`
- `src/api/conversations.js`
- `src/api/SocialPosts.js`
- `src/components/DetailedChatSubSection.jsx`

To use another backend, replace these values consistently or introduce a shared environment-based API configuration.

The backend must:

- Allow credentials in CORS configuration
- Return and manage authentication cookies
- Allow the frontend origin, for example `http://localhost:5173`
- Support both HTTP and Socket.IO connections from the frontend

## Expected API Routes

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Create an account |
| `POST` | `/api/auth/login` | Authenticate and set the session cookie |
| `GET` | `/api/auth/me` | Restore the current session |
| `POST` | `/api/auth/logout` | End the session |
| `PATCH` | `/api/auth/profileUpdates` | Update a profile field |
| `DELETE` | `/api/auth/account` | Delete the authenticated account |
| `GET` | `/api/contacts` | List contacts |
| `POST` | `/api/contacts` | Add a contact by email |
| `GET` | `/api/contacts/:contactId/presence` | Get contact presence |
| `GET` | `/api/conversations?user=:name` | Load conversations for a user |
| `GET` | `/api/SocialPosts` | Load social posts |
| `GET` | `/api/SocialPosts?limit=4&cursorCreatedAt=...&cursorId=...` | Load the next page of posts |
| `POST` | `/api/SocialPosts` | Create a post |
| `POST` | `/api/SocialPosts/:postId/like` | Like a post |
| `DELETE` | `/api/SocialPosts/:postId/like` | Unlike a post |
| `POST` | `/api/SocialPosts/:postId/subscribe` | Subscribe to an account |
| `DELETE` | `/api/SocialPosts/:postId/subscribe` | Unsubscribe from an account |

## Socket.IO Contract

The chat client connects with credentials and sends these events:

| Event | Direction | Purpose |
| --- | --- | --- |
| `joinChat` | Client -> server | Join a conversation |
| `chatHistory` | Server -> client | Send existing messages |
| `newMessage` | Server -> client | Deliver a newly received message |
| `messageDeleted` | Server -> client | Remove one deleted message |
| `messagesDeleted` | Server -> client | Remove selected messages |
| `messagesHiddenForMe` | Server -> client | Remove locally hidden messages |
| `chatError` | Server -> client | Report a chat error |

## Application Areas

The application switches between private and social workspaces through shared UI state rather than separate top-level React routes.

- Private home and direct conversations
- Private contact list, detailed contact profiles, and direct chat actions
- Private media and files
- Private settings
- Private account profile
- Social home and paginated posts
- Social account and post management
- Social personal, professional, and post-owner profiles

The app redirects direct reloads to `/` when the page is outside the application home.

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
|
├── combinedComponents/
│   ├── MediaAndFiles.jsx
│   ├── ParentHomePage.jsx
│   ├── RightSidebar.jsx
│   ├── Settings.jsx
│   └── SidebarLeft.jsx
├── components/
│   ├── AllContacts.jsx
│   ├── ContactProfile.jsx
│   ├── DetailedChat.jsx
│   ├── DetailedContactProfile.jsx
│   ├── DetailedChatSubSection.jsx
│   ├── PrivateHomePage.jsx
│   ├── PrivateProfilePage.jsx
│   ├── RecentChats.jsx
│   └── WideChatView.jsx
├── socialComponents/
│   ├── HomeSocial.jsx
│   ├── ManageYourAccount.jsx
│   ├── ManageYourPosts.jsx
│   ├── OwnerPersonalPage.jsx
│   ├── OwnerProfessionPage.jsx
│   ├── PostOwnerPage.jsx
│   ├── SocialHomePage.jsx
│   ├── SocialPostFrame.jsx
│   └── SocialProfilePage.jsx
├── utils/
│   └── chatCache.js
├── CSS/
│   ├── commonCSS/
│   ├── privateCSS/
│   │   └── detailedContactProfile.css
│   └── socialCSS/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Development Status

Authentication, contacts, conversations, social posts, profile updates, and account actions are API-backed. Contact relationship labels are stored locally in the browser; media/files and settings screens use representative content or local-only interactions. Real-time messaging requires a compatible Socket.IO backend.

## Author

Dibyaranjan Sahoo

## License

No license has been specified for this repository. Copyright remains with the repository owner unless a license is added.
