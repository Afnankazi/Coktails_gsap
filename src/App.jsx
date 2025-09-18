import React from 'react'
import { ScrollTrigger,SplitText } from 'gsap/all'
import gsap from 'gsap'
gsap.registerPlugin(ScrollTrigger,SplitText)
const App = () => {
  return (
    <div>
      <h1 className='flex-center text-5xl text-indigo-500 h-[100vh]' >Hello from gsap</h1>
    </div>
  )
}

export default App
