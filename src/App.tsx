import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue  } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import type { Produit, LignePanier } from "./types";
import { ajouterAuPanier, nombreArticles } from "./panier";
import { retirerDuPanier } from "./panier";
import { Panier } from "./components/Panier";
import { BarreFiltres } from "./components/BarreFiltres";
function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState<string>("");
  const [categorie, setCategorie] = useState<string>("Toutes");
  const categories = ["Toutes", ...new Set(catalogue.map((produit) => produit.categorie))];
  const texte = recherche.trim().toLowerCase();
    const produitsAffiches = catalogue.filter((p) => {
    const bonneCategorie = categorie === "Toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLowerCase().includes(texte);
return bonneCategorie && bonNom;
});
  function ajouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier,produit));  
  }
  function retirer(idProduit: number): void {
  setPanier(retirerDuPanier(panier, idProduit));
}
return (
    <>
      <Entete nombreArticles={nombreArticles(panier)} />
      <main className="page">
        <section>
          <BarreFiltres
          recherche={recherche} 
          categorie={categorie}
          categories={categories}
          onRechercheChange={setRecherche}
          onCategorieChange={setCategorie}
/>
          <Catalogue produits={produitsAffiches} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;
