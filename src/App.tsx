import { Entete } from "./components/Entete";
import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./catalogue";
function App() {
return (
  <>
    <Entete nombreArticles={0} />
    <CarteProduit produit = {catalogue[3]} />
  </>
  );
}
export default App;
