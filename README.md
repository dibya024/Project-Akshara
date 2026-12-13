# Akshara

Akshara is a responsive social and messaging interface built with React and Vite. It combines a private chat workspace with a community-style social feed and switches between both modes from the left sidebar.

## Features

- Private and social workspace modes
- Login, signup, logout, and account deletion
- Current-session restoration through cookies
- Contact search and contact creation
- Conversation and chat history views
- Real-time messaging with Socket.IO
- Social feed with pagination
- Post creation, likes, and subscriptions
- Personal and professional profile pages
- Post ownership and profile views
- Media and files browser
- Settings and account-management sections
- Cached recent chat messages
- Resizable left and right sidebars
- Responsive layouts with Tailwind CSS, custom CSS, Bootstrap, and Lucide icons

## Tech Stack

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Bootstrap 5
- Lucide React
- Socket.IO client
- Native Fetch API

The frontend also declares server-side packages such as Express, Mongoose, JWT, bcrypt, Cloudinary, Multer, and Helmet. This repository contains the Vite frontend and API client modules; it does not include the running backend server implementation.

## Backend Requirement

The API client modules expect a backend at:

```text
http://localhost:5000
```

The frontend sends cookie-based credentials and connects to Socket.IO on the same origin. Start the compatible backend separately before testing authentication, contacts, conversations, posts, or real-time chat.

The API client areas are:

- `src/api/auth.js` - signup, login, session, profile, logout, and account deletion
- `src/api/contacts.js` - contact listing and creation
- `src/api/conversations.js` - conversation loading
- `src/api/SocialPosts.js` - feed, post creation, likes, and subscriptions

To use a different backend URL, update `API_BASE_URL` in these modules or replace the local constants with environment-based configuration.

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Git
- A compatible backend running on port `5000` for connected features

### Clone and install

```bash
git clone https://github.com/dibya024/Project-Akshara.git
cd Project-Akshara
npm install
```

### Start development

```bash
npm run dev
```

Open the address printed by Vite, usually `http://localhost:5173`.

### Build and preview

```bash
npm run build
npm run preview
```

### Run lint

```bash
npm run lint
```

## Application Routes

Routes are handled in the React components rather than by a central route configuration.

| Route | View |
| --- | --- |
| `/` | Social home or private home |
| `/myPrivateProfile` | Private account profile |
| `/mySocialProfile` | Social profile and posts |
| `/manage-your-posts` | Social post management |
| `/private/all-contacts` | All private contacts |
| `/private/chats` | Private chats |
| `/private/media-and-files` | Private media and files |
| `/private/settings` | Private settings |
| `/social/media-and-files` | Social media and files |
| `/social/settings` | Social settings |
| `/social/post-owner-page/:userId` | A post owner's profile |
| `/social/owner-personal-page/:userId` | An owner's personal profile |
| `/social/owner-professional-page/:userId` | An owner's professional profile |

The app reload behavior returns users to `/` unless they are already on the default route.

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

Authentication, contacts, conversations, social posts, profile updates, and account actions use backend API calls. Media and files and some settings content are currently representative frontend views. Real-time chat requires a Socket.IO backend that implements the `joinChat`, `chatHistory`, and `newMessage` events.

## Author

Dibyaranjan Sahoo

## License

For educational and demonstration use unless the repository owner specifies otherwise.
