# Akshara Frontend

Akshara is a responsive React 19 frontend for a social networking and private-messaging application. It includes authentication screens, private conversations, contact management, a paginated social feed, profiles, account management, media/file views, and live session tracking.

This repository contains only the frontend. There exists a separately running backend for authentication, data, social posts and real-time chat.

## Features

### Authentication

- Create an account and log in
- Restore a saved cookie-based session
- Update profile fields
- Log out or permanently delete an account

### Private messaging

- Browse conversations and add contacts by email
- View contact presence
- Join chat rooms with Socket.IO
- Load chat history and receive live messages
- Delete messages for everyone or hide them for the current user
- Cache recent messages in browser `localStorage`

### Social

- Create posts and browse a cursor-paginated feed
- Like or unlike posts
- Subscribe to or unsubscribe from post owners
- View personal, professional, and post-owner profiles
- Track post views and total views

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
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4, Bootstrap 5, and custom CSS |
| Real-time messaging | Socket.IO Client 4 |
| HTTP | Browser Fetch API |
| Icons | Lucide React |

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A compatible Akshara backend on `http://localhost:5000`

## Run Locally

### 1. Clone and enter the repository

```bash
git clone https://github.com/dibya024/Project-Akshara.git
cd Project-Akshara
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the backend

The frontend requires a compatible backend at `http://localhost:5000` for authenticated features and real-time chat.

The backend must allow:

- The frontend origin, normally `http://localhost:5173`
- Credentialed cross-origin requests
- Session cookies for login and API requests

### 4. Start the frontend

```bash
npm run dev
```

Open `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Backend Connection

The frontend currently uses `http://localhost:5000` as a hardcoded HTTP and Socket.IO address. Update these values consistently when using a different backend:

- `src/App.jsx`
- `src/api/AppUsage.js`
- `src/api/auth.js`
- `src/api/contacts.js`
- `src/api/conversations.js`
- `src/api/PrivateMessages.js`
- `src/api/SocialPosts.js`
- `src/components/DetailedChatSubSection.jsx`
- `src/components/WideChatView.jsx`

HTTP requests that require authentication use `credentials: "include"` so the session cookie is sent with the request.

## Frontend Integration Areas

The backend integration is organized under `src/api/`:

- Authentication and account actions
- Contacts and presence
- Conversations and unread counts
- Private-message statistics
- Daily active-session usage
- Social posts, views, likes, and subscriptions

The Socket.IO chat implementation:

- Joins a conversation with `joinChat`
- Receives `chatHistory` and `newMessage`
- Handles message update and deletion events
- Sends `deleteSelectedMessages` with `{ messageIds, mode }`
- Supports delete modes of `forEveryone` and `forMe`

## Project Structure

```text
src/
├── Authentication/       Login and signup screens
├── api/                  HTTP and backend integration modules
├── assets/               Static image assets
├── combinedComponents/   Top-level private/social composition
├── components/          Private messaging and account views
├── socialComponents/    Social feed and profile views
├── utils/               Session and chat-cache helpers
├── CSS/                 Feature-specific custom styles
├── App.jsx              Application state and authentication flow
├── App.css              Application-level styles
├── index.css            Global styles
└── main.jsx             React entry point
```

## Frontend Behavior

- Private and social workspaces are switched through React state rather than separate routes for every screen.
- Reloading from any nested application path redirects to `/`.
- Some settings and media/file interactions may remain local-only until their backend integrations are added.
- Contact relationship labels are stored in the browser.
- Recent chat state may be cached in `localStorage`.

## Troubleshooting

### Login verification fails

- Confirm the backend is running on `http://localhost:5000`
- Confirm the backend allows credentials and `http://localhost:5173`
- Check that the backend sets and clears the session cookie correctly

### Messages cannot connect

- Confirm the backend Socket.IO server is available on `http://localhost:5000`
- Check browser console and network errors
- Confirm Socket.IO CORS allows credentials and the frontend origin

### A production build fails

- Use a supported Node.js version
- Remove and reinstall dependencies if needed:

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

On Windows PowerShell, use:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
npm run build
```

## Author

Dibyaranjan Sahoo

## License

No license has been specified. Copyright remains with the repository owner unless a license is added.
