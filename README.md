# 💰 Expense Tracker (React + Redux Toolkit)

A modern, responsive **Expense Tracker web application** built with **React, Vite, Redux Toolkit, and Tailwind CSS v4**.  
It helps users manage **income, expenses, and balance** efficiently with persistent storage.

---

## 🚀 Live Features

- ➕ Add **Income (Salary / Credits)** and **Expenses**
- 📅 Select custom **date** for each transaction
- ✏️ Edit existing transactions inline
- 🗑️ Delete income or expense entries
- 🧮 Automatic calculation of:
  - Total Income
  - Total Expenses
  - Current Balance
- 💾 **LocalStorage persistence** (data survives refresh)
- 🎨 Clean, modern UI with gradients & responsive design

---

## 🛠️ Tech Stack

- **React (Latest)**
- **Vite**
- **Redux Toolkit**
- **React Redux**
- **Tailwind CSS v4**
- **npm**

---

## 📂 Project Structure (Best Practice)

src/
├── Components/
│ ├── balanceSheet.jsx
│ ├── financeForm.jsx
│ └── financeList.jsx
│
├── Store/
│ ├── expenseSlice.js
│ └── store.js
│
├── App.jsx
├── main.jsx
└── index.css

---

## ⚙️ Installation & Setup

```bash
npm create vite@latest expense-tracker
cd expense-tracker
npm install
npm install @reduxjs/toolkit react-redux
npm run dev
```
