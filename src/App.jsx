import './App.css'
import ParentMain from './components/home/parentMain'
import Header from './components/header/Header'
import './base.scss'
import './website.scss'
import Footer from './components/footer/footer'
import { Outlet, Route, Routes } from 'react-router'
import SettingParent from './components/settings/settingParent'
import { useState } from 'react'


function Home({ setPreference, preference, setArchived, archived }) {

  return (
    <ParentMain preference={preference} setPreference={setPreference} setArchived={setArchived} archived={archived} />
  )
}

function Archive(/*{ setPreference, preference, archived, setArchived }*/) {



  return (
    <>

    </>
  )
}

function Populare(/*{ setPreference, preference }*/) {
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

function Layout(/*{ setPreference, preference }*/) {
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
    { topicName: "EUROPE", state: true, content: [] },
    { topicName: "HEALTH", state: true, content: [] },
    { topicName: "SPORT", state: true, content: [] },
    { topicName: "BUSINESS", state: true, content: [] },
    { topicName: "TRAVEL", state: true, content: [] }
  ])

  const [archived, setArchived] = useState([])

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home setPreference={setPreference} preference={preference} setArchived={setArchived} archived={archived} />}></Route>
          <Route path="/archive" element={<Archive archived={archived} setArchived={setArchived} />}></Route>
          <Route path="/popular" element={<Populare setPreference={setPreference} preference={preference} />}></Route>
          <Route path="/settings" element={<Settings setPreference={setPreference} preference={preference} />}></Route>
        </Route>
      </Routes>
    </>
  )
}

export default App

