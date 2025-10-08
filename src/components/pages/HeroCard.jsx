import { Download, Star } from "lucide-react";


const HeroCard = ({onSingleProduct}) => {
    
    
  const{image, ratingAvg,title,size} = onSingleProduct;
    console.log(image);
    
  return (
   <div className="card  shadow-sm hover:scale-105 ease-in-out transition bg-gray-300 mb-5 md:mr-10 lg:mr-10">
  <figure className="h-[250px] w-[300px] object-cover">
    <img className="w-[92rem] p-1 h-[250px]"
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      Title: {title}
     
    </h2>
    <div className="card-actions justify-between">
      <div className="badge badge-outline">
        <Download />
         <p>{size}</p>
      </div>
      <div className="badge badge-outline">
        <Star />
        <span>{ratingAvg}</span>
      </div>
    </div>
  </div>
</div>
  )
}

export default HeroCard
