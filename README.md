# Form Handling React Hook Form

Welcome! This project is a tiny blog + post feed app built with React. Below is a super simple, kid-style explanation of **what hooks we used**, **why we used them**, and **what each part does**.

## What Is A Hook? (Super Simple)
A hook is like a tiny magic tool that helps a React component remember things or do special jobs.

We used **3 hooks** in this project.

## Hooks We Used

### 1. `useState` (Memory Box)
**Purpose:** Remember small pieces of information that can change.

**Where used:**
- `src/App.jsx`
- `src/components/SignIn.jsx`

**Why we use it:**
- To store posts, pages, titles, and form values.
- So the screen updates when something changes.

**Kid version:**
`useState` is a memory box. When you put something in it, React remembers it and shows it on the screen.

### 2. `useMemo` (Smart Calculator)
**Purpose:** Recalculate something only when it really needs to.

**Where used:**
- `src/components/SignIn.jsx`

**Why we use it:**
- We sort posts by newest first. We only want to sort again when posts actually change.

**Kid version:**
`useMemo` is a smart calculator. It doesn’t redo the math unless the numbers change.

### 3. `useForm` from React Hook Form (Form Helper)
**Purpose:** Manage form inputs easily without writing lots of `useState` code.

**Where used:**
- `src/components/SignIn.jsx`

**Why we use it:**
- It makes registering inputs super easy (`register`).
- It helps handle submit (`handleSubmit`).
- It can reset the form (`reset`).
- It can prefill values when editing (`setValue`).

**Kid version:**
React Hook Form is a friendly teacher that helps you fill out a form neatly and checks if you forgot something.

## Why Use React Hook Form Here?
- Less code than managing every input with `useState`.
- Built-in validation (like "this field is required").
- Easy form reset and edit.

## Components (Like Lego Blocks)
We split big parts into small pieces so it’s easier to build and change later.

**Main App:**
- `src/App.jsx` is the boss. It holds state and passes data down (props drilling).

**Blog UI Components:**
- `src/components/Navbar.jsx`
- `src/components/Toast.jsx`
- `src/components/Home.jsx`
- `src/components/PostCard.jsx`
- `src/components/EmptyState.jsx`
- `src/components/ViewPost.jsx`
- `src/components/PostEditor.jsx`
- `src/components/EmojiPicker.jsx`

**Feed + Form Component:**
- `src/components/SignIn.jsx` (this one uses React Hook Form)

## Props Drilling (Passing Toys Down)
The App has the toys (data and actions). It passes them down to smaller components so they can use them.

Example:
- `App.jsx` passes posts to `Home.jsx`
- `Home.jsx` passes each post to `PostCard.jsx`

**Kid version:**
It’s like giving your toys to your little brother so he can play too.

## Quick Summary (Kid Style)
- `useState` = memory box
- `useMemo` = smart calculator
- `useForm` = form helper teacher
- React Hook Form = easy and clean form handling

If you want, we can also move the App’s create/edit form to React Hook Form in the same style.
"# post-managment" 
