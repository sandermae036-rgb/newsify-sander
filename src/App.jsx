import './App.css'
import ParentMain from './components/home/main/parentMain'
import Header from './components/header/Header'
import './base.scss'
import './website.scss'
import Footer from './components/footer/footer'
import { Outlet, Route, Routes } from 'react-router'
import { useState } from 'react'

// const [preference, setPreference] = useState()

function Home() {
  return (
    <ParentMain />
  )
}

function Archive() {
  return (
    <>

    </>
  )
}

function Populare() {
  return (
    <>

    </>
  )
}

function Settings() {
  return (
    <>

    </>
  )
}

function Layout() {
  return (
    <>
      <Header />

      <Outlet />

      <Footer />
    </>
  )
}

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/archive" element={<Archive />}></Route>
          <Route path="/popular" element={<Populare />}></Route>
          <Route path="/settings" element={<Settings />}></Route>
        </Route>
      </Routes>
    </>
  )
}

export default App

