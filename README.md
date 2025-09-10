# Personal Website - Component Structure

This project has been refactored from a single large file into a well-organized component structure for better maintainability and scalability.

## Project Structure

```
Personal-Website/
├── public/
│   └── index.html              # HTML template with Tailwind CSS
├── src/
│   ├── index.js               # React entry point
│   ├── App.js                 # Main application component
│   ├── components/
│   │   ├── Navigation.js      # Navigation bar component
│   │   ├── Footer.js         # Footer component
│   │   ├── ui/
│   │   │   └── Button.js     # Reusable button component
│   │   └── sections/
│   │       ├── HeroSection.js    # Hero/landing section
│   │       ├── AboutSection.js   # About me section
│   │       ├── ProjectsSection.js # Projects showcase section
│   │       ├── ExperienceSection.js # Work experience timeline
│   │       └── ContactSection.js   # Contact form and info
│   ├── utils/
│   │   └── scrollUtils.js     # Utility functions (scrollToSection)
│   └── styles/
│       └── animations.css     # Custom CSS animations
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## Component Breakdown

### Core Components
- **App.js**: Main application component that imports and renders all sections
- **Navigation.js**: Responsive navigation bar with mobile menu
- **Footer.js**: Site footer with social links

### UI Components
- **Button.js**: Reusable button component with multiple variants and sizes

### Section Components
- **HeroSection.js**: Landing section with animated role text
- **AboutSection.js**: Personal introduction and skills showcase
- **ProjectsSection.js**: Featured projects with ProjectCard subcomponent
- **ExperienceSection.js**: Professional experience timeline
- **ContactSection.js**: Contact form and information (properly structured with form element)

### Utilities
- **scrollUtils.js**: Smooth scrolling functionality

### Styles
- **animations.css**: Custom CSS animations and global styles

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Features

- ✅ **Modular Architecture**: Each component has a single responsibility
- ✅ **Responsive Design**: Mobile-first approach with Tailwind CSS
- ✅ **Smooth Scrolling**: Custom utility for section navigation
- ✅ **Form Handling**: Proper form structure in contact section
- ✅ **Reusable Components**: Button component with variants
- ✅ **Modern React**: Uses React 18 with hooks
- ✅ **Icon Integration**: Lucide React icons throughout

## Benefits of This Structure

1. **Modularity**: Each component has a single responsibility
2. **Reusability**: Components like Button can be reused across the app
3. **Maintainability**: Easier to locate and modify specific features
4. **Scalability**: Easy to add new sections or modify existing ones
5. **Testing**: Individual components can be tested in isolation
6. **Collaboration**: Multiple developers can work on different components

## Usage

The application is now properly structured and ready for development. All import paths are correctly configured, and the form handling has been fixed for better functionality.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

