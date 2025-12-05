import Link from 'next/link'

export default function AdminIndex() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Admin</h1>
      <div className="space-x-4">
        <Link href="/admin/products" className="px-4 py-2 bg-indigo-600 text-white rounded">Administrar productos</Link>
      </div>
    </div>
  )
}