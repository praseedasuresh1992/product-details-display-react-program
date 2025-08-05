import React from 'react'

function Filter({ cat }) {                               //receives all the product details
    const groupedArray = cat.reduce((acc, product) => {  //groups the product based on category
        const category = product.category
        if (!acc[category]) {                            //checks the array of particular product is present if not createsthe array
            acc[category] = []
        }
        acc[category].push(product)                      //add the product to the array
        return acc
    }, {})


    return (
        <>
            <div className="p-4">
                {Object.entries(groupedArray).map(([category, products]) => (  //convert obj to array of with key value pair
                    <div key={category} className="mb-6">
                        <h2 className="text-2xl font-bold text-white mb-2">{category.toUpperCase()}</h2>
                        <div className="grid gap-4">
                            {products.map(product => (
                                <div key={product.id} className="p-3 border border-white text-white rounded">
                                    <h3 className="">{product.title}</h3>
                                    <p>Price:{product.price}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

        </>
    )
}

export default Filter