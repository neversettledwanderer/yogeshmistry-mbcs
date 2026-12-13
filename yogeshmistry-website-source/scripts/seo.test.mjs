import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
const files = ['index.html', 'services/index.html', 'privacy/index.html', '404.html']
const pages = await Promise.all(files.map(file => readFile(`dist/${file}`, 'utf8')))
const graph = html => JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
test('brand, services and portfolio are in visible static HTML', () => {
  assert.ok(pages[0].includes('Yogesh Mistry MBCS'))
  assert.ok(pages.every(html => !html.includes('yogeshmistry.ai')))
  assert.match(pages[0], /AI &amp; automation services/)
  assert.match(pages[0], /AI Variance Reporting Toolkit/)
  assert.doesNotMatch(pages[0], /opacity:0(?:;|")/)
  assert.match(pages[1], /AI &amp; Automation Services/)
  assert.equal((pages[1].match(/<article\b/g)||[]).length, 7)
  assert.equal((pages[1].match(/<details\b/g)||[]).length, 7)
  assert.match(pages[1], /£39/)
  assert.match(pages[1], /From £495/)
})
test('page heads have correct canonical host and unique metadata', () => {
  pages.forEach(html => {
    assert.equal((html.match(/<title>/g)||[]).length, 1)
    assert.equal((html.match(/name="description"/g)||[]).length, 1)
    assert.equal((html.match(/<h1\b/g)||[]).length, 1)
    assert.doesNotMatch(html, /(?:href|src|url)":?=?"?https?:\/\/(?:www\.)?yogeshmistry\.ai/)
  })
  assert.match(pages[1], /rel="canonical" href="https:\/\/www.yogeshmistry.com\/services\/"/)
  assert.match(pages[2], /rel="canonical" href="https:\/\/www.yogeshmistry.com\/privacy\/"/)
  assert.match(pages[2], /Who is responsible for your information/)
  assert.match(pages[3], /noindex, follow/)
  assert.doesNotMatch(pages[3], /rel="canonical"|application\/ld\+json|AI Variance/)
})
test('schema ties brand to person, preserves seven scopes and qualified prices', () => {
  for (const html of pages.slice(0,3)) {
    const nodes=graph(html), ids=nodes.map(node=>node['@id'])
    const visit=value=>{if(!value||typeof value!=='object')return; if(value['@id'])assert.ok(ids.includes(value['@id']),value['@id']);Object.values(value).forEach(visit)}
    visit(nodes)
    assert.equal(nodes.find(node=>node['@type']==='WebSite').name,'Yogesh Mistry MBCS')
    assert.equal(nodes.find(node=>node['@type']==='Person').name,'Yogesh Mistry')
  }
  const services=graph(pages[1]).filter(node=>node['@type']==='Service')
  assert.equal(services.length,7)
  assert.ok(services.every(service=>service.description && service.provider['@id']))
  const workflow=services.find(service=>service.name==='Workflow Automation')
  assert.equal(workflow.offers.priceSpecification.minPrice,295)
  assert.equal(workflow.offers.priceSpecification.price,undefined)
  const projects=graph(pages[0]).filter(node=>node['@type']==='CreativeWork')
  assert.deepEqual(projects.map(node=>node.name).sort(), [
    'AI Job Search & Application System',
    'AI Variance Reporting Toolkit',
    'LLM Evaluation for Business Use',
    'Notion × ClickUp Hybrid System',
    'UK AI & Technology Intelligence System',
  ])
})
test('retired portfolio entries and PDFs are absent', async()=>{
  for (const html of pages)
    assert.doesNotMatch(html, /lustre|oms[ -]core/i)
  for (const file of ['lustre-portfolio.pdf','oms-core-portfolio.pdf'])
    await assert.rejects(access(`dist/assets/${file}`), {code:'ENOENT'})
})
test('internal links, local assets and fragments resolve',async()=>{
  for(const html of pages)for(const [,raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^(data:|mailto:)/.test(raw))continue
    const url=new URL(raw.replaceAll('&amp;','&'),'https://www.yogeshmistry.com/')
    if(url.origin!=='https://www.yogeshmistry.com')continue
    let file=url.pathname.slice(1);if(!file||file.endsWith('/'))file+='index.html'
    if(file==='privacy')file='privacy/index.html'
    await access(`dist/${file}`)
    if(url.hash){const target=raw.startsWith('#')?html:await readFile(`dist/${file}`,'utf8');assert.ok(target.includes(`id="${url.hash.slice(1)}"`),raw)}
  }
})
test('catalogue remains script-free except for data; crawl files preserve all pages',async()=>{
  assert.doesNotMatch(pages[1],/<script[^>]+(?:src=|type="module")/)
  const sitemap=await readFile('dist/sitemap.xml','utf8')
  for(const path of ['/','/services/','/privacy/'])assert.ok(sitemap.includes(`https://www.yogeshmistry.com${path}</loc>`))
  assert.equal((await readFile('dist/CNAME','utf8')).trim(),'www.yogeshmistry.com')
  assert.match(await readFile('dist/robots.txt','utf8'),/Sitemap: https:\/\/www.yogeshmistry.com\/sitemap.xml/)
  for(const html of pages.slice(0,2)){
    assert.ok(html.includes('https://forms.gle/UPFPcfC6JU4xMxQY8'))
    assert.ok(html.includes('https://wa.me/message/FX7OKUVIPUSQL1'))
  }
})
