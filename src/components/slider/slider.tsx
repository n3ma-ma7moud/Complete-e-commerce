 "use client"
 
 import React from 'react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'
import ProductDetails from '@/app/(pages)/products/[productId]/page'
import Products from '@/app/(pages)/products/page'
export default function Slider({images ,title} :{images :string[],title:string}) {
  return <>
  
   <Carousel opts={{loop:true  }} plugins={[
        Autoplay({
          delay: 3000,
        }),
      ]}>
  <CarouselContent>
    {images.map((img, index)=>
    <CarouselItem key={index}>
      <Image src={img} alt={title}  width={200} height={150} className="w-full"  />
   </CarouselItem>
    )}
   
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
 
  </Carousel>
  
  </>
}
