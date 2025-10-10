import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export const Rechart = ({ onProduct }) => {
  if (!onProduct || onProduct.length === 0) {
    return <p>No products available</p>;
  }

  return (
    <>
      {onProduct.map((product) => {
        const data = Array.isArray(product.ratings)
          ? product.ratings.map((r) => ({ name: r.name, count: r.count }))
          : [];

        if (data.length === 0) {
          return (
            <p key={product.id}>No rating data for {product.title}</p>
          );
        }

        return (
          <div key={product.id} style={{ marginBottom: "50px" }}>
            <h3>{product.title} Ratings</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                layout="vertical"
                data={data}
                margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
                barCategoryGap="20%"
              >
                <XAxis type="number" stroke="#8884d8" />
                <YAxis type="category" dataKey="name" stroke="#8884d8" />
                <Tooltip />
                <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                <Bar dataKey="count" fill="#ff9900" barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      })}
    </>
  );
};
