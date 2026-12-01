import './App.css'
import ParentMain from './components/home/parentMain'
import Header from './components/header/Header'
import './base.scss'
import './website.scss'
import Footer from './components/footer/footer'
import { Outlet, Route, Routes } from 'react-router'
import SettingParent from './components/settings/settingParent'
import { useState } from 'react'


function Home({ setPreference, preference }) {

  return (
    <ParentMain preference={preference} setPreference={setPreference} />
  )
}

function Archive({ setPreference, preference }) {
  return (
    <>

    </>
  )
}

function Populare({ setPreference, preference }) {
  return (
    <>

    </>
  )
}

function Settings({ setPreference, preference }) {
  return (
    <>
      <SettingParent preference={preference} setPreference={setPreference} />
    </>
  )
}

function Layout({ setPreference, preference }) {
  return (
    <>
      <Header />

      <Outlet />

      <Footer />
    </>
  )
}

function App() {

  const [preference, setPreference] = useState([
    { topicName: "EUROPE", state: true },
    { topicName: "HEALTH", state: true },
    { topicName: "SPORT", state: true },
    { topicName: "BUSINESS", state: true },
    { topicName: "TRAVEL", state: true }
  ])

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home setPreference={setPreference} preference={preference} />}></Route>
          <Route path="/archive" element={<Archive setPreference={setPreference} preference={preference} />}></Route>
          <Route path="/popular" element={<Populare setPreference={setPreference} preference={preference} />}></Route>
          <Route path="/settings" element={<Settings setPreference={setPreference} preference={preference} />}></Route>
        </Route>
      </Routes>
    </>
  )
}

export default App

