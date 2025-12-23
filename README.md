# Random User Generator

A modern, responsive React + TypeScript application that fetches and displays random user data from the Random User API. Features include localStorage caching, real-time data refresh, and a beautiful gradient UI design.

## Features

- **Random User Data**: Fetches user information (full name and email) from randomuser.me API
- **Async/Await**: Uses axios with async/await for clean, modern API calls
- **Data Persistence**: Saves user data to localStorage for offline access
- **Object Destructuring**: Properly destructures API responses for clean code
- **Component Refresh**: Refresh button updates data without page reload
- **React Hooks**: Built with functional components using useState and useEffect
- **TypeScript**: Full type safety with custom type definitions
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Loading States**: Animated spinner during data fetching
- **Error Handling**: Graceful error messages with retry functionality
- **Modern UI**: Gradient background with smooth animations and transitions

## Technology Stack

- **React 19** - Latest React with functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Axios** - HTTP client for API requests
- **CSS3** - Modern styling with flexbox and animations
- **localStorage** - Browser storage for data persistence

## Project Structure

```
project/
├── src/
│   ├── App.tsx              # Main application component
│   ├── App.css              # Responsive styling
│   ├── types/
│   │   └── user.ts          # TypeScript type definitions
│   ├── main.tsx             # Application entry point
│   └── vite-env.d.ts        # Vite type declarations
├── public/                   # Static assets
├── package.json             # Project dependencies
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

## Prerequisites

- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)
- Git (for version control)

Check your versions:
```bash
node --version
npm --version
git --version
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality checks |
| `npm run deploy` | Build and deploy to GitHub Pages |

## How It Works

### 1. Data Fetching
Uses axios with async/await for clean API calls:
```typescript
const response = await axios.get<RandomUserResponse>(API_URL);
```

### 2. Data Destructuring
Extracts user data using ES6 destructuring:
```typescript
const { results } = response.data;
const [user] = results;
const { name, email } = user;
```

### 3. Local Storage
Persists data using localStorage:
```typescript
localStorage.setItem(STORAGE_KEY, JSON.stringify(newUserData));
```

### 4. React Hooks
- `useState` - Manages user data, loading, and error states
- `useEffect` - Loads cached data on component mount

### 5. Refresh Functionality
Updates data without page reload using component state management

## API Reference

**Endpoint**: `https://randomuser.me/api`

**Response Structure**:
```json
{
  "results": [
    {
      "name": {
        "title": "Mr",
        "first": "John",
        "last": "Doe"
      },
      "email": "john.doe@example.com"
    }
  ]
}
```

## TypeScript Types

Custom type definitions in `src/types/user.ts`:
- `RandomUserResponse` - Complete API response structure
- `User` - Individual user object
- `Name` - User name with title, first, and last
- `UserData` - Simplified data for display and storage

## Responsive Design

**Mobile (< 768px)**:
- Vertical stacked layout (label above value)
- Optimized touch targets
- Compact spacing

**Desktop (≥ 768px)**:
- Horizontal layout with aligned columns
- Fixed label width for consistent alignment
- Enhanced spacing and typography

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Build
```bash
npm run build
```
Outputs optimized production files to `dist/` directory.

### Lint
```bash
npm run lint
```
Checks code quality using ESLint with React and TypeScript rules.

## Deployment

### GitHub Pages

1. **Update base path** in `vite.config.ts`:
   ```typescript
   base: '/your-repo-name/',
   ```

2. **Build and deploy**:
   ```bash
   npm run deploy
   ```

3. **Configure GitHub Pages**:
   - Go to repository Settings → Pages
   - Select `gh-pages` branch as source
   - Save and wait for deployment

## Troubleshooting

**Port already in use**:
- Vite will automatically use the next available port
- Or specify a different port in `vite.config.ts`

**API request fails**:
- Check internet connection
- Verify API endpoint is accessible
- Check browser console for CORS issues

**localStorage not working**:
- Ensure browser allows localStorage
- Check browser privacy settings

## License

This project is open source and available under the MIT License.

## Acknowledgments

- [Random User API](https://randomuser.me/) - Free API for generating random user data
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [React](https://react.dev/) - JavaScript library for building user interfaces
- [Axios](https://axios-http.com/) - Promise-based HTTP client
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript at scale
