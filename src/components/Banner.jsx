import React from 'react'
import Container from './Container'
import { FaAngleRight } from "react-icons/fa6";

const Banner = () => {



    return (
        <div>
            <Container>
                <div className="flex gap-10">
                    <div className='w-[20%]'>
                        <ul className='text-[16px] pt-10 space-y-4'>
                            <li className='flex gap-12 items-center'>Woman’s Fashion <FaAngleRight className='text-2xl' /> </li>
                            <li className='flex gap-19 items-center'>Men’s Fashion <FaAngleRight className='text-2xl' /> </li>
                            <li>Electronics</li>
                            <li>Home & Lifestyle</li>
                            <li>Medicine</li>
                            <li>Sports & Outdoor</li>
                            <li>Health & Beauty</li>
                            <li>Groceries</li>
                        </ul>
                    </div>
                    <div className='w-[80%] mt-10 min-w-0'>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Banner