import { Seo } from '../lib/seo'
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'hello@easygradecalculator.com'
const DATE = 'December 2026'

export function About() {
  return (
    <div className="wrap prose">
      <Seo title="About EasyGradeCalculator" description="EasyGradeCalculator builds free, accurate grade calculators and plain-language study guides for students." path="/about" />
      <h1>About EasyGradeCalculator</h1>
      <p>EasyGradeCalculator is a small set of free tools that answer one question students ask every term: where do I stand, and what do I need next?</p>
      <p>Each calculator uses a standard formula, shows its working in the guide below the tool, and runs in your browser. We write the explanations and worked examples ourselves and check each formula against sample numbers before publishing.</p>
      <p>Grading rules differ between schools and instructors, so treat results as estimates and confirm cutoffs, curves and rounding with your syllabus. To report a mistake or suggest a calculator, <a href="/contact">contact us</a>.</p>
    </div>
  )
}

export function Contact() {
  return (
    <div className="wrap prose">
      <Seo title="Contact EasyGradeCalculator" description="Contact EasyGradeCalculator to report an error or suggest a new grade calculator." path="/contact" />
      <h1>Contact</h1>
      <p>Found a wrong result, or want a calculator we don’t have yet? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We read every message and reply to corrections first.</p>
    </div>
  )
}

export function Privacy() {
  return (
    <div className="wrap prose">
      <Seo title="Privacy Policy | EasyGradeCalculator" description="How EasyGradeCalculator handles data, cookies and advertising." path="/privacy-policy" />
      <h1>Privacy policy</h1>
      <p className="small">Last updated: {DATE}</p>
      <h2>What the calculators do with your numbers</h2>
      <p>Grades, credits and weights you type into a calculator are processed in your browser. We do not send them to our servers or store them.</p>
      <h2>Information we collect</h2>
      <p>Like most websites, our hosting and analytics tools may log your IP address, browser type, pages visited and referring page. We use this to keep the site running and understand which pages are useful. If you email us, we keep your message and address to reply.</p>
      <h2>Cookies and advertising</h2>
      <p>We may show ads served by Google AdSense. Google and its partners use cookies to serve ads based on your visits to this and other websites. Google’s use of advertising cookies enables it and its partners to show ads based on your visit to our site and other sites on the internet. You can opt out of personalized advertising at <a href="https://adssettings.google.com" rel="noopener noreferrer">adssettings.google.com</a> or learn more at <a href="https://policies.google.com/technologies/ads" rel="noopener noreferrer">policies.google.com/technologies/ads</a>.</p>
      <p>Where required by law (for example in the EEA, UK and Switzerland), we ask for your consent before using cookies for personalized ads.</p>
      <h2>Children</h2>
      <p>The site is a study tool and is not directed at children under 13. We do not knowingly collect personal information from them.</p>
      <h2>Your rights</h2>
      <p>You can ask us what information we hold about you, or ask us to delete it, by emailing <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      <h2>Changes</h2>
      <p>If we change this policy we will update the date above.</p>
    </div>
  )
}

export function Terms() {
  return (
    <div className="wrap prose">
      <Seo title="Terms of Use | EasyGradeCalculator" description="Terms of use for EasyGradeCalculator." path="/terms" />
      <h1>Terms of use</h1>
      <p className="small">Last updated: {DATE}</p>
      <p>By using EasyGradeCalculator you agree to these terms.</p>
      <h2>Estimates only</h2>
      <p>Calculators provide estimates based on standard formulas. They are not official grades or academic advice. Your school or instructor decides your real grades, cutoffs and GPA. We are not responsible for decisions you make from the results.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the site, attempt to disrupt it, or copy its content in bulk without permission.</p>
      <h2>No warranty</h2>
      <p>The site is provided as is. We try to keep it accurate and available but cannot guarantee it.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </div>
  )
}
