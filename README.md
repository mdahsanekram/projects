# Random User Generator

A modern, responsive React + TypeScript application that fetches and displays random user data from the Random User API. Features include localStorage caching, real-time data refresh, and a beautiful gradient UI design.

## Features

- **Random User Data**: Fetches user information (full name and email) from randomuser.me API
- **Async/Await**: Uses axios with async/await for clean, modern API calls
- **Data Persistence**: Saves user data to localStorage for offline access



## Prerequisites

- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)
- Git (for version control)



## Installation

1. **Clone the repository**

   ------- open terminal or vs code past below line and press enter------
   git clone https://github.com/mdahsanekram/projects.git

   ------move folder --------- past below code and press enter------------
   cd project
 

2. **Install dependencies**
 
   npm install
  

3. **Start development server**

   npm run dev


4. **Open in browser**
   - Navigate to `http://localhost:3000`



## How It Works

### 1. Data Fetching
Uses axios with async/await for clean API calls:
const response = await axios.get<RandomUserResponse>(API_URL);


### 2. Data Destructuring

const { results } = response.data;
const [user] = results;
const { name, email } = user;


### 3. React Hooks
- `useState` - Manages user data, loading, and error states
- `useEffect` - Loads cached data on component mount

### 4. Refresh Functionality
Updates data without page reload using component state management

