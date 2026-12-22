"""Build a portable static site. Unapproved content is preview only."""
import argparse
from datetime import datetime
import html
import json
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument('--preview', action='store_true')
args = parser.parse_args()
data = json.loads((ROOT / 'content/site.json').read_text(encoding='utf-8'))
out = ROOT / ('preview' if args.preview else 'dist')
out.mkdir(exist_ok=True)
for old_news in out.glob('news-*.html'):
    old_news.unlink()
shutil.copytree(ROOT / 'assets', out / 'assets', dirs_exist_ok=True)
for file in ('styles.css', 'script.js'):
    shutil.copy2(ROOT / file, out / file)
(out / '.nojekyll').write_text('', encoding='utf-8')
esc = html.escape
links = data['links']
newsletter_audience = data['newsletter_audience']
creator_metrics = json.loads((ROOT.parent / 'my-creator-portfolio/metrics.json').read_text(encoding='utf-8'))
creator_url = 'https://somilsin.github.io/Artificial-Intelligence/my-creator-portfolio/'
def metric_date(value):
    return datetime.fromisoformat(value.replace('Z', '+00:00')).strftime('%d %B %Y').lstrip('0')
creator_audience = creator_metrics['instagram']
creator_reels = sorted((item for item in creator_metrics['instagram_reels'] if item['slug'] in ('connection', 'solitude')), key=lambda item: item['rank'])
creator_summary = f"My Instagram: {creator_audience['total_followers']:,} followers, checked {metric_date(creator_audience.get('followers_checked_at', creator_audience['checked_at']))}. " + ' '.join(f"{item['slug'].title()}: {item['displayed_views']} lifetime views, checked {metric_date(item['checked_at'])}." for item in creator_reels)


def head(title, description, canonical, image='linkedin-banner.png'):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title><meta name="description" content="{esc(description)}">
<link rel="canonical" href="{esc(canonical)}"><meta name="theme-color" content="#0E0C09">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(description)}">
<meta property="og:type" content="website"><meta property="og:url" content="{esc(canonical)}">
<meta property="og:image" content="{esc(data['proposed_site_url'])}assets/{esc(image)}">
<link rel="icon" href="assets/inside-ai-logo.png"><link rel="stylesheet" href="styles.css"></head><body>'''

def footer():
    return f'''<footer class="footer"><div class="wrap"><span class="label">Inside AI · Somil Singh · 2026</span>
<nav class="footer-nav" aria-label="More links"><a href="{links['github']}">GitHub</a><a href="{links['portfolio']}">Portfolio</a>
<a href="{links['linkedin']}">LinkedIn profile</a><a href="{links['email']}">Business enquiries / collab</a></nav></div></footer>'''

cards = []
article_urls = []
for item in data['articles']:
    if not item['published']:
        continue
    reading_links = []
    if item.get('source'):
        file = item['page']
        article_urls.append(data['proposed_site_url'] + file)
        body = (ROOT / 'content' / item['source']).read_text(encoding='utf-8')
        article_page = head(item['title'] + ' | Inside AI', item['description'], item['medium'])
        article_page += '<main class="reader"><a class="back label" href="index.html#library">← Back to the library</a>'
        article_page += '<p class="article-date">' + esc(item['date']) + ' · Somil Singh</p>' + body
        article_page += '<p>Also read this article on <a href="' + esc(item['medium']) + '">Medium</a> or <a href="' + esc(item['substack']) + '">Substack</a>.</p>'
        article_page += '</main>' + footer() + '</body></html>'
        (out / file).write_text(article_page, encoding='utf-8')
        reading_links.append('<a href="' + esc(file) + '">Read here ↗</a>')
    for key, label in [('medium', 'Medium'), ('substack', 'Substack'), ('x', 'X'), ('company', 'LinkedIn'), ('newsletter', 'LinkedIn newsletter'), ('video', 'Watch video')]:
        if item.get(key):
            reading_links.append('<a href="' + esc(item[key]) + '">' + label + ' ↗</a>')
    series = esc(item.get('series', 'Deep Learning Models'))
    cards.append(f'''<article class="article-card" data-article data-type="{esc(item['type'])}">
<img class="article-art" src="{esc(item['image'])}" alt="{esc(item['image_alt'])}" loading="lazy" width="640" height="360">
<div class="article-copy"><div class="part-label label"><span>Part {item['part']} · {series}</span><span class="type">{item['type']}</span></div>
<h3>{esc(item['title'])}</h3><p>{esc(item['description'])}</p><nav class="reading" aria-label="Read Part {item['part']}">
{''.join(reading_links)}</nav></div></article>''')

def inline(text):
    text = esc(text)
    text = re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+)\)', r'<a href="\2">\1</a>', text)
    return re.sub(r'`([^`]+)`', r'<code>\1</code>', text)

def markdown(text):
    parts = []
    for block in re.split(r'\n\s*\n', text.strip()):
        if block.startswith('# '):
            parts.append('<h1>' + inline(block[2:]) + '</h1>')
        elif block.startswith('## '):
            parts.append('<h2>' + inline(block[3:]) + '</h2>')
        elif block.startswith('### '):
            parts.append('<h3>' + inline(block[4:]) + '</h3>')
        elif re.fullmatch(r'!\[[^\]]*\]\(assets/[^\s)]+\)', block):
            media = re.fullmatch(r'!\[([^\]]*)\]\((assets/[^\s)]+)\)', block)
            parts.append('<figure><img src="' + esc(media.group(2)) + '" alt="' + esc(media.group(1)) + '" loading="lazy"><figcaption>' + esc(media.group(1)) + '</figcaption></figure>')
        else:
            parts.append('<p>' + inline(block.replace('\n', ' ')) + '</p>')
    return '\n'.join(parts)

news = data['news']
visible = [item for item in news if item['approval'] == 'approved' or args.preview]
news_html = '<p class="empty-news">New research notes are on the way. For now, start with the model library.</p>'
if visible:
    item = visible[-1]
    file = 'news-' + item['id'] + '.html'
    news_html = f'''<article class="news-entry"><div class="news-summary"><span class="label">{esc(item['date'])}</span>
<h3>{esc(item['title'])}</h3><p>{esc(item.get('description', 'What’s happening in AI, why it matters and what you can try. Original sources and the limits come with every update.'))}</p>
<a class="button" href="{file}">{esc(item.get('reading_label', 'Read the updates ↗'))}</a></div><ol class="news-list">{''.join('<li>'+esc(topic)+'</li>' for topic in item['topics'])}</ol></article>'''
    if len(visible) > 1:
        archive = ''.join('<a href="news-' + esc(previous['id']) + '.html">' + esc(previous['date'] + ' · ' + previous['title']) + ' ↗</a>' for previous in reversed(visible[:-1]))
        news_html += '<details class="news-archive-panel"><summary>Earlier World AI editions</summary><nav class="news-archive reading" aria-label="Earlier World AI editions">' + archive + '</nav></details>'
for item in visible:
    file = 'news-' + item['id'] + '.html'
    text = (ROOT / 'content' / item['source']).read_text(encoding='utf-8')
    page = head(item['title'] + ' | Inside AI', item.get('description', 'Sourced AI updates for builders, with availability, limitations and practical context.'), data['proposed_site_url'] + file)
    body = text if item['source'].endswith('.html') else markdown(text)
    page += '<main class="reader"><a class="back label" href="index.html#news">← Back to Inside AI</a>' + body + '</main>' + footer() + '</body></html>'
    (out / file).write_text(page, encoding='utf-8')

channel_cards = []
for platform, examples in data['channel_highlights'].items():
    ranked = sorted(
        (example for example in examples if example.get('views', 0) > 700),
        key=lambda example: example['views'],
        reverse=True,
    )
    fallback = [example for example in examples if 'views' not in example]
    selected = ranked[:2] if ranked else fallback[:2 if platform == 'X' else 1]
    items = []
    for example in selected:
        views = example.get('views')
        proof = f'<small>{views:,} views · {esc(example["observed_date"])}</small>' if views else ''
        items.append(f'<li><a href="{esc(example["url"])}"><div>{esc(example["title"])}{proof}</div><span aria-hidden="true">↗</span></a></li>')
    channel_cards.append(f'<article class="editorial-channel"><h3>{esc(platform)}</h3><ul>{"".join(items)}</ul></article>')

page = head('Inside AI | Model Explainers and AI Study Notes', data['description'], data['proposed_site_url'], 'inside-ai-featured.jpg')
page += f'''<a class="skip" href="#main">Skip to content</a>
<header class="topbar"><nav class="wrap nav" aria-label="Main navigation"><a class="brand" href="#main"><img src="assets/inside-ai-logo.png" alt="" width="49" height="49">Inside AI</a>
<div class="navlinks"><a href="#library">Library</a><a href="#news">World AI</a><a href="#services">Services</a><a href="../portfolio/">Portfolio ↗</a><a href="#about">About</a><a class="outline" href="#channels">Find me ↗</a></div></nav></header>
<main id="main"><script defer src="assets/noise.js"></script><section class="noise-exhibit" aria-labelledby="noise-title">
 <div class="noise-intro">
   <div class="lab-tag">INTERACTIVE NOTES &nbsp; / &nbsp; DIFFUSION</div>
   <h1 id="noise-title">Where did the <em>clusters go?</em></h1>
   <p>Start with four groups of points. Add noise and watch the groups overlap. Can you still tell where a point started?</p>
   <a class="lab-read" href="https://thesomilsingh.substack.com/p/how-a-diffusion-model-learns-to-turn" target="_blank" rel="noopener">Read my diffusion note ↗</a>
   <a class="lab-browse" href="#library">All notes ↓</a>
 </div>
 <div class="noise-plot">
   <div class="noise-label"><span>3D &nbsp; / &nbsp; FOUR CLUSTERS</span><button type="button" id="lab-reset">Reset ↺</button></div>
   <canvas width="1260" height="994" role="img" aria-label="Four groups of points spreading out and mixing as the noise level increases"></canvas>
   <div class="noise-tools">
    <div class="lab-row"><label for="lab-noise">Noise variance</label><output for="lab-noise" id="lab-level">28%</output></div>
    <input type="range" id="lab-noise" min="0" max="100" step="1" value="28">
    <div class="lab-row"><div class="lab-pills" role="group" aria-label="Highlight one starting group"><button aria-pressed="true">All</button><button aria-pressed="false">A</button><button aria-pressed="false">B</button><button aria-pressed="false">C</button><button aria-pressed="false">D</button></div>
     <button id="lab-turn" aria-label="Rotate the point cloud">Turn ↻</button>
    </div>
    <p class="lab-caption" aria-live="polite">Colour marks the starting group. Drag the cloud to rotate.</p>
   </div>
 </div>
 <details class="lab-method"><summary>What am I looking at?</summary>
   <p>This is an illustration of forward diffusion. I start with four synthetic clusters in 3D and mix each point with a fixed sample of Gaussian noise.</p>
   <p><code>x(s) = √(1 − s) x₀ + √s ε</code></p>
   <p>The slider sets s, the fraction of unit noise variance. At 100%, only noise remains. The colours remember the original groups so you can track them. Moving the slider back replays the same samples. A trained model would have to estimate what to remove.</p>
   <a href="https://thesomilsingh.substack.com/p/why-predicting-noise-gives-a-diffusion" target="_blank" rel="noopener">How does a model learn the reverse step? ↗</a>
 </details>
</section>
<section class="hero journal-intro" aria-labelledby="hero-title"><div class="hero-inner"><div class="label">A public learning journal · Somil Singh</div>
<h2 class="journal-title" id="hero-title">Learn it. Build it. <em>Explain it.</em></h2>
<p>Sharing what I learn from the ground up, with diagrams and code to help you build projects and get interview ready alongside me.</p>
<div class="actions"><a class="button primary" href="#library">Read the model notes ↗</a><a class="button" href="#news">Explore world AI ↓</a></div>
<nav class="hero-channels" aria-label="Follow Inside AI">
  <a href="{esc(links['medium'])}">Medium <span aria-hidden="true">↗</span></a>
  <a href="{esc(links['substack'])}">Substack <span aria-hidden="true">↗</span></a>
  <a href="{esc(links['source'])}">GitHub <span aria-hidden="true">↗</span></a>
  <a href="{esc(links['newsletter'])}">LinkedIn newsletter <span aria-hidden="true">↗</span></a>
  <a href="{esc(links['company'])}">Inside AI company page <span aria-hidden="true">↗</span></a>
  <a href="{esc(links['x'])}">X <span aria-hidden="true">↗</span></a>
</nav></div></section>
<div class="topic-ribbon" aria-label="Topics"><b>AI</b><span>Machine learning</span><span>Deep learning</span><span>Computer vision</span><span>Robotics</span></div>
<section class="section library" id="library" aria-labelledby="library-title"><div class="wrap"><div class="section-head"><div><span class="label">01 / The model library</span><h2 class="display" id="library-title">One model. Two ways in.</h2></div><p class="section-note">Start with the overview and code. Then let’s connect the dots with the maths behind them.</p></div>
<study-carts id="world-demo" poster="assets/carts.webp" style="display:block;margin:0 0 36px;scroll-margin-top:100px"></study-carts>
<script src="assets/carts.js" defer></script>
<div class="tools"><div class="filters" role="group" aria-label="Filter model notes"><button data-filter="All" aria-pressed="true">All notes</button><button data-filter="Overview" aria-pressed="false">Overview</button><button data-filter="Foundations" aria-pressed="false">Foundations</button></div>
<label class="search" for="article-search">Search <input id="article-search" type="search" placeholder="Try KL divergence" autocomplete="off"></label></div>
<p id="result-count" class="label" aria-live="polite">{len(cards)} notes</p><div class="cards">{''.join(cards)}</div><p id="no-results" class="empty" hidden>No notes match that search. Try VAE or clear the filter.</p>
<div class="path"><span class="label">Inside AI series</span><p>Starting with generative AI. I’ve added my first two notes on physics based LLMs alongside the deep learning series.</p></div></div></section>
<section class="section news" id="news" aria-labelledby="news-title"><div class="wrap"><div class="section-head"><div><span class="label">02 / World AI</span><h2 class="display" id="news-title">Research moves fast.<br>Let’s make sense of it.</h2></div><p class="section-note">What’s happening in AI and why it matters. Lemme connect the dots, with the original research and announcements linked.</p></div>{news_html}</div></section>
<section class="wrap editorial-channels" aria-label="Selected work on LinkedIn and X">{''.join(channel_cards)}</section>
<section class="section about" id="about" aria-labelledby="about-title"><div class="wrap"><span class="label">03 / Why Inside AI exists</span><div class="about-grid"><h2 class="display" id="about-title">Learning in public.<br>Bringing you all along.</h2><div class="about-copy"><p>I’m an AI engineer @ Oracle and I’m actively upskilling in the fields I’m passionate about. Inside AI is where I share what I learn, from foundational models to new research.</p><p><strong>From my notes to your next project.</strong> Expect model explainers, diagrams and code for projects and interview prep. Questions are welcome. If something clicks, share it with a friend ❤️</p></div></div>
<div class="principles"><div><span class="label">Understand</span><p>Build intuition before diving into the maths.</p></div><div><span class="label">Try</span><p>Connect the ideas to runnable code and actual output.</p></div><div><span class="label">Check</span><p>Read the sources and separate reported claims from verified results.</p></div></div>
<img class="banner" src="assets/linkedin-banner.png" alt="Inside AI. Learn it. Build it. Explain it. AI, ML, DL, computer vision and robotics. Daily notes, diagrams and code." loading="lazy" width="2171" height="724"></div></section>
<section class="section services" id="services" aria-labelledby="services-title"><div class="wrap"><span class="label">04 / Work with Inside AI</span><div class="section-head"><div><h2 class="display" id="services-title">Built something useful?<br>Let’s explain it clearly.</h2></div><p class="section-note">Content and marketing support for AI and tech brands. Project scope and pricing are agreed individually.</p></div>
<div class="principles"><div><span class="label">Strategy</span><p>Brand positioning, audience research, content strategy and editorial planning.</p></div><div><span class="label">Content</span><p>X and LinkedIn launch copy, technical explainers, product stories and article repurposing.</p></div><div><span class="label">Review</span><p>Analytics reviews and content improvements, with clear metric definitions and honest result reporting.</p></div></div>
<div class="newsletter-card"><p>For a content project or brand collaboration, share your product, audience, goal and timeline. We can discuss a suitable scope before quoting. Sponsored work will be clearly disclosed.</p><a class="button primary" href="https://www.linkedin.com/services/page/94058134774a3686b1/">Explore company services ↗</a><a class="button" href="https://www.linkedin.com/company/inside-ai-by-somil/">Message Inside AI ↗</a><a class="button" href="{links['email']}">Email a project brief ↗</a></div></div></section>
<section class="channels" id="channels" aria-labelledby="channels-title"><div class="wrap"><span class="label">05 / Keep in touch</span><h2 id="channels-title">Quick map to my different personas.</h2><p class="muted">Each platform gets a different side of me. AI, tech, code and a little fun along the way ❤️</p>
<div class="channel-grid"><a class="channel-link" href="{links['medium']}"><span>Medium ↗</span><small>Follow the intuition, maths, diagrams and code all the way through</small></a><a class="channel-link" href="{links['substack']}"><span>Substack ↗</span><small>The full AI walkthroughs, straight to your inbox</small></a><a class="channel-link" href="{links['x']}"><span>X ↗</span><small>What’s happening in AI, why it matters and my unhinged take on it</small></a><a class="channel-link" href="{links['newsletter']}"><span>LinkedIn newsletter ↗</span><small>AI foundations and the person behind the work</small><small>{newsletter_audience['subscribers']:,} subscribers as of {esc(newsletter_audience['observed_date'])}</small></a></div>
<p class="muted"><a href="{creator_url}">YoursTrulyHQ creator portfolio ↗</a><br>{esc(creator_summary)} <a href="{creator_url}metrics.json">Dated metrics ↗</a></p>
<div class="newsletter-card"><p>Got an AI project or a brand collab in mind? Come say hey. Tell me what you’re building and what you need help with.</p><a class="button" href="{links['email']}">Business enquiries / collab ↗</a></div></div></section></main>'''
page += footer() + '<script src="script.js" defer></script></body></html>'
(out / 'index.html').write_text(page, encoding='utf-8')
(out / 'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: ' + data['proposed_site_url'] + 'sitemap.xml\n', encoding='utf-8')
urls = [data['proposed_site_url']] + article_urls + [data['proposed_site_url'] + 'news-' + x['id'] + '.html' for x in visible]
(out / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join('<url><loc>'+esc(url)+'</loc></url>' for url in urls) + '</urlset>', encoding='utf-8')
print(json.dumps({'mode': 'preview' if args.preview else 'production', 'output': str(out), 'published_articles': len(cards), 'news_editions': len(visible), 'pending_news_included': args.preview}, indent=2))
