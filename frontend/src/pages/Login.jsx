import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { BrainCircuit, Eye, EyeOff } from 'lucide-react'
import api, { errorMessage, getData } from '../api'
import { useToast } from '../components/Toast'

export default function Login(){
  const [form,setForm]=useState({email:'',password:''});const [show,setShow]=useState(false);const [loading,setLoading]=useState(false);const toast=useToast();const navigate=useNavigate();const location=useLocation()
  if(localStorage.getItem('user')) return <Navigate to="/dashboard" replace/>
  const submit=async(e)=>{e.preventDefault();setLoading(true);try{const res=await api.post('/auth/login',form);const data=getData(res);const user=data?.user||data;localStorage.setItem('user',JSON.stringify(user));toast('Welcome back!');navigate(location.state?.from?.pathname||'/dashboard',{replace:true})}catch(err){toast(errorMessage(err),'error')}finally{setLoading(false)}}
  return <div className="auth-page"><AuthArt/><main className="auth-main"><div className="auth-box"><h1>Welcome back</h1><p className="subtitle">Sign in to continue to your employee workspace.</p><form className="auth-form" onSubmit={submit}><div className="field"><label>Email address</label><input className="input" type="email" required placeholder="you@company.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div><div className="field"><label>Password</label><div className="password-wrap"><input className="input" type={show?'text':'password'} required placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button type="button" className="eye-btn" onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></div><button className="btn btn-primary auth-submit" disabled={loading}>{loading?<span className="spinner"/>:'Sign in'}</button></form><p className="auth-switch">New to EmpMind? <Link to="/register">Create an account</Link></p></div></main></div>
}
export function AuthArt(){return <aside className="auth-art"><div className="brand"><span className="brand-mark"><BrainCircuit size={22}/></span>EmpMind</div><div className="auth-copy"><h2>Discover the talent already in your team.</h2><p>Manage people, understand your workforce, and find the right employee in seconds with natural language search.</p></div><small style={{position:'relative',zIndex:1,color:'#ccd1f7'}}>Employee intelligence, made wonderfully simple.</small></aside>}
