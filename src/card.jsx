import React from 'react'

function Card({ id, title, image, price, category, description })
 {
 return (
    <div className=' border border-4 border-white text-white m-5 p-3'>
      <h3 className='text-2xl p-3 underline' >{title}</h3>
      <img src={image} alt="No image" className='h-30 w-30' />
      <p className='text-xl'>Price:{price}</p>
      <p>Category:{category}</p>
      <p>{description}</p>

    </div>
  )
}

export default Card
