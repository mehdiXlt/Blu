import { createBrowserRouter } from 'react-router-dom';

// Root landing
import SplitLanding from './pages/Individuals/SplitLanding/SplitLanding.jsx';

// Individuals pages
import Home from './pages/Individuals/Home/Home.jsx';
import QuizOne from './pages/Individuals/QuizOne/QuizOne.jsx';
import Partnership from './pages/Individuals/Partnership/Partnership.jsx';
import Contact from './pages/Individuals/Contact/Contact.jsx';

const router = createBrowserRouter([
  // Root → Split screen choice
  {
    path: '/',
    element: <SplitLanding />,
  },

  // Individuals branch
  {
    path: '/individuals',
    children: [
      // /individuals → Home
      { index: true, element: <Home /> },

      // Quizzes (using kebab-case URLs)
      { path: 'quiz-one', element: <QuizOne /> },

      // Other pages
      { path: 'partnership', element: <Partnership /> },
      { path: 'contact', element: <Contact /> },
    ],
  },

  // 404 fallback
  {
    path: '*',
    element: (
      <div style={{ 
        padding: '6rem 2rem', 
        textAlign: 'center', 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        background: '#0f172a',
        color: 'white'
      }}>
        <h1 style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', marginBottom: '1rem' }}>404</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Page not found</p>
        <a 
          href="/" 
          style={{ 
            color: '#60a5fa', 
            textDecoration: 'underline', 
            fontSize: '1.25rem' 
          }}
        >
          Return to home
        </a>
      </div>
    ),
  },
]);

export default router;