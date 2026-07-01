import { createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'

/* oxlint-disable react/only-export-components -- provider and its hook form one small UI module */

const ToastContext = createContext(() => {})
export const useToast = () => useContext(ToastContext)
export function Toaster({ children }) {
  const [toasts, setToasts] = useState([])
  const toast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts((items) => [...items, { id, message, type }])
    setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 3200)
  }, [])
  return <ToastContext.Provider value={toast}>{children}<div className="toast-wrap">{toasts.map((item) => <div className={`toast ${item.type}`} key={item.id}>{item.type === 'success' ? <CheckCircle2 size={19}/> : <XCircle size={19}/>} {item.message}</div>)}</div></ToastContext.Provider>
}
