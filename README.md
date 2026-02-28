# User Availability Checker (Angular 16+)

## 🚀 Overview
This project demonstrates a production-ready **Username Availability Checker** built using **Angular**, **Reactive Forms**, and **RxJS**.  
It allows users to check whether a username is available in real-time, provides status feedback, and saves usernames **in memory** without a backend.

The application is designed to be **reusable**, **modern**, and **user-friendly**, with a professional UI.

---

## 🧩 Features

1. **Dynamic Validation**
   - Users can type a username into the input field.
   - The application checks the availability of the username **as they type**.

2. **Async Uniqueness Check**
   - Backend is simulated using **RxJS** (`of`, `delay`) to mimic network latency.
   - Debounce and async validator ensure **minimal API calls**.

3. **State Feedback**
   - The UI clearly shows the current state:
     - **Idle** – no input yet
     - **Checking...** – username being verified
     - **Available ✅** – username is free
     - **Taken ❌** – username already exists
     - **Server error ⚠️** – simulated network issues

4. **Submission**
   - Clicking **Save** will:
     - Save the username to an **in-memory array**.
     - Reset the input box.

5. **Duplicate Prevention**
   - If a user enters the **same username again without a hard refresh**, it will display **Taken ❌**.
   - All usernames are stored in memory for the current session.

6. **Professional Design**
   - Light gray background (`#f5f7fa`) for a clean look.
   - Centered heading at the top.
   - Form displayed in a card-style box in the center.
   - Input field properly sized with padding, margin, and label.
   - Responsive for modern screen sizes.

---

## 🧠 Key Design Decisions

### 1. Reactive Forms + Async Validator
- Validation logic is **separated** using an **async validator**.
- Ensures clean, reusable code.

### 2. RxJS Optimization
- `debounceTime` prevents unnecessary checks.
- `switchMap` cancels stale requests.
- `catchError` handles simulated network errors gracefully.

### 3. In-memory Storage
- Usernames are saved in a **service array**, so they persist until page refresh.
- Prevents duplication in the same session.

### 4. State Management
- Component property `status` tracks UI state (`idle`, `checking`, `available`, `taken`, `error`).
- UI reflects status immediately.

---

## ⚡ How It Works

1. User types a username.
2. Async validator checks **in-memory usernames** for availability.
3. Status messages update in real-time:
   - `Checking...`, `Available ✅`, `Taken ❌`, `Server error ⚠️`.
4. On **submit**:
   - Username is added to the **in-memory array**.
   - Input resets automatically.
5. If the same username is entered again (without refreshing), it shows **Taken ❌**.

---

## 📦 Installation

```bash
npm install
ng serve