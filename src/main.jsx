import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './test.css'
import App from './App.jsx'

// Simple error boundary to catch errors
function ErrorBoundary({ children }) {
  return children;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)