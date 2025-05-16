import InventoryStatCard from "@/components/productcard/card";
import ProductTable from "@/components/productcard/table";
import Navbar from "@/components/layout/navbar";
import React from "react";

const Products = () => {
  return (
    <div>
      <Navbar title="Products" />
      <div className="flex flex-col gap-4 p-4 md:p-8">
        <InventoryStatCard />
        <ProductTable />
      </div>
    </div>
  );
};
export default Products;
