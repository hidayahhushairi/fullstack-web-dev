import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, Link } from "react-router-dom";
 import Home from "./pages/Home";
 import About from "./pages/About";
 import User from './pages/User';
 import Profile from './profile/Profile';
 import Welcome from './pages/Welcome';
 import FruitList from './pages/FruitList';
 import Todo from './pages/Todo';
 import TaskList from './pages/TaskList';
 import TaskManager from './pages/TaskManager';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/about" element={<About />} />
       <Route path="/user/:id" element={<User />} />
      <Route path="/profile/:username" element={<Profile />} />
      <Route path="/welcome" element={<Welcome isLoggedIn={true} />} />
      <Route path="/fruitlist" element={<FruitList />} />
      <Route path="/todos" element={<Todo />} />
      <Route path="/tasklist" element={<TaskList />} />
      <Route path="/taskmanager" element={<TaskManager />} />

     </Routes>
    </>
  )
}

export default App
