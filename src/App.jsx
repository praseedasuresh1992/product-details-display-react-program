import { use, useEffect, useState } from 'react'
import ProductList from './productList'
import Filter from './filter'
import './App.css'

function App() {

  //create state for fetch the product 
  const [products, setProducts] = useState([])
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(products => setProducts(products))
      .catch(err => console.error(err));

  }, [])


  // for display all product
  const [showList, setShowList] = useState(false)
  const showListing = () => {
    setShowList(true)
  }


  // listing by category
  const [categoryList, setCategoryListing] = useState(false)
  const showCategoryListing = () => {
    setCategoryListing(true)
  }


  // hook for creating card
  const [card, setCardContent] = useState(false)
  const productCardShow = () => {
    setCardContent(true)
  }


  // to clear the content
  const setClear = () => {
    setShowList("")
    setCategoryListing("")
  }



  return (
    <>
    <div className='border-black  bg-gray-600' >
      <div className=' flex flex-wrap flex-row justify-between'>
        <button className="bg-yellow-300 w-30 h-10 m-3" onClick={showListing}>List All Products</button>
        <button className="bg-yellow-300 w-30  h-10 m-3" onClick={showCategoryListing}>List By Products</button>
        <button className='bg-yellow-300 w-30 h-10 m-3' onClick={setClear}>Clear</button>
      </div>
        {/* conditional rendering  check whether the variable "showlist" is set and call the component  */}
        {showList && <ProductList list={products} />}

        {/* conditional rendering  check whether the variable "categorylist" is set and call the component  */}
        {categoryList && <Filter cat={products} />}
      </div>

    </>
  )
}

export default App
