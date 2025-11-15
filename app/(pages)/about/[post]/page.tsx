import Link from 'next/link'
import React from 'react'

async function getData(id: string) {
    const resp = await fetch("https://jsonplaceholder.typicode.com/posts/" + id)
    const data = await resp.json()

    return data
}

async function About({ params }: { params: Promise<{ post: string }> }) {

    const p = (await params).post
    const { title, body, id } = await getData(p)


    return (
        <div className='flex flex-col justify-center items-center mt-10'>
            <Link href={"/"} className='self-start ml-10 border px-5 py-2 bg-red-500 text-white'>
                Back
            </Link>
            <div className='flex flex-col w-[350px] gap-5'>
                <h2 className='border p-2 rounded-3xl'>
                    <span className='font-bold mr-2'>Title:</span>
                    {title}
                </h2>
                <p className='border p-2 rounded-3xl'>
                    <span className='font-bold mr-2'>UserId:</span>
                    {id}
                </p>
                <p className='border p-2 rounded-3xl'>
                    <span className='font-bold mr-2'>Description:</span>
                    {body.slice(20)}
                </p>
            </div>
        </div>
    )
}

export default About