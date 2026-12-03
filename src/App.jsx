import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import ToolPage from './pages/ToolPage'
import Blog from './pages/Blog'
import Post from './pages/Post'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'
import { About, Contact, Privacy, Terms } from './pages/Legal'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="final-grade-calculator" element={<ToolPage id="final" />} />
        <Route path="weighted-grade-calculator" element={<ToolPage id="weighted" />} />
        <Route path="gpa-calculator" element={<ToolPage id="gpa" />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Post />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
