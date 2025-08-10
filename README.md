# Snake Game

A classic Snake game built with HTML5 Canvas, CSS, and vanilla JavaScript. Features smooth gameplay, responsive design, and mobile touch controls.

## Features

### Core Gameplay
- **Grid-based movement** on a 20x20 board
- **Snake growth** when eating food
- **Collision detection** for walls and self
- **Score tracking** with localStorage persistence
- **Smooth 60fps rendering** with fixed movement timing

### Controls
- **Arrow Keys** or **WASD** for movement
- **SPACE** to pause/resume
- **Touch controls** for mobile devices
- **Restart button** for new games

### Visual Design
- **Responsive canvas** that scales to fit viewport
- **CSS variables** for easy theming
- **Grid lines** for better visual clarity
- **Different colors** for snake head vs body
- **Mobile-first responsive design**

## How to Run

### Option 1: Live Server (Recommended)
1. Open the project folder in VS Code or Cursor
2. Install the "Live Server" extension
3. Right-click on `index.html` and select "Open with Live Server"
4. The game will open in your default browser

### Option 2: Direct Browser
1. Simply double-click `index.html`
2. Or drag `index.html` into any modern browser

### Option 3: Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

## Configuration

You can modify these constants in `main.js` to customize the game:

```javascript
const CELL_SIZE = 24;    // Pixels per cell
const COLS = 20;         // Board width
const ROWS = 20;         // Board height
const TICK_MS = 120;     // Movement interval (milliseconds)
```

### Recommended Settings

| Board Size | Cell Size | Tick Rate | Difficulty |
|------------|-----------|-----------|------------|
| 16x16      | 30px      | 150ms     | Easy       |
| 20x20      | 24px      | 120ms     | Normal     |
| 24x24      | 20px      | 100ms     | Hard       |
| 30x30      | 16px      | 80ms      | Expert     |

## Game Rules

1. **Movement**: Snake moves continuously in the current direction
2. **Growth**: Eating food increases score and snake length
3. **Collision**: Hitting walls or self ends the game
4. **Scoring**: 1 point per food eaten
5. **Best Score**: Automatically saved and persists across sessions

## Technical Details

### Architecture
- **Separation of concerns**: HTML (structure), CSS (styling), JS (logic)
- **Fixed update loop**: Game logic runs at consistent intervals
- **Animation frame loop**: Smooth 60fps rendering
- **Input buffering**: Prevents missed or double inputs

### Performance
- **Optimized rendering**: Only redraws when necessary
- **Efficient collision detection**: O(n) for snake segments
- **Memory management**: Proper cleanup of intervals and animation frames
- **Responsive design**: Canvas scales without performance loss

### Browser Compatibility
- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **Mobile support**: Touch controls and responsive design
- **No external dependencies**: Pure vanilla JavaScript

## Stretch Goals (Future Enhancements)

- [ ] **Speed progression**: Increase speed as score grows
- [ ] **Theme system**: Multiple color schemes
- [ ] **Sound effects**: Web Audio API integration
- [ ] **Power-ups**: Special food types
- [ ] **Multiplayer**: Local or online play
- [ ] **Levels**: Different board layouts and obstacles

## Development

### File Structure
```
html-snake-game/
├── index.html      # Main HTML file
├── styles.css      # Styling and responsive design
├── main.js         # Game logic and rendering
└── README.md       # This file
```

### Key Functions
- `initGame()`: Reset game state and start new game
- `update()`: Process game logic and collisions
- `draw()`: Render everything to canvas
- `handleInput()`: Process keyboard and touch input
- `gameLoop()`: Main game loop with fixed timing

### Debugging Tips
- Open browser console to see game state
- Use smaller board sizes for testing
- Check localStorage for score persistence
- Test mobile controls in browser dev tools

## Contributing

Feel free to fork this project and add your own features! Some ideas:
- New visual themes
- Additional game modes
- Performance optimizations
- Accessibility improvements

## License

This project is open source and available under the MIT License. 