
import { Suspense } from 'react'
import './App.css'
import Bottles from './components/bottles/Bottles'

function App() {


  // const bottlesPromise = fetch('./bottle.json').then(res => res.json())

  const bottlesPromise = fetch('./bottle.json').then(res => res.json())
 
  return (
    <>
      
      <h1>Buy awesome wetter bottle</h1>

      <Suspense fallback={<h3>bottles are loding....</h3>}>
        <Bottles bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
     
    </>
  )
}

export default App
