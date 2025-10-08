import { BookDownIcon, Download, PlayIcon, Star } from 'lucide-react'
import { SiAppstore } from "react-icons/si";
import heroImg from "../../../public/hero.png"
import useProducts from './../../Hooks/useProducts';
import HeroCard from './HeroCard';



const HeroIo = () => {
  const {products, loading, error} = useProducts();
  const data = products.slice(0,8);
  // console.log('8',data);
  
  
  return (
    <main className='flex flex-col mx-auto items-center justify-center'>
      <section>
        <img src={heroImg} alt="" />
      </section>
   <section className='mt-10 mb-10 milion-count-section min-w-full mx-auto items-center justify-center'>
    <h2 className='text-center mb-10 font-bold text-[3rem]'>Trusted by Millions, Built for You</h2>
     <div className='flex mx-auto items-center justify-center pb-5 p-2'>
       <div className='flex gap-x-2 mr-2'>
      <div className='flex flex-col gap-y-2'>
        <p className='text[rgba(255, 255, 255, 1)] font-normal text-[1rem] text-center'>Total Download</p>
        <h1 className='font-extrabold text-4xl text-center text[rgba(255, 255, 255, 1)] mt-2 mb-4'>29.6M</h1>
        <p className='font-normal text-2xl text-center'>21% more than loast month</p>
      </div>
      <div className='flex items-center'>
        <Download className='ml-2 mr-2' size={40} color='white'/>
      </div>

    </div>
     <div className='flex gap-7'>
      <div>
        <p className='text[rgba(255, 255, 255, 1)] font-normal text-[1rem] text-center'>Total Download</p>
        <h1 className='font-extrabold text-4xl text-center text[rgba(255, 255, 255, 1)]  mt-2 mb-4'>29.6M</h1>
        <p className='font-normal text-2xl text-center'>21% more than loast month</p>
      </div>
      <div className='flex items-center'>
        <Star className='ml-2' size={40} color='white'/>
      </div>

    </div>
     <div className='flex gap-8 ml-6'>
      <div>
        <p className='text[rgba(255, 255, 255, 1)] font-normal text-[1rem] text-center'>Total Download</p>
        <h1 className='font-extrabold text-4xl text-center text[rgba(255, 255, 255, 1)]  mt-2 mb-4'>29.6M</h1>
        <p className='font-normal text-2xl text-center'>21% more than loast month</p>
      </div>
      <div className='flex items-center'>
        <PlayIcon className='ml-[-20px]' size={40} color='white'/>
      </div>

    </div>
    </div>
   </section>
   {/* card section */}
   <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
     {
      data.map((singleProduct) => <HeroCard key={singleProduct.id} onSingleProduct={singleProduct}/>)
    }
   
   </section>
    </main>
  )
}

export default HeroIo
