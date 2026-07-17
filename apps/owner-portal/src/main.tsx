import React from 'react'
import ReactDOM from 'react-dom/client'
import { ErrorBoundary, ToastProvider, ThemeProvider } from '@bookmyown/ui'
import App from './App'
import { AuthProvider } from './lib/AuthContext'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </React.StrictMode>
)
