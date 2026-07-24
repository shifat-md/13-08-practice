import React from 'react'
import Container from './Container'

const Footer = () => {
    return (
        <>
            <div className='bg-black text-white mt-25'>
                <Container>
                    <div className='flex gap-21'>
                        <div className='pt-20 '>
                            <ul className='space-y-6'>
                                <li className='font-inter text-2xl font-bold'>Exclusive</li>
                                <li className='text-[20px] font-semibold'>Subscribe</li>
                                <li>Get 10% off your first order</li>
                                <li><input type="text" placeholder='Enter your email' className='' /></li>
                            </ul>
                        </div>
                        <div className='pt-20'>
                            <ul className='space-y-6'>
                                <li className='font-semibold text-[20px]'>Support</li>
                                <li className='w-54.25'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</li>
                                <li>exclusive@gmail.com</li>
                                <li>+88015-88888-9999</li>
                            </ul>
                        </div>
                        <div></div>
                        <div></div>
                        <div></div>
                    </div>
                    <div className='text-white opacity-20 w-full border-b pt-20 pb-5'></div>
                    <div>C</div>
                </Container>
            </div>
        </>
    )
}

export default Footer