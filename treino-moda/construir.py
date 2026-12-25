import base64
import json
from pathlib import Path

root = Path(__file__).resolve().parent
types = 'unica varias vf espacos ordenar pares legenda tabela assinalar curta longa justificar'.split()


def require(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for k, v in pairs:
        require(k not in result, f'Chave repetida: {k}')
        result[k] = v
    return result


def fields(obj, names):
    for k in names.split():
        require(str(obj.get(k) or '').strip(), f'Falta o campo {k}')


def validate(a):
    fields(a, 'id titulo disciplina ano minutos modo suportes itens objetivos sugestoes data')
    require(a['modo'] in ['prova', 'treino'] and a['minutos'] > 0, 'Modo ou duração inválidos')
    ids = set()
    for q in a['itens']:
        fields(q, 'id tipo dimensao nivel suporte enunciado resposta pontos explicacao')
        i, t, r = q['id'], q['tipo'], q['resposta']
        require(i not in ids, f'Item repetido: {i}')
        ids.add(i)
        require(t in types and 0 < q['pontos'] <= 2, f'{i}: tipo ou pontos inválidos')
        require(q['dimensao'] in a['sugestoes'], f'{i}: falta sugestão')
        require(a['suportes'].get(q['suporte']), f'{i}: suporte desconhecido')
        require(isinstance(r, list) and all(isinstance(x,str) and x.strip() for x in r), f'{i}: resposta em falta')
        opts = ['Verdadeiro','Falso'] if t == 'vf' else q.get('opcoes')
        if opts is not None or t in 'unica varias ordenar pares legenda assinalar'.split():
            require(isinstance(opts,list) and set(r)<=set(opts), f'{i}: solução ausente das opções')
            if t not in ('vf','espacos'):
                require(len(set(r))==len(r), f'{i}: solução repetida')
        if t in ['vf','espacos','pares','legenda','tabela']:
            require(len(q.get('campos',[]))==len(r), f'{i}: falta uma resposta ou um campo')
        if t in ['unica','longa','justificar']:
            require(len(r)==1, f'{i}: indica uma resposta')
        if t in ['longa','justificar']:
            fields(q,'lista criterios')
        if t=='tabela':
            fields(q,'cabecalho')


def src(name):
    return (root/'src'/name).read_text(encoding='utf8')


if __name__ == '__main__':
    data = []
    for path in sorted((root/'atividades').glob('*.json')):
        try:
            a = json.loads(path.read_text(encoding='utf8'), object_pairs_hook=unique)
            validate(a)
            require(a['id'] not in [x['id'] for x in data], 'Identificador de atividade repetido')
            data.append(a)
        except (ValueError,TypeError,AttributeError) as error:
            raise SystemExit(f'{path.name}: atividade inválida. {error}')
    require(data, 'Faltam atividades')
    image = base64.b64encode((root.parent/'assets/ticlas-ola.webp').read_bytes()).decode()
    for target, engine in [('index.html','student.js'),('professora/index.html','teacher.js')]:
        html = src('base.html').replace('STYLE',src('style.css')).replace('COMMON',src('common.js')).replace('ENGINE',src(engine))
        html = html.replace('IMAGE','data:image/webp;base64,'+image).replace('DATA',json.dumps(data,ensure_ascii=False).replace('</','<\\/'))
        require(len(html.encode())<=1500000,'Página demasiado grande')
        (root/target).write_text(html,encoding='utf8')
