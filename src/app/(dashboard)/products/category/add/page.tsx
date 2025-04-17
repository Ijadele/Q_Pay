"use client";

import Navbar from '@/components/layout/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import React, { useState } from 'react';

const AddCategory = () => {
  const [formData, setFormData] = useState({
    name: "",
    prefix: "",
    description: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted data:", formData);
    // Add form submission logic here
  };

  return (
    <div>
      <Navbar title="Products" />
      <div className="p-6">
        <h2 className="text-xl font-semibold text-gray-800 pb-8">Category</h2>

        <form onSubmit={handleSubmit} className="space-y-6 p-6 rounded-lg bg-white">
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              className="mt-2"
              placeholder="Diaries"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="prefix">Prefix</Label>
            <Input
              id="prefix"
              name="prefix"
              className="mt-2"
              placeholder="DRX"
              value={formData.prefix}
              onChange={handleChange}
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              className="mt-2 py-8 resize-none"
              placeholder="Write descriptions, separate by comma (,)"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Button aligned to the right */}
          <div className="flex justify-end pb-6">
            <Button
              type="submit"
              className="bg-primary hover:bg-orange-600 text-white"
            >
              Add Category
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategory;