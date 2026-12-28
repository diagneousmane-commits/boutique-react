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
        <Catalogue produits={catalogue} onAjouter={ajouter} />
      </section>
      <aside className="panier">
        <h2>Mon panier</h2>
        <Panier lignes={panier} onRetirer={retirer} />
      </aside>
    </main>
  </>
  );
}
export default App;
