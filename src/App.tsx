import  { useContext } from "react"
import TodoInput from "./components/TodoInput"
import TodoList from "./components/TodoList"
import { themeContext } from "./components/context"


export default function App() {
  const { theme, toggleTheme } = useContext(themeContext)

  const style = {
    background: theme === "dark" ? "#222" : "#fff",
    color: theme === "dark" ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "16px",
  }

  return (
    <div style={style}>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <h1>Todo App</h1>
      <TodoInput />
      <TodoList />
    </div>
  )
}