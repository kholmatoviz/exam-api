import React from 'react'
import Product from '../Product/Product'
import { type Product as ProductType } from '@/src/models/interfaces'


async function getData() {
    const resp = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await resp.json()

    return data
}


async function Products() {

    const data = await getData()    

    return (
        <div className='flex justify-center items-center my-6'>
            <ul className='grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-5'>
                {
                    data.map((post: ProductType) => (
                        <Product key={post.id} post={post} />
                    ))
                }
            </ul>
        </div>
    )
}

export default Products