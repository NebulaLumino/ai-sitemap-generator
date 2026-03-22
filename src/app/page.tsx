'use client'
import { useState } from 'react'
export default function Home() {
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [pageList, setPageList] = useState('')
  const [exclusions, setExclusions] = useState('')
  const [frequency, setFrequency] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const generate = async () => {
    if (!websiteUrl.trim()) { setError('Enter website URL'); return }
    setIsLoading(true); setError('')
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ websiteUrl, pageList, exclusions, frequency }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setOutput(data.output)
    } catch (e: any) { setError(e.message) } finally { setIsLoading(false) }
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-white/10"><div className="max-w-3xl mx-auto px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"/></svg></div><div><h1 className="text-xl font-semibold text-white">AI XML Sitemap Generator</h1><p className="text-xs text-slate-400">XML sitemaps and SEO site structure</p></div></div></div></header>
      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-surface rounded-xl p-6 border border-white/5 space-y-4 mb-6">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Website URL</label><input value={websiteUrl} onChange={e=>setWebsiteUrl(e.target.value)} placeholder="https://example.com" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Page List / Site Structure</label><textarea value={pageList} onChange={e=>setPageList(e.target.value)} rows={3} placeholder="e.g., /home, /products, /about, /blog, /contact&#10;Describe your site's page hierarchy" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">URLs to Exclude</label><input value={exclusions} onChange={e=>setExclusions(e.target.value)} placeholder="e.g., /admin, /checkout, /cart, paginated pages" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Content Update Frequency</label><input value={frequency} onChange={e=>setFrequency(e.target.value)} placeholder="e.g., Homepage=daily, Blog=weekly, Products=monthly" className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-600"/></div>
          <button onClick={generate} disabled={isLoading} className="w-full py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white rounded-lg font-medium">{isLoading ? 'Generating...' : 'Generate XML Sitemap'}</button>
          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400">{error}</div>}
        </div>
        {output && <div className="bg-surface rounded-xl p-6 border border-white/5"><h3 className="text-lg font-semibold text-white mb-4">Your XML Sitemap</h3><pre className="whitespace-pre-wrap text-sm text-slate-300">{output}</pre></div>}
      </main>
      <footer className="border-t border-white/10 mt-12"><div className="max-w-3xl mx-auto px-4 py-6 text-center text-xs text-slate-500">AI XML Sitemap Generator • Powered by DeepSeek</div></footer>
    </div>
  )
}
