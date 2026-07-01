import { Edit2, Trash2, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const initials=(e)=>`${e.firstName?.[0]||''}${e.lastName?.[0]||''}`.toUpperCase()||'E'
export default function EmployeeTable({employees,onDelete,loading}){
  if(loading) return <div className="empty"><div className="spinner page-spinner"/></div>
  if(!employees.length) return <div className="empty"><Users size={38}/><h3>No employees found</h3><p>Try changing your filters or add your first employee.</p></div>
  return <div className="table-scroll"><table><thead><tr><th>EMPLOYEE</th><th>EMPLOYEE ID</th><th>ROLE</th><th>DEPARTMENT</th><th>LOCATION</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{employees.map((e)=><tr key={e._id||e.id||e.employeeId}><td><div className="employee-cell"><span className="avatar">{initials(e)}</span><div><strong>{e.firstName} {e.lastName}</strong><small>{e.email}</small></div></div></td><td>{e.employeeId}</td><td>{e.role||'—'}</td><td>{e.department||'—'}</td><td>{e.city||'—'}</td><td><span className={`badge ${String(e.status).toLowerCase()==='active'?'active-badge':'inactive-badge'}`}>{e.status||'Unknown'}</span></td><td><div className="action-btns"><Link className="table-action" title="Edit employee" to={`/edit-employee/${e._id||e.id}`}><Edit2 size={16}/></Link>{onDelete&&<button className="table-action" title="Delete employee" onClick={()=>onDelete(e)}><Trash2 size={16}/></button>}</div></td></tr>)}</tbody></table></div>
}
