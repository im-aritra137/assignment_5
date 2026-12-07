# 🌟 GitHub Issues Tracker - Assignment 5

> A professional GitHub Issues tracking application built with vanilla HTML, CSS, and JavaScript.

---

## 📅 Deadline Information

- **60 marks deadline:** 9th March, 2026 (11:59 pm ⏱️)
- **50 marks:** No Deadline
- **30 marks:** Any time after 9th March

---

## 🎯 Project Overview

**GitHub Issues Tracker** is a web application that allows users to:
- Login with demo credentials
- View all GitHub issues from an API
- Filter issues by status (All, Open, Closed)
- Search for specific issues
- View detailed information about each issue in a modal

This project demonstrates modern JavaScript patterns, responsive design, and functional programming concepts.

---

## 🔗 API Endpoints Used

### All Issues
```
https://phi-lab-server.vercel.app/api/v1/lab/issues
```

### Single Issue
```
https://phi-lab-server.vercel.app/api/v1/lab/issue/{id}
Example: https://phi-lab-server.vercel.app/api/v1/lab/issue/33
```

### Search Issues
```
https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q={searchText}
Example: https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=notifications
```

---

## 🎨 Design Features

### Login Page
- Clean, centered login card with GitHub branding
- Logo, title, and subtitle
- Username and password input fields
- Demo credentials display box
- Professional styling with Tailwind CSS
- Fully responsive on all device sizes

### Main Dashboard
- **Navbar:** Logo/name on left, search bar and logout button on right
- **Filter Tabs:** All, Open, and Closed issue categories
- **Issue Grid:** Responsive 4-column layout (3 on tablet, 2 on mobile, 1 on small phones)
- **Issue Cards:** Display title, description, status, author, priority, labels, and creation date
- **Issue Modal:** Detailed view of selected issue with all information
- **Status Indicators:** 
  - Green top border for open issues
  - Purple top border for closed issues
  - Loading spinner while fetching data

---

## ⚙️ Core Functionalities

✅ **Login System**
- Default admin credentials (username: `admin`, password: `admin123`)
- Error handling for invalid credentials
- Session-based view switching

✅ **Issue Management**
- Fetch and display all issues from API
- Real-time loading state with spinner
- Error handling with retry button

✅ **Filtering & Search**
- Filter by issue status: All, Open, Closed
- Real-time search across titles, descriptions, labels, and authors
- Clear search button for quick reset
- Active tab indication

✅ **Issue Details**
- Modal popup showing complete issue information
- Display issue status, assignee, priority, labels
- Close modal via button, X icon, Escape key, or background click
- Safe HTML escaping to prevent XSS attacks

✅ **Responsive Design**
- Mobile-first approach
- Breakpoints: 1050px (3 columns), 760px (2 columns), 520px (1 column)
- Touch-friendly buttons and inputs
- Flexible navbar on small screens

---

## 🛠️ Technology Stack

- **HTML5** - Semantic markup with ARIA labels for accessibility
- **CSS3** - Custom CSS with CSS variables for theming
- **JavaScript (ES6+)** - Vanilla JavaScript with modern patterns
- **Font Awesome 6.5.2** - For icons
- **Google Fonts (Inter)** - Professional typography

---

## 📁 Project Structure

```
GitHub-Issues-Tracker/
├── index.html          # Main HTML file with login and dashboard
├── script.js           # All application logic and event handlers
├── style.css           # Complete styling and responsive design
└── README.md           # This file
```

---

## 🔑 Demo Credentials

```
Username: admin
Password: admin123
```

---

## 📚 JavaScript Concepts Used

This project extensively uses modern JavaScript patterns. Here are explanations of 5 key concepts:

### 1️⃣ What is the difference between var, let, and const?

**var:**
- Function-scoped, accessible anywhere within the function where it’s declared
- Variables are hoisted and initialized with `undefined`
- Can be redeclared and updated within the same scope
- Legacy - not recommended for modern JavaScript

Example:
```javascript
function example() {
  if (true) {
    var x = 10;
  }
  console.log(x); // Output: 10 (accessible outside the if block)
}
```

**let:**
- Block-scoped, only accessible within the block (if, for, while, etc.)
- Variables are hoisted but not initialized (Temporal Dead Zone)
- Can be updated but not redeclared in the same scope
- Preferred for modern JavaScript code

Example:
```javascript
function example() {
  if (true) {
    let x = 10;
  }
  console.log(x); // Error: x is not defined
}
```

**const:**
- Block-scoped like `let`
- Cannot be reassigned after initialization
- Must be initialized at declaration time
- Use `const` by default, switch to `let` only if reassignment is needed
- Prevents reassignment but doesn’t make objects immutable

Example:
```javascript
const pi = 3.14;
pi = 3.15; // Error: Assignment to constant variable

const obj = { name: ‘John’ };
obj.name = ‘Jane’; // Works - modifying properties is allowed
obj = {}; // Error: cannot reassign
```

**Summary Table:**
| Feature | var | let | const |
|---------|-----|-----|-------|
| Scope | Function | Block | Block |
| Redeclaration | Yes | No | No |
| Reassignment | Yes | Yes | No |
| Hoisting | Yes (undefined) | Yes (TDZ) | Yes (TDZ) |
| Modern Use | Avoid | Recommended | Recommended |

---

### 2️⃣ What is the spread operator (...)?

The spread operator allows an iterable (array, string, object) to be expanded where zero or more elements are expected. It’s powerful for copying and combining data structures.

**Array Spreading:**
```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combining arrays
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Copying an array
const copy = [...arr1];
console.log(copy); // [1, 2, 3]

// Adding elements
const withExtra = [...arr1, 7, 8];
console.log(withExtra); // [1, 2, 3, 7, 8]
```

**Object Spreading:**
```javascript
const obj1 = { name: ‘John’, age: 30 };
const obj2 = { city: ‘New York’, country: ‘USA’ };

// Combining objects
const combined = { ...obj1, ...obj2 };
// { name: ‘John’, age: 30, city: ‘New York’, country: ‘USA’ }

// Copying an object
const copy = { ...obj1 };

// Overriding properties
const updated = { ...obj1, age: 31 };
// { name: ‘John’, age: 31 }
```

**Function Arguments:**
```javascript
function sum(a, b, c) {
  return a + b + c;
}

const numbers = [1, 2, 3];
console.log(sum(...numbers)); // Output: 6

// Rest parameters (inverse of spread)
function logAll(...args) {
  console.log(args); // [1, 2, 3, 4, 5]
}
logAll(1, 2, 3, 4, 5);
```

**Key Benefits:**
- Creates shallow copies without mutation
- Prevents side effects in functional programming
- Makes code more readable and declarative
- Works with any iterable

---

### 3️⃣ What is the difference between map(), filter(), and forEach()?

All three methods iterate over arrays but have different purposes:

**map():**
- Returns a **new array** with transformed elements
- Applies a function to each element and collects results
- Original array is not modified
- Use when you need to transform data

```javascript
const numbers = [1, 2, 3, 4, 5];

// Square each number
const squared = numbers.map(num => num * num);
console.log(squared); // [1, 4, 9, 16, 25]
console.log(numbers); // [1, 2, 3, 4, 5] (original unchanged)
```

**filter():**
- Returns a **new array** with only elements passing a test
- Filters elements based on a condition
- Original array is not modified
- Use when you need to select specific elements

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

// Get only even numbers
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2, 4, 6]
console.log(numbers); // [1, 2, 3, 4, 5, 6] (original unchanged)
```

**forEach():**
- **Does not return anything** (returns undefined)
- Executes a function for each element (side effects)
- Original array is not modified
- Use when you need to perform actions (logging, DOM updates, etc.)

```javascript
const numbers = [1, 2, 3, 4, 5];

// Log each number
numbers.forEach(num => console.log(num));
// Output: 1, 2, 3, 4, 5

// Cannot break out of forEach loop easily
// Use for loop or find() if you need to break
```

**Comparison Table:**
| Method | Returns | Modifies Original | Use Case |
|--------|---------|------------------|----------|
| map() | New Array | No | Transform data |
| filter() | New Array | No | Select elements |
| forEach() | undefined | No | Perform actions |

**Real-World Example from This Project:**
```javascript
const issues = [
  { id: 1, title: ‘Bug’, priority: ‘high’ },
  { id: 2, title: ‘Feature’, priority: ‘low’ },
  { id: 3, title: ‘Enhancement’, priority: ‘high’ }
];

// Using map to extract titles
const titles = issues.map(issue => issue.title);
// [‘Bug’, ‘Feature’, ‘Enhancement’]

// Using filter to get high priority issues
const highPriority = issues.filter(issue => issue.priority === ‘high’);
// [{ id: 1, ... }, { id: 3, ... }]

// Using forEach to log each issue
issues.forEach(issue => console.log(`${issue.title}: ${issue.priority}`));
// Bug: high
// Feature: low
// Enhancement: high
```

---

### 4️⃣ What is an arrow function?

An arrow function is a concise syntax for writing functions introduced in ES6. It uses the `=>` (fat arrow) operator and offers several advantages over traditional functions.

**Syntax:**
```javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function with braces
const add = (a, b) => {
  return a + b;
};

// Concise arrow function (implicit return)
const add = (a, b) => a + b;

// Single parameter (parentheses optional)
const square = x => x * x;

// No parameters
const greet = () => ‘Hello’;
```

**Key Differences from Regular Functions:**

1. **Concise Syntax:**
   - Less boilerplate code
   - Makes callbacks shorter and cleaner
   - Easier to read and maintain

2. **Lexical `this` Binding:**
   - Arrow functions don’t have their own `this`
   - They inherit `this` from the surrounding scope
   - Regular functions have their own `this` based on how they’re called

```javascript
function Person() {
  this.age = 0;
  
  // Using arrow function - ‘this’ refers to Person object
  setInterval(() => {
    this.age++;
    console.log(this.age);
  }, 1000);
}

// Using regular function - ‘this’ would be window/undefined
function Person2() {
  this.age = 0;
  
  setInterval(function() {
    this.age++; // ‘this’ is not the Person2 object
  }, 1000);
}
```

3. **No `arguments` Object:**
   - Arrow functions don’t have their own `arguments`
   - Use rest parameters instead

```javascript
const sum = (...args) => {
  return args.reduce((a, b) => a + b, 0);
};

console.log(sum(1, 2, 3, 4)); // 10
```

4. **Cannot Be Used as Constructors:**
   - Can’t use `new` with arrow functions
   - Regular functions can be constructors

```javascript
const User = () => {};
const user = new User(); // Error: User is not a constructor
```

**When to Use:**
- Use arrow functions for callbacks, array methods (map, filter, forEach)
- Use regular functions for constructors, object methods
- Use arrow functions when you need lexical `this` binding

---

### 5️⃣ What are template literals?

Template literals are strings enclosed in backticks (`) instead of quotes. They allow for string interpolation and multi-line strings, making string handling much easier and more readable.

**Basic Syntax:**
```javascript
// Traditional string concatenation
const name = ‘John’;
const greeting = ‘Hello, ‘ + name + ‘! Welcome to our app.’;

// Using template literals
const greeting = `Hello, ${name}! Welcome to our app.`;
```

**Features:**

**1. String Interpolation:**
Embed expressions directly into strings using `${expression}`.

```javascript
const a = 10;
const b = 20;

console.log(`The sum of ${a} and ${b} is ${a + b}`);
// Output: The sum of 10 and 20 is 30

// You can use any expression
const user = { name: ‘Alice’, age: 25 };
console.log(`User: ${user.name}, Age: ${user.age}`);
// Output: User: Alice, Age: 25
```

**2. Multi-line Strings:**
No need to use `\n` or concatenation for multi-line text.

```javascript
// Traditional approach
const html = ‘<div>\n  <h1>Title</h1>\n  <p>Content</p>\n</div>’;

// Using template literals
const html = `<div>
  <h1>Title</h1>
  <p>Content</p>
</div>`;
```

**3. Expressions in Templates:**
Any valid JavaScript expression can be used.

```javascript
const issue = { id: 1, status: ‘open’ };

console.log(`Issue #${issue.id} is ${issue.status}`);
// Output: Issue #1 is open

// Function calls
console.log(`Today is ${new Date().toLocaleDateString()}`);

// Conditional expressions
const priority = ‘high’;
console.log(`This issue is ${priority === ‘high’ ? ‘urgent’ : ‘normal’}`);
```

**4. Tagged Templates:**
A function can process template literals.

```javascript
function highlight(strings, ...values) {
  return strings.reduce((result, str, i) => {
    return result + str + (values[i] ? `**${values[i]}**` : ‘’);
  }, ‘’);
}

const severity = ‘critical’;
const message = highlight`Bug severity: ${severity}`;
console.log(message); // Bug severity: **critical**
```

**Real-World Example from This Project:**
```javascript
// In script.js, we use template literals extensively
const modalContent = `
  <span class="${modalStatusClass}">${status === "closed" ? "Closed" : "Opened"}</span>
  <span>•</span>
  <span>Opened by ${createdBy}</span>
  <span>•</span>
  <span>${openedAt ? new Date(openedAt).toLocaleDateString() : "Date unavailable"}</span>
`;

// Without template literals, this would be much harder to read
const modalContent = ‘<span class="’ + modalStatusClass + ‘">’ + 
                     (status === "closed" ? "Closed" : "Opened") + 
                     ‘</span><span>•</span>’ +
                     ‘<span>Opened by ‘ + createdBy + ‘</span>’ +
                     // ... and so on
```

**Benefits:**
- Cleaner and more readable code
- Easier to maintain and understand
- No need for string concatenation or escape characters
- Better for HTML/template generation
- Prevents common syntax errors

---

## 🎓 Key Concepts Used in This Project

This project demonstrates:
- **var/let/const:** All variables use `const` or `let` for proper scoping
- **Spread operator:** Used in creating fragments for DOM elements
- **Array methods:** Extensive use of `map()`, `filter()`, and `forEach()`
- **Arrow functions:** All callbacks use arrow function syntax
- **Template literals:** HTML rendering uses template literals throughout
- **Event handling:** Click, input, and keyboard events
- **Asynchronous JavaScript:** Fetch API for data loading
- **DOM manipulation:** Creating and updating elements dynamically
- **Error handling:** Try-catch blocks and error messages
- **XSS prevention:** HTML escaping for user-generated content

---

## 🚀 Features Implemented

✅ Login page with demo credentials  
✅ Issue fetching from API  
✅ Real-time search functionality  
✅ Tab-based filtering (All/Open/Closed)  
✅ Responsive 4-column grid layout  
✅ Issue detail modal  
✅ Loading spinner  
✅ Error handling with retry  
✅ Active tab indication  
✅ Logout functionality  
✅ HTML escaping for security  
✅ Keyboard navigation (Escape to close modal)  
✅ Mobile-responsive design  

---

## 📊 Challenges Overcome

1. **Responsive Grid Layout** - Implemented CSS Grid with media queries for 4→3→2→1 column layout
2. **Status-based Styling** - Green border for open, purple for closed issues
3. **Search Across Multiple Fields** - Implemented search in title, description, labels, and author
4. **Safe DOM Rendering** - HTML escaping to prevent XSS attacks
5. **API Response Normalization** - Handled multiple API response formats
6. **Loading States** - Added spinner and error states with retry functionality
7. **Modal Management** - Multiple ways to close modal (button, X, Escape, background click)

---

## 🔐 Security Features

- **XSS Prevention:** HTML escaping for all user-generated content
- **Input Validation:** Form validation on login
- **Safe DOM Methods:** Using `textContent` instead of `innerHTML` where possible
- **ARIA Labels:** Accessibility attributes for screen readers

---

## 📱 Responsive Breakpoints

- **Desktop (1050px+):** 4-column grid
- **Tablet (760px-1049px):** 3-column grid
- **Mobile (520px-759px):** 2-column grid
- **Small Mobile (<520px):** 1-column grid with adjusted navbar

---

## 🎨 Color Scheme

- **Primary:** Purple (#4b00ff)
- **Success:** Green (#00b879)
- **Closed Status:** Purple (#a855f7)
- **Background:** Light Blue (#f7f9fc)
- **Text:** Dark Gray (#202938)
- **Muted:** Medium Gray (#667995)

---

## 📤 What to Submit

- **GitHub Repository Link:** [Your repo URL]
- **Live Site Link:** [Your live site URL]

---

## 📝 Installation & Usage

1. Clone the repository
2. Open `index.html` in a web browser
3. Login with credentials:
   - Username: `admin`
   - Password: `admin123`
4. Browse and filter issues
5. Click on any issue card to view details

---

## 🛠️ Development Notes

This project uses:
- Vanilla JavaScript (no frameworks)
- CSS3 with CSS variables
- Semantic HTML5
- ES6+ syntax (arrow functions, destructuring, template literals)
- Fetch API for HTTP requests
- DOM API for element manipulation

---

## 📚 Summary

The five JavaScript concepts covered in this README are fundamental to modern web development:
- **var/let/const** - Understanding variable scope
- **Spread operator** - Powerful data structure manipulation
- **map/filter/forEach** - Functional programming patterns
- **Arrow functions** - Concise and readable syntax
- **Template literals** - Better string handling

All these concepts are actively used throughout this project, making it an excellent learning resource for modern JavaScript development.

---

**Created as part of Assignment 5 - GitHub Issues Tracker**

