import { useState } from 'react'
import './App.css'
import TitleBar from './components/TitleBar'
import { Container, CssBaseline } from '@mui/material'
import MainBody from './components/MainBody'

function App() {
  return (
    <>
      <CssBaseline />
      <TitleBar />

      <Container>
        <MainBody />
      </Container>
    </>
  )
}

export default App
