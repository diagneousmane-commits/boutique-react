import type { Produit } from "../types.ts";
import { CarteProduit } from "./CarteProduit.tsx";

type CatalogueProps = {
    produits: Produit[];
}

export function Catalogue({ produits }: CatalogueProps) {
    if (produits.length === 0) {
    <p>Aucun produit ne correspond a votre recherche .</p>
    }
    return (
        <div className="grille">
            {produits.map((produit) => (
                <CarteProduit key={produit.id} produit={produit} />

            ))}
        </div>
    );
}  