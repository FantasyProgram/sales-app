import React from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';

export default function ProductTable({ products }) {
  return (
    <DataTable value={products} paginator rows={5} emptyMessage="No products registered.">
      <Column field="name" header="Name" />
      <Column field="price" header="Price" />
      <Column field="category" header="Category" />
      <Column field="description" header="Description" />
    </DataTable>
  );
}
