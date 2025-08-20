import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Toaster } from "sonner";

createRoot(document.getElementById('root')).render(
  <div>
    <Toaster position="bottom-right" richColors duration={2000} />
    <App />
  </div>

)
