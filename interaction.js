$(document).ready(function () {
  var numero = 0;                    // artiste affiché (0 = le premier)
  var total = $(".artiste").length;  // nombre d'artistes

  function afficher() {
    var artiste = $(".artiste").eq(numero);
    $(".artiste").hide();            // on cache tout
    artiste.show();                  // on montre le bon
    $("#banniereac").attr("src", artiste.attr("data-banniere"));
    $("#banniereac").attr("alt", artiste.attr("data-nom"));
  }

  $(".droiteac").click(function () {
    numero = numero + 1;
    if (numero == total) { numero = 0; }       // retour au début
    afficher();
  });

  $(".gaucheac").click(function () {
    numero = numero - 1;
    if (numero < 0) { numero = total - 1; }    // aller à la fin
    afficher();
  });

  afficher(); // au chargement de la page
});