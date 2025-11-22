import { Routes, Route } from 'react-router-dom'
import Verifier from './pages/Verifier'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Verifier />} />
    </Routes>
  )
}

