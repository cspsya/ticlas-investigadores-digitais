'use strict';
/* ==========================================================
   Investigadores Digitais · Jogo-base V3 · línguas da interface
   Só a interface muda de língua (botões, instruções, mensagens).
   O conteúdo da aula fica sempre em português.
   Traduções a confirmar por falantes nativos, sobretudo hindi e nepalês.
   ========================================================== */
const LINGUAS = { pt: 'Português', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', uk: 'Українська', hi: 'हिन्दी', ne: 'नेपाली' };
const T = {
  pt: {
    criacao: "Criação", i_desenhar: "Escolhe como te sentes e faz o teu desenho.", des_emocao: "Como te sentes?", des_tela: "A tua tela", des_limpar: "Toca outra vez para apagar tudo.", des_feito: "Já acabei", des_pronto: "O teu desenho está pronto!", des_mudar: "Mudar a emoção",
    ola: 'Olá! Eu sou o Ticl@s.', ondeJogar: 'Onde vamos jogar?', quadro: '🖥️ Quadro interativo', quadroSub: 'Botões grandes, som e narração',
    computador: '💻 Computador', computadorSub: 'Cada aluno no seu, sem som', comoJogar: 'Como vamos jogar?',
    turma: '👥 Modo turma', turmaSub: 'Todos os desafios', apoio: '🤝 Modo apoio', apoioSub: 'Menos opções e mais pistas',
    numero: 'N.º do aluno (opcional):', comecar: '▶ Começar', continuarOnde: '↺ Continuar onde parei', lingua: 'Língua',
    ronda: 'Ronda {a} de {b}', rondaBonus: 'Bónus {a} de {b}', aquecimento: 'Aquecimento', desafios: 'Desafios', escrita: 'Escrita', bonus: 'Bónus',
    anterior: '◀ Anterior', inicio: '🏠 Início', proximo: 'Próximo ▶', terminar: 'Terminar ▶', continuar: 'Continuar ▶', confirmar: 'Confirmar',
    pista: '💡 Pedir pista', ouvir: 'Ouvir', ouvirOutra: '🔊 Ouvir', devagar: '🐢 Mais devagar',
    rondaConcluida: 'Ronda concluída!', estrelasRonda: 'Conquistaste {a} de {b} estrelas nesta ronda.', repetirRonda: '🔁 Repetir ronda',
    proximaRonda: 'Próxima ronda ▶', verResultado: 'Ver resultado ▶', missao: 'Missão cumprida!', bonusFeitos: 'Desafios bónus concluídos!',
    estrelasTotal: 'Conquistaste {a} de {b} estrelas.', tuasFrases: 'As tuas frases:', certificado: '🏅 Certificado', desafiosBonus: '⭐ Desafios bónus', outraVez: '🔁 Jogar outra vez',
    i_escolher: 'Escolhe a resposta certa.', i_verdadeiro_falso: 'Lê com atenção: é verdadeiro ou falso?', i_completar: 'Completa a frase com a palavra que falta.',
    i_escrever: 'Escreve a resposta e carrega em «Confirmar».', i_frase: 'Escreve uma frase completa e carrega em «Confirmar».',
    i_pares: 'Toca num elemento da esquerda e depois no seu par da direita.', i_memoria: 'Vira duas cartas de cada vez e encontra os pares.',
    i_classificar: 'Toca numa palavra e depois na caixa certa.', i_ordenar: 'Toca nas peças pela ordem certa.', i_ditado: 'Ouve a palavra e escreve-a.',
    i_puzzle: "Toca em duas peças para as trocar (ou arrasta-as) e completa o desenho.", i_pontos: "Liga os pontos pela ordem dos números: 1, 2, 3…", i_apanhar: "Mexe o rato (ou usa as setas ← →) para levar o cesto. Apanha só as certas!", i_percurso: "Leva o Ticl@s com as setas do teclado. Apanha as certas e chega à castanha 🌰!", puzzle_pergunta: "Com que letra começa?", pontos_segue: "Procura o número {n}.", pontos_descobre: "Descobriste a letra {l}!", apanhar_errada: "Ups! Essa não era para apanhar.", percurso_errada: "Essa não! Procura outro caminho.", percurso_bloqueado: "Por aí não dá para passar.", percurso_falta: "Ainda faltam {n} na mochila!", percurso_saida: "Já tens tudo! Agora vai até à castanha 🌰",
    i_copiar: "Olha para a palavra escrita à mão e escreve-a com o teclado. A tecla que brilha é a próxima!", copiarModelo: "Escrita à mão", copiarTeclas: "Teclas do teclado", copiarAqui: "Escreve aqui…", copiarProcura: "Ups! Procura a tecla {l} — está a brilhar no teclado.", copiarShift: "Letra grande! Carrega em ⇧ e, ao mesmo tempo, na tecla {l}.", copiarMorta: "Primeiro carrega na tecla {s}, larga, e depois carrega na tecla {l}.", copiarEspaco: "Agora o espaço! Carrega na tecla comprida, em baixo.",
    certo: ['Muito bem!', 'Isso mesmo!', 'Excelente investigação!', 'Boa! Acertaste!', 'Fantástico!'],
    errado: ['Ainda não. Pensa outra vez.', 'Quase! Lê com atenção.', 'Tenta de novo, com calma.'],
    animo: ['Vamos investigar!', 'Pensa com calma.', 'Tu consegues!', 'Lê com atenção.'],
    primeira: 'À primeira! ⭐⭐⭐', conseguiste: 'Conseguiste!', pensaOutra: 'Hmm… pensa outra vez.', vamosVer: 'Vamos ver juntos.',
    respostaCerta: 'A resposta certa é «{r}».', ordemCerta: 'A ordem certa é: «{r}».', eVerdade: 'Esta afirmação é verdadeira.', eFalso: 'Esta afirmação é falsa.',
    verdadeiro: '✅ Verdadeiro', falso: '❌ Falso', quaseAcentos: 'Quase! Verifica os acentos.', quaseMaiuscula: 'Quase! Este nome começa com letra maiúscula.',
    pecasVerdes: 'Ainda não. As peças verdes estão no sítio certo.', falta: 'Falta: {r}.',
    cPalavra: 'Usa a palavra «{p}»', cMin: 'Pelo menos {n} palavras', cMaiuscula: 'Começa com maiúscula', cPonto: 'Termina com . ! ou ?',
    fraseCompleta: 'Frase completa!', ligaCom: '«{a}» liga com «{b}».', paresLigados: 'Todos os pares ligados!', umPar: 'Encontraste um par!',
    todosPares: 'Encontraste todos os pares!', naoPar: 'Não é par. Memoriza e tenta outra vez.', arrumado: 'Tudo arrumado!',
    tocaPrimeiro: 'Primeiro toca numa palavra.', vaiPara: '«{a}» vai para a caixa «{b}».', parte: 'parte {a} de {b}',
    escreveAqui: 'Escreve aqui', escreveFrase: 'Escreve aqui a tua frase…', montagemVazia: 'Toca nas peças pela ordem certa',
    semVoz: 'Este computador não tem voz em português. Pede ajuda ao professor.', letras: '{n} letras',
    missoes: "🗺️ Missões", escolheMissao: "Escolhe uma missão", sugestao: "Sugestão", feita: "Feita", bonusFechado: "Os desafios bónus abrem quando terminares as missões.", apanhar: "✈️ Apanhar!", i_buracos: "Toca no Ticl@s quando ele mostrar a resposta certa.", i_aviao: "Leva o avião até à resposta certa e carrega em «Apanhar!».", resultado: "🏆 Ver resultado", subir: "Subir", descer: "Descer"
  },
  en: {
    criacao: "Create", i_desenhar: "Choose how you feel and make your drawing.", des_emocao: "How do you feel?", des_tela: "Your canvas", des_limpar: "Tap again to erase everything.", des_feito: "I'm done", des_pronto: "Your drawing is ready!", des_mudar: "Change the emotion",
    ola: "Hi! I'm Ticl@s.", ondeJogar: 'Where are we playing?', quadro: '🖥️ Interactive board', quadroSub: 'Big buttons, sound and narration',
    computador: '💻 Computer', computadorSub: 'Each pupil on their own, no sound', comoJogar: 'How are we playing?',
    turma: '👥 Class mode', turmaSub: 'All the challenges', apoio: '🤝 Support mode', apoioSub: 'Fewer options and more hints',
    numero: 'Pupil number (optional):', comecar: '▶ Start', continuarOnde: '↺ Continue where I stopped', lingua: 'Language',
    ronda: 'Round {a} of {b}', rondaBonus: 'Bonus {a} of {b}', aquecimento: 'Warm-up', desafios: 'Challenges', escrita: 'Writing', bonus: 'Bonus',
    anterior: '◀ Back', inicio: '🏠 Home', proximo: 'Next ▶', terminar: 'Finish ▶', continuar: 'Continue ▶', confirmar: 'Check',
    pista: '💡 Ask for a hint', ouvir: 'Listen', ouvirOutra: '🔊 Listen', devagar: '🐢 Slower',
    rondaConcluida: 'Round complete!', estrelasRonda: 'You earned {a} of {b} stars in this round.', repetirRonda: '🔁 Repeat round',
    proximaRonda: 'Next round ▶', verResultado: 'See result ▶', missao: 'Mission accomplished!', bonusFeitos: 'Bonus challenges complete!',
    estrelasTotal: 'You earned {a} of {b} stars.', tuasFrases: 'Your sentences:', certificado: '🏅 Certificate', desafiosBonus: '⭐ Bonus challenges', outraVez: '🔁 Play again',
    i_escolher: 'Choose the right answer.', i_verdadeiro_falso: 'Read carefully: true or false?', i_completar: 'Complete the sentence with the missing word.',
    i_escrever: 'Write the answer and press «Check».', i_frase: 'Write a complete sentence and press «Check».',
    i_pares: 'Tap an item on the left, then its match on the right.', i_memoria: 'Turn over two cards at a time and find the pairs.',
    i_classificar: 'Tap a word, then the right box.', i_ordenar: 'Tap the pieces in the right order.', i_ditado: 'Listen to the word and write it.',
    i_puzzle: "Tap two pieces to swap them (or drag them) and finish the picture.", i_pontos: "Join the dots in number order: 1, 2, 3…", i_apanhar: "Move the mouse (or use the ← → arrows) to move the basket. Catch only the right ones!", i_percurso: "Move Ticl@s with the arrow keys. Collect the right ones and reach the chestnut 🌰!", puzzle_pergunta: "Which letter does it start with?", pontos_segue: "Look for number {n}.", pontos_descobre: "You found the letter {l}!", apanhar_errada: "Oops! You should not catch that one.", percurso_errada: "Not that one! Find another way.", percurso_bloqueado: "You cannot go that way.", percurso_falta: "There are still {n} missing from the backpack!", percurso_saida: "You have them all! Now go to the chestnut 🌰",
    i_copiar: "Look at the handwritten word and type it on the keyboard. The glowing key is the next one!", copiarModelo: "Handwriting", copiarTeclas: "Keyboard keys", copiarAqui: "Type here…", copiarProcura: "Oops! Look for the {l} key — it is glowing on the keyboard.", copiarShift: "Capital letter! Hold ⇧ and press the {l} key.", copiarMorta: "First press the {s} key, let go, then press the {l} key.", copiarEspaco: "Now a space! Press the long key at the bottom.",
    certo: ['Well done!', "That's right!", 'Excellent!', 'Great! You got it!', 'Fantastic!'],
    errado: ['Not yet. Think again.', 'Almost! Read carefully.', 'Try again, take your time.'],
    animo: ["Let's investigate!", 'Take your time.', 'You can do it!', 'Read carefully.'],
    primeira: 'First try! ⭐⭐⭐', conseguiste: 'You did it!', pensaOutra: 'Hmm… think again.', vamosVer: "Let's look together.",
    respostaCerta: 'The right answer is «{r}».', ordemCerta: 'The right order is: «{r}».', eVerdade: 'This sentence is true.', eFalso: 'This sentence is false.',
    verdadeiro: '✅ True', falso: '❌ False', quaseAcentos: 'Almost! Check the accents.', quaseMaiuscula: 'Almost! This name starts with a capital letter.',
    pecasVerdes: 'Not yet. The green pieces are in the right place.', falta: 'Missing: {r}.',
    cPalavra: 'Use the word «{p}»', cMin: 'At least {n} words', cMaiuscula: 'Starts with a capital letter', cPonto: 'Ends with . ! or ?',
    fraseCompleta: 'Complete sentence!', ligaCom: '«{a}» matches «{b}».', paresLigados: 'All pairs matched!', umPar: 'You found a pair!',
    todosPares: 'You found all the pairs!', naoPar: 'Not a pair. Remember them and try again.', arrumado: 'All sorted!',
    tocaPrimeiro: 'First tap a word.', vaiPara: '«{a}» goes in the «{b}» box.', parte: 'part {a} of {b}',
    escreveAqui: 'Write here', escreveFrase: 'Write your sentence here…', montagemVazia: 'Tap the pieces in the right order',
    semVoz: 'This computer has no Portuguese voice. Ask your teacher for help.', letras: '{n} letters',
    missoes: "🗺️ Missions", escolheMissao: "Choose a mission", sugestao: "Suggested", feita: "Done", bonusFechado: "Bonus challenges unlock when you finish the missions.", apanhar: "✈️ Catch!", i_buracos: "Tap Ticl@s when he shows the right answer.", i_aviao: "Fly the plane to the right answer and press «Catch!».", resultado: "🏆 See result", subir: "Up", descer: "Down"
  },
  es: {
    criacao: "Creación", i_desenhar: "Elige cómo te sientes y haz tu dibujo.", des_emocao: "¿Cómo te sientes?", des_tela: "Tu lienzo", des_limpar: "Toca otra vez para borrar todo.", des_feito: "Ya he terminado", des_pronto: "¡Tu dibujo está listo!", des_mudar: "Cambiar la emoción",
    ola: '¡Hola! Soy Ticl@s.', ondeJogar: '¿Dónde vamos a jugar?', quadro: '🖥️ Pizarra interactiva', quadroSub: 'Botones grandes, sonido y narración',
    computador: '💻 Ordenador', computadorSub: 'Cada alumno en el suyo, sin sonido', comoJogar: '¿Cómo vamos a jugar?',
    turma: '👥 Modo clase', turmaSub: 'Todos los retos', apoio: '🤝 Modo apoyo', apoioSub: 'Menos opciones y más pistas',
    numero: 'N.º de alumno (opcional):', comecar: '▶ Empezar', continuarOnde: '↺ Seguir donde lo dejé', lingua: 'Idioma',
    ronda: 'Ronda {a} de {b}', rondaBonus: 'Extra {a} de {b}', aquecimento: 'Calentamiento', desafios: 'Retos', escrita: 'Escritura', bonus: 'Extra',
    anterior: '◀ Anterior', inicio: '🏠 Inicio', proximo: 'Siguiente ▶', terminar: 'Terminar ▶', continuar: 'Continuar ▶', confirmar: 'Comprobar',
    pista: '💡 Pedir una pista', ouvir: 'Escuchar', ouvirOutra: '🔊 Escuchar', devagar: '🐢 Más despacio',
    rondaConcluida: '¡Ronda terminada!', estrelasRonda: 'Has ganado {a} de {b} estrellas en esta ronda.', repetirRonda: '🔁 Repetir ronda',
    proximaRonda: 'Siguiente ronda ▶', verResultado: 'Ver resultado ▶', missao: '¡Misión cumplida!', bonusFeitos: '¡Retos extra terminados!',
    estrelasTotal: 'Has ganado {a} de {b} estrellas.', tuasFrases: 'Tus frases:', certificado: '🏅 Certificado', desafiosBonus: '⭐ Retos extra', outraVez: '🔁 Jugar otra vez',
    i_escolher: 'Elige la respuesta correcta.', i_verdadeiro_falso: 'Lee con atención: ¿verdadero o falso?', i_completar: 'Completa la frase con la palabra que falta.',
    i_escrever: 'Escribe la respuesta y pulsa «Comprobar».', i_frase: 'Escribe una frase completa y pulsa «Comprobar».',
    i_pares: 'Toca un elemento de la izquierda y luego su pareja de la derecha.', i_memoria: 'Da la vuelta a dos cartas cada vez y encuentra las parejas.',
    i_classificar: 'Toca una palabra y luego la caja correcta.', i_ordenar: 'Toca las piezas en el orden correcto.', i_ditado: 'Escucha la palabra y escríbela.',
    i_puzzle: "Toca dos piezas para cambiarlas (o arrástralas) y completa el dibujo.", i_pontos: "Une los puntos en el orden de los números: 1, 2, 3…", i_apanhar: "Mueve el ratón (o usa las flechas ← →) para llevar la cesta. ¡Atrapa solo las correctas!", i_percurso: "Lleva a Ticl@s con las flechas del teclado. ¡Recoge las correctas y llega a la castaña 🌰!", puzzle_pergunta: "¿Con qué letra empieza?", pontos_segue: "Busca el número {n}.", pontos_descobre: "¡Descubriste la letra {l}!", apanhar_errada: "¡Uy! Esa no había que atraparla.", percurso_errada: "¡Esa no! Busca otro camino.", percurso_bloqueado: "Por ahí no se puede pasar.", percurso_falta: "¡Aún faltan {n} en la mochila!", percurso_saida: "¡Ya lo tienes todo! Ahora ve a la castaña 🌰",
    i_copiar: "Mira la palabra escrita a mano y escríbela con el teclado. ¡La tecla que brilla es la siguiente!", copiarModelo: "Letra a mano", copiarTeclas: "Teclas del teclado", copiarAqui: "Escribe aquí…", copiarProcura: "¡Uy! Busca la tecla {l}: está brillando en el teclado.", copiarShift: "¡Mayúscula! Mantén ⇧ y pulsa la tecla {l}.", copiarMorta: "Primero pulsa la tecla {s}, suéltala y después pulsa la tecla {l}.", copiarEspaco: "¡Ahora un espacio! Pulsa la tecla larga de abajo.",
    certo: ['¡Muy bien!', '¡Eso es!', '¡Excelente!', '¡Bien! ¡Acertaste!', '¡Fantástico!'],
    errado: ['Todavía no. Piensa otra vez.', '¡Casi! Lee con atención.', 'Inténtalo de nuevo, con calma.'],
    animo: ['¡Vamos a investigar!', 'Piensa con calma.', '¡Tú puedes!', 'Lee con atención.'],
    primeira: '¡A la primera! ⭐⭐⭐', conseguiste: '¡Lo conseguiste!', pensaOutra: 'Mmm… piensa otra vez.', vamosVer: 'Vamos a verlo juntos.',
    respostaCerta: 'La respuesta correcta es «{r}».', ordemCerta: 'El orden correcto es: «{r}».', eVerdade: 'Esta frase es verdadera.', eFalso: 'Esta frase es falsa.',
    verdadeiro: '✅ Verdadero', falso: '❌ Falso', quaseAcentos: '¡Casi! Revisa los acentos.', quaseMaiuscula: '¡Casi! Este nombre empieza con mayúscula.',
    pecasVerdes: 'Todavía no. Las piezas verdes están en su sitio.', falta: 'Falta: {r}.',
    cPalavra: 'Usa la palabra «{p}»', cMin: 'Al menos {n} palabras', cMaiuscula: 'Empieza con mayúscula', cPonto: 'Termina con . ! o ?',
    fraseCompleta: '¡Frase completa!', ligaCom: '«{a}» va con «{b}».', paresLigados: '¡Todas las parejas unidas!', umPar: '¡Has encontrado una pareja!',
    todosPares: '¡Has encontrado todas las parejas!', naoPar: 'No es pareja. Memoriza e inténtalo otra vez.', arrumado: '¡Todo ordenado!',
    tocaPrimeiro: 'Primero toca una palabra.', vaiPara: '«{a}» va en la caja «{b}».', parte: 'parte {a} de {b}',
    escreveAqui: 'Escribe aquí', escreveFrase: 'Escribe aquí tu frase…', montagemVazia: 'Toca las piezas en el orden correcto',
    semVoz: 'Este ordenador no tiene voz en portugués. Pide ayuda al profesor.', letras: '{n} letras',
    missoes: "🗺️ Misiones", escolheMissao: "Elige una misión", sugestao: "Sugerencia", feita: "Hecha", bonusFechado: "Los retos extra se desbloquean cuando termines las misiones.", apanhar: "✈️ ¡Atrapar!", i_buracos: "Toca a Ticl@s cuando muestre la respuesta correcta.", i_aviao: "Lleva el avión hasta la respuesta correcta y pulsa «¡Atrapar!».", resultado: "🏆 Ver resultado", subir: "Subir", descer: "Bajar"
  },
  fr: {
    criacao: "Création", i_desenhar: "Choisis ton émotion et fais ton dessin.", des_emocao: "Comment te sens-tu ?", des_tela: "Ta toile", des_limpar: "Touche encore pour tout effacer.", des_feito: "J'ai fini", des_pronto: "Ton dessin est prêt !", des_mudar: "Changer l'émotion",
    ola: 'Salut ! Je suis Ticl@s.', ondeJogar: 'Où allons-nous jouer ?', quadro: '🖥️ Tableau interactif', quadroSub: 'Grands boutons, son et narration',
    computador: '💻 Ordinateur', computadorSub: 'Chaque élève sur le sien, sans son', comoJogar: 'Comment allons-nous jouer ?',
    turma: '👥 Mode classe', turmaSub: 'Tous les défis', apoio: '🤝 Mode soutien', apoioSub: "Moins de choix et plus d'indices",
    numero: "N° de l'élève (facultatif) :", comecar: '▶ Commencer', continuarOnde: "↺ Reprendre où je m'étais arrêté", lingua: 'Langue',
    ronda: 'Manche {a} sur {b}', rondaBonus: 'Bonus {a} sur {b}', aquecimento: 'Échauffement', desafios: 'Défis', escrita: 'Écriture', bonus: 'Bonus',
    anterior: '◀ Précédent', inicio: '🏠 Accueil', proximo: 'Suivant ▶', terminar: 'Terminer ▶', continuar: 'Continuer ▶', confirmar: 'Vérifier',
    pista: '💡 Demander un indice', ouvir: 'Écouter', ouvirOutra: '🔊 Écouter', devagar: '🐢 Plus lentement',
    rondaConcluida: 'Manche terminée !', estrelasRonda: 'Tu as gagné {a} étoiles sur {b} dans cette manche.', repetirRonda: '🔁 Rejouer la manche',
    proximaRonda: 'Manche suivante ▶', verResultado: 'Voir le résultat ▶', missao: 'Mission accomplie !', bonusFeitos: 'Défis bonus terminés !',
    estrelasTotal: 'Tu as gagné {a} étoiles sur {b}.', tuasFrases: 'Tes phrases :', certificado: '🏅 Certificat', desafiosBonus: '⭐ Défis bonus', outraVez: '🔁 Rejouer',
    i_escolher: 'Choisis la bonne réponse.', i_verdadeiro_falso: 'Lis attentivement : vrai ou faux ?', i_completar: 'Complète la phrase avec le mot qui manque.',
    i_escrever: 'Écris la réponse et appuie sur «Vérifier».', i_frase: 'Écris une phrase complète et appuie sur «Vérifier».',
    i_pares: 'Touche un élément à gauche, puis sa paire à droite.', i_memoria: 'Retourne deux cartes à la fois et trouve les paires.',
    i_classificar: 'Touche un mot, puis la bonne boîte.', i_ordenar: 'Touche les pièces dans le bon ordre.', i_ditado: 'Écoute le mot et écris-le.',
    i_puzzle: "Touche deux pièces pour les échanger (ou fais-les glisser) et complète le dessin.", i_pontos: "Relie les points dans l'ordre des nombres : 1, 2, 3…", i_apanhar: "Bouge la souris (ou utilise les flèches ← →) pour déplacer le panier. Attrape seulement les bonnes !", i_percurso: "Déplace Ticl@s avec les flèches du clavier. Ramasse les bonnes et va à la châtaigne 🌰 !", puzzle_pergunta: "Par quelle lettre ça commence ?", pontos_segue: "Cherche le numéro {n}.", pontos_descobre: "Tu as trouvé la lettre {l} !", apanhar_errada: "Oups ! Il ne fallait pas attraper celle-là.", percurso_errada: "Pas celle-là ! Cherche un autre chemin.", percurso_bloqueado: "On ne peut pas passer par là.", percurso_falta: "Il en manque encore {n} dans le sac !", percurso_saida: "Tu as tout ! Va maintenant à la châtaigne 🌰",
    i_copiar: "Regarde le mot écrit à la main et tape-le au clavier. La touche qui brille est la suivante !", copiarModelo: "Écriture à la main", copiarTeclas: "Touches du clavier", copiarAqui: "Écris ici…", copiarProcura: "Oups ! Cherche la touche {l} : elle brille sur le clavier.", copiarShift: "Majuscule ! Garde ⇧ appuyée et appuie sur la touche {l}.", copiarMorta: "Appuie d'abord sur la touche {s}, lâche-la, puis appuie sur la touche {l}.", copiarEspaco: "Maintenant un espace ! Appuie sur la longue touche en bas.",
    certo: ['Très bien !', 'Exactement !', 'Excellent !', 'Bravo ! Tu as trouvé !', 'Fantastique !'],
    errado: ['Pas encore. Réfléchis encore.', 'Presque ! Lis attentivement.', 'Réessaie, calmement.'],
    animo: ['Enquêtons !', 'Prends ton temps.', 'Tu peux le faire !', 'Lis attentivement.'],
    primeira: 'Du premier coup ! ⭐⭐⭐', conseguiste: 'Tu as réussi !', pensaOutra: 'Hum… réfléchis encore.', vamosVer: 'Regardons ensemble.',
    respostaCerta: 'La bonne réponse est «{r}».', ordemCerta: 'Le bon ordre est : «{r}».', eVerdade: 'Cette phrase est vraie.', eFalso: 'Cette phrase est fausse.',
    verdadeiro: '✅ Vrai', falso: '❌ Faux', quaseAcentos: 'Presque ! Vérifie les accents.', quaseMaiuscula: 'Presque ! Ce nom commence par une majuscule.',
    pecasVerdes: 'Pas encore. Les pièces vertes sont à la bonne place.', falta: 'Il manque : {r}.',
    cPalavra: 'Utilise le mot «{p}»', cMin: 'Au moins {n} mots', cMaiuscula: 'Commence par une majuscule', cPonto: 'Se termine par . ! ou ?',
    fraseCompleta: 'Phrase complète !', ligaCom: '«{a}» va avec «{b}».', paresLigados: 'Toutes les paires sont reliées !', umPar: 'Tu as trouvé une paire !',
    todosPares: 'Tu as trouvé toutes les paires !', naoPar: "Ce n'est pas une paire. Mémorise et réessaie.", arrumado: 'Tout est rangé !',
    tocaPrimeiro: "Touche d'abord un mot.", vaiPara: '«{a}» va dans la boîte «{b}».', parte: 'partie {a} sur {b}',
    escreveAqui: 'Écris ici', escreveFrase: 'Écris ta phrase ici…', montagemVazia: 'Touche les pièces dans le bon ordre',
    semVoz: "Cet ordinateur n'a pas de voix en portugais. Demande de l'aide au professeur.", letras: '{n} lettres',
    missoes: "🗺️ Missions", escolheMissao: "Choisis une mission", sugestao: "Conseillé", feita: "Terminée", bonusFechado: "Les défis bonus se débloquent quand tu as fini les missions.", apanhar: "✈️ Attraper !", i_buracos: "Touche Ticl@s quand il montre la bonne réponse.", i_aviao: "Emmène l’avion jusqu’à la bonne réponse et appuie sur «Attraper !».", resultado: "🏆 Voir le résultat", subir: "Monter", descer: "Descendre"
  },
  de: {
    criacao: "Gestalten", i_desenhar: "Wähle, wie du dich fühlst, und male dein Bild.", des_emocao: "Wie fühlst du dich?", des_tela: "Deine Leinwand", des_limpar: "Tippe noch einmal, um alles zu löschen.", des_feito: "Fertig", des_pronto: "Dein Bild ist fertig!", des_mudar: "Gefühl ändern",
    ola: 'Hallo! Ich bin Ticl@s.', ondeJogar: 'Wo spielen wir?', quadro: '🖥️ Interaktive Tafel', quadroSub: 'Große Tasten, Ton und Vorlesen',
    computador: '💻 Computer', computadorSub: 'Jedes Kind an seinem, ohne Ton', comoJogar: 'Wie spielen wir?',
    turma: '👥 Klassenmodus', turmaSub: 'Alle Aufgaben', apoio: '🤝 Fördermodus', apoioSub: 'Weniger Auswahl und mehr Tipps',
    numero: 'Schülernummer (freiwillig):', comecar: '▶ Starten', continuarOnde: '↺ Weiterspielen', lingua: 'Sprache',
    ronda: 'Runde {a} von {b}', rondaBonus: 'Bonus {a} von {b}', aquecimento: 'Aufwärmen', desafios: 'Aufgaben', escrita: 'Schreiben', bonus: 'Bonus',
    anterior: '◀ Zurück', inicio: '🏠 Start', proximo: 'Weiter ▶', terminar: 'Beenden ▶', continuar: 'Weiter ▶', confirmar: 'Prüfen',
    pista: '💡 Tipp holen', ouvir: 'Anhören', ouvirOutra: '🔊 Anhören', devagar: '🐢 Langsamer',
    rondaConcluida: 'Runde geschafft!', estrelasRonda: 'Du hast in dieser Runde {a} von {b} Sternen gesammelt.', repetirRonda: '🔁 Runde wiederholen',
    proximaRonda: 'Nächste Runde ▶', verResultado: 'Ergebnis ansehen ▶', missao: 'Mission erfüllt!', bonusFeitos: 'Bonusaufgaben geschafft!',
    estrelasTotal: 'Du hast {a} von {b} Sternen gesammelt.', tuasFrases: 'Deine Sätze:', certificado: '🏅 Urkunde', desafiosBonus: '⭐ Bonusaufgaben', outraVez: '🔁 Noch einmal spielen',
    i_escolher: 'Wähle die richtige Antwort.', i_verdadeiro_falso: 'Lies genau: richtig oder falsch?', i_completar: 'Ergänze den Satz mit dem fehlenden Wort.',
    i_escrever: 'Schreibe die Antwort und drücke «Prüfen».', i_frase: 'Schreibe einen ganzen Satz und drücke «Prüfen».',
    i_pares: 'Tippe links auf ein Teil und dann rechts auf das passende.', i_memoria: 'Decke immer zwei Karten auf und finde die Paare.',
    i_classificar: 'Tippe auf ein Wort und dann auf die richtige Kiste.', i_ordenar: 'Tippe die Teile in der richtigen Reihenfolge an.', i_ditado: 'Hör dir das Wort an und schreibe es.',
    i_puzzle: "Tippe zwei Teile an, um sie zu tauschen (oder ziehe sie), und mach das Bild fertig.", i_pontos: "Verbinde die Punkte nach den Zahlen: 1, 2, 3…", i_apanhar: "Bewege die Maus (oder die Pfeiltasten ← →), um den Korb zu steuern. Fang nur die richtigen!", i_percurso: "Steuere Ticl@s mit den Pfeiltasten. Sammle die richtigen und lauf zur Kastanie 🌰!", puzzle_pergunta: "Mit welchem Buchstaben fängt es an?", pontos_segue: "Suche die Zahl {n}.", pontos_descobre: "Du hast den Buchstaben {l} entdeckt!", apanhar_errada: "Hoppla! Den solltest du nicht fangen.", percurso_errada: "Nicht diesen! Such einen anderen Weg.", percurso_bloqueado: "Da kommst du nicht durch.", percurso_falta: "Es fehlen noch {n} im Rucksack!", percurso_saida: "Du hast alles! Jetzt lauf zur Kastanie 🌰",
    i_copiar: "Schau dir das handgeschriebene Wort an und tippe es auf der Tastatur. Die leuchtende Taste ist die nächste!", copiarModelo: "Handschrift", copiarTeclas: "Tasten", copiarAqui: "Schreib hier…", copiarProcura: "Hoppla! Suche die Taste {l} – sie leuchtet auf der Tastatur.", copiarShift: "Großbuchstabe! Halte ⇧ gedrückt und drücke die Taste {l}.", copiarMorta: "Drücke zuerst die Taste {s}, lass los und drücke dann die Taste {l}.", copiarEspaco: "Jetzt ein Leerzeichen! Drücke die lange Taste unten.",
    certo: ['Sehr gut!', 'Genau!', 'Ausgezeichnet!', 'Super! Richtig!', 'Fantastisch!'],
    errado: ['Noch nicht. Denk noch einmal nach.', 'Fast! Lies genau.', 'Versuch es noch einmal, in Ruhe.'],
    animo: ['Los, wir forschen!', 'Denk in Ruhe nach.', 'Du schaffst das!', 'Lies genau.'],
    primeira: 'Beim ersten Mal! ⭐⭐⭐', conseguiste: 'Geschafft!', pensaOutra: 'Hmm… denk noch einmal nach.', vamosVer: 'Schauen wir gemeinsam.',
    respostaCerta: 'Die richtige Antwort ist «{r}».', ordemCerta: 'Die richtige Reihenfolge ist: «{r}».', eVerdade: 'Dieser Satz ist richtig.', eFalso: 'Dieser Satz ist falsch.',
    verdadeiro: '✅ Richtig', falso: '❌ Falsch', quaseAcentos: 'Fast! Prüfe die Akzente.', quaseMaiuscula: 'Fast! Dieser Name beginnt mit einem Großbuchstaben.',
    pecasVerdes: 'Noch nicht. Die grünen Teile sind richtig.', falta: 'Es fehlt: {r}.',
    cPalavra: 'Benutze das Wort «{p}»', cMin: 'Mindestens {n} Wörter', cMaiuscula: 'Beginnt mit einem Großbuchstaben', cPonto: 'Endet mit . ! oder ?',
    fraseCompleta: 'Ganzer Satz!', ligaCom: '«{a}» gehört zu «{b}».', paresLigados: 'Alle Paare verbunden!', umPar: 'Du hast ein Paar gefunden!',
    todosPares: 'Du hast alle Paare gefunden!', naoPar: 'Kein Paar. Merk sie dir und versuch es noch einmal.', arrumado: 'Alles sortiert!',
    tocaPrimeiro: 'Tippe zuerst auf ein Wort.', vaiPara: '«{a}» gehört in die Kiste «{b}».', parte: 'Teil {a} von {b}',
    escreveAqui: 'Hier schreiben', escreveFrase: 'Schreibe hier deinen Satz…', montagemVazia: 'Tippe die Teile in der richtigen Reihenfolge an',
    semVoz: 'Dieser Computer hat keine portugiesische Stimme. Frag deine Lehrkraft.', letras: '{n} Buchstaben',
    missoes: "🗺️ Missionen", escolheMissao: "Wähle eine Mission", sugestao: "Vorschlag", feita: "Geschafft", bonusFechado: "Die Bonusaufgaben werden frei, wenn du alle Missionen geschafft hast.", apanhar: "✈️ Fangen!", i_buracos: "Tippe auf Ticl@s, wenn er die richtige Antwort zeigt.", i_aviao: "Flieg das Flugzeug zur richtigen Antwort und drücke «Fangen!».", resultado: "🏆 Ergebnis ansehen", subir: "Hoch", descer: "Runter"
  },
  it: {
    criacao: "Creazione", i_desenhar: "Scegli come ti senti e fai il tuo disegno.", des_emocao: "Come ti senti?", des_tela: "La tua tela", des_limpar: "Tocca ancora per cancellare tutto.", des_feito: "Ho finito", des_pronto: "Il tuo disegno è pronto!", des_mudar: "Cambia l'emozione",
    ola: 'Ciao! Sono Ticl@s.', ondeJogar: 'Dove giochiamo?', quadro: '🖥️ Lavagna interattiva', quadroSub: 'Pulsanti grandi, suono e narrazione',
    computador: '💻 Computer', computadorSub: 'Ogni alunno sul suo, senza suono', comoJogar: 'Come giochiamo?',
    turma: '👥 Modalità classe', turmaSub: 'Tutte le sfide', apoio: '🤝 Modalità sostegno', apoioSub: 'Meno opzioni e più indizi',
    numero: "N. dell'alunno (facoltativo):", comecar: '▶ Inizia', continuarOnde: '↺ Riprendi da dove ero', lingua: 'Lingua',
    ronda: 'Turno {a} di {b}', rondaBonus: 'Bonus {a} di {b}', aquecimento: 'Riscaldamento', desafios: 'Sfide', escrita: 'Scrittura', bonus: 'Bonus',
    anterior: '◀ Indietro', inicio: '🏠 Inizio', proximo: 'Avanti ▶', terminar: 'Fine ▶', continuar: 'Continua ▶', confirmar: 'Controlla',
    pista: '💡 Chiedi un indizio', ouvir: 'Ascolta', ouvirOutra: '🔊 Ascolta', devagar: '🐢 Più piano',
    rondaConcluida: 'Turno completato!', estrelasRonda: 'Hai conquistato {a} stelle su {b} in questo turno.', repetirRonda: '🔁 Ripeti il turno',
    proximaRonda: 'Turno successivo ▶', verResultado: 'Vedi il risultato ▶', missao: 'Missione compiuta!', bonusFeitos: 'Sfide bonus completate!',
    estrelasTotal: 'Hai conquistato {a} stelle su {b}.', tuasFrases: 'Le tue frasi:', certificado: '🏅 Attestato', desafiosBonus: '⭐ Sfide bonus', outraVez: '🔁 Gioca ancora',
    i_escolher: 'Scegli la risposta giusta.', i_verdadeiro_falso: 'Leggi con attenzione: vero o falso?', i_completar: 'Completa la frase con la parola che manca.',
    i_escrever: 'Scrivi la risposta e premi «Controlla».', i_frase: 'Scrivi una frase completa e premi «Controlla».',
    i_pares: 'Tocca un elemento a sinistra e poi la sua coppia a destra.', i_memoria: 'Gira due carte alla volta e trova le coppie.',
    i_classificar: 'Tocca una parola e poi la scatola giusta.', i_ordenar: "Tocca i pezzi nell'ordine giusto.", i_ditado: 'Ascolta la parola e scrivila.',
    i_puzzle: "Tocca due pezzi per scambiarli (o trascinali) e completa il disegno.", i_pontos: "Unisci i puntini nell'ordine dei numeri: 1, 2, 3…", i_apanhar: "Muovi il mouse (o usa le frecce ← →) per spostare il cestino. Prendi solo quelli giusti!", i_percurso: "Muovi Ticl@s con le frecce della tastiera. Raccogli quelli giusti e arriva alla castagna 🌰!", puzzle_pergunta: "Con quale lettera inizia?", pontos_segue: "Cerca il numero {n}.", pontos_descobre: "Hai scoperto la lettera {l}!", apanhar_errada: "Ops! Quello non andava preso.", percurso_errada: "Non quello! Cerca un’altra strada.", percurso_bloqueado: "Di lì non si passa.", percurso_falta: "Ne mancano ancora {n} nello zaino!", percurso_saida: "Hai tutto! Ora vai alla castagna 🌰",
    i_copiar: "Guarda la parola scritta a mano e scrivila con la tastiera. Il tasto che brilla è il prossimo!", copiarModelo: "Scrittura a mano", copiarTeclas: "Tasti della tastiera", copiarAqui: "Scrivi qui…", copiarProcura: "Ops! Cerca il tasto {l}: sta brillando sulla tastiera.", copiarShift: "Maiuscola! Tieni premuto ⇧ e premi il tasto {l}.", copiarMorta: "Prima premi il tasto {s}, lascialo, poi premi il tasto {l}.", copiarEspaco: "Ora uno spazio! Premi il tasto lungo in basso.",
    certo: ['Molto bene!', 'Proprio così!', 'Eccellente!', 'Bene! Giusto!', 'Fantastico!'],
    errado: ['Non ancora. Pensaci di nuovo.', 'Quasi! Leggi con attenzione.', 'Riprova, con calma.'],
    animo: ['Indaghiamo!', 'Pensa con calma.', 'Ce la puoi fare!', 'Leggi con attenzione.'],
    primeira: 'Al primo colpo! ⭐⭐⭐', conseguiste: "Ce l'hai fatta!", pensaOutra: 'Mmm… pensaci di nuovo.', vamosVer: 'Vediamo insieme.',
    respostaCerta: 'La risposta giusta è «{r}».', ordemCerta: "L'ordine giusto è: «{r}».", eVerdade: 'Questa frase è vera.', eFalso: 'Questa frase è falsa.',
    verdadeiro: '✅ Vero', falso: '❌ Falso', quaseAcentos: 'Quasi! Controlla gli accenti.', quaseMaiuscula: 'Quasi! Questo nome inizia con la lettera maiuscola.',
    pecasVerdes: 'Non ancora. I pezzi verdi sono al posto giusto.', falta: 'Manca: {r}.',
    cPalavra: 'Usa la parola «{p}»', cMin: 'Almeno {n} parole', cMaiuscula: 'Inizia con la maiuscola', cPonto: 'Finisce con . ! o ?',
    fraseCompleta: 'Frase completa!', ligaCom: '«{a}» va con «{b}».', paresLigados: 'Tutte le coppie collegate!', umPar: 'Hai trovato una coppia!',
    todosPares: 'Hai trovato tutte le coppie!', naoPar: 'Non è una coppia. Ricordale e riprova.', arrumado: 'Tutto in ordine!',
    tocaPrimeiro: 'Prima tocca una parola.', vaiPara: '«{a}» va nella scatola «{b}».', parte: 'parte {a} di {b}',
    escreveAqui: 'Scrivi qui', escreveFrase: 'Scrivi qui la tua frase…', montagemVazia: "Tocca i pezzi nell'ordine giusto",
    semVoz: "Questo computer non ha una voce in portoghese. Chiedi aiuto all'insegnante.", letras: '{n} lettere',
    missoes: "🗺️ Missioni", escolheMissao: "Scegli una missione", sugestao: "Consigliata", feita: "Fatta", bonusFechado: "Le sfide bonus si sbloccano quando finisci le missioni.", apanhar: "✈️ Prendi!", i_buracos: "Tocca Ticl@s quando mostra la risposta giusta.", i_aviao: "Porta l’aereo fino alla risposta giusta e premi «Prendi!».", resultado: "🏆 Vedi il risultato", subir: "Su", descer: "Giù"
  },
  uk: {
    criacao: "Творчість", i_desenhar: "Обери, що ти відчуваєш, і намалюй малюнок.", des_emocao: "Як ти почуваєшся?", des_tela: "Твоє полотно", des_limpar: "Торкнися ще раз, щоб стерти все.", des_feito: "Готово", des_pronto: "Твій малюнок готовий!", des_mudar: "Змінити емоцію",
    ola: 'Привіт! Я — Ticl@s.', ondeJogar: 'Де ми граємо?', quadro: '🖥️ Інтерактивна дошка', quadroSub: 'Великі кнопки, звук і озвучення',
    computador: '💻 Комп’ютер', computadorSub: 'Кожен учень за своїм, без звуку', comoJogar: 'Як ми граємо?',
    turma: '👥 Режим класу', turmaSub: 'Усі завдання', apoio: '🤝 Режим підтримки', apoioSub: 'Менше варіантів і більше підказок',
    numero: 'Номер учня (необов’язково):', comecar: '▶ Почати', continuarOnde: '↺ Продовжити з місця зупинки', lingua: 'Мова',
    ronda: 'Раунд {a} з {b}', rondaBonus: 'Бонус {a} з {b}', aquecimento: 'Розминка', desafios: 'Завдання', escrita: 'Письмо', bonus: 'Бонус',
    anterior: '◀ Назад', inicio: '🏠 Початок', proximo: 'Далі ▶', terminar: 'Завершити ▶', continuar: 'Продовжити ▶', confirmar: 'Перевірити',
    pista: '💡 Попросити підказку', ouvir: 'Послухати', ouvirOutra: '🔊 Послухати', devagar: '🐢 Повільніше',
    rondaConcluida: 'Раунд завершено!', estrelasRonda: 'У цьому раунді ти здобув(ла) {a} з {b} зірок.', repetirRonda: '🔁 Повторити раунд',
    proximaRonda: 'Наступний раунд ▶', verResultado: 'Подивитися результат ▶', missao: 'Місію виконано!', bonusFeitos: 'Бонусні завдання виконано!',
    estrelasTotal: 'Ти здобув(ла) {a} з {b} зірок.', tuasFrases: 'Твої речення:', certificado: '🏅 Сертифікат', desafiosBonus: '⭐ Бонусні завдання', outraVez: '🔁 Грати ще раз',
    i_escolher: 'Обери правильну відповідь.', i_verdadeiro_falso: 'Уважно прочитай: правда чи неправда?', i_completar: 'Доповни речення словом, якого бракує.',
    i_escrever: 'Напиши відповідь і натисни «Перевірити».', i_frase: 'Напиши повне речення і натисни «Перевірити».',
    i_pares: 'Торкнися елемента зліва, а потім його пари справа.', i_memoria: 'Відкривай по дві картки й знаходь пари.',
    i_classificar: 'Торкнися слова, а потім правильної скриньки.', i_ordenar: 'Торкайся частин у правильному порядку.', i_ditado: 'Послухай слово і напиши його.',
    i_puzzle: "Торкнися двох частинок, щоб поміняти їх (або перетягни), і склади малюнок.", i_pontos: "З’єднай точки за порядком чисел: 1, 2, 3…", i_apanhar: "Рухай мишкою (або стрілками ← →), щоб вести кошик. Лови тільки правильні!", i_percurso: "Веди Ticl@s стрілками на клавіатурі. Збери правильні й дійди до каштана 🌰!", puzzle_pergunta: "З якої літери починається?", pontos_segue: "Шукай число {n}.", pontos_descobre: "Ти знайшов літеру {l}!", apanhar_errada: "Ой! Це не треба було ловити.", percurso_errada: "Не це! Шукай інший шлях.", percurso_bloqueado: "Тут не пройти.", percurso_falta: "У рюкзаку ще бракує {n}!", percurso_saida: "Усе зібрано! Тепер іди до каштана 🌰",
    i_copiar: "Подивися на слово, написане від руки, і надрукуй його на клавіатурі. Клавіша, що світиться, — наступна!", copiarModelo: "Від руки", copiarTeclas: "Клавіші", copiarAqui: "Пиши тут…", copiarProcura: "Ой! Знайди клавішу {l} — вона світиться на клавіатурі.", copiarShift: "Велика літера! Тримай ⇧ і натисни клавішу {l}.", copiarMorta: "Спочатку натисни клавішу {s}, відпусти, а потім натисни клавішу {l}.", copiarEspaco: "Тепер пробіл! Натисни довгу клавішу внизу.",
    certo: ['Молодець!', 'Саме так!', 'Чудово!', 'Так! Правильно!', 'Фантастично!'],
    errado: ['Ще ні. Подумай ще раз.', 'Майже! Читай уважно.', 'Спробуй ще раз, спокійно.'],
    animo: ['Досліджуймо!', 'Подумай спокійно.', 'У тебе вийде!', 'Читай уважно.'],
    primeira: 'З першої спроби! ⭐⭐⭐', conseguiste: 'Вийшло!', pensaOutra: 'Хм… подумай ще раз.', vamosVer: 'Подивімося разом.',
    respostaCerta: 'Правильна відповідь: «{r}».', ordemCerta: 'Правильний порядок: «{r}».', eVerdade: 'Це твердження правдиве.', eFalso: 'Це твердження неправдиве.',
    verdadeiro: '✅ Правда', falso: '❌ Неправда', quaseAcentos: 'Майже! Перевір знаки над літерами.', quaseMaiuscula: 'Майже! Це ім’я пишеться з великої літери.',
    pecasVerdes: 'Ще ні. Зелені частини стоять на своєму місці.', falta: 'Бракує: {r}.',
    cPalavra: 'Використай слово «{p}»', cMin: 'Щонайменше {n} слова', cMaiuscula: 'Починається з великої літери', cPonto: 'Закінчується на . ! або ?',
    fraseCompleta: 'Повне речення!', ligaCom: '«{a}» поєднується з «{b}».', paresLigados: 'Усі пари поєднано!', umPar: 'Ти знайшов(ла) пару!',
    todosPares: 'Ти знайшов(ла) всі пари!', naoPar: 'Це не пара. Запам’ятай і спробуй ще.', arrumado: 'Усе розкладено!',
    tocaPrimeiro: 'Спочатку торкнися слова.', vaiPara: '«{a}» йде в скриньку «{b}».', parte: 'частина {a} з {b}',
    escreveAqui: 'Пиши тут', escreveFrase: 'Напиши тут своє речення…', montagemVazia: 'Торкайся частин у правильному порядку',
    semVoz: 'На цьому комп’ютері немає португальського голосу. Попроси вчителя допомогти.', letras: 'Літер: {n}',
    missoes: "🗺️ Місії", escolheMissao: "Обери місію", sugestao: "Порада", feita: "Виконано", bonusFechado: "Бонусні завдання відкриються, коли завершиш місії.", apanhar: "✈️ Спіймати!", i_buracos: "Торкнися Ticl@s, коли він покаже правильну відповідь.", i_aviao: "Веди літак до правильної відповіді й натисни «Спіймати!».", resultado: "🏆 Подивитися результат", subir: "Вгору", descer: "Вниз"
  },
  hi: {
    criacao: "रचना", i_desenhar: "चुनो कि तुम कैसा महसूस कर रहे हो और अपना चित्र बनाओ।", des_emocao: "तुम कैसा महसूस कर रहे हो?", des_tela: "तुम्हारा कैनवास", des_limpar: "सब मिटाने के लिए फिर से छुओ।", des_feito: "हो गया", des_pronto: "तुम्हारा चित्र तैयार है!", des_mudar: "भावना बदलो",
    ola: 'नमस्ते! मैं Ticl@s हूँ।', ondeJogar: 'हम कहाँ खेलेंगे?', quadro: '🖥️ इंटरैक्टिव बोर्ड', quadroSub: 'बड़े बटन, आवाज़ और वाचन',
    computador: '💻 कंप्यूटर', computadorSub: 'हर छात्र अपने कंप्यूटर पर, बिना आवाज़', comoJogar: 'हम कैसे खेलेंगे?',
    turma: '👥 कक्षा मोड', turmaSub: 'सभी चुनौतियाँ', apoio: '🤝 सहायता मोड', apoioSub: 'कम विकल्प और ज़्यादा संकेत',
    numero: 'छात्र संख्या (वैकल्पिक):', comecar: '▶ शुरू करें', continuarOnde: '↺ जहाँ रुका था वहीं से जारी रखें', lingua: 'भाषा',
    ronda: 'दौर {a} / {b}', rondaBonus: 'बोनस {a} / {b}', aquecimento: 'वार्म-अप', desafios: 'चुनौतियाँ', escrita: 'लेखन', bonus: 'बोनस',
    anterior: '◀ पीछे', inicio: '🏠 शुरुआत', proximo: 'आगे ▶', terminar: 'समाप्त ▶', continuar: 'जारी रखें ▶', confirmar: 'जाँचें',
    pista: '💡 संकेत माँगें', ouvir: 'सुनें', ouvirOutra: '🔊 सुनें', devagar: '🐢 धीरे',
    rondaConcluida: 'दौर पूरा हुआ!', estrelasRonda: 'इस दौर में तुमने {b} में से {a} तारे जीते।', repetirRonda: '🔁 दौर दोहराएँ',
    proximaRonda: 'अगला दौर ▶', verResultado: 'परिणाम देखें ▶', missao: 'मिशन पूरा!', bonusFeitos: 'बोनस चुनौतियाँ पूरी!',
    estrelasTotal: 'तुमने {b} में से {a} तारे जीते।', tuasFrases: 'तुम्हारे वाक्य:', certificado: '🏅 प्रमाणपत्र', desafiosBonus: '⭐ बोनस चुनौतियाँ', outraVez: '🔁 फिर से खेलें',
    i_escolher: 'सही उत्तर चुनो।', i_verdadeiro_falso: 'ध्यान से पढ़ो: सही या ग़लत?', i_completar: 'छूटे हुए शब्द से वाक्य पूरा करो।',
    i_escrever: 'उत्तर लिखो और «जाँचें» दबाओ।', i_frase: 'एक पूरा वाक्य लिखो और «जाँचें» दबाओ।',
    i_pares: 'बाईं ओर किसी चीज़ को छुओ, फिर दाईं ओर उसकी जोड़ी को।', i_memoria: 'एक बार में दो कार्ड पलटो और जोड़ियाँ ढूँढो।',
    i_classificar: 'किसी शब्द को छुओ, फिर सही डिब्बे को।', i_ordenar: 'टुकड़ों को सही क्रम में छुओ।', i_ditado: 'शब्द सुनो और उसे लिखो।',
    i_puzzle: "दो टुकड़ों को छूकर उनकी जगह बदलो (या खींचो) और चित्र पूरा करो।", i_pontos: "संख्याओं के क्रम में बिंदु मिलाओ: 1, 2, 3…", i_apanhar: "टोकरी चलाने के लिए माउस (या ← → तीर) चलाओ। केवल सही वाले पकड़ो!", i_percurso: "कीबोर्ड के तीरों से Ticl@s को चलाओ। सही वाले इकट्ठा करो और 🌰 तक पहुँचो!", puzzle_pergunta: "यह किस अक्षर से शुरू होता है?", pontos_segue: "संख्या {n} ढूँढो।", pontos_descobre: "तुमने अक्षर {l} खोज लिया!", apanhar_errada: "अरे! उसे नहीं पकड़ना था।", percurso_errada: "वह नहीं! दूसरा रास्ता ढूँढो।", percurso_bloqueado: "वहाँ से नहीं जा सकते।", percurso_falta: "बस्ते में अभी {n} बाकी हैं!", percurso_saida: "सब मिल गया! अब 🌰 तक जाओ",
    i_copiar: "हाथ से लिखे शब्द को देखो और उसे कीबोर्ड पर टाइप करो। चमकने वाली कुंजी अगली है!", copiarModelo: "हाथ की लिखावट", copiarTeclas: "कीबोर्ड की कुंजियाँ", copiarAqui: "यहाँ लिखो…", copiarProcura: "अरे! {l} कुंजी ढूँढो — वह कीबोर्ड पर चमक रही है।", copiarShift: "बड़ा अक्षर! ⇧ दबाए रखो और {l} कुंजी दबाओ।", copiarMorta: "पहले {s} कुंजी दबाओ, छोड़ो, फिर {l} कुंजी दबाओ।", copiarEspaco: "अब स्पेस! नीचे वाली लंबी कुंजी दबाओ।",
    certo: ['बहुत बढ़िया!', 'बिल्कुल सही!', 'शानदार!', 'वाह! सही जवाब!', 'कमाल!'],
    errado: ['अभी नहीं। फिर से सोचो।', 'लगभग! ध्यान से पढ़ो।', 'आराम से फिर कोशिश करो।'],
    animo: ['चलो खोज करें!', 'आराम से सोचो।', 'तुम कर सकते हो!', 'ध्यान से पढ़ो।'],
    primeira: 'पहली बार में! ⭐⭐⭐', conseguiste: 'तुमने कर दिखाया!', pensaOutra: 'हम्म… फिर से सोचो।', vamosVer: 'चलो साथ में देखें।',
    respostaCerta: 'सही उत्तर है «{r}»।', ordemCerta: 'सही क्रम है: «{r}»।', eVerdade: 'यह कथन सही है।', eFalso: 'यह कथन ग़लत है।',
    verdadeiro: '✅ सही', falso: '❌ ग़लत', quaseAcentos: 'लगभग! अक्षरों के ऊपर के चिह्न जाँचो।', quaseMaiuscula: 'लगभग! यह नाम बड़े अक्षर (कैपिटल) से शुरू होता है।',
    pecasVerdes: 'अभी नहीं। हरे टुकड़े सही जगह पर हैं।', falta: 'कमी है: {r}।',
    cPalavra: '«{p}» शब्द का प्रयोग करो', cMin: 'कम से कम {n} शब्द', cMaiuscula: 'बड़े अक्षर से शुरू', cPonto: '. ! या ? से ख़त्म',
    fraseCompleta: 'पूरा वाक्य!', ligaCom: '«{a}» की जोड़ी «{b}» है।', paresLigados: 'सभी जोड़ियाँ मिल गईं!', umPar: 'तुमने एक जोड़ी ढूँढ ली!',
    todosPares: 'तुमने सभी जोड़ियाँ ढूँढ लीं!', naoPar: 'यह जोड़ी नहीं है। याद रखो और फिर कोशिश करो।', arrumado: 'सब कुछ सही जगह!',
    tocaPrimeiro: 'पहले किसी शब्द को छुओ।', vaiPara: '«{a}» «{b}» वाले डिब्बे में जाता है।', parte: 'भाग {a} / {b}',
    escreveAqui: 'यहाँ लिखो', escreveFrase: 'अपना वाक्य यहाँ लिखो…', montagemVazia: 'टुकड़ों को सही क्रम में छुओ',
    semVoz: 'इस कंप्यूटर में पुर्तगाली आवाज़ नहीं है। शिक्षक से मदद माँगो।', letras: '{n} अक्षर',
    missoes: "🗺️ मिशन", escolheMissao: "एक मिशन चुनो", sugestao: "सुझाव", feita: "पूरा", bonusFechado: "मिशन पूरे करने पर बोनस चुनौतियाँ खुलेंगी।", apanhar: "✈️ पकड़ो!", i_buracos: "जब Ticl@s सही उत्तर दिखाए, तब उसे छुओ।", i_aviao: "विमान को सही उत्तर तक ले जाओ और «पकड़ो!» दबाओ।", resultado: "🏆 परिणाम देखें", subir: "ऊपर", descer: "नीचे"
  },
  ne: {
    criacao: "सिर्जना", i_desenhar: "तिमीलाई कस्तो लागेको छ छान र चित्र बनाऊ।", des_emocao: "तिमीलाई कस्तो लागेको छ?", des_tela: "तिम्रो क्यानभास", des_limpar: "सबै मेटाउन फेरि छोऊ।", des_feito: "सकियो", des_pronto: "तिम्रो चित्र तयार छ!", des_mudar: "भावना बदल",
    ola: 'नमस्ते! म Ticl@s हुँ।', ondeJogar: 'हामी कहाँ खेल्ने?', quadro: '🖥️ अन्तरक्रियात्मक बोर्ड', quadroSub: 'ठूला बटन, आवाज र वाचन',
    computador: '💻 कम्प्युटर', computadorSub: 'हरेक विद्यार्थी आफ्नै कम्प्युटरमा, आवाज बिना', comoJogar: 'हामी कसरी खेल्ने?',
    turma: '👥 कक्षा मोड', turmaSub: 'सबै चुनौतीहरू', apoio: '🤝 सहयोग मोड', apoioSub: 'कम विकल्प र धेरै सङ्केत',
    numero: 'विद्यार्थी नम्बर (ऐच्छिक):', comecar: '▶ सुरु गर', continuarOnde: '↺ रोकेको ठाउँबाट जारी राख', lingua: 'भाषा',
    ronda: 'चरण {a} / {b}', rondaBonus: 'बोनस {a} / {b}', aquecimento: 'तयारी', desafios: 'चुनौतीहरू', escrita: 'लेखन', bonus: 'बोनस',
    anterior: '◀ पछाडि', inicio: '🏠 सुरुवात', proximo: 'अगाडि ▶', terminar: 'सकाउ ▶', continuar: 'जारी राख ▶', confirmar: 'जाँच',
    pista: '💡 सङ्केत माग', ouvir: 'सुन', ouvirOutra: '🔊 सुन', devagar: '🐢 बिस्तारै',
    rondaConcluida: 'चरण पूरा भयो!', estrelasRonda: 'यो चरणमा तिमीले {b} मध्ये {a} तारा जित्यौ।', repetirRonda: '🔁 चरण दोहोर्‍याउ',
    proximaRonda: 'अर्को चरण ▶', verResultado: 'नतिजा हेर ▶', missao: 'मिसन पूरा भयो!', bonusFeitos: 'बोनस चुनौतीहरू पूरा भए!',
    estrelasTotal: 'तिमीले {b} मध्ये {a} तारा जित्यौ।', tuasFrases: 'तिम्रा वाक्यहरू:', certificado: '🏅 प्रमाणपत्र', desafiosBonus: '⭐ बोनस चुनौतीहरू', outraVez: '🔁 फेरि खेल',
    i_escolher: 'सही उत्तर छान।', i_verdadeiro_falso: 'ध्यान दिएर पढ: सही कि गलत?', i_completar: 'छुटेको शब्दले वाक्य पूरा गर।',
    i_escrever: 'उत्तर लेख र «जाँच» थिच।', i_frase: 'पूरा वाक्य लेख र «जाँच» थिच।',
    i_pares: 'बायाँपट्टिको एउटा छोऊ, त्यसपछि दायाँपट्टि त्यसको जोडी छोऊ।', i_memoria: 'एक पटकमा दुईवटा कार्ड पल्टाऊ र जोडी खोज।',
    i_classificar: 'एउटा शब्द छोऊ, त्यसपछि सही बाकस छोऊ।', i_ordenar: 'टुक्राहरू सही क्रममा छोऊ।', i_ditado: 'शब्द सुन र लेख।',
    i_puzzle: "दुईवटा टुक्रा छोएर ठाउँ साट (वा तान) र चित्र पूरा गर।", i_pontos: "अङ्कको क्रममा थोप्लाहरू जोड: 1, 2, 3…", i_apanhar: "टोकरी सार्न माउस (वा ← → तीर) चलाऊ। सही मात्र समात!", i_percurso: "किबोर्डका तीरले Ticl@s लाई सार। सही जम्मा गर र 🌰 सम्म पुग!", puzzle_pergunta: "यो कुन अक्षरबाट सुरु हुन्छ?", pontos_segue: "अङ्क {n} खोज।", pontos_descobre: "तिमीले अक्षर {l} पत्ता लगायौ!", apanhar_errada: "ओहो! त्यो समात्नु हुँदैनथ्यो।", percurso_errada: "त्यो होइन! अर्को बाटो खोज।", percurso_bloqueado: "त्यताबाट जान मिल्दैन।", percurso_falta: "झोलामा अझै {n} बाँकी छन्!", percurso_saida: "सबै भयो! अब 🌰 सम्म जाऊ",
    i_copiar: "हातले लेखेको शब्द हेर र किबोर्डमा टाइप गर। चम्किने कुञ्जी अर्को हो!", copiarModelo: "हातको लेखाइ", copiarTeclas: "किबोर्डका कुञ्जीहरू", copiarAqui: "यहाँ लेख…", copiarProcura: "ओहो! {l} कुञ्जी खोज — त्यो किबोर्डमा चम्किरहेको छ।", copiarShift: "ठूलो अक्षर! ⇧ थिचिराख र {l} कुञ्जी थिच।", copiarMorta: "पहिले {s} कुञ्जी थिच, छोड, अनि {l} कुञ्जी थिच।", copiarEspaco: "अब स्पेस! तलको लामो कुञ्जी थिच।",
    certo: ['धेरै राम्रो!', 'ठ्याक्कै!', 'उत्कृष्ट!', 'वाह! सही भयो!', 'अद्भुत!'],
    errado: ['अझै भएन। फेरि सोच।', 'लगभग! ध्यान दिएर पढ।', 'शान्त भएर फेरि प्रयास गर।'],
    animo: ['खोज गरौँ!', 'शान्त भएर सोच।', 'तिमी सक्छौ!', 'ध्यान दिएर पढ।'],
    primeira: 'पहिलो पटकमै! ⭐⭐⭐', conseguiste: 'तिमीले गर्‍यौ!', pensaOutra: 'हम्म… फेरि सोच।', vamosVer: 'सँगै हेरौँ।',
    respostaCerta: 'सही उत्तर «{r}» हो।', ordemCerta: 'सही क्रम: «{r}»।', eVerdade: 'यो भनाइ सही हो।', eFalso: 'यो भनाइ गलत हो।',
    verdadeiro: '✅ सही', falso: '❌ गलत', quaseAcentos: 'लगभग! अक्षरमाथिका चिह्न जाँच।', quaseMaiuscula: 'लगभग! यो नाम ठूलो अक्षरबाट सुरु हुन्छ।',
    pecasVerdes: 'अझै भएन। हरिया टुक्रा सही ठाउँमा छन्।', falta: 'नपुगेको: {r}।',
    cPalavra: '«{p}» शब्द प्रयोग गर', cMin: 'कम्तीमा {n} शब्द', cMaiuscula: 'ठूलो अक्षरबाट सुरु', cPonto: '. ! वा ? ले अन्त्य',
    fraseCompleta: 'पूरा वाक्य!', ligaCom: '«{a}» को जोडी «{b}» हो।', paresLigados: 'सबै जोडी मिले!', umPar: 'तिमीले एउटा जोडी भेट्टायौ!',
    todosPares: 'तिमीले सबै जोडी भेट्टायौ!', naoPar: 'यो जोडी होइन। सम्झ र फेरि प्रयास गर।', arrumado: 'सबै मिलाइयो!',
    tocaPrimeiro: 'पहिले एउटा शब्द छोऊ।', vaiPara: '«{a}» «{b}» बाकसमा जान्छ।', parte: 'भाग {a} / {b}',
    escreveAqui: 'यहाँ लेख', escreveFrase: 'आफ्नो वाक्य यहाँ लेख…', montagemVazia: 'टुक्राहरू सही क्रममा छोऊ',
    semVoz: 'यो कम्प्युटरमा पोर्चुगिज आवाज छैन। शिक्षकलाई सोध।', letras: '{n} अक्षर',
    missoes: "🗺️ मिसनहरू", escolheMissao: "एउटा मिसन छान", sugestao: "सुझाव", feita: "सकियो", bonusFechado: "मिसनहरू सकेपछि बोनस चुनौतीहरू खुल्छन्।", apanhar: "✈️ समात!", i_buracos: "Ticl@s ले सही उत्तर देखाउँदा उसलाई छोऊ।", i_aviao: "विमानलाई सही उत्तरसम्म लैजाऊ र «समात!» थिच।", resultado: "🏆 नतिजा हेर", subir: "माथि", descer: "तल"
  }
};

/* ---------- Matemática (V3.4): MAB, setas, reta numérica, tabela do 100 ---------- */
Object.assign(T.pt, {
  i_mab_construir: 'Usa as peças do MAB para representar o número.', i_mab_ler: 'Que número mostra o MAB? Escreve-o.',
  i_cadeia: 'Segue as setas e escreve os números que faltam.', i_reta_ler: 'Que número está na marca da seta?',
  i_reta_colocar: 'Toca no espaço da reta onde fica o número.', i_tabela: 'Completa a tabela do 100.',
  mab_c: 'Centenas', mab_d: 'Dezenas', mab_u: 'Unidades', mab_placa: 'placa', mab_barra: 'barra', mab_cubo: 'cubo',
  mab_juntarU: '10 cubos → 1 barra', mab_juntarD: '10 barras → 1 placa', mab_limpar: '🧹 Limpar', mab_tirar: 'Toca numa peça para a tirar.',
  mab_mostra: 'O teu MAB mostra {n}.', mab_mais: 'Precisas de mais peças.', mab_menos: 'Tens peças a mais.',
  mab_troca: 'O total está certo! Mas tens 10 ou mais peças iguais juntas: faz a troca com o botão amarelo.',
  mab_era: 'Era assim: {r}.', mab_total: 'Total', mab_ferramenta: 'MAB — material multibásico', mab_livre: 'Junta peças e descobre o número.',
  faltamCaixas: 'Ainda há {n} caixas por acertar. As certas ficaram verdes.', faltamCaixa1: 'Ainda há 1 caixa por acertar. As certas ficaram verdes.', vazias: 'Preenche todas as caixas antes de confirmar.',
  reta_segmento: 'Espaço entre {a} e {b}', reta_fica: '{n} fica entre {a} e {b}.'
});
Object.assign(T.en, { i_mab_construir: 'Use the base-ten blocks to show the number.', i_mab_ler: 'Which number do the blocks show? Write it.', i_cadeia: 'Follow the arrows and write the missing numbers.', i_reta_ler: 'Which number is at the arrow?', i_reta_colocar: 'Tap the part of the number line where the number goes.', i_tabela: 'Complete the hundred chart.', mab_c: 'Hundreds', mab_d: 'Tens', mab_u: 'Ones', mab_limpar: '🧹 Clear', mab_tirar: 'Tap a block to remove it.', faltamCaixas: '{n} box(es) still wrong. The right ones are green.', vazias: 'Fill in every box first.' });
Object.assign(T.es, { i_mab_construir: 'Usa los bloques para representar el número.', i_mab_ler: '¿Qué número muestran los bloques? Escríbelo.', i_cadeia: 'Sigue las flechas y escribe los números que faltan.', i_reta_ler: '¿Qué número está en la flecha?', i_reta_colocar: 'Toca el espacio de la recta donde va el número.', i_tabela: 'Completa la tabla del 100.', mab_c: 'Centenas', mab_d: 'Decenas', mab_u: 'Unidades', mab_limpar: '🧹 Borrar', mab_tirar: 'Toca una pieza para quitarla.', faltamCaixas: 'Aún hay {n} casilla(s) mal. Las correctas están en verde.', vazias: 'Rellena todas las casillas antes.' });
Object.assign(T.fr, { i_mab_construir: 'Utilise les blocs pour représenter le nombre.', i_mab_ler: 'Quel nombre montrent les blocs ? Écris-le.', i_cadeia: 'Suis les flèches et écris les nombres qui manquent.', i_reta_ler: 'Quel nombre est sous la flèche ?', i_reta_colocar: 'Touche l’espace de la droite où se trouve le nombre.', i_tabela: 'Complète le tableau des 100.', mab_c: 'Centaines', mab_d: 'Dizaines', mab_u: 'Unités', mab_limpar: '🧹 Effacer', mab_tirar: 'Touche un bloc pour l’enlever.', faltamCaixas: 'Encore {n} case(s) fausse(s). Les bonnes sont en vert.', vazias: 'Remplis toutes les cases d’abord.' });
Object.assign(T.de, { i_mab_construir: 'Lege die Zahl mit den Zehnersystem-Blöcken.', i_mab_ler: 'Welche Zahl zeigen die Blöcke? Schreib sie.', i_cadeia: 'Folge den Pfeilen und schreib die fehlenden Zahlen.', i_reta_ler: 'Welche Zahl ist beim Pfeil?', i_reta_colocar: 'Tippe auf den Abschnitt des Zahlenstrahls, wo die Zahl hingehört.', i_tabela: 'Ergänze die Hundertertafel.', mab_c: 'Hunderter', mab_d: 'Zehner', mab_u: 'Einer', mab_limpar: '🧹 Löschen', mab_tirar: 'Tippe auf einen Block, um ihn wegzunehmen.', faltamCaixas: 'Noch {n} Kästchen falsch. Die richtigen sind grün.', vazias: 'Fülle zuerst alle Kästchen aus.' });
Object.assign(T.it, { i_mab_construir: 'Usa i blocchi per rappresentare il numero.', i_mab_ler: 'Quale numero mostrano i blocchi? Scrivilo.', i_cadeia: 'Segui le frecce e scrivi i numeri che mancano.', i_reta_ler: 'Quale numero c’è sulla freccia?', i_reta_colocar: 'Tocca lo spazio della retta dove va il numero.', i_tabela: 'Completa la tabella del 100.', mab_c: 'Centinaia', mab_d: 'Decine', mab_u: 'Unità', mab_limpar: '🧹 Cancella', mab_tirar: 'Tocca un blocco per toglierlo.', faltamCaixas: 'Ancora {n} casella/e sbagliata/e. Quelle giuste sono verdi.', vazias: 'Riempi prima tutte le caselle.' });
Object.assign(T.uk, { i_mab_construir: 'Склади число з кубиків, стрижнів і пластин.', i_mab_ler: 'Яке число показують блоки? Напиши його.', i_cadeia: 'Іди за стрілками й напиши числа, яких бракує.', i_reta_ler: 'Яке число біля стрілки?', i_reta_colocar: 'Торкнися частини числової прямої, де стоїть число.', i_tabela: 'Заповни таблицю до 100.', mab_c: 'Сотні', mab_d: 'Десятки', mab_u: 'Одиниці', mab_limpar: '🧹 Очистити', mab_tirar: 'Торкнися блока, щоб його прибрати.', faltamCaixas: 'Ще {n} клітинок неправильно. Правильні — зелені.', vazias: 'Спочатку заповни всі клітинки.' });

/* Caderno do Ticl@s (V3.6) */
Object.assign(T.pt, { consulta: 'Caderno do Ticl@s', consultaSub: 'Tens dúvidas? Consulta aqui a matéria.', rever: 'Rever a matéria', indice: 'Índice', fechar: 'Fechar', pagina: 'Página {a} de {b}' });
Object.assign(T.en, { consulta: 'Ticl@s notebook', consultaSub: 'Not sure? Check the topic here.', rever: 'Review the topic', indice: 'Contents', fechar: 'Close', pagina: 'Page {a} of {b}' });
Object.assign(T.es, { consulta: 'Cuaderno de Ticl@s', consultaSub: '¿Tienes dudas? Consulta aquí el tema.', rever: 'Repasar el tema', indice: 'Índice', fechar: 'Cerrar', pagina: 'Página {a} de {b}' });
Object.assign(T.fr, { consulta: 'Cahier de Ticl@s', consultaSub: 'Un doute ? Consulte la leçon ici.', rever: 'Revoir la leçon', indice: 'Sommaire', fechar: 'Fermer', pagina: 'Page {a} sur {b}' });
Object.assign(T.de, { consulta: 'Ticl@s-Heft', consultaSub: 'Unsicher? Hier kannst du nachlesen.', rever: 'Thema wiederholen', indice: 'Inhalt', fechar: 'Schließen', pagina: 'Seite {a} von {b}' });
Object.assign(T.it, { consulta: 'Quaderno di Ticl@s', consultaSub: 'Hai dubbi? Consulta qui l’argomento.', rever: 'Ripassa l’argomento', indice: 'Indice', fechar: 'Chiudi', pagina: 'Pagina {a} di {b}' });
Object.assign(T.uk, { consulta: 'Зошит Ticl@s', consultaSub: 'Є сумніви? Переглянь тему тут.', rever: 'Повторити тему', indice: 'Зміст', fechar: 'Закрити', pagina: 'Сторінка {a} з {b}' });
Object.assign(T.hi, { consulta: 'Ticl@s की कॉपी', consultaSub: 'कोई संदेह है? यहाँ विषय देखो।', rever: 'विषय दोहराओ', indice: 'विषय-सूची', fechar: 'बंद करो', pagina: 'पृष्ठ {a} / {b}' });
Object.assign(T.ne, { consulta: 'Ticl@s को कापी', consultaSub: 'शङ्का छ? यहाँ विषय हेर।', rever: 'विषय दोहोर्याऊ', indice: 'विषयसूची', fechar: 'बन्द गर', pagina: 'पृष्ठ {a} / {b}' });

/* Animações (V3.7) */
Object.assign(T.pt, { filmeComecar: 'Começar a missão', filmeMissoes: 'Ver as missões', filmeVerOutra: 'Ver outra vez', filmeAnterior: 'Cena anterior', filmePausa: 'Pausa', filmeContinuar: 'Continuar', filmeSaltar: 'Saltar', filmeVer: 'Ver a animação', filmeAbertura: 'Abertura', filmeEspera: 'Vê a animação até ao fim para poderes começar.', filmeCena: 'Cena {a} de {b}' });
Object.assign(T.en, { filmeComecar: 'Start the mission', filmeMissoes: 'See the missions', filmeVerOutra: 'Watch again', filmeAnterior: 'Previous scene', filmePausa: 'Pause', filmeContinuar: 'Continue', filmeSaltar: 'Skip', filmeVer: 'Watch the animation', filmeAbertura: 'Introduction', filmeEspera: 'Watch the animation to the end to start.', filmeCena: 'Scene {a} of {b}' });
Object.assign(T.es, { filmeComecar: 'Empezar la misión', filmeMissoes: 'Ver las misiones', filmeVerOutra: 'Ver otra vez', filmeAnterior: 'Escena anterior', filmePausa: 'Pausa', filmeContinuar: 'Continuar', filmeSaltar: 'Saltar', filmeVer: 'Ver la animación', filmeAbertura: 'Introducción', filmeEspera: 'Mira la animación hasta el final para empezar.', filmeCena: 'Escena {a} de {b}' });
Object.assign(T.fr, { filmeComecar: 'Commencer la mission', filmeMissoes: 'Voir les missions', filmeVerOutra: 'Revoir', filmeAnterior: 'Scène précédente', filmePausa: 'Pause', filmeContinuar: 'Continuer', filmeSaltar: 'Passer', filmeVer: 'Voir l’animation', filmeAbertura: 'Introduction', filmeEspera: 'Regarde l’animation jusqu’à la fin pour commencer.', filmeCena: 'Scène {a} sur {b}' });
Object.assign(T.de, { filmeComecar: 'Mission starten', filmeMissoes: 'Zu den Missionen', filmeVerOutra: 'Nochmal ansehen', filmeAnterior: 'Vorherige Szene', filmePausa: 'Pause', filmeContinuar: 'Weiter', filmeSaltar: 'Überspringen', filmeVer: 'Animation ansehen', filmeAbertura: 'Einführung', filmeEspera: 'Sieh dir die Animation bis zum Ende an, dann kannst du starten.', filmeCena: 'Szene {a} von {b}' });
Object.assign(T.it, { filmeComecar: 'Inizia la missione', filmeMissoes: 'Vedi le missioni', filmeVerOutra: 'Rivedi', filmeAnterior: 'Scena precedente', filmePausa: 'Pausa', filmeContinuar: 'Continua', filmeSaltar: 'Salta', filmeVer: 'Guarda l’animazione', filmeAbertura: 'Introduzione', filmeEspera: 'Guarda l’animazione fino alla fine per iniziare.', filmeCena: 'Scena {a} di {b}' });
Object.assign(T.uk, { filmeComecar: 'Почати місію', filmeMissoes: 'Переглянути місії', filmeVerOutra: 'Переглянути ще раз', filmeAnterior: 'Попередня сцена', filmePausa: 'Пауза', filmeContinuar: 'Продовжити', filmeSaltar: 'Пропустити', filmeVer: 'Переглянути анімацію', filmeAbertura: 'Вступ', filmeEspera: 'Переглянь анімацію до кінця, щоб почати.', filmeCena: 'Сцена {a} з {b}' });
Object.assign(T.hi, { filmeComecar: 'मिशन शुरू करो', filmeMissoes: 'मिशन देखो', filmeVerOutra: 'फिर से देखो', filmeAnterior: 'पिछला दृश्य', filmePausa: 'रोको', filmeContinuar: 'जारी रखो', filmeSaltar: 'छोड़ो', filmeVer: 'एनिमेशन देखो', filmeAbertura: 'परिचय', filmeEspera: 'शुरू करने के लिए एनिमेशन अंत तक देखो।', filmeCena: 'दृश्य {a} / {b}' });
Object.assign(T.ne, { filmeComecar: 'मिसन सुरु गर', filmeMissoes: 'मिसनहरू हेर', filmeVerOutra: 'फेरि हेर', filmeAnterior: 'अघिल्लो दृश्य', filmePausa: 'रोक', filmeContinuar: 'जारी राख', filmeSaltar: 'छोड', filmeVer: 'एनिमेसन हेर', filmeAbertura: 'परिचय', filmeEspera: 'सुरु गर्न एनिमेसन अन्त्यसम्म हेर।', filmeCena: 'दृश्य {a} / {b}' });

/* Escape room (V3.8) */
Object.assign(T.pt, { escSala: 'Sala {n}', escChaves: 'Chaves', escChave: 'Encontraste uma chave!', escGuarda: 'Guarda esta letra: vais precisar dela no cadeado final.', escCadeado: 'Cadeado final', escCadeadoSub: 'Junta as letras das chaves e descobre a palavra secreta.', escAbrir: 'Abrir', escQuase: 'O cadeado não abriu. Experimenta outra ordem das letras.', escLivre: 'Conseguiste escapar!', escFechada: 'Abre primeiro a sala anterior', escProxima: 'Próxima sala' });
Object.assign(T.en, { escSala: 'Room {n}', escChaves: 'Keys', escChave: 'You found a key!', escGuarda: 'Keep this letter: you will need it for the final lock.', escCadeado: 'Final lock', escCadeadoSub: 'Put the key letters together and find the secret word.', escAbrir: 'Open', escQuase: 'The lock did not open. Try another order of the letters.', escLivre: 'You escaped!', escFechada: 'Open the previous room first', escProxima: 'Next room' });
Object.assign(T.es, { escSala: 'Sala {n}', escChaves: 'Llaves', escChave: '¡Has encontrado una llave!', escGuarda: 'Guarda esta letra: la necesitarás en el candado final.', escCadeado: 'Candado final', escCadeadoSub: 'Junta las letras de las llaves y descubre la palabra secreta.', escAbrir: 'Abrir', escQuase: 'El candado no se abrió. Prueba otro orden de las letras.', escLivre: '¡Has escapado!', escFechada: 'Abre primero la sala anterior', escProxima: 'Siguiente sala' });
Object.assign(T.fr, { escSala: 'Salle {n}', escChaves: 'Clés', escChave: 'Tu as trouvé une clé !', escGuarda: 'Garde cette lettre : tu en auras besoin pour le cadenas final.', escCadeado: 'Cadenas final', escCadeadoSub: 'Assemble les lettres des clés et trouve le mot secret.', escAbrir: 'Ouvrir', escQuase: 'Le cadenas ne s’est pas ouvert. Essaie un autre ordre des lettres.', escLivre: 'Tu t’es échappé !', escFechada: 'Ouvre d’abord la salle précédente', escProxima: 'Salle suivante' });
Object.assign(T.de, { escSala: 'Raum {n}', escChaves: 'Schlüssel', escChave: 'Du hast einen Schlüssel gefunden!', escGuarda: 'Merk dir diesen Buchstaben: Du brauchst ihn für das letzte Schloss.', escCadeado: 'Letztes Schloss', escCadeadoSub: 'Setze die Buchstaben der Schlüssel zusammen und finde das geheime Wort.', escAbrir: 'Öffnen', escQuase: 'Das Schloss ist nicht aufgegangen. Versuche eine andere Reihenfolge.', escLivre: 'Du bist entkommen!', escFechada: 'Öffne zuerst den vorherigen Raum', escProxima: 'Nächster Raum' });
Object.assign(T.it, { escSala: 'Stanza {n}', escChaves: 'Chiavi', escChave: 'Hai trovato una chiave!', escGuarda: 'Conserva questa lettera: ti servirà per il lucchetto finale.', escCadeado: 'Lucchetto finale', escCadeadoSub: 'Unisci le lettere delle chiavi e scopri la parola segreta.', escAbrir: 'Apri', escQuase: 'Il lucchetto non si è aperto. Prova un altro ordine delle lettere.', escLivre: 'Sei riuscito a scappare!', escFechada: 'Apri prima la stanza precedente', escProxima: 'Stanza successiva' });
Object.assign(T.uk, { escSala: 'Кімната {n}', escChaves: 'Ключі', escChave: 'Ти знайшов ключ!', escGuarda: 'Збережи цю літеру: вона знадобиться для останнього замка.', escCadeado: 'Останній замок', escCadeadoSub: 'Склади літери з ключів і знайди таємне слово.', escAbrir: 'Відкрити', escQuase: 'Замок не відкрився. Спробуй інший порядок літер.', escLivre: 'Тобі вдалося втекти!', escFechada: 'Спочатку відкрий попередню кімнату', escProxima: 'Наступна кімната' });
Object.assign(T.hi, { escSala: 'कमरा {n}', escChaves: 'चाबियाँ', escChave: 'तुम्हें एक चाबी मिली!', escGuarda: 'यह अक्षर याद रखो: आखिरी ताले के लिए इसकी ज़रूरत होगी।', escCadeado: 'आखिरी ताला', escCadeadoSub: 'चाबियों के अक्षर जोड़ो और गुप्त शब्द खोजो।', escAbrir: 'खोलो', escQuase: 'ताला नहीं खुला। अक्षरों का दूसरा क्रम आज़माओ।', escLivre: 'तुम बच निकले!', escFechada: 'पहले पिछला कमरा खोलो', escProxima: 'अगला कमरा' });
Object.assign(T.ne, { escSala: 'कोठा {n}', escChaves: 'साँचाहरू', escChave: 'तिमीले एउटा साँचो भेट्यौ!', escGuarda: 'यो अक्षर सम्झ: अन्तिम तालाका लागि चाहिन्छ।', escCadeado: 'अन्तिम ताला', escCadeadoSub: 'साँचाका अक्षरहरू जोड र गोप्य शब्द पत्ता लगाऊ।', escAbrir: 'खोल', escQuase: 'ताला खुलेन। अक्षरको अर्को क्रम प्रयास गर।', escLivre: 'तिमी भाग्न सफल भयौ!', escFechada: 'पहिले अघिल्लो कोठा खोल', escProxima: 'अर्को कोठा' });
T.pt.escAberta = 'Sala aberta!';
T.en.escAberta = 'Room unlocked!';
T.es.escAberta = '¡Sala abierta!';
T.fr.escAberta = 'Salle ouverte !';
T.de.escAberta = 'Raum geöffnet!';
T.it.escAberta = 'Stanza aperta!';
T.uk.escAberta = 'Кімнату відчинено!';
T.hi.escAberta = 'कमरा खुल गया!';
T.ne.escAberta = 'कोठा खुल्यो!';

/* algoritmo da adição com MAB (V3.9) */
Object.assign(T.pt, {
  i_algoritmo: 'Faz a conta em pé com o MAB: coluna a coluna, a começar pelas unidades.',
  alg_lista: 'Lista de compras', alg_total: 'Total', alg_juntos: 'Tudo junto', alg_conta: 'Conta em pé', alg_troca: 'troca',
  alg_passo: 'Passo {a} de {b}', alg_pergunta: 'Quanto custa a compra toda?', alg_vaiLabel: 'O que vai',
  alg_juntar_u: '⬇️ Juntar os cubos', alg_juntar_d: '⬇️ Juntar as barras', alg_juntar_c: '⬇️ Juntar as placas',
  alg_pJuntar_u: 'Começamos pelas unidades. Junta os cubos de todas as linhas em «Tudo junto».',
  alg_pJuntar_d: 'Agora as dezenas. Junta as barras em «Tudo junto».',
  alg_pJuntar_c: 'Por fim, as centenas. Junta as placas em «Tudo junto».',
  alg_pContar_u: 'Conta os cubos que estão em «Tudo junto». Quantos são?',
  alg_pContar_d: 'Conta as barras que estão em «Tudo junto» (também as que vieram da troca). Quantas são?',
  alg_pContar_c: 'Conta as placas que estão em «Tudo junto» (também as que vieram da troca). Quantas são?',
  alg_pl_u: 'cubos', alg_pl_d: 'barras', alg_pl_c: 'placas',
  alg_pDecidir: 'Há {n} {pecas} em «Tudo junto». Dá para fazer uma troca ou já podes escrever o algarismo?',
  alg_trocar_u: '🔄 Trocar 10 cubos por 1 barra', alg_trocar_d: '🔄 Trocar 10 barras por 1 placa',
  alg_escrever: '✏️ Escrever o algarismo', alg_pEscrever: 'Escreve na conta o algarismo das {col}.', alg_naConta: 'na conta',
  alg_naoTroca: 'Ainda não há 10. Com menos de 10 não se faz troca.',
  alg_aindaTroca: 'Há 10 ou mais! Primeiro faz a troca.',
  alg_trocou_u: '10 cubos = 1 barra. A barra vai para as dezenas. Em «Tudo junto» ficaram {n} cubos.',
  alg_trocou_d: '10 barras = 1 placa. A placa vai para as centenas. Ficaram {n} barras.',
  alg_vaiBalao: 'E vai {n}!',
  alg_contaMal: 'Ainda não. Conta outra vez com calma: {partes}.',
  alg_digitoMal: 'Ainda não. Olha para «Tudo junto»: quantas peças ficaram nesta coluna?',
  alg_digitoVai: 'O {n} já foi para a coluna seguinte (é o que «vai»). Escreve só as peças que ficaram.',
  alg_revela: 'Vamos ver juntos: são {n}.', alg_feito: 'Conta feita!', alg_custa: 'A compra custa {n}.',
  alg_pista_juntar: 'Carrega no botão amarelo para juntar as peças desta coluna.',
  alg_pista_contar: 'Conta devagar, uma peça de cada vez. As peças com contorno amarelo vieram da troca e também contam.',
  alg_pista_decidir: 'Com 10 ou mais peças iguais, faz uma troca. Com menos de 10, escreve o algarismo.',
  alg_pista_escrever: 'Escreve só um algarismo: o número de peças que ficaram nesta coluna.'
});
Object.assign(T.en, {
  i_algoritmo: 'Do the column addition with the blocks: one column at a time, starting with the ones.',
  alg_lista: 'Shopping list', alg_total: 'Total', alg_juntos: 'All together', alg_conta: 'Column addition', alg_troca: 'exchange',
  alg_passo: 'Step {a} of {b}', alg_pergunta: 'How much does everything cost?', alg_vaiLabel: 'Carried',
  alg_juntar_u: '⬇️ Put the cubes together', alg_juntar_d: '⬇️ Put the rods together', alg_juntar_c: '⬇️ Put the flats together',
  alg_pJuntar_u: 'Start with the ones. Move the cubes from every row into «All together».',
  alg_pJuntar_d: 'Now the tens. Move the rods into «All together».',
  alg_pJuntar_c: 'Last, the hundreds. Move the flats into «All together».',
  alg_pContar_u: 'Count the cubes in «All together». How many are there?',
  alg_pContar_d: 'Count the rods in «All together» (the exchanged ones too). How many?',
  alg_pContar_c: 'Count the flats in «All together» (the exchanged ones too). How many?',
  alg_pl_u: 'cubes', alg_pl_d: 'rods', alg_pl_c: 'flats',
  alg_pDecidir: 'There are {n} {pecas}. Can you make an exchange, or can you write the digit?',
  alg_trocar_u: '🔄 Exchange 10 cubes for 1 rod', alg_trocar_d: '🔄 Exchange 10 rods for 1 flat',
  alg_escrever: '✏️ Write the digit', alg_pEscrever: 'Write the {col} digit in the sum.', alg_naConta: 'in the sum',
  alg_naoTroca: 'There are fewer than 10. No exchange yet.', alg_aindaTroca: 'There are 10 or more! Exchange first.',
  alg_trocou_u: '10 cubes = 1 rod. The rod goes to the tens. {n} cubes are left.',
  alg_trocou_d: '10 rods = 1 flat. The flat goes to the hundreds. {n} rods are left.',
  alg_vaiBalao: 'Carry {n}!', alg_contaMal: 'Not yet. Count again calmly: {partes}.',
  alg_digitoMal: 'Not yet. Look at «All together»: how many pieces are left in this column?',
  alg_digitoVai: 'The {n} has already gone to the next column (it is carried). Write only the pieces that are left.',
  alg_revela: 'Let’s look together: it is {n}.', alg_feito: 'Sum done!', alg_custa: 'The shopping costs {n}.',
  alg_pista_juntar: 'Press the yellow button to put this column’s pieces together.',
  alg_pista_contar: 'Count slowly, one piece at a time. Pieces with a yellow outline came from an exchange and count too.',
  alg_pista_decidir: 'With 10 or more equal pieces, exchange. With fewer than 10, write the digit.',
  alg_pista_escrever: 'Write only one digit: the number of pieces left in this column.'
});
Object.assign(T.es, {
  i_algoritmo: 'Haz la suma en columna con los bloques: columna a columna, empezando por las unidades.',
  alg_lista: 'Lista de la compra', alg_total: 'Total', alg_juntos: 'Todo junto', alg_conta: 'Suma en columna', alg_troca: 'cambio',
  alg_passo: 'Paso {a} de {b}', alg_pergunta: '¿Cuánto cuesta toda la compra?', alg_vaiLabel: 'Lo que llevas',
  alg_juntar_u: '⬇️ Juntar los cubos', alg_juntar_d: '⬇️ Juntar las barras', alg_juntar_c: '⬇️ Juntar las placas',
  alg_pJuntar_u: 'Empezamos por las unidades. Junta los cubos de todas las filas en «Todo junto».',
  alg_pJuntar_d: 'Ahora las decenas. Junta las barras en «Todo junto».',
  alg_pJuntar_c: 'Por último, las centenas. Junta las placas en «Todo junto».',
  alg_pContar_u: 'Cuenta los cubos de «Todo junto». ¿Cuántos hay?',
  alg_pContar_d: 'Cuenta las barras de «Todo junto» (también las del cambio). ¿Cuántas hay?',
  alg_pContar_c: 'Cuenta las placas de «Todo junto» (también las del cambio). ¿Cuántas hay?',
  alg_pl_u: 'cubos', alg_pl_d: 'barras', alg_pl_c: 'placas',
  alg_pDecidir: 'Hay {n} {pecas}. ¿Puedes hacer un cambio o ya puedes escribir la cifra?',
  alg_trocar_u: '🔄 Cambiar 10 cubos por 1 barra', alg_trocar_d: '🔄 Cambiar 10 barras por 1 placa',
  alg_escrever: '✏️ Escribir la cifra', alg_pEscrever: 'Escribe en la suma la cifra de las {col}.', alg_naConta: 'en la suma',
  alg_naoTroca: 'Todavía no hay 10. Con menos de 10 no se cambia.', alg_aindaTroca: '¡Hay 10 o más! Primero haz el cambio.',
  alg_trocou_u: '10 cubos = 1 barra. La barra va a las decenas. Quedan {n} cubos.',
  alg_trocou_d: '10 barras = 1 placa. La placa va a las centenas. Quedan {n} barras.',
  alg_vaiBalao: '¡Y llevo {n}!', alg_contaMal: 'Todavía no. Cuenta otra vez con calma: {partes}.',
  alg_digitoMal: 'Todavía no. Mira «Todo junto»: ¿cuántas piezas quedan en esta columna?',
  alg_digitoVai: 'El {n} ya pasó a la columna siguiente (es lo que llevas). Escribe solo las piezas que quedan.',
  alg_revela: 'Veámoslo juntos: son {n}.', alg_feito: '¡Suma hecha!', alg_custa: 'La compra cuesta {n}.',
  alg_pista_juntar: 'Pulsa el botón amarillo para juntar las piezas de esta columna.',
  alg_pista_contar: 'Cuenta despacio, pieza a pieza. Las piezas con borde amarillo vienen del cambio y también cuentan.',
  alg_pista_decidir: 'Con 10 o más piezas iguales, cambia. Con menos de 10, escribe la cifra.',
  alg_pista_escrever: 'Escribe una sola cifra: las piezas que quedan en esta columna.'
});
Object.assign(T.fr, {
  i_algoritmo: 'Pose l’addition avec les blocs : colonne par colonne, en commençant par les unités.',
  alg_lista: 'Liste de courses', alg_total: 'Total', alg_juntos: 'Tout ensemble', alg_conta: 'Addition posée', alg_troca: 'échange',
  alg_passo: 'Étape {a} sur {b}', alg_pergunta: 'Combien coûtent toutes les courses ?', alg_vaiLabel: 'Retenue',
  alg_juntar_u: '⬇️ Réunir les cubes', alg_juntar_d: '⬇️ Réunir les barres', alg_juntar_c: '⬇️ Réunir les plaques',
  alg_pJuntar_u: 'On commence par les unités. Réunis les cubes de toutes les lignes dans « Tout ensemble ».',
  alg_pJuntar_d: 'Maintenant les dizaines. Réunis les barres dans « Tout ensemble ».',
  alg_pJuntar_c: 'Enfin, les centaines. Réunis les plaques dans « Tout ensemble ».',
  alg_pContar_u: 'Compte les cubes dans « Tout ensemble ». Combien y en a-t-il ?',
  alg_pContar_d: 'Compte les barres dans « Tout ensemble » (aussi celles de l’échange). Combien ?',
  alg_pContar_c: 'Compte les plaques dans « Tout ensemble » (aussi celles de l’échange). Combien ?',
  alg_pl_u: 'cubes', alg_pl_d: 'barres', alg_pl_c: 'plaques',
  alg_pDecidir: 'Il y a {n} {pecas}. Peux-tu faire un échange ou écrire le chiffre ?',
  alg_trocar_u: '🔄 Échanger 10 cubes contre 1 barre', alg_trocar_d: '🔄 Échanger 10 barres contre 1 plaque',
  alg_escrever: '✏️ Écrire le chiffre', alg_pEscrever: 'Écris le chiffre des {col} dans l’addition.', alg_naConta: 'dans l’addition',
  alg_naoTroca: 'Il n’y en a pas encore 10. Pas d’échange.', alg_aindaTroca: 'Il y en a 10 ou plus ! Fais d’abord l’échange.',
  alg_trocou_u: '10 cubes = 1 barre. La barre va dans les dizaines. Il reste {n} cubes.',
  alg_trocou_d: '10 barres = 1 plaque. La plaque va dans les centaines. Il reste {n} barres.',
  alg_vaiBalao: 'Je retiens {n} !', alg_contaMal: 'Pas encore. Recompte calmement : {partes}.',
  alg_digitoMal: 'Pas encore. Regarde « Tout ensemble » : combien de pièces restent dans cette colonne ?',
  alg_digitoVai: 'Le {n} est déjà parti dans la colonne suivante (c’est la retenue). Écris seulement les pièces qui restent.',
  alg_revela: 'Regardons ensemble : c’est {n}.', alg_feito: 'Addition terminée !', alg_custa: 'Les courses coûtent {n}.',
  alg_pista_juntar: 'Appuie sur le bouton jaune pour réunir les pièces de cette colonne.',
  alg_pista_contar: 'Compte lentement, une pièce à la fois. Les pièces au contour jaune viennent d’un échange et comptent aussi.',
  alg_pista_decidir: 'Avec 10 pièces pareilles ou plus, fais un échange. Avec moins de 10, écris le chiffre.',
  alg_pista_escrever: 'Écris un seul chiffre : le nombre de pièces qui restent dans cette colonne.'
});
Object.assign(T.de, {
  i_algoritmo: 'Rechne die schriftliche Addition mit den Blöcken: Spalte für Spalte, zuerst die Einer.',
  alg_lista: 'Einkaufsliste', alg_total: 'Summe', alg_juntos: 'Alles zusammen', alg_conta: 'Schriftliche Addition', alg_troca: 'Tausch',
  alg_passo: 'Schritt {a} von {b}', alg_pergunta: 'Wie viel kostet der ganze Einkauf?', alg_vaiLabel: 'Übertrag',
  alg_juntar_u: '⬇️ Würfel zusammenlegen', alg_juntar_d: '⬇️ Stangen zusammenlegen', alg_juntar_c: '⬇️ Platten zusammenlegen',
  alg_pJuntar_u: 'Wir beginnen mit den Einern. Lege die Würfel aller Zeilen in «Alles zusammen».',
  alg_pJuntar_d: 'Jetzt die Zehner. Lege die Stangen in «Alles zusammen».',
  alg_pJuntar_c: 'Zum Schluss die Hunderter. Lege die Platten in «Alles zusammen».',
  alg_pContar_u: 'Zähle die Würfel in «Alles zusammen». Wie viele sind es?',
  alg_pContar_d: 'Zähle die Stangen in «Alles zusammen» (auch die getauschten). Wie viele?',
  alg_pContar_c: 'Zähle die Platten in «Alles zusammen» (auch die getauschten). Wie viele?',
  alg_pl_u: 'Würfel', alg_pl_d: 'Stangen', alg_pl_c: 'Platten',
  alg_pDecidir: 'Es sind {n} {pecas}. Kannst du tauschen oder die Ziffer schreiben?',
  alg_trocar_u: '🔄 10 Würfel gegen 1 Stange tauschen', alg_trocar_d: '🔄 10 Stangen gegen 1 Platte tauschen',
  alg_escrever: '✏️ Ziffer schreiben', alg_pEscrever: 'Schreib die Ziffer dieser Spalte in die Rechnung.', alg_naConta: 'in der Rechnung',
  alg_naoTroca: 'Es sind noch keine 10. Kein Tausch.', alg_aindaTroca: 'Es sind 10 oder mehr! Zuerst tauschen.',
  alg_trocou_u: '10 Würfel = 1 Stange. Die Stange geht zu den Zehnern. Es bleiben {n} Würfel.',
  alg_trocou_d: '10 Stangen = 1 Platte. Die Platte geht zu den Hundertern. Es bleiben {n} Stangen.',
  alg_vaiBalao: '{n} gemerkt!', alg_contaMal: 'Noch nicht. Zähl noch einmal in Ruhe: {partes}.',
  alg_digitoMal: 'Noch nicht. Schau auf «Alles zusammen»: Wie viele Teile bleiben in dieser Spalte?',
  alg_digitoVai: 'Die {n} ist schon in die nächste Spalte gegangen (Übertrag). Schreib nur die Teile, die bleiben.',
  alg_revela: 'Schauen wir zusammen: Es sind {n}.', alg_feito: 'Rechnung fertig!', alg_custa: 'Der Einkauf kostet {n}.',
  alg_pista_juntar: 'Drück den gelben Knopf, um die Teile dieser Spalte zusammenzulegen.',
  alg_pista_contar: 'Zähl langsam, ein Teil nach dem anderen. Teile mit gelbem Rand kommen vom Tausch und zählen auch.',
  alg_pista_decidir: 'Bei 10 oder mehr gleichen Teilen tauschen. Bei weniger als 10 die Ziffer schreiben.',
  alg_pista_escrever: 'Schreib nur eine Ziffer: wie viele Teile in dieser Spalte bleiben.'
});
Object.assign(T.it, {
  i_algoritmo: 'Fai l’addizione in colonna con i blocchi: colonna per colonna, iniziando dalle unità.',
  alg_lista: 'Lista della spesa', alg_total: 'Totale', alg_juntos: 'Tutto insieme', alg_conta: 'Addizione in colonna', alg_troca: 'cambio',
  alg_passo: 'Passo {a} di {b}', alg_pergunta: 'Quanto costa tutta la spesa?', alg_vaiLabel: 'Riporto',
  alg_juntar_u: '⬇️ Unisci i cubetti', alg_juntar_d: '⬇️ Unisci le barre', alg_juntar_c: '⬇️ Unisci le piastre',
  alg_pJuntar_u: 'Iniziamo dalle unità. Porta i cubetti di tutte le righe in «Tutto insieme».',
  alg_pJuntar_d: 'Ora le decine. Porta le barre in «Tutto insieme».',
  alg_pJuntar_c: 'Infine le centinaia. Porta le piastre in «Tutto insieme».',
  alg_pContar_u: 'Conta i cubetti in «Tutto insieme». Quanti sono?',
  alg_pContar_d: 'Conta le barre in «Tutto insieme» (anche quelle del cambio). Quante sono?',
  alg_pContar_c: 'Conta le piastre in «Tutto insieme» (anche quelle del cambio). Quante sono?',
  alg_pl_u: 'cubetti', alg_pl_d: 'barre', alg_pl_c: 'piastre',
  alg_pDecidir: 'Ci sono {n} {pecas}. Puoi fare un cambio o scrivere la cifra?',
  alg_trocar_u: '🔄 Cambia 10 cubetti con 1 barra', alg_trocar_d: '🔄 Cambia 10 barre con 1 piastra',
  alg_escrever: '✏️ Scrivi la cifra', alg_pEscrever: 'Scrivi nell’addizione la cifra delle {col}.', alg_naConta: 'nell’addizione',
  alg_naoTroca: 'Non ce ne sono ancora 10. Niente cambio.', alg_aindaTroca: 'Ce ne sono 10 o più! Prima fai il cambio.',
  alg_trocou_u: '10 cubetti = 1 barra. La barra va nelle decine. Restano {n} cubetti.',
  alg_trocou_d: '10 barre = 1 piastra. La piastra va nelle centinaia. Restano {n} barre.',
  alg_vaiBalao: 'Riporto {n}!', alg_contaMal: 'Non ancora. Conta di nuovo con calma: {partes}.',
  alg_digitoMal: 'Non ancora. Guarda «Tutto insieme»: quanti pezzi restano in questa colonna?',
  alg_digitoVai: 'Il {n} è già andato nella colonna successiva (è il riporto). Scrivi solo i pezzi che restano.',
  alg_revela: 'Vediamo insieme: sono {n}.', alg_feito: 'Addizione fatta!', alg_custa: 'La spesa costa {n}.',
  alg_pista_juntar: 'Premi il pulsante giallo per unire i pezzi di questa colonna.',
  alg_pista_contar: 'Conta piano, un pezzo alla volta. I pezzi con il bordo giallo vengono dal cambio e contano anche loro.',
  alg_pista_decidir: 'Con 10 o più pezzi uguali, fai un cambio. Con meno di 10, scrivi la cifra.',
  alg_pista_escrever: 'Scrivi una sola cifra: quanti pezzi restano in questa colonna.'
});
Object.assign(T.uk, {
  i_algoritmo: 'Додавай у стовпчик із блоками: стовпчик за стовпчиком, починаючи з одиниць.',
  alg_lista: 'Список покупок', alg_total: 'Разом', alg_juntos: 'Усе разом', alg_conta: 'Додавання в стовпчик', alg_troca: 'обмін',
  alg_passo: 'Крок {a} з {b}', alg_pergunta: 'Скільки коштують усі покупки?', alg_vaiLabel: 'Перенесення',
  alg_juntar_u: '⬇️ Зібрати кубики', alg_juntar_d: '⬇️ Зібрати стрижні', alg_juntar_c: '⬇️ Зібрати пластини',
  alg_pJuntar_u: 'Починаємо з одиниць. Збери кубики з усіх рядків у «Усе разом».',
  alg_pJuntar_d: 'Тепер десятки. Збери стрижні в «Усе разом».',
  alg_pJuntar_c: 'Нарешті сотні. Збери пластини в «Усе разом».',
  alg_pContar_u: 'Порахуй кубики в «Усе разом». Скільки їх?',
  alg_pContar_d: 'Порахуй стрижні в «Усе разом» (і ті, що з обміну). Скільки їх?',
  alg_pContar_c: 'Порахуй пластини в «Усе разом» (і ті, що з обміну). Скільки їх?',
  alg_pl_u: 'кубиків', alg_pl_d: 'стрижнів', alg_pl_c: 'пластин',
  alg_pDecidir: 'Тут {n} {pecas}. Можна зробити обмін чи вже писати цифру?',
  alg_trocar_u: '🔄 Обміняти 10 кубиків на 1 стрижень', alg_trocar_d: '🔄 Обміняти 10 стрижнів на 1 пластину',
  alg_escrever: '✏️ Написати цифру', alg_pEscrever: 'Напиши в прикладі цифру цього розряду.', alg_naConta: 'у прикладі',
  alg_naoTroca: 'Ще немає 10. Обміну не робимо.', alg_aindaTroca: 'Тут 10 або більше! Спочатку зроби обмін.',
  alg_trocou_u: '10 кубиків = 1 стрижень. Стрижень іде до десятків. Залишилося: {n}.',
  alg_trocou_d: '10 стрижнів = 1 пластина. Пластина іде до сотень. Залишилося: {n}.',
  alg_vaiBalao: '{n} переносимо!', alg_contaMal: 'Ще ні. Порахуй ще раз спокійно: {partes}.',
  alg_digitoMal: 'Ще ні. Подивись на «Усе разом»: скільки частин залишилося в цьому стовпчику?',
  alg_digitoVai: '{n} уже перейшло в наступний стовпчик (це перенесення). Напиши тільки те, що залишилося.',
  alg_revela: 'Подивімося разом: це {n}.', alg_feito: 'Приклад розв’язано!', alg_custa: 'Покупки коштують {n}.',
  alg_pista_juntar: 'Натисни жовту кнопку, щоб зібрати частини цього стовпчика.',
  alg_pista_contar: 'Рахуй повільно, по одній частині. Частини з жовтою рамкою прийшли з обміну, їх теж рахуємо.',
  alg_pista_decidir: 'Якщо однакових частин 10 або більше, обміняй. Якщо менше 10, напиши цифру.',
  alg_pista_escrever: 'Напиши тільки одну цифру: скільки частин залишилося в цьому стовпчику.'
});
Object.assign(T.hi, {
  i_algoritmo: 'ब्लॉकों से खड़ा जोड़ करो: एक-एक कॉलम, इकाई से शुरू करो।',
  alg_lista: 'खरीदारी की सूची', alg_total: 'कुल', alg_juntos: 'सब एक साथ', alg_conta: 'खड़ा जोड़', alg_troca: 'अदला-बदली',
  alg_passo: 'चरण {a} / {b}', alg_pergunta: 'पूरी खरीदारी कितने की है?', alg_vaiLabel: 'हासिल',
  alg_juntar_u: '⬇️ घन जोड़ो', alg_juntar_d: '⬇️ छड़ें जोड़ो', alg_juntar_c: '⬇️ प्लेटें जोड़ो',
  alg_pJuntar_u: 'इकाई से शुरू करो। सभी पंक्तियों के घन «सब एक साथ» में रखो।',
  alg_pJuntar_d: 'अब दहाई। छड़ें «सब एक साथ» में रखो।',
  alg_pJuntar_c: 'अंत में सैकड़ा। प्लेटें «सब एक साथ» में रखो।',
  alg_pContar_u: '«सब एक साथ» में घन गिनो। कितने हैं?',
  alg_pContar_d: '«सब एक साथ» में छड़ें गिनो (अदला-बदली वाली भी)। कितनी हैं?',
  alg_pContar_c: '«सब एक साथ» में प्लेटें गिनो (अदला-बदली वाली भी)। कितनी हैं?',
  alg_pl_u: 'घन', alg_pl_d: 'छड़ें', alg_pl_c: 'प्लेटें',
  alg_pDecidir: '{n} {pecas} हैं। अदला-बदली करोगे या अंक लिखोगे?',
  alg_trocar_u: '🔄 10 घन के बदले 1 छड़', alg_trocar_d: '🔄 10 छड़ों के बदले 1 प्लेट',
  alg_escrever: '✏️ अंक लिखो', alg_pEscrever: 'इस कॉलम का अंक जोड़ में लिखो।', alg_naConta: 'जोड़ में',
  alg_naoTroca: 'अभी 10 नहीं हैं। अदला-बदली नहीं होगी।', alg_aindaTroca: '10 या ज़्यादा हैं! पहले अदला-बदली करो।',
  alg_trocou_u: '10 घन = 1 छड़। छड़ दहाई में जाती है। {n} घन बचे।',
  alg_trocou_d: '10 छड़ें = 1 प्लेट। प्लेट सैकड़े में जाती है। {n} छड़ें बचीं।',
  alg_vaiBalao: '{n} हासिल!', alg_contaMal: 'अभी नहीं। आराम से फिर गिनो: {partes}।',
  alg_digitoMal: 'अभी नहीं। «सब एक साथ» देखो: इस कॉलम में कितने टुकड़े बचे?',
  alg_digitoVai: '{n} अगले कॉलम में चला गया (हासिल)। सिर्फ़ बचे हुए टुकड़े लिखो।',
  alg_revela: 'साथ में देखें: {n} हैं।', alg_feito: 'जोड़ पूरा!', alg_custa: 'खरीदारी {n} की है।',
  alg_pista_juntar: 'इस कॉलम के टुकड़े जोड़ने के लिए पीला बटन दबाओ।',
  alg_pista_contar: 'धीरे-धीरे एक-एक टुकड़ा गिनो। पीली किनारी वाले टुकड़े अदला-बदली से आए हैं, उन्हें भी गिनो।',
  alg_pista_decidir: '10 या ज़्यादा एक जैसे टुकड़े हों तो अदला-बदली करो। 10 से कम हों तो अंक लिखो।',
  alg_pista_escrever: 'सिर्फ़ एक अंक लिखो: इस कॉलम में कितने टुकड़े बचे।'
});
Object.assign(T.ne, {
  i_algoritmo: 'ब्लकहरूबाट ठाडो जोड गर: एक-एक स्तम्भ, एकाइबाट सुरु गर।',
  alg_lista: 'किनमेलको सूची', alg_total: 'जम्मा', alg_juntos: 'सबै सँगै', alg_conta: 'ठाडो जोड', alg_troca: 'साटासाट',
  alg_passo: 'चरण {a} / {b}', alg_pergunta: 'सबै किनमेल कति पर्छ?', alg_vaiLabel: 'हात लागेको',
  alg_juntar_u: '⬇️ घनहरू जोड', alg_juntar_d: '⬇️ डण्डाहरू जोड', alg_juntar_c: '⬇️ पातहरू जोड',
  alg_pJuntar_u: 'एकाइबाट सुरु गर। सबै पङ्क्तिका घनहरू «सबै सँगै» मा राख।',
  alg_pJuntar_d: 'अब दहाइ। डण्डाहरू «सबै सँगै» मा राख।',
  alg_pJuntar_c: 'अन्त्यमा सय। पातहरू «सबै सँगै» मा राख।',
  alg_pContar_u: '«सबै सँगै» मा घनहरू गन। कति छन्?',
  alg_pContar_d: '«सबै सँगै» मा डण्डाहरू गन (साटेका पनि)। कति छन्?',
  alg_pContar_c: '«सबै सँगै» मा पातहरू गन (साटेका पनि)। कति छन्?',
  alg_pl_u: 'घन', alg_pl_d: 'डण्डा', alg_pl_c: 'पात',
  alg_pDecidir: '{n} {pecas} छन्। साटासाट गर्छौ कि अङ्क लेख्छौ?',
  alg_trocar_u: '🔄 10 घनको सट्टा 1 डण्डा', alg_trocar_d: '🔄 10 डण्डाको सट्टा 1 पात',
  alg_escrever: '✏️ अङ्क लेख', alg_pEscrever: 'यो स्तम्भको अङ्क जोडमा लेख।', alg_naConta: 'जोडमा',
  alg_naoTroca: 'अझै 10 छैनन्। साटासाट हुँदैन।', alg_aindaTroca: '10 वा बढी छन्! पहिले साटासाट गर।',
  alg_trocou_u: '10 घन = 1 डण्डा। डण्डा दहाइमा जान्छ। {n} घन बाँकी।',
  alg_trocou_d: '10 डण्डा = 1 पात। पात सयमा जान्छ। {n} डण्डा बाँकी।',
  alg_vaiBalao: '{n} हात लाग्यो!', alg_contaMal: 'अझै होइन। शान्तसँग फेरि गन: {partes}।',
  alg_digitoMal: 'अझै होइन। «सबै सँगै» हेर: यो स्तम्भमा कति टुक्रा बाँकी छन्?',
  alg_digitoVai: '{n} अर्को स्तम्भमा गइसक्यो (हात लागेको)। बाँकी टुक्रा मात्र लेख।',
  alg_revela: 'सँगै हेरौँ: {n} हो।', alg_feito: 'जोड सकियो!', alg_custa: 'किनमेल {n} पर्छ।',
  alg_pista_juntar: 'यो स्तम्भका टुक्रा जोड्न पहेँलो बटन थिच।',
  alg_pista_contar: 'बिस्तारै एक-एक टुक्रा गन। पहेँलो किनारा भएका टुक्रा साटासाटबाट आएका हुन्, ती पनि गन।',
  alg_pista_decidir: '10 वा बढी उस्तै टुक्रा भए साटासाट गर। 10 भन्दा कम भए अङ्क लेख।',
  alg_pista_escrever: 'एउटा मात्र अङ्क लेख: यो स्तम्भमा कति टुक्रा बाँकी छन्।'
});
Object.assign(T.hi, { mab_c: 'सैकड़ा', mab_d: 'दहाई', mab_u: 'इकाई' });
Object.assign(T.ne, { mab_c: 'सय', mab_d: 'दहाइ', mab_u: 'एकाइ' });

/* Animações opcionais (V3.10) */
Object.assign(T.pt, { filmeEscolha: 'Queres ver a animação com a matéria antes de começar?', filmeSim: 'Ver a animação' });
Object.assign(T.en, { filmeEscolha: 'Do you want to watch the animation about the topic before you start?', filmeSim: 'Watch the animation' });
Object.assign(T.es, { filmeEscolha: '¿Quieres ver la animación con el tema antes de empezar?', filmeSim: 'Ver la animación' });
Object.assign(T.fr, { filmeEscolha: 'Veux-tu voir l’animation sur la leçon avant de commencer ?', filmeSim: 'Voir l’animation' });
Object.assign(T.de, { filmeEscolha: 'Möchtest du vor dem Start die Animation zum Thema ansehen?', filmeSim: 'Animation ansehen' });
Object.assign(T.it, { filmeEscolha: 'Vuoi guardare l’animazione sull’argomento prima di iniziare?', filmeSim: 'Guarda l’animazione' });
Object.assign(T.uk, { filmeEscolha: 'Хочеш переглянути анімацію з темою перед початком?', filmeSim: 'Переглянути анімацію' });
Object.assign(T.hi, { filmeEscolha: 'क्या तुम शुरू करने से पहले विषय का एनिमेशन देखना चाहते हो?', filmeSim: 'एनिमेशन देखो' });
Object.assign(T.ne, { filmeEscolha: 'सुरु गर्नुअघि विषयको एनिमेसन हेर्न चाहन्छौ?', filmeSim: 'एनिमेसन हेर' });
T.pt.escPorAbrir = 'Por abrir';
T.en.escPorAbrir = 'Not opened yet';
T.es.escPorAbrir = 'Por abrir';
T.fr.escPorAbrir = 'À ouvrir';
T.de.escPorAbrir = 'Noch zu öffnen';
T.it.escPorAbrir = 'Da aprire';
T.uk.escPorAbrir = 'Ще не відчинено';
T.hi.escPorAbrir = 'अभी खोलना है';
T.ne.escPorAbrir = 'खोल्न बाँकी';

/* ---------- mapa de missões por ano (V3.12): caminho, serpentina e caderno ---------- */
(function () {
  const K = ['aSeguir', 'jogar', 'missaoDe', 'missoesFeitas', 'missaoFeita', 'maisMissoes', 'depoisTesouro', 'aqui', 'minhasMissoes', 'extraFim', 'abreDepois', 'tudoFeito', 'bonusFim', 'bonusNome'];
  const V = {
    pt: ['A seguir', '▶ Jogar', 'Missão {n} de {t}', '{n} missões feitas', '1 missão feita', 'Mais {n} missões até ao tesouro', 'A seguir: o tesouro 🎁', 'É aqui!', 'As minhas missões', '{n} missões extra · abrem no fim', 'Esta missão abre depois da anterior.', 'Missões concluídas!', 'O bónus abre no fim.', 'Bónus'],
    en: ['Next', '▶ Play', 'Mission {n} of {t}', '{n} missions done', '1 mission done', '{n} more missions to the treasure', 'Next: the treasure 🎁', "It's here!", 'My missions', '{n} extra missions · open at the end', 'This mission opens after the previous one.', 'Missions complete!', 'The bonus opens at the end.', 'Bonus'],
    es: ['Siguiente', '▶ Jugar', 'Misión {n} de {t}', '{n} misiones hechas', '1 misión hecha', '{n} misiones más hasta el tesoro', 'Después: el tesoro 🎁', '¡Es aquí!', 'Mis misiones', '{n} misiones extra · se abren al final', 'Esta misión se abre después de la anterior.', '¡Misiones completadas!', 'El bonus se abre al final.', 'Bonus'],
    fr: ['Ensuite', '▶ Jouer', 'Mission {n} sur {t}', '{n} missions terminées', '1 mission terminée', 'Encore {n} missions jusqu’au trésor', 'Ensuite : le trésor 🎁', 'C’est ici !', 'Mes missions', '{n} missions bonus · à la fin', 'Cette mission s’ouvre après la précédente.', 'Missions terminées !', 'Le bonus s’ouvre à la fin.', 'Bonus'],
    de: ['Als Nächstes', '▶ Spielen', 'Mission {n} von {t}', '{n} Missionen geschafft', '1 Mission geschafft', 'Noch {n} Missionen bis zum Schatz', 'Dann: der Schatz 🎁', 'Hier ist es!', 'Meine Missionen', '{n} Extra-Missionen · am Ende', 'Diese Mission öffnet sich nach der vorherigen.', 'Missionen geschafft!', 'Der Bonus öffnet sich am Ende.', 'Bonus'],
    it: ['Prossima', '▶ Gioca', 'Missione {n} di {t}', '{n} missioni fatte', '1 missione fatta', 'Ancora {n} missioni fino al tesoro', 'Poi: il tesoro 🎁', 'È qui!', 'Le mie missioni', '{n} missioni extra · alla fine', 'Questa missione si apre dopo la precedente.', 'Missioni completate!', 'Il bonus si apre alla fine.', 'Bonus'],
    uk: ['Далі', '▶ Грати', 'Місія {n} з {t}', 'Виконано місій: {n}', 'Виконано 1 місію', 'Ще {n} місій до скарбу', 'Далі: скарб 🎁', 'Ось тут!', 'Мої місії', 'Додаткові місії: {n} · у кінці', 'Ця місія відкриється після попередньої.', 'Місії виконано!', 'Бонус відкриється в кінці.', 'Бонус'],
    hi: ['अगला', '▶ खेलो', 'मिशन {n} / {t}', '{n} मिशन पूरे', '1 मिशन पूरा', 'खज़ाने तक {n} मिशन और', 'फिर: खज़ाना 🎁', 'यहाँ है!', 'मेरे मिशन', '{n} अतिरिक्त मिशन · अंत में', 'यह मिशन पिछले के बाद खुलेगा।', 'मिशन पूरे!', 'बोनस अंत में खुलेगा।', 'बोनस'],
    ne: ['अर्को', '▶ खेल', 'मिसन {n} / {t}', '{n} मिसन सकियो', '1 मिसन सकियो', 'खजानासम्म अझै {n} मिसन', 'त्यसपछि: खजाना 🎁', 'यहाँ छ!', 'मेरा मिसनहरू', '{n} थप मिसन · अन्त्यमा', 'यो मिसन अघिल्लोपछि खुल्छ।', 'मिसनहरू सकियो!', 'बोनस अन्त्यमा खुल्छ।', 'बोनस']
  };
  Object.entries(V).forEach(([l, vals]) => { if (T[l]) K.forEach((k, i) => { T[l][k] = vals[i]; }); });
})();
