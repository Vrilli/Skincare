import useSWR from 'swr'
import { useState } from 'react'
const fetcher = (url) => fetch(url).then(r => r.json())

export default function AdminProducts() {
  const { data: products, mutate } = useSWR('/api/admin/products', fetcher)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({})

  async function save() {
    if (editing) {
      await fetch('/api/admin/products', { method: 'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    } else {
      await fetch('/api/admin/products', { method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form) })
    }
    mutate()
    setForm({})
    setEditing(null)
  }

  async function remove(id) {
    await fetch('/api/admin/products?id=' + id, { method: 'DELETE' })
    mutate()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Productos</h1>
      <div className="mb-6">
        <input placeholder="id" value={form.id||''} onChange={e=>setForm({...form,id:e.target.value})} className="mr-2 p-2 border rounded" />
        <input placeholder="title" value={form.title||''} onChange={e=>setForm({...form,title:e.target.value})} className="mr-2 p-2 border rounded" />
        <input placeholder="price" value={form.price||''} onChange={e=>setForm({...form,price:parseFloat(e.target.value)||0})} className="mr-2 p-2 border rounded" />
        <input placeholder="image" value={form.image||''} onChange={e=>setForm({...form,image:e.target.value})} className="mr-2 p-2 border rounded" />
        <button onClick={save} className="px-3 py-1 bg-green-600 text-white rounded">{editing?'Guardar':'Crear'}</button>
      </div>

      <div className="space-y-4">
        {products?.map(p => (
          <div key={p.id} className="bg-white p-4 rounded flex items-center justify-between">
            <div>
              <div className="font-semibold">{p.title} ({p.id})</div>
              <div className="text-sm text-gray-500">${p.price}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={()=>{setEditing(p.id); setForm(p)}} className="px-3 py-1 bg-yellow-400 rounded">Editar</button>
              <button onClick={()=>remove(p.id)} className="px-3 py-1 bg-red-500 text-white rounded">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}