import React, { useState, useRef } from 'react';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';
import { v4 as uuidv4 } from 'uuid';

import ProductForm from '../components/product/ProductForm';
import ProductTable from '../components/product/ProductTable';

export default function ProductRegistrationPage() {
  const [product, setProduct] = useState({ name: '', price: '', description: '', category: '' });
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState({});
  const toast = useRef(null);

  const handleChange = (field, value) => {
    setProduct(prev => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const err = {};
    if (!product.name) err.name = 'Required';
    if (!product.price || isNaN(product.price)) err.price = 'Valid price required';
    if (!product.category) err.category = 'Category required';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setProducts(prev => [...prev, { ...product, id: uuidv4() }]);
    toast.current.show({ severity: 'success', summary: 'Added', detail: product.name });
    setProduct({ name: '', price: '', description: '', category: '' });
    setErrors({});
  };

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <div className="grid">
        <div className="col-12 md:col-5">
          <Card title="Register New Product">
            <ProductForm
              product={product}
              onChange={handleChange}
              onSubmit={handleSubmit}
              errors={errors}
            />
          </Card>
        </div>
        <div className="col-12 md:col-7">
          <Card title="Product List">
            <ProductTable products={products} />
          </Card>
        </div>
      </div>
    </div>
  );
}
