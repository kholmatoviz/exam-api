import React from 'react'
import { type Product } from '@/src/models/interfaces'
import Link from 'next/link'


interface Props {
    post: Product
}

function Product({ post }: Props) {
    
    return (
        <Link href={`/about/${post.id}`}>
            <div className="card bg-base-100 w-[350px] h-[200px] shadow-xl pt-2">
                <div className="card-body">
                    <h2 className="card-title">{post["title"].slice(10)}</h2>
                    <p>{post["body"].slice(20)}</p>
                </div>
            </div>
        </Link>
    )
}

export default Product