# CYBER.CALC - Neon Calculator

A sleek, cyberpunk-themed calculator built with vanilla HTML, CSS, and JavaScript. Features a futuristic neon aesthetic with full calculator functionality and persistent history tracking.

## Features

### Core Functionality
- **Basic Arithmetic Operations** - Addition (+), subtraction (-), multiplication (×), and division (÷)
- **Decimal Point Support** - Full support for decimal calculations
- **Clear Function** - Reset calculator to initial state
- **Delete Function** - Remove the last digit from current input
- **Equals Button** - Calculate and display results
- **Error Handling** - Prevents division by zero

### Advanced Features
- **Calculation History** - Displays up to 20 previous calculations
- **Persistent Storage** - History is saved in localStorage and persists across sessions
- **Clear History** - Option to clear all stored calculations
- **Full Keyboard Support** - Complete keyboard navigation and input

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Input numbers |
| `.` | Add decimal point |
| `+` `-` `*` `/` | Select operator |
| `Enter` | Calculate result |
| `Backspace` | Delete last digit |
| `Escape` | Clear calculator |

## Cyberpunk Theme

### Color Palette
- **Primary Cyan** - `#00ffff` (Display & borders)
- **Neon Green** - `#00ff00` (Number buttons)
- **Hot Magenta** - `#ff00ff` (Operator buttons)
- **Purple** - `#8000ff` (History panel)
- **Hot Pink** - `#ff0080` (Equals button)
- **Dark Background** - `#0a0e27` (Main background)

### Visual Effects
- Glowing neon text with text-shadow effects
- Pulsing border animations
- Smooth hover and active state transitions
- Grid background pattern overlay
- Blinking status indicator
- Box-shadow glow effects on buttons
- Scaled button interactions

## Project Structure

```
opencodeCalculator/
├── index.html          # Main HTML structure
├── styles.css          # Cyberpunk styling & animations
├── calculator.js       # Calculator logic & keyboard handling
└── README.md          # Project documentation
```

## File Descriptions

### index.html
- Semantic HTML5 structure
- Calculator display section
- 4x4 button grid with number and operator buttons
- History panel with clear button
- Links to external CSS and JavaScript

### styles.css
- Complete cyberpunk aesthetic styling
- Responsive design (mobile-friendly)
- CSS animations and transitions
- Grid background pattern
- Neon glow effects using box-shadow and text-shadow
- Custom scrollbar styling for history panel
- Media queries for mobile devices

### calculator.js
- **Calculator Class** - Handles all calculation logic
  - `appendNumber()` - Add digits to current input
  - `chooseOperator()` - Set operation type
  - `compute()` - Perform calculation
  - `clear()` - Reset calculator
  - `delete()` - Remove last digit

- **CalculatorHistory Class** - Manages calculation history
  - `addEntry()` - Add calculation to history
  - `clear()` - Clear all history
  - `saveToStorage()` - Persist to localStorage
  - `render()` - Update history display

- **Event Listeners**
  - Mouse click handlers for all buttons
  - Keyboard event handlers for full keyboard support
  - History management

## Usage

1. **Open in Browser**
   - Simply open `index.html` in any modern web browser
   - No build process or dependencies required

2. **Basic Calculation**
   - Click number buttons to input values
   - Select an operator (+, -, ×, ÷)
   - Enter another number
   - Click equals (=) or press Enter to calculate

3. **Using Keyboard**
   - Type numbers directly
   - Use operator keys (+, -, *, /)
   - Press Enter to calculate
   - Press Backspace to delete
   - Press Escape to clear

4. **History**
   - Each calculation is automatically added to history
   - Scroll through history to see previous calculations
   - Click "Clear History" to remove all entries
   - History persists across browser sessions

## Browser Compatibility

- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Any modern browser supporting ES6 JavaScript and CSS Grid

## Technical Details

### JavaScript Features Used
- ES6 Classes for organized code structure
- localStorage API for persistent data storage
- Event delegation for button handling
- Regex for keyboard input validation
- Floating-point precision handling with rounding

### CSS Features Used
- CSS Grid for button layout
- CSS Animations (@keyframes)
- CSS Gradients for backgrounds
- Flexbox for component alignment
- CSS Variables could be added for theme customization
- Pseudo-elements (::before) for hover effects
- Backdrop-filter for blur effects

### Responsive Design
- Mobile-first approach
- Flexbox and Grid layouts
- Media queries for devices under 600px width
- Touch-friendly button sizing

## Known Limitations

- History limited to 20 most recent calculations to optimize performance
- Floating-point arithmetic may have minor precision issues (rounded to 8 decimal places)
- Division by zero shows alert message instead of displaying error in display

## Future Enhancement Ideas

- Dark/Light theme toggle
- Scientific calculator mode (trigonometry, logarithms)
- Operation history with ability to recall and edit
- Keyboard customization
- Multiple calculation modes (binary, hexadecimal)
- Export calculation history
- Sound effects for button presses
- Customizable color themes
- Calculation undo/redo functionality

## License

Open source - Feel free to use, modify, and distribute as you like!

## Creator Notes

This calculator was built to demonstrate:
- Clean, organized JavaScript architecture
- Modern CSS animation and styling techniques
- Cyberpunk aesthetic design principles
- Full accessibility with keyboard support
- Data persistence using browser APIs

Enjoy your neon-powered calculator! 🌌⚡
