import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Hero, Sales, FlexContent, Footer, Navber, Cart, } from './components'
import { heroapi, popularsales, toprateslaes, highlight, sneaker,story,footerAPI } from './data/data'
import Stories from './components/Stories'


function App() {


  return (
    <>
      <Navber/>
      <Cart/>
      <main className='flex flex-col gap-16 relative'>
        <Hero heroapi={heroapi} />
        <Sales endpoint={popularsales} ifExists />
        <FlexContent endpoint={highlight} ifExists />
        <Sales endpoint={toprateslaes} />
        <FlexContent endpoint={sneaker} />
        <Stories story={story} />
      </main>
      <Footer footerapi={footerAPI}/>

    </>
  )
}

export default App
