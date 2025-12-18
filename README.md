 # Project Title

## Table of Contents
1. [Overview](#overview)  
   1. [Features](#features)  
   2. [Usage](#usage)  
2. [Problem](#problem)  
   1. [Goal Breakdown](#goal-breakdown)  
   2. [Questions and Answers](#questions-and-answers)  
   3. [Input](#input)  
   4. [Output](#output)  
   5. [Step by Step Plan](#step-by-step-plan)   
3. [References](#references)  
   1. [Programs Used](#programs-used)  
   2. [Websites Used](#websites-used)  

---

## Overview

You are tasked with building a functional Todo application. Instead of relying on prop drilling or a complex third-party state management library for this scale, 
you will leverage React’s Context API to manage various aspects of the application’s state. This includes managing the list of todos, current visibility filters, 
and a simple theme.

### Features
- tracks todo
    - number of completed and incompleted 
    - mode theme toggle
- Add and delete and edit task
- proper use of useState, useEffect , useContext
- Local Storage use
- filter task


### Usage
- State Management within Contexts: You can use useState for simpler contexts (like FilterContext or ThemeContext). For TodoContext, consider using useReducer as it involves more complex state transitions, though useState is also acceptable if managed well.
- Provider Nesting: Wrap your main application component with the necessary context providers. You might create a root provider component (e.g., AppProviders) to keep your App.tsx clean.
- TypeScript (Optional but Recommended): Define types/interfaces for your todo items, context values, and props.
- Optimization: While not the primary focus, think about memoizing context values (using useMemo for objects/arrays, useCallback for functions) to prevent unnecessary re-renders of consuming components. This is especially relevant for the persistence layer updates.

---

## Problem
Build a Todo application with the following features, primarily using the Context API for state management.

### Goal Breakdown 

### Questions and Answers
 1. What can the user do? 
  - The user can make the todo list by inporting the todo and also delete and edit it and mark its status (interface idea unlocked!)
  - Toogle the dark mode
2. What changes when they input?
  - The count of task that needs to be done the filter also changes 
  - The theme also changes ( might do other themes that are also similar to dark mode)
3. What must be remembered over time.
  -  Count  and the task must be remebered. 
4. What  components do i need and what will they accept ?
  - Filter 
    - Status (complete or in-progress)
    - theme 
  - list 
    - Status (automatically in progress)
    - thing to do 
    - delete or edit
    - Theme
    - task list and task filter 
  - task (input)
    - give a value 
    - accept a theme
    - onchange function 
  - Task (p)
    - Delete ( on delete function)
    - Edit (on edit Function)
    - task (from an input)
    - check box to determine if task is completed (onCheck function)
  - Task count
    - todo[] and get count from it. 
  - App
    - theme button 
5. How can I use useContext here? 
  - Filter context , themeContext todoContext
### Input
- task (automatically in the inprogress status)


Example:  
- Username from input field  
- Password from input field  

### Output
- completed managment 
- total task output 
- Filter by avalibility 
- editing 
- deletion

---

## Step by Step Plan


Plan before building.

1. Plan the State and componets 
2. Define typescript types 
3. Creat the Context 
4. Build the app provider 
5. Build todo Input 
6. build todo Item   
7. Build todoList 
8. Build App container 
9. Wrap everything in App Provider 
10. test and refine 

---

## Troubleshooting

Use a simple troubleshooting mindset.

Ask yourself:  
- What should happen right now  
- What is actually happening  
- Test one assumption at a time  

---

## References

### Programs Used
  
- VS Code  
- Node  
- React  


### Websites Used
 
- MDN  
- Stack Overflow  
- W3Schools  




