import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Post from './components/Post'

function App() {
  
  return(
    <>
      <Post author="Yael" content="This is Yael's first post." />
      <Post author="John" content="This is John's post." />
      <Post author="Jane" content="This is Jane's post." />
    </>
  ) 
}

export default App
