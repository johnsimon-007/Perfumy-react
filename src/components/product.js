import bellavitte from "../assets/Bellavitte.jpg"
import Byredo from "../assets/Byredo.jpg"
import CreedAventus from "../assets/CreedAventus.jpg"

// product component.
function Product() {
  return (
    <div class="product-container">
      <div class="product">
        <img src={bellavitte} alt="bellavitte perfumr"/>
        <h1>Bellavitte White oud Perfume</h1>
        <p>100ml</p>
      </div>
      <div class="product">
        <img src={Byredo} alt="Byredo perfume" />
        <h1>Byredo BLANCHE</h1>
        <p>100ml</p>
      </div>
      <div class="product">
        <img src={CreedAventus} alt="CreedAventus perfume"/>
        <h1>Creed Aventus luxury</h1>
        <p>100ml</p>
      </div>
    </div>
  )
}

export default Product