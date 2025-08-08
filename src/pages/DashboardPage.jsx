import React, { useState } from 'react';
import { Card } from 'primereact/card';
import { Chart } from 'primereact/chart';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from 'primereact/tag';
import { Calendar } from 'primereact/calendar';
import { Avatar } from 'primereact/avatar';
import { Divider } from 'primereact/divider';
import { Button } from 'primereact/button';
import ThemeSwitcher from '../components/utility/ThemeSwitcher';
import SidebarMenu from '../components/utility/SidebarMenu';

export default function DashboardPage() {
  const [dateRange, setDateRange] = useState(null);
  const [isDark, setIsDark] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const summaryData = [
    { title: 'Total Sales', value: '$24,000', icon: 'pi pi-dollar', color: 'bg-blue-100 text-blue-900' },
    { title: 'Products Sold', value: '320', icon: 'pi pi-box', color: 'bg-green-100 text-green-900' },
    { title: 'New Customers', value: '57', icon: 'pi pi-user-plus', color: 'bg-purple-100 text-purple-900' }
  ];

  const salesData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Monthly Sales ($)',
        data: [4000, 5000, 6000, 5500, 6500, 7000],
        fill: false,
        borderColor: '#42A5F5',
        tension: 0.4
      }
    ]
  };

  const salesTableData = [
    { id: 1, product: 'Keyboard', amount: '$120', date: '2025-08-01', status: 'Completed' },
    { id: 2, product: 'Mouse', amount: '$75', date: '2025-08-02', status: 'Pending' },
    { id: 3, product: 'Monitor', amount: '$300', date: '2025-08-03', status: 'Completed' }
  ];

  const statusBody = (rowData) => {
    const severity = rowData.status === 'Completed' ? 'success' : 'warning';
    return <Tag value={rowData.status} severity={severity} />;
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar Overlay */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-900 shadow-lg z-50 transform transition-transform duration-300 ${
          sidebarVisible ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarMenu />
      </div>

      {/* Overlay Background for Mobile */}
      {sidebarVisible && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setSidebarVisible(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 p-4">
        {/* Top Bar */}
        <div className="flex justify-content-between align-items-center mb-3">
          <div className="flex align-items-center gap-2">
            <Button
              icon="pi pi-bars"
              className="p-button-text lg:hidden"
              onClick={() => setSidebarVisible(true)}
            />
            <h2 className="text-3xl font-semibold">📊 Sales Dashboard</h2>
          </div>
          <ThemeSwitcher isDark={isDark} onThemeChange={setIsDark} />
        </div>
        <Divider />

        {/* Summary Cards */}
        <div className="grid grid-nogutter md:grid-cols-3 gap-3">
          {summaryData.map((item, i) => (
            <div key={i} className="col">
              <Card className={`shadow-2 ${item.color}`}>
                <div className="flex align-items-center gap-3">
                  <Avatar icon={item.icon} size="large" />
                  <div>
                    <h5 className="m-0">{item.title}</h5>
                    <h3 className="m-0">{item.value}</h3>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Sales Chart */}
        <Card className="mt-5 shadow-2">
          <h5>📈 Sales Overview</h5>
          <Chart type="line" data={salesData} />
        </Card>

        {/* Filter + Table */}
        <Card className="mt-5 shadow-2">
          <div className="flex flex-column md:flex-row md:justify-content-between md:align-items-center mb-3 gap-3">
            <h5 className="m-0">🧾 Recent Sales</h5>
            <span className="p-float-label">
              <Calendar
                id="range"
                value={dateRange}
                onChange={(e) => setDateRange(e.value)}
                selectionMode="range"
                showIcon
              />
              <label htmlFor="range">Filter Date</label>
            </span>
          </div>
          <DataTable value={salesTableData} paginator rows={5} stripedRows responsiveLayout="scroll">
            <Column field="id" header="ID" style={{ width: '60px' }} />
            <Column field="product" header="Product" />
            <Column field="amount" header="Amount" />
            <Column field="date" header="Date" />
            <Column header="Status" body={statusBody} />
          </DataTable>
        </Card>
      </div>
    </div>
  );
}
