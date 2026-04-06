import React, { useEffect, useMemo, useState } from 'react';
import API from '../../services/api';
import Loader from '../../components/ui/Loader';
import {
  DollarSign,
  Receipt,
  CalendarDays,
  TrendingUp,
  CreditCard,
  RefreshCw,
  LineChart as LineChartIcon,
  Users,
  Car,
  Download,
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const Revenue = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();

  const startYear = 2020;
  const endYear = currentYear + 10;

  const [selectedDay, setSelectedDay] = useState(currentDay);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');

      let res;

      try {
        res = await API.get('/orders/admin/all');
      } catch (e1) {
        try {
          res = await API.get('/admin/orders');
        } catch (e2) {
          try {
            res = await API.get('/orders/admin');
          } catch (e3) {
            res = await API.get('/orders');
          }
        }
      }

      const ordersData = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data?.orders)
        ? res.data.orders
        : Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setOrders(ordersData);
    } catch (err) {
      console.error('Lỗi lấy dữ liệu doanh thu:', err);
      setError('Không thể tải dữ liệu doanh thu.');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const formatCurrency = (value) =>
    `${new Intl.NumberFormat('vi-VN').format(value || 0)}đ`;

  const formatDate = (date) => {
    if (!date) return '---';
    return new Date(date).toLocaleDateString('vi-VN');
  };

  const getMergedOrderStatus = (order) =>
    order.order_status ||
    order.status ||
    order.orderStatus ||
    order.transactionStatus ||
    '';

  const normalizedOrderStatus = (status) => {
    switch ((status || '').toLowerCase()) {
      case 'pending':
        return 'pending';
      case 'confirmed':
      case 'approved':
      case 'processing':
        return 'processing';
      case 'completed':
      case 'success':
        return 'completed';
      case 'cancelled':
      case 'canceled':
      case 'rejected':
        return 'cancelled';
      default:
        return 'unknown';
    }
  };

  const isSuccessfulOrder = (order) => {
    const paymentStatus = (order.paymentStatus || order.payment_status || '').toLowerCase();
    const mergedStatus = normalizedOrderStatus(getMergedOrderStatus(order));

    return paymentStatus === 'paid' || mergedStatus === 'processing' || mergedStatus === 'completed';
  };

  const monthOptions = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => i + 1);
  }, []);

  const yearOptions = useMemo(() => {
    return Array.from({ length: endYear - startYear + 1 }, (_, i) => endYear - i);
  }, [endYear]);

  const daysInSelectedMonth = useMemo(() => {
    return new Date(selectedYear, selectedMonth, 0).getDate();
  }, [selectedMonth, selectedYear]);

  const dayOptions = useMemo(() => {
    return Array.from({ length: daysInSelectedMonth }, (_, i) => i + 1);
  }, [daysInSelectedMonth]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const d = new Date(order.created_at || order.createdAt);
      const orderDay = d.getDate();
      const orderMonth = d.getMonth() + 1;
      const orderYear = d.getFullYear();

      if (filter === 'day') {
        return (
          orderDay === Number(selectedDay) &&
          orderMonth === Number(selectedMonth) &&
          orderYear === Number(selectedYear)
        );
      }

      if (filter === 'month') {
        return (
          orderMonth === Number(selectedMonth) &&
          orderYear === Number(selectedYear)
        );
      }

      if (filter === 'year') {
        return orderYear === Number(selectedYear);
      }

      if (filter === 'range') {
        if (!fromDate || !toDate) return true;

        const orderTime = new Date(
          new Date(order.created_at || order.createdAt).toDateString()
        ).getTime();

        const fromTime = new Date(new Date(fromDate).toDateString()).getTime();
        const toTime = new Date(new Date(toDate).toDateString()).getTime();

        return orderTime >= fromTime && orderTime <= toTime;
      }

      return true;
    });
  }, [
    orders,
    filter,
    selectedDay,
    selectedMonth,
    selectedYear,
    fromDate,
    toDate,
  ]);

  const successfulOrders = useMemo(() => {
    return filteredOrders.filter(isSuccessfulOrder);
  }, [filteredOrders]);

  const totalRevenue = successfulOrders.reduce(
    (sum, order) => sum + Number(order.total_amount || order.amount || order.price || 0),
    0
  );

  const totalOrders = filteredOrders.length;
  const successCount = successfulOrders.length;
  const averageRevenue = successCount > 0 ? Math.round(totalRevenue / successCount) : 0;

  const currentDayRevenue = useMemo(() => {
    return orders
      .filter((order) => {
        const d = new Date(order.created_at || order.createdAt);
        return (
          isSuccessfulOrder(order) &&
          d.getDate() === currentDay &&
          d.getMonth() + 1 === currentMonth &&
          d.getFullYear() === currentYear
        );
      })
      .reduce((sum, order) => sum + Number(order.total_amount || order.amount || order.price || 0), 0);
  }, [orders, currentDay, currentMonth, currentYear]);

  const currentMonthRevenue = useMemo(() => {
    return orders
      .filter((order) => {
        const d = new Date(order.created_at || order.createdAt);
        return (
          isSuccessfulOrder(order) &&
          d.getMonth() + 1 === currentMonth &&
          d.getFullYear() === currentYear
        );
      })
      .reduce((sum, order) => sum + Number(order.total_amount || order.amount || order.price || 0), 0);
  }, [orders, currentMonth, currentYear]);

  const currentYearRevenue = useMemo(() => {
    return orders
      .filter((order) => {
        const d = new Date(order.created_at || order.createdAt);
        return isSuccessfulOrder(order) && d.getFullYear() === currentYear;
      })
      .reduce((sum, order) => sum + Number(order.total_amount || order.amount || order.price || 0), 0);
  }, [orders, currentYear]);

  const lineChartData = useMemo(() => {
    let labels = [];
    let data = [];

    if (filter === 'day') {
      labels = ['Ngày đã chọn'];
      data = [totalRevenue];
    } else if (filter === 'month') {
      const days = new Date(selectedYear, selectedMonth, 0).getDate();

      labels = Array.from({ length: days }, (_, i) => `${i + 1}`);
      data = labels.map((_, index) => {
        const day = index + 1;
        return successfulOrders
          .filter((order) => {
            const d = new Date(order.created_at || order.createdAt);
            return (
              d.getDate() === day &&
              d.getMonth() + 1 === Number(selectedMonth) &&
              d.getFullYear() === Number(selectedYear)
            );
          })
          .reduce((sum, order) => sum + Number(order.total_amount || order.amount || order.price || 0), 0);
      });
    } else if (filter === 'year') {
      labels = Array.from({ length: 12 }, (_, i) => `T${i + 1}`);
      data = labels.map((_, index) => {
        const month = index + 1;
        return successfulOrders
          .filter((order) => {
            const d = new Date(order.created_at || order.createdAt);
            return (
              d.getMonth() + 1 === month &&
              d.getFullYear() === Number(selectedYear)
            );
          })
          .reduce((sum, order) => sum + Number(order.total_amount || order.amount || order.price || 0), 0);
      });
    } else if (filter === 'range' && fromDate && toDate) {
      const tempLabels = [];
      const tempData = [];

      const start = new Date(fromDate);
      const end = new Date(toDate);

      for (
        let d = new Date(start);
        d <= end;
        d.setDate(d.getDate() + 1)
      ) {
        const label = `${d.getDate()}/${d.getMonth() + 1}`;
        tempLabels.push(label);

        const revenueOfDay = successfulOrders
          .filter((order) => {
            const od = new Date(order.created_at || order.createdAt);
            return (
              od.getDate() === d.getDate() &&
              od.getMonth() === d.getMonth() &&
              od.getFullYear() === d.getFullYear()
            );
          })
          .reduce((sum, order) => sum + Number(order.total_amount || order.amount || order.price || 0), 0);

        tempData.push(revenueOfDay);
      }

      labels = tempLabels;
      data = tempData;
    } else {
      labels = ['Ngày hiện tại', 'Tháng hiện tại', 'Năm hiện tại'];
      data = [currentDayRevenue, currentMonthRevenue, currentYearRevenue];
    }

    return {
      labels,
      datasets: [
        {
          label: 'Doanh thu',
          data,
          borderColor: 'rgb(37, 99, 235)',
          backgroundColor: 'rgba(37, 99, 235, 0.15)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: 'rgb(37, 99, 235)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        },
      ],
    };
  }, [
    filter,
    selectedMonth,
    selectedYear,
    successfulOrders,
    totalRevenue,
    fromDate,
    toDate,
    currentDayRevenue,
    currentMonthRevenue,
    currentYearRevenue,
  ]);

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        labels: {
          color: '#ffffff',
          font: {
            size: 13,
            weight: 'bold',
          },
        },
      },
      tooltip: {
        backgroundColor: '#111827',
        titleColor: '#ffffff',
        bodyColor: '#d1d5db',
        borderColor: '#374151',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function (context) {
            return ` ${formatCurrency(context.raw)}`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#9ca3af',
          font: {
            size: 12,
          },
        },
        grid: {
          color: 'rgba(255,255,255,0.05)',
        },
      },
      y: {
        ticks: {
          color: '#9ca3af',
          callback: function (value) {
            return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
          },
          font: {
            size: 12,
          },
        },
        grid: {
          color: 'rgba(255,255,255,0.05)',
        },
      },
    },
  };

  const topSellers = useMemo(() => {
    const sellerMap = new Map();

    successfulOrders.forEach((order) => {
      const sellerName = order.sellerName || order.seller_name || 'Không xác định';
      const revenue = Number(order.total_amount || order.amount || order.price || 0);

      if (!sellerMap.has(sellerName)) {
        sellerMap.set(sellerName, {
          name: sellerName,
          revenue: 0,
          count: 0,
        });
      }

      const current = sellerMap.get(sellerName);
      current.revenue += revenue;
      current.count += 1;
      sellerMap.set(sellerName, current);
    });

    return Array.from(sellerMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [successfulOrders]);

  const topCars = useMemo(() => {
    const carMap = new Map();

    successfulOrders.forEach((order) => {
      const carName = order.carTitle || order.car_name || order.product_name || 'Không xác định';
      const revenue = Number(order.total_amount || order.amount || order.price || 0);

      if (!carMap.has(carName)) {
        carMap.set(carName, {
          name: carName,
          revenue: 0,
          count: 0,
        });
      }

      const current = carMap.get(carName);
      current.revenue += revenue;
      current.count += 1;
      carMap.set(carName, current);
    });

    return Array.from(carMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [successfulOrders]);

  const exportCSV = () => {
    if (!successfulOrders.length) return;

    const headers = [
      'Mã đơn',
      'Người mua',
      'Người bán',
      'Xe',
      'Thanh toán',
      'Trạng thái',
      'Tổng tiền',
      'Ngày tạo',
    ];

    const rows = successfulOrders.map((order) => [
      `ORD-${order.id}`,
      order.buyerName || order.full_name || order.buyer_name || '---',
      order.sellerName || order.seller_name || '---',
      order.carTitle || order.car_name || order.product_name || '---',
      order.paymentMethod || '---',
      getMergedOrderStatus(order),
      order.total_amount || order.amount || order.price || 0,
      formatDate(order.created_at || order.createdAt),
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');

    const blob = new Blob(['\ufeff' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'bao-cao-doanh-thu.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
            Doanh thu hệ thống
          </h1>
          <p className="text-gray-500 mt-3 text-base md:text-lg">
            Theo dõi doanh thu, hiệu suất giao dịch và các nguồn tăng trưởng nổi bật.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start xl:self-auto">
          <button
            onClick={fetchOrders}
            className="inline-flex items-center gap-3 bg-white/5 hover:bg-white/10 text-white px-5 py-3 rounded-2xl font-bold transition-all active:scale-95"
          >
            <RefreshCw size={18} />
            Làm mới
          </button>

          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-bold shadow-[0_10px_30px_rgba(37,99,235,0.25)] transition-all active:scale-95"
          >
            <Download size={18} />
            Xuất CSV
          </button>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/5 rounded-[32px] p-5 md:p-6 shadow-2xl">
  <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
    <div className="flex flex-col gap-3">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-gray-500 font-black">
          Bộ lọc thời gian
        </p>
        <h3 className="text-white text-lg font-bold mt-1">
          Chọn phạm vi thống kê doanh thu
        </h3>
      </div>

      <div className="inline-flex items-center bg-[#0b0b0b] border border-white/10 rounded-full p-1 shadow-inner w-fit">
        {[
          { key: 'all', label: 'Tất cả' },
          { key: 'day', label: 'Ngày' },
          { key: 'month', label: 'Tháng' },
          { key: 'year', label: 'Năm' },
          { key: 'range', label: 'Khoảng ngày' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setFilter(item.key)}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
              filter === item.key
                ? 'bg-blue-600 text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-3 xl:justify-end">
      {filter === 'day' && (
        <>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(Number(e.target.value))}
            className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[140px]"
          >
            {dayOptions.map((day) => (
              <option key={day} value={day}>
                Ngày {day}
              </option>
            ))}
          </select>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[140px]"
          >
            {monthOptions.map((month) => (
              <option key={month} value={month}>
                Tháng {month}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[140px]"
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                Năm {year}
              </option>
            ))}
          </select>
        </>
      )}

      {filter === 'month' && (
        <>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[140px]"
          >
            {monthOptions.map((month) => (
              <option key={month} value={month}>
                Tháng {month}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[140px]"
          >
            {yearOptions.map((year) => (
              <option key={year} value={year}>
                Năm {year}
              </option>
            ))}
          </select>
        </>
      )}

      {filter === 'year' && (
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
          className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[140px]"
        >
          {yearOptions.map((year) => (
            <option key={year} value={year}>
              Năm {year}
            </option>
          ))}
        </select>
      )}

      {filter === 'range' && (
        <>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[180px]"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="bg-[#0b0b0b] border border-white/10 text-white rounded-2xl px-4 py-3 outline-none min-w-[180px]"
          />
        </>
      )}

      {filter === 'all' && (
        <div className="px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/5 text-gray-400 text-sm font-medium">
          Đang hiển thị toàn bộ dữ liệu doanh thu
        </div>
      )}
    </div>
  </div>
</div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-5 py-4 rounded-2xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          title="Tổng doanh thu"
          value={formatCurrency(totalRevenue)}
          icon={<DollarSign size={26} />}
          iconClass="bg-emerald-500/10 text-emerald-400"
        />
        <StatCard
          title="Tổng giao dịch trong kỳ"
          value={totalOrders}
          icon={<Receipt size={26} />}
          iconClass="bg-orange-500/10 text-orange-400"
        />
        <StatCard
          title="Giao dịch thành công"
          value={successCount}
          icon={<CreditCard size={26} />}
          iconClass="bg-blue-500/10 text-blue-400"
        />
        <StatCard
          title="TB / giao dịch"
          value={formatCurrency(averageRevenue)}
          icon={<TrendingUp size={26} />}
          iconClass="bg-purple-500/10 text-purple-400"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MiniRevenueCard
          label="Doanh thu ngày hiện tại"
          value={formatCurrency(currentDayRevenue)}
        />
        <MiniRevenueCard
          label="Doanh thu tháng hiện tại"
          value={formatCurrency(currentMonthRevenue)}
        />
        <MiniRevenueCard
          label="Doanh thu năm hiện tại"
          value={formatCurrency(currentYearRevenue)}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6">
        <div className="bg-[#111111] p-6 md:p-8 rounded-[32px] border border-white/5 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <LineChartIcon size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                Biểu đồ doanh thu hệ thống
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Diễn biến doanh thu theo bộ lọc đã chọn.
              </p>
            </div>
          </div>

          <div className="h-[420px]">
            <Line data={lineChartData} options={lineChartOptions} />
          </div>
        </div>

        <div className="space-y-6">
          <RankingCard
            title="Top seller doanh thu cao"
            icon={<Users size={20} />}
            data={topSellers}
            formatCurrency={formatCurrency}
          />

          <RankingCard
            title="Top xe doanh thu cao"
            icon={<Car size={20} />}
            data={topCars}
            formatCurrency={formatCurrency}
          />
        </div>
      </div>

      <div className="bg-[#111111] rounded-[32px] border border-white/5 overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <CalendarDays className="text-blue-400" size={22} />
          <h2 className="text-2xl font-bold text-white">
            Chi tiết doanh thu theo giao dịch thành công
          </h2>
        </div>

        {successfulOrders.length === 0 ? (
          <div className="p-10 text-gray-500 text-center">
            Không có dữ liệu doanh thu trong khoảng thời gian này.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[1100px]">
              <thead className="bg-[#0c1220] text-gray-500 text-xs uppercase tracking-widest">
                <tr>
                  <th className="p-5">Mã đơn</th>
                  <th className="p-5">Khách hàng</th>
                  <th className="p-5">Người bán</th>
                  <th className="p-5">Sản phẩm / Xe</th>
                  <th className="p-5">Thanh toán</th>
                  <th className="p-5">Tổng tiền</th>
                  <th className="p-5">Ngày đặt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {successfulOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-white/[0.03] transition">
                    <td className="p-5 text-blue-500 font-mono whitespace-nowrap">
                      #ORD-{order.id}
                    </td>

                    <td className="p-5 text-white whitespace-nowrap">
                      {order.buyerName || order.full_name || order.buyer_name || '---'}
                    </td>

                    <td className="p-5 text-white whitespace-nowrap">
                      {order.sellerName || order.seller_name || '---'}
                    </td>

                    <td className="p-5 text-white">
                      {order.carTitle || order.car_name || order.product_name || '---'}
                    </td>

                    <td className="p-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-white uppercase text-[10px]">
                          {order.paymentMethod || '---'}
                        </span>
                        <span className="text-green-500">● Giao dịch thành công</span>
                      </div>
                    </td>

                    <td className="p-5 font-bold text-emerald-400 whitespace-nowrap">
                      {formatCurrency(order.total_amount || order.amount || order.price)}
                    </td>

                    <td className="p-5 text-gray-500 whitespace-nowrap">
                      {formatDate(order.created_at || order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, iconClass }) => (
  <div className="bg-[#111111] p-6 rounded-[30px] border border-white/5 shadow-2xl hover:border-blue-500/20 transition-all">
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${iconClass}`}>
      {icon}
    </div>
    <p className="text-gray-400 text-sm">{title}</p>
    <p className="text-3xl font-black mt-2 text-white break-words">{value}</p>
  </div>
);

const MiniRevenueCard = ({ label, value }) => (
  <div className="bg-[#111111] p-6 rounded-[28px] border border-white/5 shadow-xl">
    <p className="text-sm text-gray-400">{label}</p>
    <h3 className="text-2xl font-black text-emerald-400 mt-2">{value}</h3>
  </div>
);

const RankingCard = ({ title, icon, data, formatCurrency }) => (
  <div className="bg-[#111111] p-6 rounded-[30px] border border-white/5 shadow-2xl">
    <div className="flex items-center gap-3 mb-5">
      <div className="w-11 h-11 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
    </div>

    {data.length === 0 ? (
      <p className="text-gray-500 text-sm">Chưa có dữ liệu.</p>
    ) : (
      <div className="space-y-4">
        {data.map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex items-start justify-between gap-4 border-b border-white/5 pb-4 last:border-none last:pb-0"
          >
            <div>
              <p className="text-white font-semibold">
                #{index + 1} {item.name}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                {item.count} giao dịch
              </p>
            </div>
            <p className="text-emerald-400 font-black whitespace-nowrap">
              {formatCurrency(item.revenue)}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
);

export default Revenue;