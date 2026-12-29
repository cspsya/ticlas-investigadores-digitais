# Investigadores Digitais — com o Ticl@s

Portal HTML estático para GitHub Pages. Os alunos escolhem o ano nas placas do Ticl@s e veem as missões da semana; os professores têm um catálogo de atividades por semana e uma Biblioteca, com filtros por ano, disciplina e pesquisa (`professores/`), e os encarregados de educação têm uma página breve de orientação (`familias/`).

## Publicar no GitHub Free

1. Criar repositório **público** `ticlas-investigadores-digitais` na conta `cspsya`. **Não tornar público o repositório de trabalho existente.**
2. Carregar **todo o conteúdo desta pasta** para a raiz do novo repositório (não colocar uma pasta adicional à volta de `index.html`).
3. Ir a **Settings → Pages → Build and deployment → Source: «GitHub Actions»**.
4. A publicação passa a ser feita pelo fluxo `.github/workflows/verificar-e-publicar.yml`, que só publica se os jogos estiverem corretos.
5. Quando o Pages terminar a publicação, testar `https://cspsya.github.io/ticlas-investigadores-digitais/`.

Este URL é uma previsão até a publicação estar concluída.

## Jogo-base V3 (novos jogos)

**Forma mais simples:** pôr o ficheiro `.json` da aula na pasta [`aulas/`](aulas/LEIA-ME.md) — o GitHub gera, verifica, regista e publica o jogo sozinho.

Os jogos novos partem de `base/modelo-jogo.html`: copia-se o ficheiro e muda-se **apenas** o bloco AULA (JSON) com o conteúdo da aula. O formato, os 7 tipos de atividade e a instrução para a tarefa agendada no ChatGPT estão em [`base/LEIA-ME.md`](base/LEIA-ME.md). Opcionalmente, `python3 base/construir.py aula.json --publicar` valida o conteúdo, gera o jogo em `jogos/AAAA-MM-DD/` e regista-o em `jogos.json`.

**Publicação verificada:** o GitHub verifica todos os jogos e o `jogos.json` antes de publicar e só publica se estiver tudo certo; ao publicar, embute em cada jogo as imagens dos emojis, para não aparecerem retângulos nos computadores da escola. Requer, uma vez, **Settings → Pages → Source: «GitHub Actions»** (em vez de «Deploy from a branch»).

## Adicionar jogos posteriormente

- Colocar o HTML completo em `jogos/AAAA-MM-DD/`.
- Acrescentar um registo ao array em `jogos.json`, com `url` relativo à raiz do site.
- Fazer commit das alterações no repositório público. O GitHub Pages atualiza a publicação.
- Arquivar o mesmo HTML no Drive, de acordo com a organização por semana e turma.

### Campos de cada missão em `jogos.json`

| Campo | Obrigatório | Exemplo | Uso na página |
|---|---|---|---|
| `turma` | sim | `"2A"` | Autocolante «2.º A» no cartão |
| `ano` | sim | `2` | Placa do ano e cor do autocolante. `0` = pré-escolar |
| `titulo`, `descricao`, `disciplina` | sim | | Texto do cartão; `disciplina` gera os filtros dos professores |
| `data` | sim | `"2026-10-21"` | Agrupa por semana (a página mostra aos alunos só a semana mais recente) |
| `semana` | sim | `"19–23 out. 2026"` | Texto da semana |
| `url` | sim | `"jogos/2026-10-19/2A_….html"` | Botão «Começar» |
| `duracao` | não | `"até 60 min"` | Informação no cartão |
| `estado` | não | `"em validação"` | Conta como «versão de teste» na nota da zona dos professores |
| `resumo` | não | `"Abre o cadeado e liberta o Ticl@s!"` | Texto do cartão para os alunos. Sem ele, o cartão mostra a `descricao`, que fica sempre visível na tabela dos professores |
| `focoTic` | não | `"Segurança digital"` ou `["Rato: arrastar","Teclado"]` | Etiqueta da competência TIC na tabela dos professores e filtro «Competência TIC» |
| `tipo` | não | `"Quiz"` | Por omissão: «Jogo interativo» |
| `ilustracao` | não | `{"tipo":"letras","letras":["nh","lh"]}` | Desenho do cartão. Tipos: `letras`, `numeros` (com `"conta":["7","+","3"]`), `mistura` (letras e conta), `natureza`, `digital`. Sem este campo, o desenho é escolhido a partir da disciplina e do título. |

Para abrir diretamente um ano no painel: `https://cspsya.github.io/ticlas-investigadores-digitais/#ano-2`.

## Biblioteca do Ticl@s

As duas vistas leem `apresentacoes.json`. Cada registo tem `id` único, `titulo`, `ano` (0 a 4), `data` e `url` relativo à raiz. Use um registo por ano. Os professores veem uma só linha por ficheiro, com os jogos de todos os anos.

| Campo | Como preencher |
|---|---|
| `genero` | `"historia"` ou `"apresentacao"` |
| `precisaDeSom` | `true` se o som for necessário para compreender o recurso, `false` se bastarem o texto e as imagens |
| `jogosRelacionados` | Lista ordenada de identificadores de `jogos.json` ou `[]`. Os alunos veem «Jogar» para o primeiro jogo publicado. Os professores encontram todos os publicados em «Detalhes». |
| `soProfessores` | `true` para excluir o recurso da vista dos alunos, `false` nos restantes casos. O ficheiro continua acessível pelo endereço direto. |
| `plano` | Opcional. Identificador do plano de aula em `professores/planos/index.html` (por exemplo, `"funchal"` para o bloco `id="p-funchal"`). Os professores veem a ligação «Plano de aula» em «Detalhes». |

A Biblioteca mostra os recursos publicados por género, dos mais recentes aos mais antigos. Os alunos também veem os recursos da semana selecionada nas atividades. Para ocultar ambos os espaços aos alunos, defina `mostrarApresentacoes` como `false` em `portal-config.json`.

## Inclusão e Aprendizagem

A secção `#inclusao` do portal liga a recursos de apoio que não são missões semanais. A ferramenta «Olá! Português Língua Não Materna» está em `inclusao/ola-plnm.html`: para a atualizar, substituir esse ficheiro mantendo o nome.

## Ticl@s Universe (em evolução)

O jogo 3D «A Ponte de Maré» está em `universe/index.html`, o «Correio do Farol» (também incluído no jogo) em `universe/correio/` e a página para professores em `universe/professores/`. No portal, o botão aparece nas atividades permanentes do 1.º ao 4.º ano (constante `UNIVERSE` em `index.html`).

As missões Ordem alfabética, Primeiros socorros, Guardiões do computador e O Dia de Reis são lidas da pasta `jogos/`: se um destes ficheiros mudar de nome ou de pasta, a missão deixa de abrir no mundo.

Para o atualizar, substituir `universe/index.html` mantendo o nome e a pasta: as aventuras dos alunos ficam guardadas no navegador, associadas a este endereço. A publicação copia a pasta `universe/` tal como está, sem embutir imagens de emojis, porque o jogo traz os seus próprios desenhos.

## Segurança e publicação

Não publicar nomes de alunos, credenciais ou dados pessoais. Rever o jogo quanto a erros pedagógicos, acessibilidade e funcionamento antes de o publicar. Os jogos incluídos são protótipos de trabalho e ainda precisam de validação prática no Surface.

## Limitação da automatização

O portal está pronto para alojamento estático, mas a ligação de **escrita** do ChatGPT ao GitHub e a publicação automática de jogos a partir de uma tarefa agendada ainda precisam de ser validadas. A geração do ficheiro não constitui publicação automática.

## Visitas e jogos mais abertos

As estatísticas estão em **[ticlas.goatcounter.com](https://ticlas.goatcounter.com/)**, com acesso pela conta do GoatCounter. A ligação **Estatísticas (acesso reservado)** aparece apenas no rodapé da página **[Para professores](https://cspsya.github.io/ticlas-investigadores-digitais/professores/)**. A recolha de visitas é invisível no portal e nos jogos; não aparece nenhum contador aos alunos.

1. Escolher o período no painel do GoatCounter.
2. Consultar a página `/ticlas-investigadores-digitais/` para contar as visitas à entrada do portal. O total de todas as páginas também inclui jogos, apresentações e outros recursos.
3. Filtrar a lista de páginas por `/jogos/` para comparar os jogos mais abertos. As páginas do Universe aparecem em `/universe/`.

O contador é acrescentado automaticamente por `python3 base/construir.py --preparar-site _site`, incluindo aos jogos futuros e aos jogos abertos dentro do Universe. Não é necessário editar os HTML dos jogos. A administração, os modelos de desenvolvimento e os rascunhos não recebem contador; as consultas locais e de pré-visualização não enviam visitas. A publicação tem de continuar a usar o fluxo GitHub Actions indicado acima.

A integração utiliza o script oficial do GoatCounter e o endereço público de recolha `https://ticlas.goatcounter.com/count`; não requer palavras-passe nem chaves de API no repositório. As páginas `/index.html` são agrupadas com o respetivo diretório e a origem da visita não é enviada pelo contador.

A contagem começa após a primeira publicação com o contador: não recupera visitas anteriores nem mede automaticamente partidas iniciadas ou concluídas. Os bloqueadores de estatísticas podem impedir a contagem; vários alunos no mesmo navegador não correspondem necessariamente a visitantes distintos.

## Música de fundo

Os jogos com data a partir de janeiro de 2027 têm música de fundo suave. É acrescentada automaticamente ao publicar (`base/construir.py --preparar-site`), incluindo aos jogos futuros; os HTML em `jogos/` não mudam.

- Começa no primeiro toque ou clique, porque os navegadores não deixam tocar antes. O botão da nota musical, no cimo, liga e desliga, e a escolha fica guardada nesse computador.
- No modo quadro interativo e no modo calmo começa desligada. Baixa quando há narração e para quando se muda de separador.
- As seis melodias são originais e tocadas pelo navegador (`base/src/musica.js`): não há ficheiros de som nem direitos de terceiros.
- O «Mundo de Blocos», anterior a janeiro, também tem música. Para juntar outros jogos antigos, acrescente parte do nome do ficheiro a `MUSICA_TAMBEM`; para mudar a data de início, altere `MUSICA_DESDE`. Ambos estão em `base/construir.py`.

## Consulta local

O `index.html` carrega `jogos.json` via `fetch`; por segurança, alguns navegadores bloqueiam esse pedido ao abrir `file://`. Testa com um servidor local (`python -m http.server 8000`) ou publica no GitHub Pages. Os jogos individuais HTML podem abrir diretamente em modo offline.
