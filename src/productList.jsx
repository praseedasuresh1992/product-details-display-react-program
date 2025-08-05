import React, { useState } from 'react'
import Card from './card'

function ProductList({ list }) {
  let [selectedCard, setSelectedCard] = useState(null)

  //
  const viewCard = (product) => {
    setSelectedCard(product)
  }
  return (

    <div>
      <h1 className='text-center text-3xl text-white mt-3 mb-3'>Product Details</h1>
      <div className=''>
        {
          list.map((product) => (
            <div key={product.id} className=' '>
              <div className='flex items-center justify-between border-2 border-white rounded-full gap-3 m-3 p-4 text-white'>
                <h3>ID: {product.id}:{product.title}</h3>
                <button className='bg-dark text-yellow-600 ' onClick={() => viewCard(product)}>View</button>
              </div>



              {selectedCard?.id === product.id && (
                <Card
                  id={product.id}
                  title={product.title}
                  image={product.image}
                  category={product.category}
                  price={product.price}
                  description={product.description}
                />
              )}
            </div >
          ))}
      </div>
    </div>
  )

}

export default ProductList