import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'

import { UserProvider } from '@/contexts/UserContext'
import Layout from '@/components/Layout'
import Home from '@/pages/Home'
import Editor from '@/pages/Editor'
import Templates from '@/pages/Templates'
import Pricing from '@/pages/Pricing'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <UserProvider>
      <Router>
        <Routes>
          <Route element={<Layout currentPageName="Home"><Home /></Layout>} path="/" />
          <Route element={<Layout currentPageName="Home"><Home /></Layout>} path="/home" />
          <Route element={<Layout currentPageName="Editor"><Editor /></Layout>} path="/editor" />
          <Route element={<Layout currentPageName="Templates"><Templates /></Layout>} path="/templates" />
          <Route element={<Layout currentPageName="Pricing"><Pricing /></Layout>} path="/pricing" />
        </Routes>
      </Router>
    </UserProvider>
  </React.StrictMode>,
)
