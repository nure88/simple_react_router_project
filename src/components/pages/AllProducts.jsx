import { useEffect, useState } from "react";
import useProducts from "../../Hooks/useProducts";
import { Download, Star } from "lucide-react";
import { Link } from "react-router";
import NoDataFound from "./NoDataFound";
import { getStoredProduct } from "../../utilis/productStore";

const AllProducts = () => {
  const [search, setSearch] = useState("");
  const { products, loading, error } = useProducts();

  const term = search.trim().toLocaleLowerCase();
  const searchProduct = term
    ? products.filter((product) =>
        product.title.toLocaleLowerCase().includes(term)
      )
    : products;

  const getStorProduct = (id) => {
    const stored = getStoredProduct();
    if (!stored.includes(id)) {
      stored.push(id);
      localStorage.setItem("product", JSON.stringify(stored));
    }
  };

  if (loading) {
    return <h2 className="text-2xl text-green-400">Loading...</h2>;
  } else if (error) {
    return <h2>There was an {error?.message}</h2>;
  }

  return (
    <div className="p-6 mx-auto">
      <div className="flex mb-4 flex-col mx-auto items-center gap-y-3">
        <h2 className="text-[#001931] font-bold text-center text-5xl hover:text-green-500 transition duration-1000">
          Our All Applications
        </h2>
        <p className="text-[#627382] text-[1.25rem]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex justify-between items-center mx-auto">
        <h2>
          <span className="text-2xl mr-2">({products.length})</span>Apps Found
        </h2>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          className="border py-1 px-6 rounded"
          placeholder="search product"
        />
      </div>

      {searchProduct.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {searchProduct.map((product) => (
            <Link
              key={product.id}
              to={`/details/${product.id}`}
              onClick={() => getStorProduct(product.id)}
            >
              <div className="bg-gray-400 text-white rounded cursor-pointer">
                <figure className="p-1">
                  <img
                    className="rounded h-[250px] object-cover w-full"
                    src={product.image}
                    alt={product.title}
                  />
                </figure>

                <h2 className="px-3 font-semibold mt-2">
                  Title: {product.title}
                </h2>

                <div className="flex justify-between pb-3 mt-2 px-4">
                  <div className="flex gap-2">
                    <Download />
                    <span>{product.size}</span>
                  </div>
                  <div className="flex gap-2">
                    <Star />
                    <span>{product.ratingAvg}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <NoDataFound />
      )}
    </div>
  );
};

export default AllProducts;
