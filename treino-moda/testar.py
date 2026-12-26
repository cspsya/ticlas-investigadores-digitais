"""Executar na pasta treino-moda com Playwright e Chromium."""
import json
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd()
url = 'http://localhost/index.html'
out = Path('/tmp/moda')
out.mkdir(exist_ok=True)
math = json.loads((root/'atividades/mat-01.json').read_text())
bars = [12,20,16,8]
expected = [[bars[2]],['Lado','Vértice','Interior'],['Verdadeiro','Falso'],
            [str(i+2)+'.ª' for i in sorted(range(4),key=bars.__getitem__)],
            ['Somou em vez de formar cinco grupos de seis.'],
            [f'Não. O dobro de {bars[0]} é {2*bars[0]} e na terça-feira pintaram {bars[1]}.'],
            [6*8,4*9],[8//2,8//4],[8*4*3],[(5*6-12)//3],
            [str(2*(8+4)-1.5).replace('.',',')],[sum(bars)*2-35]]
assert [q['resposta'] for q in math['itens']]==[list(map(str,v)) for v in expected]
errors=[]
def page(w,h):
    p=b.new_page(viewport=dict(width=w,height=h),has_touch=True,offline=True)
    p.route('http://localhost/**',lambda route: route.fulfill(path=root/('professora/index.html' if 'professora/' in route.request.url else 'index.html')))
    p.set_default_timeout(3000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
    p.on('request',lambda r: errors.append(r.url) if r.url.startswith('http') and not r.url.startswith('http://localhost/') else None)
    return p

def click(s):
    p.get_by_role('button',name=s,exact=True).first.click()

def shot(name):
    if w==1366 and act=='pt-01' and pair:
        p.screenshot(path=out/(name+'.png'),full_page=True)

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    for w,h in [(1366,768),(1024,640),(1920,1080)]:
      for act in ['pt-01','mat-01']:
       for pair in [False,True]:
        p=page(w,h)
        p.goto(url+'?atividade='+act)
        if pair: click('A dois')
        shot('entrada')
        for i,x in enumerate(p.locator('input').all()): x.fill(str(i+7))
        click('Começar →')
        click('Ir para a atividade →')
        for i,q in enumerate(p.evaluate('items')):
            assert p.evaluate("""[document.documentElement,...document.querySelectorAll('aside,section')].every(e=>e.scrollWidth<=e.clientWidth+1)"""),(w,i,act)
            assert p.evaluate("""q=>{let r=q.resposta;
            if(written(q))return score(q,r)===null&&!filled(q,[])&&filled(q,r);
            return score(q,[])===0&&score(q,['???'])===0&&score(q,r)===1&&
            (parts(q)<2||score(q,[r[0]])>0&&score(q,[r[0]])<1)}""",q),q
            if pair: assert 'Responde o aluno '+str(7+i%2) in p.locator('section').inner_text()
            t=q['tipo']
            for j,x in enumerate(q['resposta']):
                if t=='curta' and j: break
                if t in ['ordenar','legenda','pares']:
                    a=p.get_by_role('button',name=x,exact=True)
                    dest=p.locator('[data-slot]').nth(j)
                    if w==1920: a.drag_to(dest)
                    elif pair: a.tap();dest.tap()
                    else: a.press('Enter');dest.press('Enter')
                elif t in ['vf','assinalar','unica','varias']:
                    p.get_by_role('button',name=x,exact=True).nth(j if t=='vf' else 0).click()
                elif q.get('opcoes'): p.locator('select').nth(j).select_option(label=x)
                else: p.locator('[data-field]').nth(j).fill(x)
            assert p.evaluate('written(items[index])||score(items[index],state.respostas[items[index].id])===1'),(w,act,i,p.evaluate('state.respostas'))
            if i==0: shot('item')
            if i==3:
                click('Marcar para rever')
                p.reload();click('Continuar')
                assert p.evaluate('index===3&&filled(items[3],state.respostas[items[3].id])')
            p.locator('.primary').click()
        shot('revisao')
        click('Terminar');click('Ok')
        assert p.locator('article').count()==12
        shot('correcao')
        with p.expect_download() as dl: click('Guardar resultado')
        dl.value.save_as(out/f'{act}{pair}.json')
        p.close()
        print(w,act,pair,flush=True)
    p=page(1366,768)
    p.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error()}})")
    p.goto(url+'?atividade=mat-01&minutos=0.001&modo=treino')
    p.locator('input').fill('2');click('Começar →');click('Experimentar')
    for i in range(9):
        click('Verificar');p.locator('.primary').click()
    p.wait_for_timeout(650)
    assert 'acabou' in p.locator('#clock').inner_text()
    p.locator('[data-field]').fill('16');click('Verificar')
    assert 'Certo' in p.locator('#feedback').inner_text()
    assert p.evaluate("normalize('1 022.50 M',{numero:true,unidade:'m'})==='1022.5'")
    p.goto('http://localhost/professora/index.html')
    click('Gerar ligação')
    p.locator('[type=file]').set_input_files(list(out.glob('mat*.json')))
    with p.expect_download() as dl: click('Exportar CSV')
    assert dl.value.path().read_bytes().startswith(b'\xef\xbb\xbfItem;')
    click('Correção no painel');click('Mostrar resposta')
    assert not errors,errors
