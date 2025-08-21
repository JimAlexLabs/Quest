import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  DollarSign, 
  Activity, 
  TrendingUp, 
  Settings, 
  LogOut,
  User,
  Shield,
  Clock,
  Zap,
  Plus,
  Search,
  HelpCircle,
  FileText,
  Bell,
  ChevronDown,
  ChevronRight,
  Home,
  UserPlus,
  MessageSquare,
  Ticket,
  CheckSquare,
  Send,
  Router,
  HardDrive,
  Wifi,
  MapPin,
  Cog,
  BarChart3,
  CreditCard,
  Receipt,
  AlertCircle,
  CheckCircle,
  XCircle,
  Edit3,
  Eye
} from 'lucide-react';
import axios from 'axios';

// Utility function to format KES currency
const formatKES = (amount: number) => {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

const Dashboard = () => {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('new');
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('access_token');
    
    if (!storedUser || !token) {
      navigate('/login');
      return;
    }

    setUser(JSON.parse(storedUser));
    
    // Fetch dashboard data
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/v1/dashboard/summary', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setDashboardData(response.data.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        // Use fallback data if API fails
        setDashboardData({
          summary: {
            onlineCustomers: 1246,
            newCustomers: 15,
            openTickets: 10,
            deviceDown: 2
          },
          finance: {
            currentMonth: {
              payments: { count: 1081, amount: 12421279 },
              paidInvoices: { count: 18, amount: 84634 },
              unpaidInvoices: { count: 7, amount: 106031 },
              creditNotes: { count: 0, amount: 0 }
            },
            lastMonth: {
              payments: { count: 1222, amount: 17823478 },
              paidInvoices: { count: 1161, amount: 12476248 },
              unpaidInvoices: { count: 135, amount: 5373954 },
              creditNotes: { count: 3, amount: 34373 }
            }
          }
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    navigate('/');
  };

  // Navigation handlers for different sections
  const handleNavigation = (section: string) => {
    switch (section) {
      case 'dashboard':
        navigate('/dashboard');
        break;
      case 'customers':
        navigate('/customers');
        break;
      case 'leads':
        navigate('/leads');
        break;
      case 'tickets':
        navigate('/tickets');
        break;
      case 'finance':
        navigate('/finance');
        break;
      case 'messages':
        navigate('/messages');
        break;
      case 'networking':
        navigate('/networking');
        break;
      case 'scheduling':
        navigate('/scheduling');
        break;
      case 'inventory':
        navigate('/inventory');
        break;
      case 'voice':
        navigate('/voice');
        break;
      case 'plans':
        navigate('/plans');
        break;
      case 'routers':
        navigate('/routers');
        break;
      case 'administration':
        navigate('/administration');
        break;
      case 'settings':
        navigate('/settings');
        break;
      default:
        console.log(`Navigate to ${section}`);
    }
  };

  // Shortcut action handlers
  const handleShortcut = (action: string) => {
    switch (action) {
      case 'add-customer':
        navigate('/customers/new');
        break;
      case 'add-lead':
        navigate('/leads/new');
        break;
      case 'add-ticket':
        navigate('/tickets/new');
        break;
      case 'add-task':
        navigate('/tasks/new');
        break;
      case 'send-message':
        navigate('/messages/new');
        break;
      case 'add-router':
        navigate('/routers/new');
        break;
      case 'add-hardware':
        navigate('/hardware/new');
        break;
      case 'add-plan':
        navigate('/plans/new');
        break;
      case 'add-site':
        navigate('/sites/new');
        break;
      case 'configure':
        navigate('/settings');
        break;
      default:
        console.log(`Action: ${action}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-slate-600 text-xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r border-slate-200">
        {/* Logo */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-slate-800">FIBERIX</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {/* Dashboard */}
          <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
            <button 
              onClick={() => handleNavigation('dashboard')}
              className="flex items-center space-x-3 p-3 text-blue-700 font-medium w-full text-left"
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
          </div>

          {/* CRM Section */}
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2">CRM</div>
            {[
              { icon: Users, label: 'Customers', count: '1,246', action: 'customers' },
              { icon: UserPlus, label: 'Leads', count: '15', action: 'leads' },
              { icon: Ticket, label: 'Tickets', count: '10', action: 'tickets' },
              { icon: DollarSign, label: 'Finance', count: '', action: 'finance' },
              { icon: MessageSquare, label: 'Messages', count: '3', action: 'messages' }
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.action)}
                className="flex items-center justify-between p-3 text-slate-600 hover:bg-slate-50 rounded-lg group w-full text-left"
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {item.count && <Badge variant="secondary" className="text-xs">{item.count}</Badge>}
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            ))}
          </div>

          {/* Company Section */}
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2">COMPANY</div>
            {[
              { icon: Wifi, label: 'Networking', action: 'networking' },
              { icon: Clock, label: 'Scheduling', action: 'scheduling' },
              { icon: HardDrive, label: 'Inventory', action: 'inventory' },
              { icon: MessageSquare, label: 'Voice', action: 'voice' },
              { icon: CreditCard, label: 'Tariff plans', action: 'plans' }
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.action)}
                className="flex items-center justify-between p-3 text-slate-600 hover:bg-slate-50 rounded-lg group w-full text-left"
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>

          {/* System Section */}
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2">SYSTEM</div>
            {[
              { icon: Settings, label: 'Administration', action: 'administration' },
              { icon: Cog, label: 'Config', action: 'settings' }
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.action)}
                className="flex items-center justify-between p-3 text-slate-600 hover:bg-slate-50 rounded-lg group w-full text-left"
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
              <p className="text-slate-600">Welcome back, {user?.first_name || user?.username}!</p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Global Actions */}
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800">
                  <Plus className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800">
                  <Search className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800">
                  <HelpCircle className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800">
                  <FileText className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">3</span>
                </Button>
              </div>

              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-slate-800">{user?.first_name} {user?.last_name}</div>
                  <div className="text-xs text-slate-500">{user?.role}</div>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-slate-600 hover:text-slate-800">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Top Row Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-sm bg-gradient-to-br from-green-50 to-green-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600">Online customers</p>
                    <p className="text-3xl font-bold text-green-700">
                      {dashboardData?.summary?.onlineCustomers?.toLocaleString() || '1,246'}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                </div>
                <button 
                  onClick={() => handleNavigation('customers')}
                  className="text-sm text-green-600 hover:text-green-700 font-medium mt-2 inline-block flex items-center"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-gradient-to-br from-blue-50 to-blue-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600">New customers</p>
                    <p className="text-3xl font-bold text-blue-700">
                      {dashboardData?.summary?.newCustomers?.toLocaleString() || '15'}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-white" />
                  </div>
                </div>
                <button 
                  onClick={() => handleNavigation('customers')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium mt-2 inline-block flex items-center"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-gradient-to-br from-orange-50 to-orange-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">New & open tickets</p>
                    <p className="text-3xl font-bold text-orange-700">
                      {dashboardData?.summary?.openTickets?.toLocaleString() || '10'}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                    <Ticket className="w-6 h-6 text-white" />
                  </div>
                </div>
                <button 
                  onClick={() => handleNavigation('tickets')}
                  className="text-sm text-orange-600 hover:text-orange-700 font-medium mt-2 inline-block flex items-center"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-gradient-to-br from-red-50 to-red-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-600">Device down</p>
                    <p className="text-3xl font-bold text-red-700">
                      {dashboardData?.summary?.deviceDown?.toLocaleString() || '2'}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                    <XCircle className="w-6 h-6 text-white" />
                  </div>
                </div>
                <button 
                  onClick={() => handleNavigation('routers')}
                  className="text-sm text-red-600 hover:text-red-700 font-medium mt-2 inline-block flex items-center"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </button>
              </CardContent>
            </Card>
          </div>

          {/* Shortcuts Section */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold text-slate-800">Shortcuts</CardTitle>
                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-800">
                  <Edit3 className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { icon: UserPlus, label: 'Add customer', action: 'add-customer', color: 'blue' },
                  { icon: UserPlus, label: 'Add lead', action: 'add-lead', color: 'green' },
                  { icon: Ticket, label: 'Add ticket', action: 'add-ticket', color: 'orange' },
                  { icon: CheckSquare, label: 'Add task', action: 'add-task', color: 'purple' },
                  { icon: Send, label: 'Send message', action: 'send-message', color: 'indigo' },
                  { icon: Router, label: 'Add router', action: 'add-router', color: 'cyan' },
                  { icon: HardDrive, label: 'Add hardware', action: 'add-hardware', color: 'slate' },
                  { icon: Wifi, label: 'Add internet tariff plan', action: 'add-plan', color: 'emerald' },
                  { icon: MapPin, label: 'Add network site', action: 'add-site', color: 'rose' },
                  { icon: Cog, label: 'Configure the system', action: 'configure', color: 'amber' }
                ].map((item, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={() => handleShortcut(item.action)}
                    className="h-20 flex flex-col items-center justify-center space-y-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors"
                  >
                    <item.icon className={`w-6 h-6 text-${item.color}-600`} />
                    <span className="text-xs text-slate-600 text-center">{item.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Charts and Finance Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Customers Chart */}
            <Card className="border-0 shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold text-slate-800">Customers chart</CardTitle>
                  <div className="flex space-x-1">
                    <Button
                      variant={activeTab === 'new' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setActiveTab('new')}
                      className="text-xs"
                    >
                      New
                    </Button>
                    <Button
                      variant={activeTab === 'active' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setActiveTab('active')}
                      className="text-xs"
                    >
                      Active
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600">Interactive chart showing customer growth</p>
                    <p className="text-sm text-slate-500 mt-2">Today: New customers 15</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Finance Section */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-slate-800">Finance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Current Month */}
                <div>
                  <h4 className="font-semibold text-slate-800 mb-3">Current month</h4>
                  <div className="space-y-2">
                    {[
                      { 
                        label: 'Payments', 
                        count: dashboardData?.finance?.currentMonth?.payments?.count || '1081', 
                        amount: formatKES(dashboardData?.finance?.currentMonth?.payments?.amount || 12421279), 
                        color: 'green' 
                      },
                      { 
                        label: 'Paid invoices', 
                        count: dashboardData?.finance?.currentMonth?.paidInvoices?.count || '18', 
                        amount: formatKES(dashboardData?.finance?.currentMonth?.paidInvoices?.amount || 84634), 
                        color: 'blue' 
                      },
                      { 
                        label: 'Unpaid invoices', 
                        count: dashboardData?.finance?.currentMonth?.unpaidInvoices?.count || '7', 
                        amount: formatKES(dashboardData?.finance?.currentMonth?.unpaidInvoices?.amount || 106031), 
                        color: 'orange' 
                      },
                      { 
                        label: 'Credit notes', 
                        count: dashboardData?.finance?.currentMonth?.creditNotes?.count || '0', 
                        amount: formatKES(dashboardData?.finance?.currentMonth?.creditNotes?.amount || 0), 
                        color: 'red' 
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50">
                        <div className="flex items-center space-x-3">
                          <div className={`w-2 h-2 rounded-full bg-${item.color}-500`}></div>
                          <span className="text-sm text-slate-600">{item.label}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-800">{item.count}</div>
                          <div className="text-xs text-slate-500">{item.amount}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Last Month */}
                <div>
                  <h4 className="font-semibold text-slate-800 mb-3">Last month</h4>
                  <div className="space-y-2">
                    {[
                      { 
                        label: 'Payments', 
                        count: dashboardData?.finance?.lastMonth?.payments?.count || '1222', 
                        amount: formatKES(dashboardData?.finance?.lastMonth?.payments?.amount || 17823478), 
                        color: 'green' 
                      },
                      { 
                        label: 'Paid invoices', 
                        count: dashboardData?.finance?.lastMonth?.paidInvoices?.count || '1161', 
                        amount: formatKES(dashboardData?.finance?.lastMonth?.paidInvoices?.amount || 12476248), 
                        color: 'blue' 
                      },
                      { 
                        label: 'Unpaid invoices', 
                        count: dashboardData?.finance?.lastMonth?.unpaidInvoices?.count || '135', 
                        amount: formatKES(dashboardData?.finance?.lastMonth?.unpaidInvoices?.amount || 5373954), 
                        color: 'orange' 
                      },
                      { 
                        label: 'Credit notes', 
                        count: dashboardData?.finance?.lastMonth?.creditNotes?.count || '3', 
                        amount: formatKES(dashboardData?.finance?.lastMonth?.creditNotes?.amount || 34373), 
                        color: 'red' 
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50">
                        <div className="flex items-center space-x-3">
                          <div className={`w-2 h-2 rounded-full bg-${item.color}-500`}></div>
                          <span className="text-sm text-slate-600">{item.label}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-800">{item.count}</div>
                          <div className="text-xs text-slate-500">{item.amount}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard; 