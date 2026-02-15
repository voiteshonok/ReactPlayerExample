import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import VideoPlayer from './components/VideoPlayer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <VideoPlayer
        src="https://d2wpmg155ocqnt.cloudfront.net/videos/AzureL1/output.m3u8"
      />
    </>
  )
}

export default App
