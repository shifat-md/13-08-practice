import React, { useEffect, useState } from 'react'
import Container from './Container'
import BreadCrumbs from './BreadCrumbs'
import img1 from '../assets/Frame1.png'
import img2 from '../assets/Frame2.png'
import { Rate } from 'antd'
import { useParams } from 'react-router'

const ProductDetails = () => {

    let {id} = useParams()

    let [product, setProduct] = useState(null)
    let [images, setImages] = useState([])
    let [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`https://dummyjson.com/products/${id}`)
                const data = await response.json()
                setProduct(data)
                setImages(Array.isArray(data.images) ? data.images : [])
            } catch (error) {
                console.error('Failed to load product:', error)
                setProduct(null)
                setImages([])
            } finally {
                setLoading(false)
            }
        }

        if (id) fetchProduct()
    }, [id])

    if (loading) {
        return (
            <div className='pt-20 pb-40'>
                <Container>
                    <BreadCrumbs />
                    <div className='mt-20 text-center'>Loading product...</div>
                </Container>
            </div>
        )
    }

    if (!product) {
        return (
            <div className='pt-20 pb-40'>
                <Container>
                    <BreadCrumbs />
                    <div className='mt-20 text-center'>Product not found.</div>
                </Container>
            </div>
        )
    }

  return (
    <div className='pt-20 pb-40'>
        <Container>
            <BreadCrumbs/>
            <div className='mt-20'>
                <div className='flex gap-7.5'>
                    <div className='space-y-4'>
                        {images.length > 0 ? (
                            images.map((item) => <img className='w-34.5 h-42' key={item} src={item} alt={product?.title || 'Product image'} />)
                        ) : (
                            <img src={img2} alt="Product thumbnail" />
                        )}
                    </div>
                    <div>
                        <img src={product?.thumbnail} alt="Main product" />
                    </div> 
                <div className='w-100'>
                    <h2 className='text-2xl font-semibold font-inter'>{product?.title}</h2>
                    <div className='flex gap-2 py-4'>
                        <Rate allowHalf value={product?.rating} />
                        <h4>({product?.reviews?.length ?? 0} Reviews)</h4>
                        <h4 className='text-green-400 border-l pl-2'>In Stock</h4>
                    </div>
                    <h2 className='text-2xl'>${product?.price}</h2>
                    <p className='py-6 border-b'>{product?.description}</p>
                    <h2 className='text-xl py-6'>Colours</h2>
                    <ul className='flex gap-1'>
                        <li>Size:</li>
                        
                    </ul>
                </div>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default ProductDetails