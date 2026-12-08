
let cards = document.querySelectorAll(".card")
let count = 0;
//Poser un micro pour entendre le click
    //Mettre l'element en vert si il est transparent et si il est vert le rendre transparent

//Et pour chacun des carrés
cards.forEach(card=>{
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
      let span=document.getElementById("counter-card")
      let resultat=span.innerHTML=count;
    }
  });
});
