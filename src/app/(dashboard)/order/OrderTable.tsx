"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Filter,
  ListFilter,
  Search,
  Send,
  RefreshCcw,
  ChevronDown,
  Files,
  EllipsisVertical,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar } from "@/components/ui/calendar";
import { addDays } from "date-fns";
import { Switch } from "@/components/ui/switch";
import { Order } from "@/__types__/order";
import { useDeleteOrder, useGetOrders } from "@/services/order";
import { StatusBadge } from "@/components/order/StatusBadge";
import { OrderActionMenu } from "@/components/order/OrderActionMenu";
import ReusableModal from "@/components/productcard/ReusableModal";
import DeleteConfirmationModal from "@/components/productcard/DeleteconfirmationalModal";
import { useRouter } from "next/navigation";

const FilterToolbar = ({
  toggleFilter,
  activeFilters,
}: {
  toggleFilter: (key: keyof typeof activeFilters) => void;
  activeFilters: {
    date: boolean;
    orderType: boolean;
    orderStatus: boolean;
    main: boolean;
  };
}) => (
  <div className="flex items-center justify-end pt-2">
    <div className="py-1 flex items-center justify-start border rounded-lg divide-x overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2">
        <Filter size={18} />
      </div>
      <div className="flex items-center gap-2 px-4 py-2 border-r">
        <span className="font-medium text-sm">Filter By</span>
      </div>
      {[{ label: "Date", key: "date" }, { label: "Order Type", key: "orderType" }, { label: "Order Status", key: "orderStatus" }].map((item) => (
        <button
          key={item.key}
          className="flex items-center font-medium text-sm gap-2 px-4 py-2 hover:bg-gray-100"
          onClick={() => toggleFilter(item.key as keyof typeof activeFilters)}
        >
          {item.label} <ChevronDown size={14} />
        </button>
      ))}
      <button
        className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100"
        onClick={() => toggleFilter("main")}
      >
        <RefreshCcw size={14} /> Reset Filter
      </button>
    </div>
  </div>
);

const FilterByDate = () => {
  const [dateRangeEnabled, setDateRangeEnabled] = useState(true);
  const [selectedRange, setSelectedRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });

  const [activeTab, setActiveTab] = useState<"from" | "to">("from");

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    if (activeTab === "from") {
      setSelectedRange((prev) => ({ ...prev, from: date }));
    } else {
      setSelectedRange((prev) => ({ ...prev, to: date }));
    }
  };

  return (
    <div className="flex justify-end">
      <div className="p-4 border rounded-2xl mt-2 w-[320px] bg-white shadow-md">
        <p className="text-sm font-semibold mb-3">By Date</p>

        <div className="space-y-4">
          {/* Checkboxes */}
          <div className="grid grid-cols-2 gap-2">
            {["This Week", "Last Week", "This Month", "Last Month", "This Year", "Last Year"].map((label) => (
              <label key={label} className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" className="accent-orange-500 w-4 h-4" /> {label}
              </label>
            ))}
          </div>

          {/* Date Range */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Date Range</p>
              <Switch
                checked={dateRangeEnabled}
                onCheckedChange={setDateRangeEnabled}
                className="data-[state=checked]:bg-orange-500"
              />
            </div>

            {/* From / To Tabs */}
            <div className="flex">
              <button
                className={`w-1/2 py-2 text-sm font-medium rounded-tl-lg border ${activeTab === "from" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-700"}`}
                onClick={() => setActiveTab("from")}
              >
                From
              </button>
              <button
                className={`w-1/2 py-2 text-sm font-medium rounded-tr-lg border ${activeTab === "to" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-700"}`}
                onClick={() => setActiveTab("to")}
              >
                To
              </button>
            </div>

            {/* Calendar */}
            {dateRangeEnabled && (
              <Calendar
                mode="single"
                selected={activeTab === "from" ? selectedRange.from : selectedRange.to}
                onSelect={handleDateSelect}
                className="rounded-md border w-full"
              />
            )}
          </div>

          {/* Filter Button */}
          <Button className="w-full mt-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600">
            Filter
          </Button>
        </div>
      </div>
    </div>
  );
};


const OrderTypeFilter = () => (
  <div className="flex justify-end">
  <div className="p-4 border rounded-lg mt-2 w-1/2">
    <p className="text-sm font-medium mb-2">Select Order Type</p>
    <div className="grid grid-cols-3 gap-2 text-sm">
      {["Health & Medicine", "Book & Stationary", "Services & Industry", "Fashion & Beauty", "Home & Living", "Electronics", "Mobile & Phone", "Accessories"].map((type) => (
        <Button
          key={type}
          variant="outline"
          className="w-full text-black border border-gray-300"
        >
          {type}
        </Button>
      ))}
    </div>
    <p className="text-xs text-gray-500 mt-4 py-2 border-b">*You can choose multiple Order type</p>
    <div className="flex items-center justify-center pt-3 pb-10">
      <Button className="bg-orange-500 text-white">Apply filter</Button>
    </div>
  </div>
  </div>
);

const OrderStatusFilter = () => (
  <div className="flex justify-end">
  <div className="p-4 border rounded-lg mt-2 w-1/2">
    <p className="text-sm font-medium mb-2">Select Order Status</p>
    <div className="grid grid-cols-3 gap-2 text-sm">
      {["Completed", "Pending", "Cancelled"].map((status) => (
        <Button
          key={status}
          variant='outline'
          className="w-full text-black border border-gray-300"
        >
          {status}
        </Button>
      ))}
    </div>
    <p className="text-xs text-gray-500 mt-4 py-2 border-t">*You can choose multiple statuses</p>
    <div className="flex items-center justify-center pt-3 pb-10">
      <Button className="bg-orange-500 text-white">Apply filter</Button>
    </div>
  </div>
  </div>
)

type OrderTableProps = {
  refetchOrders: () => void;
  orders: Order[];
  onDeleteOrder: (orderToDelete: Order) => void;
};

const OrderTable: React.FC<OrderTableProps> = ({ refetchOrders, orders, onDeleteOrder }) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [activeFilters, setActiveFilters] = useState({
    date: false,
    orderType: false,
    orderStatus: false,
    main: false,
  });
  const [displayedOrders, setDisplayedOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setshowSuccessModal] = useState(false);
  const [selectedOrderId, setselectedOrderId] = useState<string | null>(null);
  const { data, isLoading, isError, refetch } = useGetOrders(page);
  const { mutate: deleteOrder } = useDeleteOrder(page)
  const router = useRouter()

   // Sync local state when data changes
   useEffect(() => {
      setDisplayedOrders(orders);
  }, [orders]);

  const handleCopy = (qr: string) => {
    navigator.clipboard.writeText(qr);
  };

  const toggleFilter = (key: keyof typeof activeFilters) => {
    setActiveFilters((prev) => {
      const newState = {
        date: false,
        orderType: false,
        orderStatus: false,
        main: key === "main" ? !prev.main : prev.main,
      };
      if (key !== "main") newState[key] = !prev[key];
      return newState;
    });
  };

  const handleDelectClick = (id: string) => {
    setselectedOrderId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if(!selectedOrderId) return;
    deleteOrder(selectedOrderId, {
      onSuccess: async () => {
        setDisplayedOrders((prevOrders) =>
          prevOrders.filter((order) => order.id !== selectedOrderId)
        );
        setShowDeleteModal(false);
        setshowSuccessModal(true);
        setselectedOrderId(null);
        const deletedOrder = displayedOrders.find(order => order.id === selectedOrderId);
          if (deletedOrder) {
            onDeleteOrder(deletedOrder);
          }

        refetchOrders();
      },
    });
  };

  const filteredOrders = displayedOrders.filter((order) => {
    const searchTerm = search.toLowerCase();
  
    return (
      order.order_number.toLowerCase().includes(searchTerm) ||
      order.status.toLowerCase().includes(searchTerm) ||
      order.total_amount.toString().includes(searchTerm) ||
      new Date(order.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).toLowerCase().includes(searchTerm) ||
      order.orderProducts.some((op) =>
        op.product?.name?.toLowerCase().includes(searchTerm)
      )
    );
  });  

  return (
    <div className="space-y-4 bg-white p-6 rounded-xl">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Customer Orders</h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={20} className="absolute top-2.5 left-2.5 text-muted-foreground" />
            <Input
              className="pl-10"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="text-zinc-500 border-2 border-zinc-500"
            onClick={() => toggleFilter("main")}
          >
            <Filter className="mr-2" /> Filter
          </Button>
          <Button variant="outline" size="sm" className="text-zinc-500 border-2 border-zinc-500">
            <Send className="mr-2" /> Share
          </Button>
        </div>
      </div>

      {activeFilters.main && <FilterToolbar toggleFilter={toggleFilter} activeFilters={activeFilters} />}
      {activeFilters.date && <FilterByDate />}
      {activeFilters.orderType && <OrderTypeFilter />}
      {activeFilters.orderStatus && <OrderStatusFilter />}

      <div className="rounded-xl overflow-hidden">
        <Table className="">
          <TableHeader>
            <TableRow >
              <TableHead />
              {["Order Name", "Order Date", "Items", "QR", "Order Total", "Status"].map((header) => (
                <TableHead key={header} className="border-b">
                  <div className="flex items-center gap-1">
                    {header} <ListFilter size={16} />
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7}>
                  Loading...
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell className="text-red-500" colSpan={7}>
                  Failed to load orders. Please try again.
                </TableCell>
              </TableRow>
            ) : filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  No orders found.
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order: Order) => (
                <TableRow key={order.id} className="border-b last:border-0">
                  <TableCell>
                    <input type="checkbox" />
                  </TableCell>
                  <TableCell>{order.orderProducts.map((op, index) => (
                      <div key={index}>
                        {op.product?.name ?? "Unnamed Product"} 
                      </div>
                    ))}
                  </TableCell>
                  <TableCell>
                    {new Date(order.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    {order.order_number}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-start gap-2">
                    {order.order_number}
                    <Files
                      size={14}
                      className="cursor-pointer text-muted-foreground"
                      onClick={() => handleCopy(order.id)}
                    />
                    </div>
                  </TableCell>
                  <TableCell>₦{order.total_amount.toLocaleString("en-NG", { minimumFractionDigits: 2 })}</TableCell>
                  <TableCell>
                    <StatusBadge status={order.status} />
                  </TableCell>
                  <TableCell>
                  <OrderActionMenu
                    onEdit={() => router.push(`/order/create?edit=true&id=${order.id}`)}
                    onDelete={() => handleDelectClick(order.id)}
                  />
                </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {showDeleteModal && (
        <DeleteConfirmationModal
          open={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleConfirmDelete}
          title="Delete Order?"
          text="Do you really want to delete this order?"
        />
      )}

      {showSuccessModal && (
        <ReusableModal
          open={showSuccessModal}
          onClose={() => setshowSuccessModal(false)}
          title="Delete Order"
          imageSrc="/image/IconContainer.svg"
          description="Delete Successful"
          buttonText="Ok! Got it"
        />
      )}



      <div className="flex justify-end items-center text-sm text-muted-foreground">
        <p>
          Page {page} of {data?.data.count ?? 1}
        </p>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
          >
            ←
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setPage((p) => p + 1)}
            disabled={page >= (data?.data.count ?? 1)}
          >
            →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderTable;