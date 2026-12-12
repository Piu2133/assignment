
import { useMemo, useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  InputAdornment,
} from '@mui/material';

import {
  AttachMoney,
  ShoppingCart,
  People,
  TrendingUp,
  Search,
  NotificationsNone,
  Dashboard,
  Inventory2,
  BarChart as BarChartIcon,
} from '@mui/icons-material';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const salesData = [
  { month: 'Jan', revenue: 12000, sales: 8000 },
  { month: 'Feb', revenue: 18000, sales: 11000 },
  { month: 'Mar', revenue: 15000, sales: 9500 },
  { month: 'Apr', revenue: 24000, sales: 16000 },
  { month: 'May', revenue: 21000, sales: 14000 },
  { month: 'Jun', revenue: 30000, sales: 20000 },
  { month: 'Jul', revenue: 27000, sales: 18000 },
  { month: 'Aug', revenue: 35000, sales: 24000 },
];

const orders = [
  { id: '#ORD-1001', customer: 'Olivia Martin', product: 'Laptop', category: 'Electronics', date: '2026-12-01', amount: 1250, status: 'Completed' },
  { id: '#ORD-1002', customer: 'Jackson Lee', product: 'Headphones', category: 'Electronics', date: '2026-12-02', amount: 180, status: 'Processing' },
  { id: '#ORD-1003', customer: 'Isabella Chen', product: 'Office Chair', category: 'Furniture', date: '2026-12-03', amount: 320, status: 'Pending' },
  { id: '#ORD-1004', customer: 'William Kim', product: 'Running Shoes', category: 'Fashion', date: '2026-12-04', amount: 95, status: 'Completed' },
  { id: '#ORD-1005', customer: 'Sophia Patel', product: 'Desk Lamp', category: 'Furniture', date: '2026-12-05', amount: 65, status: 'Cancelled' },
  { id: '#ORD-1006', customer: 'Noah Wilson', product: 'Smart Watch', category: 'Electronics', date: '2026-12-06', amount: 210, status: 'Processing' },
  { id: '#ORD-1007', customer: 'Emma Davis', product: 'Backpack', category: 'Fashion', date: '2026-12-07', amount: 75, status: 'Completed' },
];

const statusColors = {
  Completed: '#16A34A',
  Processing: '#2563EB',
  Pending: '#D97706',
  Cancelled: '#DC2626',
};

const pieData = [
  { name: 'Completed', value: 52 },
  { name: 'Processing', value: 23 },
  { name: 'Pending', value: 15 },
  { name: 'Cancelled', value: 10 },
];

const pieColors = ['#16A34A', '#2563EB', '#D97706', '#DC2626'];

function StatCard({ title, value, change, icon, color }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        border: '1px solid #E8ECF3',
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Avatar sx={{ bgcolor: color + '18', color, width: 46, height: 46 }}>
            {icon}
          </Avatar>
          <Chip
            size="small"
            label={change}
            sx={{
              bgcolor: '#DCFCE7',
              color: '#15803D',
              fontWeight: 700,
            }}
          />
        </Stack>

        <Typography color="text.secondary" sx={{ mt: 2 }}>
          {title}
        </Typography>

        <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
          {value}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Compared with last month
        </Typography>
      </CardContent>
    </Card>
  );
}

function StatusChip({ status }) {
  return (
    <Chip
      size="small"
      label={status}
      sx={{
        bgcolor: statusColors[status] + '18',
        color: statusColors[status],
        fontWeight: 700,
        minWidth: 95,
      }}
    />
  );
}

export default function App() {
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [dateRange, setDateRange] = useState('All time');
  const [search, setSearch] = useState('');

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesCategory =
        category === 'All' || order.category === category;

      const matchesStatus =
        status === 'All' || order.status === status;

      const matchesSearch =
        `${order.id} ${order.customer} ${order.product}`
          .toLowerCase()
          .includes(search.toLowerCase());

      let matchesDate = true;

      if (dateRange === 'Last 7 days') {
        matchesDate = order.date >= '2026-12-03';
      } else if (dateRange === 'Last 3 days') {
        matchesDate = order.date >= '2026-12-05';
      }

      return (
        matchesCategory &&
        matchesStatus &&
        matchesSearch &&
        matchesDate
      );
    });
  }, [category, status, dateRange, search]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F5F7FB' }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: { xs: 68, md: 230 },
          flexShrink: 0,
          bgcolor: '#111827',
          color: 'white',
          p: { xs: 1, md: 2.5 },
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 5 }}>
          <Avatar sx={{ bgcolor: '#6366F1', borderRadius: 2 }}>
            <Dashboard />
          </Avatar>
          <Typography
            variant="h6"
            fontWeight={800}
            sx={{ display: { xs: 'none', md: 'block' } }}
          >
            DashFlow
          </Typography>
        </Stack>

        <Stack spacing={1}>
          {[
            { label: 'Dashboard', icon: <Dashboard /> },
            { label: 'Orders', icon: <ShoppingCart /> },
            { label: 'Products', icon: <Inventory2 /> },
            { label: 'Analytics', icon: <BarChartIcon /> },
          ].map((item, index) => (
            <Button
              key={item.label}
              fullWidth
              startIcon={item.icon}
              sx={{
                justifyContent: { xs: 'center', md: 'flex-start' },
                color: 'white',
                textTransform: 'none',
                py: 1.4,
                px: { xs: 0, md: 2 },
                bgcolor: index === 0 ? '#374151' : 'transparent',
                '&:hover': { bgcolor: '#374151' },
                '& .MuiButton-startIcon': {
                  mr: { xs: 0, md: 1.5 },
                },
              }}
            >
              <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                {item.label}
              </Box>
            </Button>
          ))}
        </Stack>

        <Box sx={{ mt: 6, display: { xs: 'none', md: 'block' } }}>
          <Typography variant="caption" color="#9CA3AF">
            SALES MANAGEMENT
          </Typography>
          <Typography variant="body2" color="#9CA3AF" sx={{ mt: 2 }}>
            Your business at a glance.
          </Typography>
        </Box>
      </Box>

      {/* Main content */}
      <Box sx={{ flex: 1, minWidth: 0, p: { xs: 2, md: 4 } }}>
        {/* Header */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'stretch', sm: 'center' }}
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Box>
            <Typography variant="h4" fontWeight={800}>
              Dashboard
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              Welcome back! Here's what's happening with your store.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              variant="outlined"
              startIcon={<NotificationsNone />}
              sx={{ bgcolor: 'white', textTransform: 'none' }}
            >
              Notifications
            </Button>
            <Avatar sx={{ bgcolor: '#6366F1' }}>A</Avatar>
          </Stack>
        </Stack>

        {/* Statistic cards */}
        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} xl={3}>
            <StatCard
              title="Total Revenue"
              value="$48,294"
              change="+12.8%"
              icon={<AttachMoney />}
              color="#6366F1"
            />
          </Grid>
          <Grid item xs={12} sm={6} xl={3}>
            <StatCard
              title="Total Sales"
              value="2,845"
              change="+8.2%"
              icon={<TrendingUp />}
              color="#0891B2"
            />
          </Grid>
          <Grid item xs={12} sm={6} xl={3}>
            <StatCard
              title="Total Orders"
              value="1,426"
              change="+5.4%"
              icon={<ShoppingCart />}
              color="#D97706"
            />
          </Grid>
          <Grid item xs={12} sm={6} xl={3}>
            <StatCard
              title="Customers"
              value="8,549"
              change="+10.1%"
              icon={<People />}
              color="#16A34A"
            />
          </Grid>
        </Grid>

        {/* Charts */}
        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          <Grid item xs={12} lg={8}>
            <Card
              elevation={0}
              sx={{ border: '1px solid #E8ECF3', borderRadius: 3, height: '100%' }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" fontWeight={800}>
                  Revenue & Sales Trend
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Monthly performance overview
                </Typography>

                <Box sx={{ width: '100%', height: 300 }}>
                  <ResponsiveContainer>
                    <LineChart data={salesData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 12 }} />
                      <YAxis
                        tick={{ fill: '#6B7280', fontSize: 12 }}
                        tickFormatter={(value) => `$${value / 1000}k`}
                      />
                      <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#6366F1"
                        strokeWidth={3}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="sales"
                        name="Sales"
                        stroke="#06B6D4"
                        strokeWidth={3}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Card
              elevation={0}
              sx={{ border: '1px solid #E8ECF3', borderRadius: 3, height: '100%' }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="h6" fontWeight={800}>
                  Order Status
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Breakdown of all orders
                </Typography>

                <Box sx={{ width: '100%', height: 300, mt: 1 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        innerRadius={60}
                        outerRadius={95}
                        paddingAngle={3}
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={entry.name} fill={pieColors[index]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Recent orders */}
        <Card
          elevation={0}
          sx={{ border: '1px solid #E8ECF3', borderRadius: 3 }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'stretch', md: 'center' }}
              spacing={2}
              sx={{ mb: 3 }}
            >
              <Box>
                <Typography variant="h6" fontWeight={800}>
                  Recent Orders
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage and track your latest orders
                </Typography>
              </Box>

              <Button variant="contained" sx={{ textTransform: 'none' }}>
                View All Orders
              </Button>
            </Stack>

            {/* Filters */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6} lg={3}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search orders..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6} lg={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Date Range</InputLabel>
                  <Select
                    value={dateRange}
                    label="Date Range"
                    onChange={(e) => setDateRange(e.target.value)}
                  >
                    <MenuItem value="All time">All time</MenuItem>
                    <MenuItem value="Last 7 days">Last 7 days</MenuItem>
                    <MenuItem value="Last 3 days">Last 3 days</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} lg={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={category}
                    label="Category"
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <MenuItem value="All">All Categories</MenuItem>
                    <MenuItem value="Electronics">Electronics</MenuItem>
                    <MenuItem value="Furniture">Furniture</MenuItem>
                    <MenuItem value="Fashion">Fashion</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6} lg={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={status}
                    label="Status"
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <MenuItem value="All">All Statuses</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                    <MenuItem value="Processing">Processing</MenuItem>
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>

            <TableContainer component={Paper} elevation={0} sx={{ overflowX: 'auto' }}>
              <Table size="medium">
                <TableHead>
                  <TableRow sx={{ bgcolor: '#F9FAFB' }}>
                    {['Order ID', 'Customer', 'Product', 'Date', 'Amount', 'Status'].map(
                      (heading) => (
                        <TableCell key={heading} sx={{ fontWeight: 800, whiteSpace: 'nowrap' }}>
                          {heading}
                        </TableCell>
                      )
                    )}
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id} hover>
                      <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                        {order.id}
                      </TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{order.customer}</TableCell>
                      <TableCell>{order.product}</TableCell>
                      <TableCell sx={{ whiteSpace: 'nowrap' }}>{order.date}</TableCell>
                      <TableCell sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                        ${order.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <StatusChip status={order.status} />
                      </TableCell>
                    </TableRow>
                  ))}

                  {filteredOrders.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} align="center" sx={{ py: 5 }}>
                        No orders match your filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Showing {filteredOrders.length} of {orders.length} orders
            </Typography>
          </CardContent>
        </Card>

        <Typography
          variant="body2"
          color="text.secondary"
          textAlign="center"
          sx={{ mt: 4, mb: 1 }}
        >
          © 2026 DashFlow Analytics Dashboard
        </Typography>
      </Box>
    </Box>
  );
}
