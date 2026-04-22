import Navbar from "./components/navbar"
import Searchbox from "./components/searchbox";
import Product from "./components/product";
import Footer from "./components/footer";


function App(){
    return(<>
        <Navbar></Navbar>
          <Searchbox></Searchbox>
          <Product></Product>
          <Footer></Footer>
    </>)
}

export default App