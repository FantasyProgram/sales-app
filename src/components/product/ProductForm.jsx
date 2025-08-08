import React from 'react';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';

export default function ProductForm({ product, onChange, onSubmit, errors }) {
  const categories = [
    { label: 'Electronics', value: 'electronics' },
    { label: 'Clothing', value: 'clothing' },
    { label: 'Food', value: 'food' }
  ];

  return (
    <div className="p-fluid">
      <div className="field">
        <label htmlFor="name">Product Name</label>
        <InputText
          id="name"
          value={product.name}
          onChange={(e) => onChange('name', e.target.value)}
          className={errors.name ? 'p-invalid' : ''}
        />
        {errors.name && <small className="p-error">{errors.name}</small>}
      </div>

      <div className="field">
        <label htmlFor="price">Price</label>
        <InputText
          id="price"
          value={product.price}
          onChange={(e) => onChange('price', e.target.value)}
          className={errors.price ? 'p-invalid' : ''}
        />
        {errors.price && <small className="p-error">{errors.price}</small>}
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <Dropdown
          id="category"
          value={product.category}
          options={categories}
          onChange={(e) => onChange('category', e.value)}
          placeholder="Select a category"
          className={errors.category ? 'p-invalid' : ''}
        />
        {errors.category && <small className="p-error">{errors.category}</small>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <InputTextarea
          id="description"
          rows={3}
          value={product.description}
          onChange={(e) => onChange('description', e.target.value)}
        />
      </div>

      <div className="text-right mt-3">
        <Button label="Add Product" icon="pi pi-plus" onClick={onSubmit} />
      </div>
    </div>
  );
}
