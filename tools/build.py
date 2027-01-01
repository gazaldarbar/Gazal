# Builds index.html, en/index.html, assets/ from src/. Run by GitHub Actions.
import re,os,json,subprocess,datetime
from bs4 import BeautifulSoup
S='https://gazaldarbar.com/'
t=open('src/translations.js',encoding='utf-8').read()
tr=json.loads(subprocess.check_output(['node','-e',t+';process.stdout.write(JSON.stringify(translations))']))
page=open('src/page.html',encoding='utf-8').read()
for lang,path in (('ml',''),('en','en/')):
    d=BeautifulSoup(page,'html.parser')
    for e in d.select('[data-i18n]'):
        v=tr[lang].get(e['data-i18n'])
        if v: e.string=v
    d.html['lang']=lang
    if lang=='ml': d.body['class']='lang-ml'
    d.find('link',rel='canonical')['href']=S+path
    d.find('meta',property='og:url')['content']=S+path
    for l,p in (('ml',''),('en','en/'),('x-default','')):
        d.head.append(d.new_tag('link',rel='alternate',hreflang=l,href=S+p))
    if lang=='en':
        d.html['data-root']='../'
        a=d.find(id='langToggle');a['href']='../';a.string='മലയാളം'
        for e in d.find_all(True):
            if e.get('srcset'): e['srcset']=e['srcset'].replace('images/','../images/')
            for k in ('src','href'):
                if str(e.get(k,'')).startswith(('images/','assets/','manifest')): e[k]='../'+e[k]
    v=str(int(datetime.datetime.now().timestamp()))
    for e in d.find_all(['link','script']):
        for k in ('href','src'):
            if str(e.get(k,'')).endswith(('assets/app.css','assets/app.js')): e[k]+='?v='+v
    gd=open('src/js/gallery-data.js',encoding='utf-8').read()
    g=json.loads(subprocess.check_output(['node','-e',gd+';process.stdout.write(JSON.stringify(galleryData))']))
    ld={'@context':'https://schema.org','@type':'ImageGallery','name':'Gazal Darbar Music and Dance Academy gallery','url':S+path,
        'image':[{'@type':'ImageObject','contentUrl':S+m['src'],'thumbnailUrl':S+'images/thumbs/'+os.path.splitext(os.path.basename(m['src']))[0]+'.webp','name':m.get('alt') or m.get('caption'),'description':m.get('alt') or m.get('caption'),'creditText':m.get('credit','Gazal Darbar'),**({} if m.get('credit') else {'creator':{'@type':'Organization','name':'Gazal Darbar Music and Dance Academy'},'copyrightNotice':'Gazal Darbar Music and Dance Academy'})} for c in g.values() for m in c['images'] if os.path.exists(m['src'])]}
    tag=d.new_tag('script',type='application/ld+json');tag.string=json.dumps(ld,ensure_ascii=False).replace('<','\\u003c');d.head.append(tag)
    os.makedirs(path or '.',exist_ok=True)
    open(path+'index.html','w',encoding='utf-8').write(str(d))
os.makedirs('assets',exist_ok=True)
js=['gallery-data','main','scroll','ui','interactive-piano','interactive-tabla','fx','harmonium','ux','features']
open('/tmp/app.js','w').write('\n;'.join(open(f'src/js/{n}.js',encoding='utf-8').read() for n in js))
open('/tmp/app.css','w').write(open('src/css/fonts.css').read()+open('src/css/base.css').read()+open('src/css/design.css').read()+open('src/css/theme.css').read())
import shutil;shutil.copy('/tmp/app.css','src/.bundle.css')
subprocess.run('npx --no-install esbuild /tmp/app.js --minify --outfile=assets/app.js',shell=True,check=True)
subprocess.run('npx --no-install esbuild src/.bundle.css --bundle --minify --loader:.woff2=file --loader:.woff=file --external:../images/* --outfile=assets/app.css',shell=True,check=True)
os.remove('src/.bundle.css')
imgs=''.join(f'<image:image><image:loc>{S}{i}</image:loc></image:image>' for i in re.findall(r'images/gallery/[\w\-/]+\.(?:webp|jpg)',open('src/js/gallery-data.js').read()) if os.path.exists(i))
day=datetime.date.today().isoformat()
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+f'<url><loc>{S}</loc><lastmod>{day}</lastmod>{imgs}</url><url><loc>{S}en/</loc><lastmod>{day}</lastmod></url></urlset>')

# put the styles inside each page: no render-blocking request, shorter font chain
css=open('assets/app.css',encoding='utf-8').read()
for path,up in (('index.html',''),('en/index.html','../')):
    c=re.sub(r'url\((["\']?)(?!data:|#|https?:|\.\./)(?:\./)?([^)"\']+)\1\)',lambda m:'url("'+up+'assets/'+m[2]+'")',css)
    c=c.replace('../images/',up+'images/')
    h=open(path,encoding='utf-8').read()
    h,n=re.subn(r'<link[^>]*assets/app\.css[^>]*>',lambda m:'<style>'+c.replace('</','<\\/')+'</style>',h,count=1)
    assert n==1,'stylesheet link not found'
    open(path,'w',encoding='utf-8').write(h)
