import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Bell, BrainCircuit, LayoutDashboard, LogOut, Menu, Search, UserPlus, Users, X } from 'lucide-react'

const nav = [{to:'/dashboard',label:'Dashboard',icon:LayoutDashboard},{to:'/employees',label:'Employees',icon:Users},{to:'/add-employee',label:'Add Employee',icon:UserPlus},{to:'/search',label:'Mind Search',icon:Search}]
const titles = { '/dashboard':'Dashboard', '/employees':'Employee Management', '/add-employee':'Add Employee', '/search':'Employee Mind Search' }
export default function AppLayout() {
  const [open,setOpen]=useState(false); const location=useLocation(); const navigate=useNavigate()
  let user={}; try { user=JSON.parse(localStorage.getItem('user'))||{} } catch { user={} }
  const name=user.name || user.fullName || user.username || 'Admin User'; const email=user.email || 'admin@company.com'
  const logout=()=>{localStorage.removeItem('user');navigate('/login')}
  return <div className="shell">{open&&<div className="sidebar-overlay" onClick={()=>setOpen(false)}/>}<aside className={`sidebar ${open?'open':''}`}><div className="brand"><span className="brand-mark"><BrainCircuit size={22}/></span>EmpMind</div><nav className="nav">{nav.map(({to,label,icon:Icon})=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>`nav-link ${isActive?'active':''}`}><Icon size={18}/>{label}</NavLink>)}</nav><div className="sidebar-bottom"><div className="user-mini"><span className="avatar">{name.charAt(0).toUpperCase()}</span><div><strong>{name}</strong><small>{email}</small></div></div><button className="btn logout" onClick={logout}><LogOut size={17}/> Log out</button></div></aside><div className="content-wrap"><header className="topbar"><div style={{display:'flex',alignItems:'center',gap:12}}><button className="icon-btn menu-btn" onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button><h3>{location.pathname.startsWith('/edit-employee')?'Edit Employee':titles[location.pathname]||'EmpMind'}</h3></div><div className="top-actions"><button className="icon-btn"><Bell size={18}/></button><span className="avatar">{name.charAt(0).toUpperCase()}</span></div></header><main className="main"><Outlet/></main></div></div>
}
