'use client';
import { useState, useEffect } from 'react';

type Batch = {
  id: string;
  name: string;
  month: string;
  quantity: number;
  age: number;
  lastFertilizer: string;
  nextAction: string;
  notes: string;
};

export default function Home() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [form, setForm] = useState<Partial<Batch>>({});

  useEffect(() => {
    const data = localStorage.getItem('batches');
    if (data) setBatches(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem('batches', JSON.stringify(batches));
  }, [batches]);

  const addBatch = () => {
    if (!form.name) return;
    setBatches([
      ...batches,
      {
        id: Date.now().toString(),
        name: form.name || '',
        month: form.month || '',
        quantity: Number(form.quantity) || 0,
        age: Number(form.age) || 0,
        lastFertilizer: form.lastFertilizer || '',
        nextAction: form.nextAction || '',
        notes: form.notes || '',
      },
    ]);
    setForm({});
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🌱 Plantain Tracker</h1>

      <h3>Add Batch</h3>
      <input placeholder="Batch Name" value={form.name || ''} onChange={e => setForm({...form, name: e.target.value})} /><br/>
      <input placeholder="Month Planted" value={form.month || ''} onChange={e => setForm({...form, month: e.target.value})} /><br/>
      <input placeholder="Quantity" type="number" value={form.quantity || ''} onChange={e => setForm({...form, quantity: Number(e.target.value)})} /><br/>
      <input placeholder="Age (months)" type="number" value={form.age || ''} onChange={e => setForm({...form, age: Number(e.target.value)})} /><br/>
      <input placeholder="Last Fertilizer" value={form.lastFertilizer || ''} onChange={e => setForm({...form, lastFertilizer: e.target.value})} /><br/>
      <input placeholder="Next Action" value={form.nextAction || ''} onChange={e => setForm({...form, nextAction: e.target.value})} /><br/>
      <input placeholder="Notes" value={form.notes || ''} onChange={e => setForm({...form, notes: e.target.value})} /><br/>

      <button onClick={addBatch}>Add Batch</button>

      <hr/>

      <h3>Your Batches</h3>
      {batches.map(batch => (
        <div key={batch.id} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
          <h4>{batch.name}</h4>
          <p>🌱 Month: {batch.month}</p>
          <p>📦 Qty: {batch.quantity}</p>
          <p>⏳ Age: {batch.age} months</p>
          <p>🧪 Last Fertilizer: {batch.lastFertilizer}</p>
          <p>⚡ Next Action: {batch.nextAction}</p>
          <p>📝 Notes: {batch.notes}</p>
        </div>
      ))}
    </div>
  );
}