# Akshara

Akshara is a responsive React 19 social and private-messaging application built with Vite. It provides authentication, direct conversations, contact management, a paginated social feed, profiles, and live session tracking in one interface.

> This repository contains the frontend and API client modules. A compatible backend must be running separately.

## Features

### Authentication

- Create an account and log in
- Restore cookie-based sessions
- Update profile fields
- Log out or permanently delete an account

### Private messaging

- Search and browse recent conversations
- Add contacts by email
- View contact presence
- Join chat rooms over Socket.IO
- Load chat history and receive real-time messages
- Delete messages for everyone or hide them for the current user
- Cache recent messages in browser storage

### Social

- Create and browse posts
- Load posts with cursor-based pagination
- Like or unlike posts
- Subscribe to or unsubscribe from post owners
- Explore personal, professional, and post-owner profiles

### Interface

- Separate private and social workspaces
- Responsive sidebars and chat layouts
- Resizable chat sidebar
- Live session timer
- Media, files, settings, profile, and logout views
- Lucide icons and custom responsive CSS

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19 |
| Routing | React Router DOM 7 |
| Build | Vite 8 |
| Styling | Tailwind CSS 4, Bootstrap 5, and custom CSS |
| Real-time messaging | Socket.IO Client 4 |
| HTTP | Browser Fetch API |
| Icons | Lucide React |

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A compatible backend at `http://localhost:5000`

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

### 3. Start the backend

Run the compatible Akshara backend on `http://localhost:5000` before using authenticated features.

The backend must:

- Allow credentials in CORS configuration
- Allow the frontend origin, normally `http://localhost:5173`
- Set, validate, and clear authentication cookies
- Provide the HTTP API documented below
- Provide the Socket.IO chat events documented below

### 4. Start the frontend

```bash
npm run dev
```

Open `http://localhost:5173`.

### 5. Create a production build

```bash
npm run build
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Backend Connection

The frontend currently uses `http://localhost:5000` as a hardcoded HTTP and Socket.IO address. It appears in:

- `src/App.jsx`
- `src/api/AppUsage.js`
- `src/api/auth.js`
- `src/api/contacts.js`
- `src/api/conversations.js`
- `src/api/PrivateMessages.js`
- `src/api/SocialPosts.js`
- `src/components/DetailedChatSubSection.jsx`

To use another backend URL, replace these values consistently or add a shared environment-based API configuration.

API requests that require authentication use `credentials: "include"` so the session cookie is included.

## Expected HTTP API

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Create an account |
| `POST` | `/api/auth/login` | Authenticate and set a session cookie |
| `GET` | `/api/auth/me` | Restore the current user |
| `POST` | `/api/auth/logout` | End the session |
| `PATCH` | `/api/auth/profileUpdates` | Update a profile field |
| `DELETE` | `/api/auth/account` | Delete the authenticated account |
| `GET` | `/api/contacts` | List contacts |
| `POST` | `/api/contacts` | Add a contact by email |
| `GET` | `/api/contacts/:contactId/presence` | Get contact presence |
| `GET` | `/api/conversations?user=:name` | Load conversations |
| `GET` | `/api/conversations/unread-counts` | Load unread conversation counts |
| `GET` | `/api/PrivateMessages/under-review` | Load private-message statistics |
| `GET` | `/api/PrivateMessages/most-frequent-contact` | Load the most frequent contact |
| `POST` | `/api/AppUsage/saveSeconds` | Save active-session usage in seconds |
| `GET` | `/api/SocialPosts` | Load the first post page |
| `GET` | `/api/SocialPosts?limit=4&cursorCreatedAt=...&cursorId=...` | Load the next post page |
| `POST` | `/api/SocialPosts` | Create a post |
| `POST` | `/api/SocialPosts/:postId/like` | Like a post |
| `DELETE` | `/api/SocialPosts/:postId/like` | Unlike a post |
| `POST` | `/api/SocialPosts/:postId/subscribe` | Subscribe to an owner |
| `DELETE` | `/api/SocialPosts/:postId/subscribe` | Unsubscribe from an owner |

## Socket.IO Contract

The chat client connects with credentials and joins a conversation using `contactId`.

| Event | Direction | Purpose |
| --- | --- | --- |
| `joinChat` | Client to server | Join a conversation |
| `chatHistory` | Server to client | Send existing messages |
| `newMessage` | Server to client | Deliver a new message |
| `messageConsiderUpdated` | Server to client | Update a message consideration state |
| `messageDeleted` | Server to client | Remove one deleted message |
| `messagesDeleted` | Server to client | Remove multiple deleted messages |
| `messagesHiddenForMe` | Server to client | Remove messages hidden by the current user |
| `deleteSelectedMessages` | Client to server | Delete selected messages |
| `chatError` | Server to client | Report a chat error |

`deleteSelectedMessages` sends `{ messageIds, mode }`. Its delete mode is `forEveryone` or `forMe`.

## Application Areas

- Private home and direct conversations
- Contact list and detailed contact profiles
- Recent chats and wide chat view
- Private media and files
- Private settings and account profile
- Social feed and post creation
- Social account and post management
- Personal, professional, and post-owner profiles

The application switches workspaces in React state rather than maintaining a route for every screen.

## Project Structure

```text
src/
├── Authentication/
├── api/
├── assets/
├── combinedComponents/
├── components/
├── socialComponents/
├── utils/
├── CSS/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Development Status

Authentication, contacts, conversations, social posts, profile updates, app usage, and account actions are API-backed. Contact relationship labels are stored in the browser.

Media, files, and some settings interactions may depend on a compatible backend or remain local-only until their server integrations are added.

## Troubleshooting

### Authentication verification fails

- Confirm the backend is running on `http://localhost:5000`
- Confirm CORS allows credentials
- Confirm `http://localhost:5173` is allowed
- Check that the backend sets and clears the session cookie correctly

### Messages cannot connect

- Confirm the Socket.IO backend is running on `http://localhost:5000`
- Check browser network and console errors
- Confirm Socket.IO CORS allows credentials and the frontend origin

### Reloading a nested route goes to the home page

This is intentional in the current reload handling. The app uses shared React state and does not maintain separate routes for every private or social view.

## Author

Dibyaranjan Sahoo

## License

No license has been specified. Copyright remains with the repository owner unless a license is added.
