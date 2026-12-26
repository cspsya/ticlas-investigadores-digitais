# Treino ModA • 4.º ano

Abra index.html e escolha a disciplina. No site, pode usar treino-moda/?atividade=pt-01 ou treino-moda/?atividade=mat-01. A duração começa depois do treino dos comandos. Em trabalho a dois, alternem também o teclado. Antes de encerrar a sessão de convidado, guardem o resultado. Num computador partilhado, escolha «Começar de novo» para outro aluno.

Em professora/index.html selecione a atividade e gere a ligação com modo, minutos, extra e grande. Para partilhar pela rede, gere-a a partir do site. As soluções são públicas. Importe uma vez cada resultado da mesma atividade. Um ficheiro do par conta uma vez. Só as respostas fechadas entram no resumo automático de cada dimensão. «Já consigo» começa em 80 % dos pontos automáticos e «Estou quase» em 50 %. As restantes ficam em «Preciso de treinar». Cada parte correta vale uma fração igual do item.

## Criar uma atividade

1. Duplique atividades/pt-01.json e use um novo id curto, sem espaços, também no nome do ficheiro.
2. Preencha titulo, disciplina, ano, data (texto), minutos (inteiro positivo), modo (prova ou treino), objetivos, sugestoes (uma por dimensão), suportes e itens. O aviso inicial é opcional. Use apenas HTML e SVG locais de autoria de confiança nos suportes. Não inclua scripts nem endereços externos.
3. Cada item tem id único em texto, tipo, dimensao, nivel, suporte (chave de suportes), enunciado, resposta (lista de textos), pontos até 2 e explicacao. Use texto simples nas opções e respostas.
4. Na raiz execute `python3 treino-moda/construir.py`. Guarde os JSON, as fontes e ambos os HTML gerados. Para testar, na pasta treino-moda execute `python3 testar.py` com Playwright e Chromium instalados. Os testes usam as duas atividades iniciais e escrevem em /tmp/moda.

| tipo | Preenchimento |
|---|---|
| unica | opcoes e uma resposta |
| varias, assinalar | opcoes na ordem de apresentação e lista de escolhas certas |
| vf | campos com afirmações e uma resposta Verdadeiro ou Falso por linha |
| espacos | campos e uma resposta por espaço. Com opcoes aparece uma lista |
| ordenar | opcoes baralhadas e resposta na ordem certa |
| pares, legenda | campos com destinos e opcoes com peças distintas. Uma resposta por destino |
| tabela | cabecalho com duas colunas e campos com títulos de linha |
| curta | lista de alternativas aceites. semAcentos opcional |
| justificar, longa | um exemplo em resposta, lista de perguntas de revisão e criterios para avaliação manual |

Use numero igual a true e unidade opcional nas entradas numéricas. O motor aceita vírgula e ponto decimal. Não altere identificadores nem soluções durante uma sessão.

## Integração futura

O catálogo ainda não foi alterado. O validador em base/construir.py exige ficheiros físicos. Antes do registo, crie dois ficheiros locais de encaminhamento para index.html?atividade=pt-01 e index.html?atividade=mat-01 ou valide só a componente de caminho dos URL, usando treino-moda/index.html?atividade=… no catálogo.

Em jogos.json use ano 4, turma "4.º ano" (campo interno obrigatório), modalidade "curricular", publicacao "agendada", publicarHora "08:00" (Madeira), duracao "40 min" e os campos abaixo. O portal atual omite a turma na lista dos alunos. Recarregue o portal à hora de abertura.

| id | titulo | disciplina | descricao | data e publicarEm | semana |
|---|---|---|---|---|---|
| pt-01 | O moinho dos sons | Português | Ler, relacionar e escrever uma carta | 2027-01-05 | 4–8 jan. 2027 |
| mat-01 | O viveiro da ribeira | Matemática | Ler dados e resolver problemas | 2027-01-12 | 11–15 jan. 2027 |
