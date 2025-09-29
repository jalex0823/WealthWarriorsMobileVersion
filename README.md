# WealthWarriors Mobile - Credit Command

A mobile-optimized version of the WealthWarriors game featuring an arcade-style space shooter focused on financial literacy and management. Built with modern web technologies for cross-platform mobile gaming.

## 🎮 Game Description

Battle financial foes in this arcade-style space shooter! Manage your budget, boost your credit score, and conquer cosmic debts to achieve ultimate financial victory.

### 🚀 Key Features (Adapted from Original Unity Game)

- **Fixed Center Gameplay**: Player ship stays centered, rotates 360° for mobile-optimized controls
- **Touch Controls**: Touch and drag to aim, tap to shoot - no complex controls needed
- **Financial Education**: Learn budgeting, credit management, and debt elimination through gameplay
- **Progressive Difficulty**: Each round introduces new bill types and faster spawning
- **PWA Support**: Install on mobile devices for offline play
- **Responsive Design**: Adapts to all screen sizes and orientations

## 📁 Project Structure

```text
WealthWarriorsMobile/
├── src/                           # Source code for mobile game
│   ├── js/
│   │   ├── gameConfig.js         # Game configuration and constants
│   │   ├── main.js               # Main entry point and initialization
│   │   ├── mobileGameManager.js  # Core game logic and state management
│   │   ├── mobilePlayerController.js # Player controls adapted for mobile
│   │   └── mobileBillSystem.js   # Enemy/bill spawning and behavior
│   └── css/                      # Custom styles for mobile UI
├── assets/
│   └── images/
│       └── logo.png              # Game logo and icons
├── static/                       # Original web game assets
│   ├── css/                      # CSS from original Credit Command
│   └── js/                       # JavaScript from original Credit Command
├── .github/
│   └── copilot-instructions.md   # GitHub Copilot instructions
├── game.html                     # Mobile game entry point
├── index.html                    # Original web game
├── manifest.json                 # PWA manifest for mobile installation
├── sw.js                         # Service worker for offline functionality
└── README.md                     # This file
```

## 🎯 Game Mechanics (From Original Unity Game)

### Player Controls

- **Unity Original**: Mouse aim + Spacebar to shoot + Full flight movement
- **Mobile Version**: Touch aim + Tap to shoot + Fixed center position with 360° rotation

### Core Gameplay Elements

- **Starting Credit Score**: 550 points
- **Starting Budget**: $2,500
- **Bill Types**: Electric ($150), Rent ($800), Car Payment ($350), Credit Card ($200), Insurance ($120)
- **Round System**: Increasing difficulty with faster spawn rates
- **Scoring**: Destroy bills to earn money, avoid damage to maintain credit score

### Mobile Adaptations

- **Top-Down Perspective**: Optimized for mobile screens
- **Simplified Controls**: Touch-based input system
- **Fixed Player Position**: Ship remains in center, only rotates
- **Bill Movement**: Enemies move toward player center for engaging gameplay

## 🚀 Getting Started

### Running the Game

1. Open `game.html` in a modern web browser
2. Allow permissions for device orientation (if prompted)
3. Touch anywhere on screen to start
4. Use touch controls to aim and shoot at incoming bills

### PWA Installation

1. Open the game in Chrome or Safari on mobile
2. Tap the "Add to Home Screen" option
3. Install for offline play and native app experience

### Development Setup

```javascript
// To run locally during development
cd WealthWarriorsMobile
// Open game.html in browser or use live server
```

## 🔧 Technical Architecture

### Core Modules

- **gameConfig.js**: Contains all game constants, colors, and configuration
- **mobileGameManager.js**: Main game loop, collision detection, and state management
- **mobilePlayerController.js**: Touch input handling and player rotation
- **mobileBillSystem.js**: Enemy spawning and bill behavior logic
- **main.js**: Entry point and canvas initialization

### Mobile Optimizations

- Fixed center player position for touch gameplay
- Responsive canvas that adapts to screen size
- Touch event handling for aim and shoot
- PWA capabilities for offline play
- Service worker for asset caching

## 🎮 Controls

- **Touch & Drag**: Aim your ship
- **Tap**: Fire lasers
- **Ship**: Automatically faces touch direction
- **Objective**: Destroy incoming bills to earn money and protect your credit score

## 🏆 Game Progression

1. **Round 1**: Basic bills spawn slowly
2. **Round 2+**: Increased spawn rate and bill variety
3. **Challenge**: Balance offense and defense
4. **Victory**: Eliminate all bills in each round

## 📱 Browser Compatibility

- Chrome/Chromium 80+
- Safari 13+
- Firefox 75+
- Edge 80+

## 🔄 Updates from Original

This mobile version adapts the Unity-based WealthWarriors game with:

- HTML5 Canvas rendering instead of Unity engine
- Touch controls replacing mouse/keyboard input
- Fixed center gameplay optimized for mobile screens
- Progressive Web App features for mobile installation
- Simplified physics for better mobile performance
│       ├── main.05be7f44.js       # Main game logic
│       └── vendors.b9747405.js    # Vendor JS libraries
├── .github/
│   └── copilot-instructions.md   # GitHub Copilot instructions
├── game.html                     # Mobile game entry point
├── index.html                    # Original web game
├── manifest.json                 # PWA manifest for mobile installation
├── sw.js                         # Service worker for offline functionality
└── README.md                     # This file
```

## 🎯 Game Mechanics (From Original Unity Game)
- **Progressive Web App**: Can be installed on mobile devices
- **Responsive Design**: Works on various screen sizes

## Getting Started

1. Open `index.html` in a modern web browser
2. For mobile testing, serve the files from a local web server
3. The game supports offline play once loaded

## Development

This is a web-based game built with:

- JavaScript (ES6+)
- CSS3 with Tailwind CSS
- HTML5
- Progressive Web App technologies

## Local Development Server

To run locally with proper CORS handling:

```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## Mobile Installation

1. Open the game in a mobile browser
2. Use "Add to Home Screen" option
3. The game will install as a standalone app

## Game Controls

- Touch/click controls for mobile devices
- Keyboard controls for desktop play
- Gesture-based interactions

## License

This project contains assets and code downloaded from the original Credit Command game for educational and development purposes.
