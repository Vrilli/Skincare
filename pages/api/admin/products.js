import path from 'path'
import { promises as fs } from 'fs'

const dataPath = path.join(process.cwd(), 'data', 'products.json')

export default async function handler(req, res) {
  const { method } = req
  if (method === 'GET') {
    const content = await fs.readFile(dataPath, 'utf8')
    return res.status(200).json(JSON.parse(content))
  }

  if (method === 'POST') {
    const body = req.body
    const content = await fs.readFile(dataPath, 'utf8')
    const products = JSON.parse(content)
    products.push(body)
    await fs.writeFile(dataPath, JSON.stringify(products, null, 2))
    return res.status(201).json(body)
  }

  if (method === 'PUT') {
    const body = req.body
    const content = await fs.readFile(dataPath, 'utf8')
    let products = JSON.parse(content)
    products = products.map(p => p.id === body.id ? body : p)
    await fs.writeFile(dataPath, JSON.stringify(products, null, 2))
    return res.status(200).json(body)
  }

  if (method === 'DELETE') {
    const { id } = req.query
    const content = await fs.readFile(dataPath, 'utf8')
    let products = JSON.parse(content)
    products = products.filter(p => p.id !== id)
    await fs.writeFile(dataPath, JSON.stringify(products, null, 2))
    return res.status(200).json({ id })
  }

  res.setHeader('Allow', ['GET','POST','PUT','DELETE'])
  res.status(405).end(`Method ${method} Not Allowed`)
}