import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import FarmerLayout from "../../components/farmer/FarmerLayout";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import { analyticsAPI } from "../../services/api";

const COLORS = [
  "#13ec5b",
  "#3b82f6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
];

const FarmerAnalytics = () => {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({
    salesByCategory: [] as any[],
    revenueByMonth: [] as any[],
    topProducts: [] as any[],
    orderStats: {
      total: 0,
      completed: 0,
      pending: 0,
      cancelled: 0,
    },
    totalRevenue: 0,
    totalProducts: 0,
  });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await analyticsAPI.getFarmerAnalytics();
      const data = response.data?.data;

      if (data) {
        setAnalytics(data);
      }
    } catch (error) {
      console.error("Failed to fetch analytics:", error);
      toast.error("Failed to load analytics data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <FarmerLayout>
        <div className="flex items-center justify-center h-full">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </FarmerLayout>
    );
  }

  return (
    <FarmerLayout>
      <div className="flex flex-col max-w-[1400px] mx-auto w-full p-6 md:p-8">
        {/* Header */}
        <header className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Performance Analytics
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
            Insights into your business performance.
          </p>
        </header>

        {/* Order Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Total Orders
              </p>
              <span className="material-symbols-outlined text-blue-500">
                shopping_bag
              </span>
            </div>
            <p className="text-3xl font-bold">{analytics.orderStats.total}</p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Completed
              </p>
              <span className="material-symbols-outlined text-green-500">
                check_circle
              </span>
            </div>
            <p className="text-3xl font-bold text-green-600">
              {analytics.orderStats.completed}
            </p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Pending
              </p>
              <span className="material-symbols-outlined text-yellow-500">
                schedule
              </span>
            </div>
            <p className="text-3xl font-bold text-yellow-600">
              {analytics.orderStats.pending}
            </p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                Cancelled
              </p>
              <span className="material-symbols-outlined text-red-500">
                cancel
              </span>
            </div>
            <p className="text-3xl font-bold text-red-600">
              {analytics.orderStats.cancelled}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue by Month */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6">
            <h3 className="text-lg font-bold mb-4">Revenue Trend</h3>
            {analytics.revenueByMonth.length === 0 ? (
              <div className="h-[520px] flex items-center justify-center">
                <p className="text-text-muted">No revenue data available</p>
              </div>
            ) : (
              <>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analytics.revenueByMonth}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis
                        dataKey="month"
                        tick={{ fontSize: 12, fill: "#94a3b8" }}
                      />
                      <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          borderRadius: "8px",
                          border: "none",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        }}
                        formatter={(value: any) => `$${value.toFixed(2)}`}
                      />
                      <Legend 
                        verticalAlign="top" 
                        height={36}
                        wrapperStyle={{
                          paddingBottom: '20px',
                          fontSize: '14px'
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#13ec5b"
                        strokeWidth={3}
                        dot={{ r: 6, fill: "#13ec5b", strokeWidth: 2, stroke: "#fff" }}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Revenue & Products Summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <div className="bg-gradient-to-br from-primary/10 to-green-100 dark:from-primary/20 dark:to-green-900/20 rounded-xl p-4 border border-primary/20">
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Total Revenue
                    </p>
                    <p className="text-3xl font-bold text-primary">
                      ${analytics.totalRevenue.toFixed(2)}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      From all orders
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                      Total Products
                    </p>
                    <p className="text-3xl font-bold text-blue-600">
                      {analytics.totalProducts}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Active listings
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sales by Category */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6">
            <h3 className="text-lg font-bold mb-4">Sales by Category</h3>
            {analytics.salesByCategory.length === 0 ? (
              <div className="h-[520px] flex items-center justify-center">
                <p className="text-text-muted">No sales data available</p>
              </div>
            ) : (
              <>
                <div className="h-[350px] flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={analytics.salesByCategory}
                        cx="50%"
                        cy="50%"
                        labelLine={{
                          stroke: '#94a3b8',
                          strokeWidth: 2
                        }}
                        
                        outerRadius={120}
                        innerRadius={60}
                        fill="#8884d8"
                        dataKey="value"
                        paddingAngle={3}
                      >
                        {analytics.salesByCategory.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                            stroke="#fff"
                            strokeWidth={2}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          borderRadius: "8px",
                          border: "none",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        }}
                        formatter={(value: any) => `$${value.toFixed(2)}`}
                      />
                      <Legend 
                        verticalAlign="bottom" 
                        height={36}
                        iconType="circle"
                        wrapperStyle={{
                          paddingTop: '20px',
                          fontSize: '14px'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Category Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
                  {analytics.salesByCategory.slice(0, 6).map((category, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 p-3 rounded-lg bg-background-light dark:bg-background-dark"
                    >
                      <div 
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-text-main dark:text-white truncate">
                          {category.name}
                        </p>
                        <p className="text-xs text-text-muted font-semibold">
                          ${category.value.toFixed(0)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6">
          <h3 className="text-lg font-bold mb-4">Top Performing Products</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.topProducts}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                />
                <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Bar dataKey="revenue" fill="#13ec5b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </FarmerLayout>
  );
};

export default FarmerAnalytics;
