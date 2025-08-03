import clientPromise from '../../lib/mongodb';

export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db("todos");
  const collection = db.collection("tasks");

  if (req.method === 'GET') {
    const todos = await collection.find().toArray();
    return res.status(200).json(todos);
  }

  if (req.method === 'POST') {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Text is required' });

    const newTodo = { text };
    const result = await collection.insertOne(newTodo);
    return res.status(201).json({ _id: result.insertedId, text });
  }

  if (req.method === 'DELETE') {
    const { id } = req.body;
    const { ObjectId } = require('mongodb');
    await collection.deleteOne({ _id: new ObjectId(id) });
    return res.status(200).json({ message: 'Deleted' });
  }

  res.status(405).end(); // Method Not Allowed
}
