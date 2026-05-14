# MyAppExpo

A modern, scalable Expo application built with TypeScript, Redux Toolkit, and Expo Router. This project follows a modular architecture designed for performance and maintainability.

## 🚀 Tech Stack

- **Framework**: [Expo](https://expo.dev/) (v54)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Networking**: [Axios](https://axios-http.com/)
- **Styling & Animation**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/), [Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)
- **Storage**: [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
- **Type Safety**: TypeScript

## 📂 Project Structure

```text
├── app/                  # Expo Router directory (File-based routes)
│   ├── (auth)/           # Authentication flows (Login, Signup, etc.)
│   ├── (protected)/      # Authenticated user routes (Home, Profile, etc.)
│   ├── _layout.tsx       # Root layout provider
│   └── index.tsx         # Initial entry point (handles auth redirection)
├── src/
│   ├── api/              # Axios instance and API service definitions
│   ├── components/       # Reusable UI components
│   ├── constants/        # App-wide constants (routes, images, etc.)
│   ├── context/          # React Context providers
│   ├── hooks/            # Custom React hooks (including typed Redux hooks)
│   ├── services/         # Business logic and external service integrations
│   ├── store/            # Redux store configuration and slices
│   ├── theme/            # Styling theme and design system
│   ├── types/            # TypeScript interfaces and types
│   └── utils/            # Helper functions and utilities
├── assets/               # Static assets (images, fonts, etc.)
└── app.json              # Expo configuration
```

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [Yarn](https://yarnpkg.com/) or npm
- [Expo Go](https://expo.dev/client) app on your mobile device (for testing)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Install dependencies:
   ```bash
   yarn install
   # or
   npm install
   ```

### Running the App

Start the development server:
```bash
yarn start
```

- Press `i` to open in iOS simulator.
- Press `a` to open in Android emulator.
- Press `w` to open in web browser.
- Scan the QR code with Expo Go to run on a physical device.

## 🔐 Key Features

### Authentication Flow
The app uses a guarded routing system. The root `app/index.tsx` checks the authentication state from Redux and redirects users to either the `(auth)` group or the `(protected)` group.

### State Management
Redux Toolkit is configured with typed hooks (`useAppDispatch`, `useAppSelector`) located in `src/hooks/redux.ts`. The `authSlice` manages user sessions and persistence.

### API Integration
Axios is configured in `src/api/axios.ts` with request/response interceptors to handle tokens and global error logging.

## 📝 License
This project is private and for internal use only.