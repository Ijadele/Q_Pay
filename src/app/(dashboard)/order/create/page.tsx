// "use client";

// import { useSearchParams, useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import {
//   useCreateOrder,
//   useUpdateOrder,
//   useGetOrderById,
// } from "@/services/order";
// import { useGetInventories } from "@/services/products/inventory";
// import Navbar from "@/components/layout/navbar";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { CreateOrUpdateOrderType } from "@/__types__/order";
// import { toast } from "sonner";

// const AddOrderPage = () => {
//   const searchParams = useSearchParams();
//   const router = useRouter();

//   const isEdit = searchParams.get("edit") === "true";
//   console.log(isEdit)
//   const orderId = searchParams.get("id");

//   const { data: inventories } = useGetInventories({});
//   const { data: orderData, isLoading: orderLoading } = useGetOrderById(orderId || "");

//   const [formData, setFormData] = useState({
//     inventory: [""],
//     order_name: "",
//     table: "",
//   });
// console.log(orderData?.order_name, formData)

//   useEffect(() => {
//     if (isEdit && orderData) {
//       console.log(orderData)
//       setFormData({
//         order_name: orderData.order_name || "",
//         table: orderData.order_number || "",
//         inventory:
//           orderData.orderProducts?.map((op) => op.product_id) || [""],
//       });
//     }
//   }, [orderData, isEdit]);
  

//   const createOrderMutation = useCreateOrder();
//   const updateOrderMutation = useUpdateOrder();

//   const isSubmitting =
//     createOrderMutation.isPending || updateOrderMutation.isPending;

//   const handleChange = (name: string, value: string) => {
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleInventoryChange = (index: number, value: string) => {
//     const updated = [...formData.inventory];
//     updated[index] = value;
//     setFormData({ ...formData, inventory: updated });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     const selectedInventories = formData.inventory.map((productId) => {
//       const found = inventories?.data.inventory.find(
//         (inv) => inv.product.id === productId
//       );
//       return {
//         product_id: productId,
//         quantity:
//           orderData?.orderProducts?.find((op) => op.product_id === productId)?.quantity || 1,
//         price: found?.product.price || 0,
//       };
//     });
    
//     const totalAmount = selectedInventories.reduce(
//       (acc, item) => acc + item.quantity * item.price,
//       0
//     );
    
//     const payload: CreateOrUpdateOrderType = {
//       business_id: isEdit && orderData ? orderData?.business_id : "",
//       total_amount: totalAmount,
//       status: orderData?.status || "pending",
//       products: selectedInventories.map(({ product_id, quantity }) => ({
//         product_id,
//         quantity,
//       })),
//       order_number: formData.table,
//       order_name: formData.order_name,
//     };
    

//     if (isEdit && orderId) {
//       updateOrderMutation.mutate(
//         { id: orderId, data: payload },
//         {
//           onSuccess: () => {
//             toast.success("Order updated successfully")
//             router.push("/order")},
//           onError: (error) => toast.error(error.message || "Failed to update order"),
//         }
//       );
//     } else {
//       createOrderMutation.mutate(payload, {
//         onSuccess: () => {
//           toast.success("Order created successfully")
//           router.push("/order"); console.log("Order created successfully! Navigating to /order...");},
//         onError: (error) => toast.error(error.message || "Failed to create order"),
//       });
//     }
//   };

//   if (isEdit && orderLoading) return <p className="p-8">Loading order...</p>;

//   return (
//     <div>
//       <Navbar title="Orders" />
//       <div className="p-8 pr-12">
//         <h1 className="text-xl font-semibold text-gray-800 pb-8">
//           {isEdit ? "Edit Order" : "Create New Order"}
//         </h1>

//         <form
//           onSubmit={handleSubmit}
//           className="bg-white p-8 rounded-lg space-y-6 mx-auto"
//         >
//           {/* Inventory Select */}
//           <div className="space-y-4">
//             <Label className="text-sm font-medium text-gray-800">Inventory</Label>
//             {formData.inventory.map((productId, index) => (
//               <Select
//                 key={index}
//                 onValueChange={(value) => handleInventoryChange(index, value)}
//                 value={productId}
//               >
//                 <SelectTrigger className="mt-2 w-full border-gray-400">
//                   <SelectValue placeholder="Select item from inventories" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {inventories?.data.inventory.map((item) => (
//                     <SelectItem key={item.id} value={item.product.id}>
//                       {item.product.name}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             ))}
// </div>


//           {/* Customer Name */}
//           <div>
//             <Label className="text-sm font-medium text-gray-800">
//               Order Name
//             </Label>
//             <Input
//               placeholder="Enter Order Name"
//               className="mt-2 border-gray-400"
//               value={formData.order_name}
//               onChange={(e) => handleChange("order_name", e.target.value)}
//             />
//           </div>

//           {/* Table */}
//           <div>
//             <Label className="text-sm font-medium text-gray-800">Table</Label>
//             <Select
//               onValueChange={(value) => handleChange("table", value)}
//               value={formData.table}
//             >
//               <SelectTrigger className="mt-2 w-full border-gray-400">
//                 <SelectValue placeholder="Select Table" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="table1">Table 1</SelectItem>
//                 <SelectItem value="table2">Table 2</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>

//           {/* Submit Button */}
//           <div className="flex justify-end pt-4">
//             <Button
//               type="submit"
//               className="bg-orange-500 hover:bg-orange-600 text-white rounded-md"
//               disabled={isSubmitting}
//             >
//               {isSubmitting
//                 ? isEdit
//                   ? "Updating..."
//                   : "Creating..."
//                 : isEdit
//                 ? "Update Order"
//                 : "Add New Order"}
//             </Button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddOrderPage;


"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  useCreateOrder,
  useUpdateOrder,
  useGetOrderById,
} from "@/services/order";
import { useGetInventories } from "@/services/products/inventory";
import Navbar from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CreateOrUpdateOrderType } from "@/__types__/order";
import { toast } from "sonner";

const AddOrderPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const isEdit = searchParams.get("edit") === "true";
  const orderId = searchParams.get("id");

  const { data: inventories } = useGetInventories({});
  const { data: orderData, isLoading: orderLoading } = useGetOrderById(orderId || "");

  const [formData, setFormData] = useState({
    inventory: [] as string[],
    order_name: "",
    table: "",
  });

  const [formInitialized, setFormInitialized] = useState(false);

  useEffect(() => {
    if (isEdit && orderData && !formInitialized) {
      setFormData({
        order_name: orderData.order_name || "",
        table: orderData.order_number || "",
        inventory: orderData.orderProducts?.map((op) => op.product_id) || [],
      });
      setFormInitialized(true);
    }
  }, [orderData, isEdit, formInitialized]);

  const createOrderMutation = useCreateOrder();
  const updateOrderMutation = useUpdateOrder();

  const isSubmitting =
    createOrderMutation.isPending || updateOrderMutation.isPending;

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInventoryChange = (index: number, value: string) => {
    const updated = [...formData.inventory];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, inventory: updated }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedInventories = formData.inventory.map((productId) => {
      const found = inventories?.data.inventory.find(
        (inv) => inv.product.id === productId
      );
      return {
        product_id: productId,
        quantity:
          orderData?.orderProducts?.find((op) => op.product_id === productId)
            ?.quantity || 1,
        price: found?.product.price || 0,
      };
    });

    const totalAmount = selectedInventories.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0
    );

    const payload: CreateOrUpdateOrderType = {
      business_id: isEdit && orderData ? orderData.business_id : "",
      total_amount: totalAmount,
      status: orderData?.status || "pending",
      products: selectedInventories.map(({ product_id, quantity }) => ({
        product_id,
        quantity,
      })),
      order_number: formData.table,
      order_name: formData.order_name,
    };

    if (isEdit && orderId) {
      updateOrderMutation.mutate(
        { id: orderId, data: payload },
        {
          onSuccess: () => {
            toast.success("Order updated successfully");
            router.push("/order");
          },
          onError: (error) =>
            toast.error(error.message || "Failed to update order"),
        }
      );
    } else {
      createOrderMutation.mutate(payload, {
        onSuccess: () => {
          toast.success("Order created successfully");
          router.push("/order");
        },
        onError: (error) =>
          toast.error(error.message || "Failed to create order"),
      });
    }
  };

  if (isEdit && orderLoading) return <p className="p-8">Loading order...</p>;
  if (isEdit && !formInitialized) return <p className="p-8">Initializing form...</p>;

  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <h1 className="text-xl font-semibold text-gray-800 pb-8">
          {isEdit ? "Edit Order" : "Create New Order"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg space-y-6 mx-auto"
        >
          {/* Inventory Select */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-gray-800">Inventory</Label>
            {formData.inventory.map((productId, index) => (
              <Select
                key={index}
                onValueChange={(value) => handleInventoryChange(index, value)}
                value={productId}
              >
                <SelectTrigger className="mt-2 w-full border-gray-400">
                  <SelectValue placeholder="Select item from inventories" />
                </SelectTrigger>
                <SelectContent>
                  {inventories?.data.inventory.map((item) => (
                    <SelectItem key={item.id} value={item.product.id}>
                      {item.product.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
          </div>

          {/* Customer Name */}
          <div>
            <Label className="text-sm font-medium text-gray-800">Order Name</Label>
            <Input
              placeholder="Enter Order Name"
              className="mt-2 border-gray-400"
              value={formData.order_name}
              onChange={(e) => handleChange("order_name", e.target.value)}
            />
          </div>

          {/* Table */}
          <div>
            <Label className="text-sm font-medium text-gray-800">Table</Label>
            <Select
              onValueChange={(value) => handleChange("table", value)}
              value={formData.table}
            >
              <SelectTrigger className="mt-2 w-full border-gray-400">
                <SelectValue placeholder="Select Table" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="table1">Table 1</SelectItem>
                <SelectItem value="table2">Table 2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-md"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? isEdit
                  ? "Updating..."
                  : "Creating..."
                : isEdit
                ? "Update Order"
                : "Add New Order"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOrderPage;
