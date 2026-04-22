import Navbar from "./components/Navbar"
import Searchbox from "./components/Searchbox";
import Product from "./components/Product";
import Footer from "./components/Footer";


function App(){
    return(<>
        <Navbar></Navbar>
          <Searchbox></Searchbox>
          <Product></Product>
          <Footer></Footer>
    </>)
}

export default App