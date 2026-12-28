
type BarreFiltresProps = {
    recherche: string;
    onRechercheChange: (recherche: string) => void;
    categorie: string;
    onCategorieChange: (categorie: string) => void;
    categories: string[];
};

export function BarreFiltres({ recherche, onRechercheChange, categorie, onCategorieChange, categories }: BarreFiltresProps) {
    return (
        <div className="filtres">
            <input type="search" value={recherche}
                onChange={(e) => onRechercheChange(e.target.value)}
                placeholder="Rechercher un produit..."
                aria-label="Rechercher un produit" />
            <select value={categorie}
                onChange={(e) => onCategorieChange(e.target.value)}
                aria-label="Filtrer par catégorie">
                {categories.map((cat) => (
                    <option key={cat} value={cat}> {cat} </option>
                ))}
            </select>
        </div>
    );
}