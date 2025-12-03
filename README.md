# Simon Says Game — Code Overview

This script implements a fully interactive **Simon Says memory game** using JavaScript and jQuery.  
The objective is simple: memorize and repeat an ever-growing sequence of colors. With every level, the game becomes faster and more challenging.

## 🎮 How the Game Works

1. **Start**  
   The game begins when the user presses any key.

2. **Simon’s Turn**  
   - A new random color is added to `simonOrder`.
   - Each color in the sequence is played back with light and sound.
   - Buttons are disabled during this phase so the user cannot interrupt.

3. **User’s Turn**  
   - Buttons activate.
   - The player repeats the sequence by clicking the color buttons.
   - Every click is checked immediately against the expected color.

4. **Level Progression**  
   - If the user completes the entire sequence correctly, the next level begins.
   - Game speed increases over time by reducing the interval between flashes.

5. **Game Over**  
   - A wrong input triggers a “game over” sound and animation.
   - The game resets and waits for the next keypress to restart.

## 🔑 Key Features

- **Randomized sequence generation**
- **Real-time validation of user input**
- **Difficulty scaling**
- **Button animation and audio playback**
- **Start/restart logic**
- **Input locking during Simon’s sequence**

## 🧩 Main Systems in the Code

- **State variables**  
  Track game progress, level, sequence, and input availability.

- **Animation & sound functions**  
  Handle button flash and corresponding audio cues.

- **Simon sequence player**  
  Iterates through the entire `simonOrder` array with timed delays.

- **User input checker**  
  Compares `userOrder` with `simonOrder` and manages level progression or reset.

- **Event controls**  
  Disables buttons and blocks keypresses during Simon’s turn.

This structure creates a complete and responsive Simon Says experience that gets progressively harder and resets cleanly when mistakes are made.
