import InventoryStatCard from "@/components/productcard/card";
import ProductTable from "@/app/(dashboard)/products/table";
import Navbar from "@/components/layout/navbar";
import React from "react";

const Products = () => {
  return (
    <div>
      <Navbar title="Products" />
      <InventoryStatCard />
      <ProductTable />

    </div>
  );
};
export default Products;
