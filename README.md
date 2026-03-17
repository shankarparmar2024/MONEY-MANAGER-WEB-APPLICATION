# 📄 CAPSTONE PROJECT REPORT

---

## 💰 MONEY MANAGER WEB APPLICATION

---

### **Submitted By:**

SHANKAR SUMAN SINGH PARMAR

### **Course:**

MCA PURPLEHILLS TECH

### **Institution:**

 Jagan Institute of Management Studies SEC-5(GGSIPU)

### **Date:**

March 2026

---

# 🧾 ABSTRACT

The Money Manager Web Application is a browser-based financial management system designed to help users track their income and expenses efficiently. The application allows users to perform CRUD operations on financial transactions, categorize them, and view a real-time summary of their financial status.

The project is developed using **HTML, CSS, and JavaScript**, with a focus on **Object-Oriented Programming (OOP)** principles and **localStorage** for persistent data storage. The application ensures a responsive and interactive user experience while maintaining simplicity and usability.

---

# 🎯 OBJECTIVES

* To design a responsive and user-friendly web interface
* To implement full CRUD functionality for transactions
* To apply Object-Oriented Programming concepts in JavaScript
* To store and retrieve data using localStorage
* To provide financial insights through summary calculations

---

# 🛠️ TECHNOLOGIES USED

| Technology       | Purpose                       |
| ---------------- | ----------------------------- |
| HTML5            | Structure of the application  |
| CSS3             | Styling and responsive design |
| JavaScript (ES6) | Logic and functionality       |
| Local Storage    | Data persistence              |

---

# ⚙️ SYSTEM ARCHITECTURE

The application follows a **client-side architecture**, where all data processing and storage occur within the browser.

### Components:

* User Interface (HTML + CSS)
* Application Logic (JavaScript)
* Data Storage (localStorage)

---

# 🧠 OBJECT-ORIENTED DESIGN

The project is structured using OOP principles:

### 1. Transaction Class

Represents a single financial record with properties such as:

* ID
* Amount
* Date
* Category
* Sub-category
* Description

### 2. MoneyManager Class

Handles all operations:

* Add Transaction
* Delete Transaction
* Update Transaction
* Save & Retrieve Data
* Generate Summary

This approach improves:

* Code organization
* Reusability
* Maintainability

---

# 🔄 FUNCTIONALITIES (CRUD OPERATIONS)

## 1. Create (Add Transaction)

* Users input transaction details
* Data is validated before submission
* Stored in an array and saved to localStorage

## 2. Read (Display Data)

* Transactions displayed in a table
* Financial summary shown:

  * Total Income
  * Total Expenses
  * Net Balance

## 3. Update (Edit Transaction)

* Clicking edit loads data into form
* User modifies and saves changes
* UI updates instantly

## 4. Delete (Remove Transaction)

* Confirmation prompt shown
* Transaction removed from UI and storage

---

# 📊 DATA STORAGE MECHANISM

* Data stored using **localStorage API**
* Stored in **JSON format**
* Automatically loaded on page refresh

Example:

```javascript
localStorage.setItem("transactions", JSON.stringify(data));
```

---

# 🧪 FORM VALIDATION & ERROR HANDLING

The application ensures data integrity through:

* Amount must be numeric and greater than zero
* Category must be selected
* Empty inputs are restricted
* Alerts displayed for invalid inputs

Basic error handling is implemented using:

* Conditional checks
* Try-catch blocks (where applicable)

---

# 🎨 USER INTERFACE DESIGN

The UI is designed with a focus on simplicity and usability:

* Gradient background for modern look
* Card-based summary section
* Responsive layout using Flexbox & Grid
* Hover effects and animations
* Color-coded indicators:

  * Green → Income
  * Red → Expense
  * Blue → Balance

---

# ⚠️ CHALLENGES FACED

* Implementing localStorage for persistent data
* Managing dynamic DOM updates
* Handling edit and delete functionality
* Ensuring responsive UI design

---

# 📈 LEARNING OUTCOMES

Through this project, I gained practical knowledge of:

* Building full web applications
* JavaScript OOP concepts
* DOM manipulation and event handling
* Data persistence using localStorage
* UI/UX design principles

---

# 🚀 FUTURE ENHANCEMENTS

* Graphical charts for financial visualization
* Advanced filtering and sorting
* Export data as CSV
* User authentication system
* Cloud database integration

---

# ✅ CONCLUSION

The Money Manager Web Application successfully meets all the project requirements by providing a functional and user-friendly platform for financial tracking. The implementation demonstrates strong understanding of front-end development, data handling, and software design principles.

---

# 📚 REFERENCES

* MDN Web Docs
* W3Schools
* JavaScript ES6 Documentation

---
