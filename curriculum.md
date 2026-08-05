# Marv-Tech E-Commerce Academy: Student Manual & Study Guide

Welcome to the official developer manual and study guide for the **Web Development for Beginners** course. This guide is designed to help you build a complete, responsive, dynamic e-commerce application (Marv-Tech) from scratch using HTML, CSS, Vanilla JavaScript, and AI-assisted programming.

This guide acts as a concept dictionary, standard code snippet manual, and AI-prompting reference to accompany you through the project steps.

---

## Part 1: The AI-Assisted Developer Framework

In this course, you will not just learn to write code; you will learn how to build software in the modern age by collaborating with AI coding assistants (like Copilot, Gemini, and ChatGPT). 

### The "Driver/Navigator" AI Paradigm
To ensure you learn to *code* rather than just *copy*, you should treat the AI assistant as your **Navigator** while you remain the **Driver**:
1. **Never copy-paste code you do not understand.** If the AI generates a block of code, ask: *"Explain what this code does line-by-line, and what each parameter represents."*
2. **Break down problems into small, logic-based prompts.** Instead of asking: *"Build a shopping website for me"*, ask: *"How do I design a clean HTML form with fields for email, name, and zip code?"*
3. **Use the AI to explain bugs, not just fix them.** When your code fails, paste the error and the code block, and ask: *"Why is this error occurring, and how does the recommended fix solve it?"*

---

## Part 2: Week-by-Week Development Guide

### Month 1: Structure (HTML), Styling (CSS) & AI Basics

#### Week 1: Web Basics, HTML Foundations & AI Tools
*   **Core Concepts**: 
    *   **Client-Server Model**: The browser (client) requests web files (HTML, CSS, JS) from a computer (server) via HTTP.
    *   **HTML Skeleton**: The layout engine requires a standard boilerplate container setup.
    *   **Tags and Nesting**: Tag elements must open (`<tag>`) and close (`</tag>`) correctly without overlap.
    *   **Tag Attributes**: Metadata parameters specified inside the opening tag (e.g. `<meta charset="UTF-8">`).
*   **Code Reference**:
    ```html
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>My First Web Page</title>
    </head>
    <body>
      <h1>Welcome to Marv-Tech</h1>
      <p>Marv-Tech offers premium next-gen gadgets.</p>
    </body>
    </html>
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"Explain the difference between a client and a server in simple terms for a beginner, using a restaurant analogy."`
    *   *Technical*: `"Explain why the <head> section is separate from the <body> in HTML, and list 3 types of tags that go inside the head."`
*   **Shopping Site Action**: Create the initial [index.html](file:///c:/Users/Gt/Desktop/work/shopping-site/index.html) file, add the boilerplate tags, and install the Live Server extension in VS Code.
*   **Self-Check Review**:
    1. What is the purpose of the `<!DOCTYPE html>` declaration?
    2. What is the difference between an element tag (e.g., `<p>`) and an attribute (e.g., `lang="en"`)?

#### Week 2: Semantic Markup & Page Linking
*   **Core Concepts**:
    *   **Semantic Elements**: Layout tags like `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` describe their content purpose directly to browsers and search engines.
    *   **Linking Pages**: Hyperlinks (`<a>` tags) connect local files using relative paths.
    *   **Forms & Inputs**: Collecting data using `<form>`, `<input>`, `<label>`, and `<button>`.
*   **Code Reference**:
    ```html
    <header>
      <nav>
        <a href="index.html">Home</a> | <a href="products.html">Products</a>
      </nav>
    </header>
    <main>
      <section>
        <h2>Shipping Form</h2>
        <form>
          <label for="username">Name:</label>
          <input type="text" id="username" required>
          <button type="submit">Submit</button>
        </form>
      </section>
    </main>
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"Why should I use HTML semantic tags like <main> and <section> instead of just using <div> for everything?"`
    *   *Technical*: `"Generate a semantic HTML form template for collection of shipping info, including name, email, street address, and zip code. Explain what the 'for' attribute does on an HTML label tag."`
*   **Shopping Site Action**: Create the skeleton pages for [products.html](file:///c:/Users/Gt/Desktop/work/shopping-site/products.html), [cart.html](file:///c:/Users/Gt/Desktop/work/shopping-site/cart.html), and [checkout.html](file:///c:/Users/Gt/Desktop/work/shopping-site/checkout.html), and verify that the links between pages function properly.
*   **Self-Check Review**:
    1. How does a browser or screen reader benefit from semantic markup?
    2. If your index file is in the root directory, how do you correctly reference a file located inside a folder named `css`?

#### Week 3: CSS Introduction & Styling the Page
*   **Core Concepts**:
    *   **CSS Stylesheets**: Connecting stylesheets using `<link rel="stylesheet" href="...">`.
    *   **Selectors**: Styling targets based on tags (e.g. `body`), classes (e.g. `.logo`), or IDs (e.g. `#header-logo`).
    *   **Box Model**: Every element is treated as a rectangular box consisting of Content, Padding (space inside border), Border, and Margin (space outside border).
*   **Code Reference**:
    ```css
    /* Class Selector and Box Model */
    .product-card {
      background-color: #ffffff;
      border: 1px solid #e2e8f0;
      padding: 24px;   /* Inside space */
      margin: 16px;    /* Outside space */
      border-radius: 8px;
    }
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"Explain the CSS Box Model using the analogy of a framed picture hanging on a wall."`
    *   *Technical*: `"Write CSS rules that style a body tag with Google Sans Flex typography, background color of dark grey, and link styles that change color when hovered."`
*   **Shopping Site Action**: Create [css/styles.css](file:///c:/Users/Gt/Desktop/work/shopping-site/css/styles.css) and load it in all HTML files. Select global fonts and define base backgrounds and custom borders.
*   **Self-Check Review**:
    1. Explain the difference between padding and margin.
    2. What is the select priority difference between a tag selector (e.g. `h1`) and a class selector (e.g. `.title`)?

#### Week 4: Layouts with CSS Flexbox & CSS Grid
*   **Core Concepts**:
    *   **Flexbox**: Designed for 1-dimensional layouts (rows OR columns). Ideal for alignment in navigation bars.
    *   **CSS Grid**: Designed for 2-dimensional layouts (rows AND columns). Ideal for card directories.
    *   **Layout Properties**: `justify-content` manages horizontal spacing, while `align-items` manages vertical spacing.
*   **Code Reference**:
    ```css
    /* Flexbox Layout */
    .header-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    /* CSS Grid Layout */
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 24px;
    }
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"When should I choose CSS Flexbox for layouts, and when should I prefer CSS Grid?"`
    *   *Technical*: `"Show me how to make a 3-column product card layout using CSS Grid that collapses into a single column on smaller displays."`
*   **Shopping Site Action**: Layout the top header using Flexbox (logo left, links right, controls right) and the gadgets container on `products.html` as a CSS Grid.
*   **Self-Check Review**:
    1. What happens to child elements when you apply `display: flex` to their parent?
    2. What does the `repeat(auto-fill, minmax(260px, 1fr))` columns definition accomplish?

---

### Month 2: Responsive Design & Premium UI Details

#### Week 5: Responsive Web Design & Media Queries
*   **Core Concepts**:
    *   **Viewport Tag**: Instructs mobile browsers to scale content to the device's native pixel width.
    *   **Media Queries**: CSS blocks applied only when specific screen dimensions are met (e.g. `@media (max-width: 768px)`).
    *   **Relative Units**: Using `rem` (relative to root font size) and percentages instead of hardcoded pixels (`px`).
*   **Code Reference**:
    ```html
    <!-- Viewport definition in <head> -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    ```
    ```css
    /* Base style (Mobile first) */
    .cart-layout {
      grid-template-columns: 1fr;
    }
    
    /* Desktop override */
    @media (min-width: 768px) {
      .cart-layout {
        grid-template-columns: 2fr 1fr;
      }
    }
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"What is the mobile-first design pattern, and why is it preferred over desktop-first?"`
    *   *Technical*: `"Write a media query that hides a desktop menu and shows a mobile hamburger button when screen sizes are narrower than 768px."`
*   **Shopping Site Action**: Implement Mobile-First media rules in [css/styles.css](file:///c:/Users/Gt/Desktop/work/shopping-site/css/styles.css) to shift from multi-column layouts to single-column blocks on small screens.
*   **Self-Check Review**:
    1. What is the difference between `em` and `rem` units?
    2. Why is the viewport metadata tag necessary for mobile displays?

#### Week 6: Hover Effects, Transitions & Transforms
*   **Core Concepts**:
    *   **Pseudo-classes**: Target styles during user actions (`:hover`, `:active`, `:focus`).
    *   **Transitions**: Specify the property, duration, and pacing curve when properties change.
    *   **Transforms**: Manipulate element scale, rotation, and translation in space.
*   **Code Reference**:
    ```css
    /* Hover scale effect on product card */
    .product-card {
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }
    
    .product-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 10px 15px rgba(0, 0, 0, 0.05);
    }
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"How do micro-animations and transition delays improve user engagement and make a web design feel premium?"`
    *   *Technical*: `"Write an animated hover underline effect for menu links where a color line slides out from the center on hover in CSS."`
*   **Shopping Site Action**: Add subtle translation lifts to the product cards, form input border glows on focus, and click-down scaling triggers for navigation button actions.
*   **Self-Check Review**:
    1. Why is animating properties like `transform: scale()` more performant than animating element `width` or `height`? (Hint: Browser reflow/layout cycles).
    2. How do you trigger transitions on multiple properties concurrently?

#### Week 7: CSS Variables & Design Systems (Dark/Light Themes)
*   **Core Concepts**:
    *   **CSS Custom Properties**: Storing color, spacing, and font constants using `--variable-name` styles.
    *   **Global Scope**: Declaring values inside the `:root` selector.
    *   **Theme Modifiers**: Altering visual modes (Light/Dark themes) by swapping class hooks on the `<body>` element.
*   **Code Reference**:
    ```css
    :root {
      /* Dark Theme (Default) */
      --bg-primary: #121212;
      --text-primary: #ffffff;
      --accent-coral: #ff6f61;
    }
    
    body.light-theme {
      /* Light Theme override */
      --bg-primary: #f8fafc;
      --text-primary: #0f172a;
    }
    
    body {
      background-color: var(--bg-primary);
      color: var(--text-primary);
    }
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"What are the structural advantages of using CSS variables instead of search-and-replace color hex codes in large projects?"`
    *   *Technical*: `"Create a complete CSS variable setup matching a professional Coral accent design system with dark and light modifications."`
*   **Shopping Site Action**: Abstract layout color values inside [css/styles.css](file:///c:/Users/Gt/Desktop/work/shopping-site/css/styles.css) into custom variables. Bind a modifier class structure to toggle page display styles.
*   **Self-Check Review**:
    1. How do you evaluate a CSS variable in a styling declaration?
    2. What selector targets the highest-level element to establish global variable scoping?

#### Week 8: Advanced Form Styling & Layout Debugging
*   **Core Concepts**:
    *   **Form Control Customization**: Resetting default input controls to blend with application aesthetics.
    *   **Validation Indicators**: Applying visual validation states directly to element borders (success greens, error reds).
    *   **Aesthetic Alignment**: Managing elements to ensure forms do not overflow parent margins.
*   **Code Reference**:
    ```css
    .form-group input {
      border: 1px solid var(--input-border);
      box-sizing: border-box; /* Includes padding in width */
    }
    
    /* Status indicators */
    .form-group.success input {
      border-color: var(--success-color);
    }
    
    .form-group.error input {
      border-color: var(--error-color);
    }
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"What UI patterns help users easily fill out shipping and billing checkout forms without feeling overwhelmed?"`
    *   *Technical*: `"My input forms are extending past their container borders on mobile viewports. Explain how to fix this using border-box sizing."`
*   **Shopping Site Action**: Style payment and shipping inputs on [checkout.html](file:///c:/Users/Gt/Desktop/work/shopping-site/checkout.html) to incorporate focus glow indicators and validation status boundaries.
*   **Self-Check Review**:
    1. How does the rule `box-sizing: border-box` alter width and padding calculations?
    2. Which CSS pseudo-class matches a form input that has failed validation?

---

### Month 3: Dynamic Logic with JavaScript & AI Code Logic

#### Week 9: Introduction to JavaScript & DOM Access
*   **Core Concepts**:
    *   **Data Structures**: Working with local arrays and objects to model products.
    *   **DOM Access**: Retrieving document nodes using `document.getElementById` and `document.querySelector`.
    *   **Element Creation**: Dynamically creating layout sections with `document.createElement` and appending them to the document model.
*   **Code Reference**:
    ```js
    // Product data model
    const catalog = [
      { id: 1, name: "Gadget A", price: 29.99 }
    ];
    
    // DOM injection
    const container = document.querySelector('.products-grid');
    catalog.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<h3>${item.name}</h3><p>$${item.price}</p>`;
      container.appendChild(card);
    });
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"Explain what the Document Object Model (DOM) is, using the analogy of a tree structure or directory hierarchy."`
    *   *Technical*: `"Write a JavaScript script that reads a list of objects and builds HTML product templates dynamically, including inserting SVG data."`
*   **Shopping Site Action**: Establish the data schema inside [js/products-data.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/products-data.js) and write rendering engine loops inside [js/products.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/products.js).
*   **Self-Check Review**:
    1. What is the fundamental scope difference between `let` and `const` variables?
    2. Why must we write JavaScript code after elements render or wrap actions inside a load listener?

#### Week 10: Event Handling & In-Memory State
*   **Core Concepts**:
    *   **Event Listeners**: Registering triggers to execute code on user actions (`addEventListener`).
    *   **Event Delegation**: Placing a single listener on a parent element instead of registering listeners on dozens of individual child elements.
    *   **In-Memory State**: Storing cart lists in runtime memory arrays and updating badges.
*   **Code Reference**:
    ```js
    // Event delegation setup
    const parentContainer = document.getElementById('catalog-grid');
    parentContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('.add-to-cart-btn');
      if (!btn) return;
      
      const productId = parseInt(btn.dataset.id, 10);
      handleAddToCart(productId);
    });
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"What is event bubbling in JavaScript, and how does event delegation leverage it to improve application performance?"`
    *   *Technical*: `"Show me how to filter a list of product cards dynamically by reading the keypress input value from a search bar."`
*   **Shopping Site Action**: Add click actions to catalog buttons, modify an in-memory shopping cart structure, and trigger badge increment calculations in the navigation header.
*   **Self-Check Review**:
    1. How does using `event.target.closest()` assist inside event delegator functions?
    2. Describe what occurs when a user triggers a click inside an nested span element.

#### Week 11: Persistent Storage (LocalStorage) & Cart Page Rendering
*   **Core Concepts**:
    *   **LocalStorage**: Simple key-value storage persisted directly in the user's browser across page refreshes.
    *   **JSON Serialization**: Converting JavaScript structures to strings using `JSON.stringify` and back via `JSON.parse`.
    *   **Subtotal Tracking**: Accumulating values over lists of cart objects to display grand totals.
*   **Code Reference**:
    ```js
    // Save to LocalStorage
    function saveCart(cartItems) {
      localStorage.setItem('shopping_cart', JSON.stringify(cartItems));
    }
    
    // Load from LocalStorage
    function loadCart() {
      const data = localStorage.getItem('shopping_cart');
      return data ? JSON.parse(data) : [];
    }
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"What is the differences between LocalStorage, SessionStorage, and Cookies? When is LocalStorage appropriate?"`
    *   *Technical*: `"Write a JavaScript utility that renders a shopping cart table from LocalStorage items, allows editing quantities, recalculates tax and shipping, and updates the display."`
*   **Shopping Site Action**: Implement persistence utilities in [js/main.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/main.js) and populate rows dynamically inside [cart.html](file:///c:/Users/Gt/Desktop/work/shopping-site/cart.html).
*   **Self-Check Review**:
    1. Why is it necessary to call `JSON.stringify()` when writing arrays to LocalStorage?
    2. How do you prevent JSON errors when parsing empty or invalid database entries?

#### Week 12: Form Submissions, Validations, and Code Refactoring
*   **Core Concepts**:
    *   **Form Interception**: Halting browser reload submissions using `event.preventDefault()`.
    *   **Input Validation**: Checking formatting constraints (regex checks for email, length limits on inputs).
    *   **State Alignment**: Saving layout theme selections in LocalStorage.
    *   **Refactoring**: Rewriting complex, nested code into modular, readable functions.
*   **Code Reference**:
    ```js
    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault(); // Stop page reload
      
      const email = document.getElementById('email').value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      
      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
      } else {
        processOrder();
      }
    });
    ```
*   **AI Prompt Recipes**:
    *   *Conceptual*: `"Why is client-side form validation important, and why must it always be backed by server-side validation in production?"`
    *   *Technical*: `"Help me write a regular expression to validate standard 5-digit US zip codes or standard email formats in JavaScript."`
*   **Shopping Site Action**: Implement validation logic on checkout submissions in [js/checkout.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/checkout.js) and hook up the dark/light toggle mechanism.
*   **Self-Check Review**:
    1. What action is prevented when calling `event.preventDefault()` inside a submit listener?
    2. What does it mean to refactor code, and how does it benefit maintenance?

---

## Part 3: Project Reference Directory & Troubleshooting Playbook

### Repository Map

The `shopping-site` contains these integrated files:
- [index.html](file:///c:/Users/Gt/Desktop/work/shopping-site/index.html): Main home page showcasing categories and featured gadgets.
- [products.html](file:///c:/Users/Gt/Desktop/work/shopping-site/products.html): Catalog search and filter page.
- [cart.html](file:///c:/Users/Gt/Desktop/work/shopping-site/cart.html): Cart status page with quantity controls.
- [checkout.html](file:///c:/Users/Gt/Desktop/work/shopping-site/checkout.html): Shipping and checkout validation form.
- [css/styles.css](file:///c:/Users/Gt/Desktop/work/shopping-site/css/styles.css): Global CSS variables design system, layouts (grid & flex), responsive media queries, and transition definitions.
- [js/products-data.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/products-data.js): Database of gadget items.
- [js/main.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/main.js): Global logic (mobile menus, dark theme settings, cart storage read/write utilities).
- [js/products.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/products.js): Render, search, filter, and add-to-cart operations.
- [js/cart.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/cart.js): Cart table display, line item edits, and payment totals.
- [js/checkout.js](file:///c:/Users/Gt/Desktop/work/shopping-site/js/checkout.js): Order input validations.

### Student Troubleshooting Playbook

#### 1. Script runs fine, but returns `null` on `document.getElementById`!
*   **Reason**: The script tag in the HTML is likely evaluated before the DOM elements are constructed.
*   **Solution**: Wrap code in a `DOMContentLoaded` event block, or ensure `<script>` tags are loaded at the bottom of the `<body>`:
    ```js
    document.addEventListener('DOMContentLoaded', () => {
      // DOM is safe to access now!
    });
    ```

#### 2. CSS hover transitions are snappy instead of smooth!
*   **Reason**: You might be trying to transition a property that cannot be animated (like `display`), or you declared the transition property on the hover state instead of the base element.
*   **Solution**: Define the `transition` properties on the primary styling rule, not the `:hover` modifier:
    ```css
    /* Correct */
    .product-card {
      transition: transform 0.25s ease;
    }
    .product-card:hover {
      transform: translateY(-6px);
    }
    ```

#### 3. Uncaught SyntaxError: Unexpected token 'u' in JSON at position 0
*   **Reason**: This happens when `JSON.parse()` receives `undefined` or a raw string (e.g. when LocalStorage doesn't contain the requested key).
*   **Solution**: Add fallback declarations to return an empty array when keys are missing:
    ```js
    const cartData = localStorage.getItem('shopping_cart');
    const cart = cartData ? JSON.parse(cartData) : [];
    ```
