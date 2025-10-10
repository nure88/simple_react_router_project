import {
  Apple,
  BookDownIcon,
  Download,
  PlayIcon,
  PlaySquare,
  PlaySquareIcon,
  Star,
} from "lucide-react";
import { SiAppstore } from "react-icons/si";
import heroImg from "../../../public/hero.png";
import useProducts from "./../../Hooks/useProducts";
import HeroCard from "./HeroCard";
import { Link } from "react-router";

const HeroIo = () => {
  const { products, loading, error } = useProducts();
  const data = products.slice(0, 8);
  // console.log('8',data);

  return (
    <main className="flex flex-col mx-auto items-center justify-center">
      <section className="mb-[40px] flex flex-col mx-auto items-center gap-y-5">
       <div className="container gap-x-4">
         <h2 className="font-bold text-7xl text-center">
          We Build
          <span className="text-gradient">Productive</span> Apps
        </h2>
        <p className="text-[rgba(98, 115, 130, 1)] text-[1.25rem] text-center mt-4">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
       </div>
        <div className="flex gap-x-7">
          <div className="flex gap-1 outline-1 py-1 px-1 cursor-pointer">
            <PlayIcon className='play-stor-color'/>
            <a href="https://play.google.com/store" className="text-lg">Google play</a>
          </div>

          <div className="flex items-center gap-x-2 outline-1 py-1 px-2 cursor-pointer">
            <SiAppstore size={20}  className="bg-blue-600 rounded-full "/>
            <a href="https://www.apple.com/app-store/" className="text-lg">App store</a>
          </div>
        </div>
      </section>
      <section>
        <img src={heroImg} alt={heroImg.title} />
      </section>
      <section className="mt-10 mb-10 milion-count-section min-w-full mx-auto items-center justify-center">
        <h2 className="text-center mb-10 font-bold text-[3rem]">
          Trusted by Millions, Built for You
        </h2>
        <div className="flex mx-auto items-center justify-center pb-5 p-2">
          <div className="flex gap-x-2 mr-2">
            <div className="flex flex-col gap-y-2">
              <p className="text[rgba(255, 255, 255, 1)] font-normal text-[1rem] text-center">
                Total Download
              </p>
              <h1 className="font-extrabold text-4xl text-center text[rgba(255, 255, 255, 1)] mt-2 mb-4">
                29.6M
              </h1>
              <p className="font-normal text-2xl text-center">
                21% more than loast month
              </p>
            </div>
            <div className="flex items-center">
              <Download className="ml-2 mr-2" size={40} color="white" />
            </div>
          </div>
          <div className="flex gap-7">
            <div>
              <p className="text[rgba(255, 255, 255, 1)] font-normal text-[1rem] text-center">
                Total Download
              </p>
              <h1 className="font-extrabold text-4xl text-center text[rgba(255, 255, 255, 1)]  mt-2 mb-4">
                29.6M
              </h1>
              <p className="font-normal text-2xl text-center">
                21% more than loast month
              </p>
            </div>
            <div className="flex items-center">
              <Star className="ml-2" size={40} color="white" />
            </div>
          </div>
          <div className="flex gap-8 ml-6">
            <div>
              <p className="text[rgba(255, 255, 255, 1)] font-normal text-[1rem] text-center">
                Total Download
              </p>
              <h1 className="font-extrabold text-4xl text-center text[rgba(255, 255, 255, 1)]  mt-2 mb-4">
                29.6M
              </h1>
              <p className="font-normal text-2xl text-center">
                21% more than loast month
              </p>
            </div>
            <div className="flex items-center">
              <PlayIcon className="ml-[-20px]" size={40} color="white" />
            </div>
          </div>
        </div>
      </section>
      {/* card section */}
     <section>
      <div className="mb-4 p-2">
        <h1 className="font-bold text-center text-[#001931]">Trending Apps</h1>
        <p className="text-center text-[rgba(98, 115, 130, 1)]">Explore All Trending Apps on the Market developed by us</p>
      </div>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {data.map((singleProduct) => (
          <HeroCard key={singleProduct.id} onSingleProduct={singleProduct} />
        ))}
      </div>
     </section>
      <div className="mb-4 flex mx-auto items-center justify-center">
        <Link
          className=" w-[200px] py-1 text-center bg-purple-400 hover:bg-purple-600 cursor-pointer text-lg font-mono border-none" to="/apps"
        >
          Show All
        </Link>
      </div>
    </main>
  );
};

export default HeroIo;
