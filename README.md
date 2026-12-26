# Akshara

Akshara is a responsive React application for private messaging and social networking. It combines cookie-based authentication, direct conversations, contact management, and a paginated social feed in a single Vite interface.

## Features

### Authentication

- Create an account and sign in
- Restore a session with an authentication cookie
- Update profile fields
- Log out and permanently delete an account

### Private messaging

- View and search recent conversations
- Add contacts by email
- View contact presence
- Join chat rooms with Socket.IO
- Receive chat history and real-time messages
- Delete messages for everyone or hide them for the current user
- Cache recent messages in browser storage

### Social

- Create and view posts
- Load additional posts with cursor-based pagination
- Like or unlike posts
- Subscribe to or unsubscribe from account owners
- Browse personal, professional, and post-owner profiles

### Interface

- Separate private and social workspaces
- Responsive sidebars and chat layout
- Resizable chat sidebar
- Media and files, settings, profile, and logout views
- Lucide icons and custom responsive CSS

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Routing | React Router DOM 7 |
| Build tooling | Vite 8 |
| Styling | Tailwind CSS 4, Bootstrap 5, and custom CSS |
| Real-time messaging | Socket.IO Client 4 |
| HTTP requests | Browser Fetch API |
| Icons | Lucide React |

This repository contains the frontend and its API client modules. It does not include the backend server or database implementation.

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A compatible backend running on `http://localhost:5000`

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/dibya024/Project-Akshara.git
cd Project-Akshara
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the frontend

```bash
npm run dev
```

Vite serves the application at `http://localhost:5173` by default.

Start the compatible backend before using authentication, contacts, conversations, or social features.

### 4. Create a production build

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
| `npm run lint` | Run ESLint across the project |

## Backend Connection

The frontend currently uses `http://localhost:5000` as a hardcoded HTTP API and Socket.IO address. The address is repeated in:

- `src/App.jsx`
- `src/api/auth.js`
- `src/api/contacts.js`
- `src/api/conversations.js`
- `src/api/SocialPosts.js`
- `src/components/DetailedChatSubSection.jsx`

To use a different backend, replace these values consistently or add a shared environment-based API configuration.

The backend must:

- Accept credentials in CORS configuration
- Allow the frontend origin, such as `http://localhost:5173`
- Set and validate authentication cookies
- Support HTTP API requests and Socket.IO connections

## Expected HTTP API

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Create an account |
| `POST` | `/api/auth/login` | Authenticate and set the session cookie |
| `GET` | `/api/auth/me` | Restore the current authenticated user |
| `POST` | `/api/auth/logout` | End the session |
| `PATCH` | `/api/auth/profileUpdates` | Update a profile field |
| `DELETE` | `/api/auth/account` | Delete the authenticated account |
| `GET` | `/api/contacts` | List contacts |
| `POST` | `/api/contacts` | Add a contact by email |
| `GET` | `/api/contacts/:contactId/presence` | Get contact presence |
| `GET` | `/api/conversations?user=:name` | Load conversations |
| `GET` | `/api/SocialPosts` | Load the first page of posts |
| `GET` | `/api/SocialPosts?limit=4&cursorCreatedAt=...&cursorId=...` | Load the next page |
| `POST` | `/api/SocialPosts` | Create a post |
| `POST` | `/api/SocialPosts/:postId/like` | Like a post |
| `DELETE` | `/api/SocialPosts/:postId/like` | Unlike a post |
| `POST` | `/api/SocialPosts/:postId/subscribe` | Subscribe to an owner |
| `DELETE` | `/api/SocialPosts/:postId/subscribe` | Unsubscribe from an owner |

API requests that require authentication use `credentials: "include"` so the session cookie is sent with the request.

## Socket.IO Contract

The chat client connects with credentials and joins a conversation using `contactId`.

| Event | Direction | Purpose |
| --- | --- | --- |
| `joinChat` | Client to server | Join a conversation |
| `chatHistory` | Server to client | Send existing messages |
| `newMessage` | Server to client | Deliver a new message |
| `messageDeleted` | Server to client | Remove a deleted message |
| `messagesDeleted` | Server to client | Remove multiple messages |
| `messagesHiddenForMe` | Server to client | Remove messages hidden for the current user |
| `chatError` | Server to client | Report a chat error |

The client also emits `deleteSelectedMessages` with `{ messageIds, mode }`. The delete mode is `forEveryone` or `forMe`.

## Application Areas

- Private home and direct conversations
- Contact list and detailed contact profiles
- Recent chats and wide chat view
- Private media and files
- Private settings and account profile
- Social feed and post creation
- Social account and post management
- Personal, professional, and post-owner profiles

The application switches workspaces in React state rather than exposing separate top-level routes for every screen.

On a reload outside `/`, the app redirects to `/` before restoring the active session.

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
│   ├── PrivateMessages.js
│   └── SocialPosts.js
├── combinedComponents/
│   ├── LogoutPage.jsx
│   ├── MediaAndFiles.jsx
│   ├── ParentHomePage.jsx
│   ├── RightSidebar.jsx
│   ├── Settings.jsx
│   └── SidebarLeft.jsx
├── components/
│   ├── AllContacts.jsx
│   ├── DetailedChat.jsx
│   ├── DetailedChatSubSection.jsx
│   ├── RecentChats.jsx
│   ├── WideChatView.jsx
│   └── ...
├── socialComponents/
│   └── Social and profile screens
├── utils/
│   └── chatCache.js
├── CSS/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Development Status

Authentication, contacts, conversations, social posts, profile updates, and account actions are API-backed. Contact relationship labels are stored in the browser.

Media, files, and settings currently contain representative or local-only interactions unless a compatible backend implements the additional functionality.

## Troubleshooting

### Authentication verification fails

- Confirm the backend is running on `http://localhost:5000`
- Confirm CORS allows credentials
- Confirm the frontend origin is allowed
- Check that the backend is setting and clearing the session cookie correctly

### Messages cannot connect

- Confirm the Socket.IO backend is running at `http://localhost:5000`
- Check browser network and console errors
- Confirm Socket.IO CORS allows the frontend origin and credentials

### Reloading a nested route goes to the home page

This is intentional in the current `App.jsx` reload handling. The application uses shared React state and does not maintain separate routes for every private or social view.

## Author

Dibyaranjan Sahoo

## License

No license has been specified for this repository. Copyright remains with the repository owner unless a license is added.
