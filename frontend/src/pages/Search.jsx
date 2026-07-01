import { useState } from 'react'
import { Search as SearchIcon, Sparkles } from 'lucide-react'
import api, { errorMessage, getList } from '../api'
import EmployeeTable from '../components/EmployeeTable'
import { useToast } from '../components/Toast'

const examples=['Show developers from Chennai','Employees with more than 3 years experience','Show HR employees','Salary above 50000','React developers from Bangalore','Active employees','Employees joined in 2025']
export default function Search(){
 const[query,setQuery]=useState('');const[results,setResults]=useState([]);const[searched,setSearched]=useState(false);const[loading,setLoading]=useState(false);const toast=useToast()
 const run=async(text=query)=>{const q=text.trim();if(!q)return toast('Type what you’re looking for','error');setQuery(q);setLoading(true);setSearched(true);try{const r=await api.post('/search',{query:q});setResults(getList(r))}catch(e){toast(errorMessage(e),'error');setResults([])}finally{setLoading(false)}}
 return <><section className="search-hero"><Sparkles size={26}/><h1>Find anyone, just by asking</h1><p>Search your workforce naturally — no filters or complicated queries needed.</p><form className="nl-search" onSubmit={e=>{e.preventDefault();run()}}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try: React developers from Bangalore" aria-label="Natural language employee search"/><button className="btn btn-primary" disabled={loading}>{loading?<span className="spinner"/>:<><SearchIcon size={18}/> Search employees</>}</button></form><div className="examples">{examples.map(x=><button className="example-chip" key={x} onClick={()=>run(x)}>{x}</button>)}</div></section>{searched&&<section className="results-section"><div className="results-head"><h3>Search results</h3>{!loading&&<small style={{color:'#667085'}}>{results.length} employee{results.length!==1?'s':''} found</small>}</div><div className="table-card"><EmployeeTable employees={results} loading={loading}/></div></section>}</>
}
