

let cards = document.querySelectorAll(".card")
let count = 0;
//Poser un micro pour entendre le click
//Mettre l'element en vert si il est transparent et si il est vert le rendre transparent

//Et pour chacun des carrés
cards.forEach(card => {
  //Je met un micro pour entendre le click
  card.addEventListener("click", () => {
    let Selected = card.classList.contains("bgblue");

    // Retire la sélection des autres cartes
    cards.forEach(card => card.classList.remove("bgblue"));

    //si il n'est pas selectionné
    if (!Selected) {
      //alors on ajoute bgblue
      card.classList.add("bgblue");
      //le count augmente de 1
      count++;
      let span = document.getElementById("counter-card")
      let resultat = span.innerHTML = count;
    }
  });
});


// Utilisateur tape un texte et l'interface le traduit en langage
// minion (ajoute des "banana", "bello", "papaguena" au hasard)

// Liste du langage des mignons
let mignons = ["banana", "bello", "papaguena"];

// L'utilisateur tape un texte dans un prompt
let phrase = prompt("Écris une phrase, je la traduirai :");

// couper la phrase
let mots = phrase.split(" ");

// Variable pour stocker la phrase traduite
let resultat = "";

// Pour chaque mot
mots.forEach(mot => {
  // ajouter un motMignon aleatoire
  let Aleatoire = Math.floor(Math.random() * mignons.length);
  let motMignons = mignons[Aleatoire];

  // On ajoute le mot original + le mot minion + un espace
  resultat += mot + " " + motMignons + " ";
});

// Afficher le résultat
alert(resultat);

// Tableau de réponses "à côté de la plaque"
let reponses = [
  "JSP ! Tu veux pas parler d'autre chose ?",
  "Bof, tu as déjà mangé une banane aujourd'hui ?",
  "Ça dépend, si tu appuies sur le bouton rouge il se passe quoi ?",
  "J'ai perdu le fil, redis-moi ça en marchant sur une jambe.",
  "C'est une excellente question... pour un pigeon.",
  "Oh un dinausore vert derrière toi !",
  "Quand les poules auront des dents",
  "A la saint glinglin"
];

//rendre les réponses aléatoire

//récupérer la balise bouton avec l'id envoyerBtn
let bouton = document.querySelector(".btn")
//récupérer la question de l'input
let inputQuestion = document.getElementById("questionInput");
//On met un micro sur le bouton pour entendre quand ça click
bouton.addEventListener("click", (e) => {
  //on récupére la variable aléatoire qui va nous permettre de rendre les réponse aléatoire
  let Aleatoire2 = Math.floor(Math.random() * reponses.length);
  //on fait la variable réponse aléatoire
  let reponseAleatoire = reponses[Aleatoire2];
  let p = document.getElementById("reponseBot")
  p.innerHTML = `${reponseAleatoire}`;
  // On vide le champ texte après envoi
  inputQuestion.value = "";
})