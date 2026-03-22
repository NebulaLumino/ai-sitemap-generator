import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { websiteUrl, pageList, exclusions, frequency } = await request.json()
    if (!websiteUrl) return NextResponse.json({ error: 'Website URL required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert SEO technical writer. Generate complete XML sitemap content in proper sitemap protocol format, along with site hierarchy documentation.' },
        { role: 'user', content: `Generate an XML sitemap for ${websiteUrl}.\n\nPages: ${pageList || 'Homepage, About, Products, Blog, Contact'}\nExclusions: ${exclusions || '/admin, /checkout, /cart'}\nUpdate Frequency: ${frequency || 'Weekly for blog, monthly for product pages'}\n\nProvide:\n1. Complete XML sitemap.xml formatted content\n2. Sitemap index suggestion for large sites\n3. robots.txt updates needed\n4. Visual site hierarchy diagram (text-based)` }],
      temperature: 0.7, max_tokens: 2500,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
