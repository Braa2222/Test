import { DUMMY_PRODUCTS } from "./dummy-products.js";
import Product from './components/Product.jsx';
import Header from './components/Header.jsx';
import Shop from './components/Shop.jsx';
import CartNew from './store/shopping-contex.jsx';


function App() {
  return (
   <CartNew>
      <Header
       
      />
      <Shop>
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </Shop>
     </CartNew>
  );
}

export default App;
