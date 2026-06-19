# GitHub Profile Finder

A React-based web application that allows users to search for GitHub profiles using a username. The application fetches real-time data from the GitHub API and displays profile information in a clean and responsive interface.

## Preview

The application allows users to search GitHub profiles and view profile information including avatar, followers, following, and repository statistics.

![GitHub Profile Finder](./src/assets/output.png)

## Features

- Search GitHub users by username
- Display profile picture and basic details
- View bio, followers, following, and repository count
- Open GitHub profile directly in a new tab
- Loading indicator while fetching data
- Error handling for invalid usernames
- Responsive design for different screen sizes

## Technologies Used

- React
- Vite
- Tailwind CSS
- Lucide React
- GitHub REST API

## Project Structure

```text
src
│
├── components
│   ├── SearchBar.jsx
│   ├── ProfileCard.jsx
│   └── Loading.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

1. Clone the repository

```bash
git clone <repository-url>
```

2. Navigate to the project folder

```bash
cd github-profile-finder
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

## How It Works

1. Enter a GitHub username in the search bar.
2. Click the Search button or press Enter.
3. The application sends a request to the GitHub API.
4. Profile information is fetched and displayed.
5. If the username does not exist, an error message is shown.

## Learning Outcomes

This project helped in understanding:

- React Components
- Props and State Management
- API Integration using Fetch
- Conditional Rendering
- Event Handling
- Responsive UI Development

## Future Improvements

- Display user repositories
- Dark mode support
- Search history
- Repository filtering
- Profile statistics visualization

## Screenshots

Add screenshots of the application here.

## License

This project is created for learning and educational purposes.
