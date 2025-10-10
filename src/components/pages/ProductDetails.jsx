import { useEffect, useState } from "react";
import useProducts from "../../Hooks/useProducts";
import { getStoredProduct } from "../../utilis/productStore";
import { Download, MessageCircleHeart, Star } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { Rechart } from "../rechart/Rechart";

const ProductDetails = () => {
  const { products } = useProducts();
  const [savedProducts, setSavedProducts] = useState([]);
const [installed, setInstalled] = useState([]);

    const handleInstall = (id) => {
  if (!installed.includes(id)) {
    setInstalled((prev) => [...prev, id]);
    toast.success("App Installed Successfully!");
  }
};

    
  useEffect(() => {
    const storedIds = getStoredProduct().map((id) => parseInt(id));

    const matchedProducts = products.filter((p) =>
      storedIds.includes(p.id)
    );

    setSavedProducts(matchedProducts);
  }, [products]);

  if (savedProducts.length === 0) {
    return (
      <h2 className="text-center text-red-500 mt-10">
        No saved products found!
      </h2>
    );
  }

  return (
   <div>
<ToastContainer />
{
  savedProducts.map((product) => (
    <div className="flex gap-x-10 items-center justify-center mx-auto mb-7 shadow-lg">

<div>
  <img className="rounded w-70" src={product.image} alt="" />
</div>


<div className="">

<div className="border-b-1">
  <h2 className="text-2xl font-bold">Title: {product.title}</h2>
  <p className="mb-6 text-[1]">companyName: <span className="text-green-600">{product.companyName}</span></p>
</div>

<div className="flex">

<div className="flex gap-7 justify-around mt-5">
  <div className="">

  <p>Downloads</p>
  <h2 className="text-2xl font-bold">{product.downloads}K</h2>
  </div>

  <div>
    <Download />
  </div>
    <div>

  <p>Avarage Rationgs</p>
  <h2 className="text-2xl font-bold">{product.ratingAvg}M</h2>
  </div>

  <div>
    <Star color="blue" />
  </div>
       
    <div>

  <p>Total Reviews</p>
  <h2 className="text-2xl font-bold">{product.reviews}</h2>
  </div>

  <div>
    <MessageCircleHeart  color="blue"/>
  </div>
</div>


</div>
<button
  onClick={() => handleInstall(product.id)}
  disabled={installed.includes(product.id)} 
  className={`py-2  px-3 text-white rounded ${
    installed.includes(product.id)
      ? "bg-green-500 cursor-not-allowed"
      : "bg-blue-400 hover:bg-blue-500"
  }`}
>
  {installed.includes(product.id) ? "Installed ✅" : "Install Now (200pm)"}
</button>
<p className="pb-4"></p>
</div>

    </div>
  ))
}
{/* Rechart */}
<Rechart onProduct={products}/>
   </div>
  );
};

export default ProductDetails;
