import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import Login from './components/Login';
import PasswordReset from './components/PasswordReset';
import Signup from './components/Signup';

function App() {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'reset', or 'signup'

  const switchToReset = () => setCurrentView('reset');
  const switchToLogin = () => setCurrentView('login');
  const switchToSignup = () => setCurrentView('signup');

  return (
    <AuthProvider>
      {currentView === 'login' && (
        <Login 
          onSwitchToReset={switchToReset} 
          onSwitchToSignup={switchToSignup}
        />
      )}
      {currentView === 'reset' && (
        <PasswordReset onSwitchToLogin={switchToLogin} />
      )}
      {currentView === 'signup' && (
        <Signup onSwitchToLogin={switchToLogin} />
      )}
      
      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastStyle={{
          backgroundColor: '#ffffff',
          color: '#6E6A6F',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}
      />
    </AuthProvider>
  )
}

export default App
