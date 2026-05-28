 # Assessment Answers

### 1. How to Run
To run this project, open the folder and double-click the `index.html` file. It opens instantly in any browser. No installation or setup commands are needed.

### 2. Stack & Design Choices
* **Stack Choice:** I chose basic HTML, CSS, and JavaScript. I already know programming concepts from learning C++ and Python, but I have never used JavaScript. Using vanilla JavaScript allowed me to use my existing knowledge of loops, functions, and variables without needing to learn a complicated framework like React.
* **Design Decision 1:** I made the calculation results panel dark green (#0b251a) and the input section white. This strong contrast makes it very easy for the user to separate the input fields from the final results.
* **Design Decision 2:** When a user clicks a preset tip button (like 10% or 15%), JavaScript adds an 'active' class to turn that button green. If the user starts typing inside the "Custom" tip box, a loop runs to clear the green color from the preset buttons so the user knows the custom number is being used instead.

### 3. Responsive & Accessibility
* **Responsive Layout:** On a wide laptop screen, the inputs and the outputs sit side-by-side in two columns. On a narrow phone screen (360px wide), a CSS media query changes the layout so they stack vertically in a single column. This keeps everything readable on a mobile screen.
* **Accessibility Handled:** I added a bright green outline to the input boxes when they are clicked or selected using the 'Tab' key. This helps users navigate the page using only a keyboard.
* **Accessibility Skipped:** I did not add special voice labels (ARIA live-regions) for screen-readers on the output text. Because the numbers change with every single keystroke as the user types, a screen-reader would continuously shout out incomplete numbers, which would ruin the experience.
* **Rounding Policy:** When dividing a bill results in long decimals, simple rounding down means the group will underpay the restaurant by a few cents. I used `Math.ceil()` to always round fractions up to the next nearest cent. This ensures the restaurant is fully paid, and the extra pennies simply go to the server as part of the tip.

### 4. AI Usage
* **Tool Used:** Gemini
* **What I Asked:** I explained that I know basic Python and C++ logic but do not know JavaScript syntax. I asked for an HTML structure, a clean layout using CSS, and JavaScript code to make the calculations update live without needing a submit button.
* **What it Gave Me:** It gave me a complete setup with modern JavaScript features like arrow functions (=>) and array methods (.forEach).
* **What I Changed & Why:** Because I have zero experience in JavaScript, the code using arrow functions and advanced arrays looked confusing. To make sure I completely understood my own project, I refactored the script into basic programming logic. I replaced the arrow functions with standard `function()` declarations and rewrote the button-switching logic using a standard `for` loop, exactly like I would write a loop in C++ or Python. This made the code simple, clean, and easy for me to read and explain.

### 5. Honest Gap
Because I come from a beginner's background in making websites, my first instinct was that an application like this should save its data to a backend database so users could look at their history. I have since learned that simple utility tools are kept stateless to run fast locally in the browser memory. If I had an extra day, I would focus on basic testing by writing a manual test plan to check every calculation up to a limit of 3 group members to verify that no broken inputs or typing errors could cause the math engine to glitch.