import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <Link to="/" className="logo">EasyGradeCalculator</Link>
          <nav aria-label="Main">
            <NavLink to="/final-grade-calculator">Final grade</NavLink>
            <NavLink to="/weighted-grade-calculator">Weighted grade</NavLink>
            <NavLink to="/gpa-calculator">GPA</NavLink>
            <NavLink to="/blog">Study guides</NavLink>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="foot">
        <div className="wrap">
          <p><strong>EasyGradeCalculator</strong> gives students quick, free grade math. Results are estimates: always confirm grading rules and cutoffs with your instructor or school.</p>
          <nav aria-label="Footer">
            <Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms">Terms</Link>
          </nav>
          <small>© {new Date().getFullYear()} EasyGradeCalculator</small>
        </div>
      </footer>
    </>
  )
}
