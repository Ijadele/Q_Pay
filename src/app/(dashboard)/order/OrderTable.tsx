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
import { Calendar } from "@/components/ui/calendar";
import {
  Copy,
  Filter,
  ListFilter,
  Search,
  Send,
  RefreshCcw,
  ChevronDown,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import axios from "axios";

const FilterToolbar = ({ setActiveFilter }: { setActiveFilter: (key: string | null) => void }) => (
  <div className="flex border rounded-lg divide-x mt-4 overflow-hidden">
    <button
      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full"
      onClick={() => setActiveFilter("date")}
    >
      Date <ChevronDown size={14} />
    </button>
    <button
      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full"
      onClick={() => setActiveFilter("orderType")}
    >
      Order Type <ChevronDown size={14} />
    </button>
    <button
      className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full"
      onClick={() => setActiveFilter("orderStatus")}
    >
      Order Status <ChevronDown size={14} />
    </button>
    <button
      className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100"
      onClick={() => setActiveFilter(null)}
    >
      <RefreshCcw size={14} /> Reset Filter
    </button>
  </div>
);

const FilterByDate = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="p-4 border rounded-lg mt-2 w-full">
      <p className="text-sm font-medium mb-2">By Date</p>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {["This Week", "Last Week", "This Month", "Last Month", "This Year", "Last Year"].map(
            (label) => (
              <label key={label} className="flex items-center gap-2">
                <input type="checkbox" className="accent-orange-500" /> {label}
              </label>
            )
          )}
        </div>
        <div>
          <p className="font-medium text-sm mb-2">Select Date</p>
          <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border shadow" />
        </div>
        <Button className="w-full bg-orange-500 text-white">Filter</Button>
      </div>
    </div>
  );
};

const OrderTypeFilter = () => (
  <div className="p-4 border rounded-lg mt-2 w-full">
    <p className="text-sm font-medium mb-2">Select Order Type</p>
    <div className="grid grid-cols-3 gap-2 text-sm">
      {[
        "Health & Medicine",
        "Book & Stationary",
        "Services & Industry",
        "Fashion & Beauty",
        "Home & Living",
        "Electronics",
        "Mobile & Phone",
        "Accessories",
      ].map((type) => (
        <Button
          key={type}
          variant="outline"
          className="w-full text-black border border-gray-300"
        >
          {type}
        </Button>
      ))}
    </div>
    <p className="text-xs text-gray-500 mt-2">*You can choose multiple Order type</p>
    <Button className="w-full mt-4 bg-orange-500 text-white">Apply Filter</Button>
  </div>
);

const OrderTable = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["orders", search, page],
    queryFn: async () => {
      const res = await axios.get("/api/orders", {
        params: { search, page },
      });
      return res.data;
    },
  });

  const handleCopy = (qr: string) => {
    navigator.clipboard.writeText(qr);
  };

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
            onClick={() => setActiveFilter("main")}
          >
            <Filter className="mr-2" /> Filter
          </Button>
          <Button variant="outline" size="sm" className="text-zinc-500 border-2 border-zinc-500">
            <Send className="mr-2" /> Share
          </Button>
        </div>
      </div>

      {activeFilter === "main" && <FilterToolbar setActiveFilter={setActiveFilter} />}
      {activeFilter === "date" && <FilterByDate />}
      {activeFilter === "orderType" && <OrderTypeFilter />}

      <div className="rounded-xl overflow-hidden">
        <Table className="border-separate border-spacing-0">
          <TableHeader>
            <TableRow className="border-b">
              <TableHead className="border-b" />
              <TableHead className="border-b">
                <div className="flex items-center gap-1">
                  Order Name <ListFilter size={16} />
                </div>
              </TableHead>
              <TableHead className="border-b">
                <div className="flex items-center gap-1">
                  Order Date <ListFilter size={16} />
                </div>
              </TableHead>
              <TableHead className="border-b">
                <div className="flex items-center gap-1">
                  Product <ListFilter size={16} />
                </div>
              </TableHead>
              <TableHead className="border-b">
                <div className="flex items-center gap-1">
                  QR <ListFilter size={16} />
                </div>
              </TableHead>
              <TableHead className="border-b">
                <div className="flex items-center gap-1">
                  Order Total <ListFilter size={16} />
                </div>
              </TableHead>
              <TableHead className="border-b">
                <div className="flex items-center gap-1">
                  Status <ListFilter size={16} />
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell className="border-none" colSpan={7}>
                  Loading...
                </TableCell>
              </TableRow>
            ) : (
              data?.orders.map((order: any) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <input type="checkbox" />
                  </TableCell>
                  <TableCell>{order.name}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    {order.qr}
                    <Copy
                      size={14}
                      className="cursor-pointer text-muted-foreground"
                      onClick={() => handleCopy(order.qr)}
                    />
                  </TableCell>
                  <TableCell>
                    ₦{order.total.toLocaleString("en-NG")}
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-700">{order.status}</Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex justify-end items-center text-sm text-muted-foreground">
        <p>
          Page {page} of {data?.totalPages ?? 1}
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
            disabled={page >= (data?.totalPages ?? 1)}
          >
            →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderTable;
