import React, { useState, useRef } from 'react';

export default function App(){
  const [file, setFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [resultUrl, setResultUrl] = useState('');
  const [preset, setPreset] = useState('studio');
  const fileRef = useRef();

  async function handleUpload(e){
    const f = e.target.files[0];
    if(!f) return;
    setFile(URL.createObjectURL(f));
    setProcessing(true);
    const form = new FormData();
    form.append('image', f);
    form.append('preset', preset);
    try{
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/process`, { method: 'POST', body: form });
      const data = await res.json();
      setResultUrl(data.url);
    }catch(err){
      console.error(err);
      alert('Processing failed');
    }finally{ setProcessing(false); }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <header className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold">SceneShift — Product Image Studio (MVP)</h1>
        <p className="text-slate-600">Upload a product photo, choose a scene preset, export ready-for-market images.</p>
      </header>

      <main className="max-w-4xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="col-span-1 md:col-span-2 bg-white p-4 rounded-lg shadow">
          <label className="block text-sm font-medium text-slate-700">Upload product photo</label>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="mt-2" />

          <div className="mt-4">
            <label className="text-sm">Scene preset</label>
            <select value={preset} onChange={e=>setPreset(e.target.value)} className="ml-2 p-2 border rounded">
              <option value="studio">Studio (white)</option>
              <option value="lifestyle_nordic">Nordic kitchen</option>
              <option value="urban_outdoor">Urban outdoor</option>
              <option value="holiday">Holiday</option>
            </select>
          </div>

          <div className="mt-4">
            <button disabled={processing} onClick={()=>fileRef.current.click()} className="px-4 py-2 bg-indigo-600 text-white rounded">Upload & Process</button>
            {processing && <span className="ml-3">Processing...</span>}
          </div>

          {resultUrl && (
            <div className="mt-6">
              <h3 className="text-sm font-medium">Result preview</h3>
              <img src={resultUrl} alt="result" className="mt-2 border rounded max-h-80" />
              <div className="mt-2 flex gap-2">
                <a className="px-3 py-2 bg-green-600 text-white rounded" href={resultUrl} download>Download</a>
                <button className="px-3 py-2 bg-slate-700 text-white rounded" onClick={()=>navigator.clipboard.writeText(resultUrl)}>Copy URL</button>
              </div>
            </div>
          )}
        </section>

        <aside className="bg-white p-4 rounded-lg shadow">
          <h4 className="font-medium">Brand kit</h4>
          <p className="text-sm text-slate-600">Upload logo, choose brand color, and save presets.</p>
          <div className="mt-3">
            <label className="text-sm">Primary color</label>
            <input type="color" defaultValue="#0ea5a4" className="ml-2" />
          </div>
          <div className="mt-3">
            <label className="text-sm">Logo</label>
            <input type="file" accept="image/*" className="block mt-1" />
          </div>
        </aside>
      </main>

      <footer className="max-w-4xl mx-auto mt-8 text-sm text-slate-500">MVP — SceneShift • Exports are watermarked on free tier</footer>
    </div>
  );
}
