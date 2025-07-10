import ProductTable from "@/components/productcard/table";
import Navbar from "@/components/layout/navbar";
import React from "react";

const Products = () => {
  return (
    <div>
      <Navbar title="Products" />
      <ProductTable />
    </div>
  );
};
export default Products;
