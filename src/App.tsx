import { useState } from "react";
import { Entete } from "./components/Entete";
import { Catalogue  } from "./components/Catalogue";
import { catalogue } from "./catalogue";
import type { Produit, LignePanier } from "./types";
import { ajouterAuPanier, nombreArticles } from "./panier";
import { retirerDuPanier } from "./panier";
import { Panier } from "./components/Panier";
function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState<string>("");
  const [categorie, setCategorie] = useState<string>("Toutes");
  const Categories = ["Toutes", ...new Set(catalogue.map((produit) => produit.categorie))];
  const termeRecherche = recherche.trim().toLowerCase();
  const produitsFiltres = catalogue.filter((produit) => {
    const correspondCategorie = categorie === "Toutes" || produit.categorie === categorie;
    const correspondRecherche = termeRecherche === "" || produit.nom.toLowerCase().includes(termeRecherche);
    return correspondCategorie && correspondRecherche;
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
          <div className="filtres">
            <input
              type="search"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher un produit..."
              aria-label="Rechercher un produit"
            />
            <select
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
              aria-label="Filtrer par catégorie"
            >
              {Categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <Catalogue produits={produitsFiltres} onAjouter={ajouter} />
        </section>
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;
