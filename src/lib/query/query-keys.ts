// Query Key Factory
// This provides a centralized way to manage query keys for React Query

export const queryKeys = {
  // Auth
  auth: {
    all: ["auth"] as const,
    profile: () => [...queryKeys.auth.all, "profile"] as const,
  },

  // Addresses
  addresses: {
    all: ["addresses"] as const,
    lists: () => [...queryKeys.addresses.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.addresses.lists(), params] as const,
    details: () => [...queryKeys.addresses.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.addresses.details(), id] as const,
  },

  // Categories
  categories: {
    all: ["categories"] as const,
    lists: () => [...queryKeys.categories.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.categories.lists(), params] as const,
    details: () => [...queryKeys.categories.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.categories.details(), id] as const,
    lookup: () => [...queryKeys.categories.all, "lookup"] as const,
    stats: () => [...queryKeys.categories.all, "stats"] as const,
    productCount: (id: number | string) =>
      [...queryKeys.categories.all, "product-count", id] as const,
  },

  // Inventory
  inventory: {
    all: ["inventory"] as const,
    lists: () => [...queryKeys.inventory.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.inventory.lists(), params] as const,
    details: () => [...queryKeys.inventory.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.inventory.details(), id] as const,
    lookup: () => [...queryKeys.inventory.all, "lookup"] as const,
    stats: () => [...queryKeys.inventory.all, "stats"] as const,
  },

  // Orders
  orders: {
    all: ["orders"] as const,
    lists: () => [...queryKeys.orders.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.orders.lists(), params] as const,
    details: () => [...queryKeys.orders.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.orders.details(), id] as const,
    stats: () => [...queryKeys.orders.all, "stats"] as const,
  },

  // Customers
  customers: {
    all: ["customers"] as const,
    lists: () => [...queryKeys.customers.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.customers.lists(), params] as const,
    details: () => [...queryKeys.customers.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.customers.details(), id] as const,
    lookup: () => [...queryKeys.customers.all, "lookup"] as const,
    stats: () => [...queryKeys.customers.all, "stats"] as const,
  },

  // Suppliers
  suppliers: {
    all: ["suppliers"] as const,
    lists: () => [...queryKeys.suppliers.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.suppliers.lists(), params] as const,
    details: () => [...queryKeys.suppliers.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.suppliers.details(), id] as const,
    lookup: () => [...queryKeys.suppliers.all, "lookup"] as const,
    stats: () => [...queryKeys.suppliers.all, "stats"] as const,
  },

  // Drivers
  drivers: {
    all: ["drivers"] as const,
    lists: () => [...queryKeys.drivers.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.drivers.lists(), params] as const,
    details: () => [...queryKeys.drivers.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.drivers.details(), id] as const,
    lookup: () => [...queryKeys.drivers.all, "lookup"] as const,
    stats: () => [...queryKeys.drivers.all, "stats"] as const,
    settlementsStats: () =>
      [...queryKeys.drivers.all, "settlements-stats"] as const,
    myOrders: () => [...queryKeys.drivers.all, "my-orders"] as const,
    earnings: (params?: Record<string, any>) =>
      [...queryKeys.drivers.all, "earnings", params] as const,
    ongoingOrders: (driverId: number) =>
      [...queryKeys.drivers.all, "ongoing-orders", driverId] as const,
    financialSummary: (driverId: number) =>
      [...queryKeys.drivers.all, "financial-summary", driverId] as const,
    settlements: (driverId: number, params?: Record<string, any>) =>
      [...queryKeys.drivers.all, "settlements", driverId, params] as const,
    settlement: (settlementId: number) =>
      [...queryKeys.drivers.all, "settlement", settlementId] as const,
  },

  // Users
  users: {
    all: ["users"] as const,
    lists: () => [...queryKeys.users.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.users.lists(), params] as const,
    details: () => [...queryKeys.users.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.users.details(), id] as const,
    stats: () => [...queryKeys.users.all, "stats"] as const,
  },

  // Stock Movements
  stockMovements: {
    all: ["stock-movements"] as const,
    lists: () => [...queryKeys.stockMovements.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.stockMovements.lists(), params] as const,
    byProduct: (productId: number) =>
      [...queryKeys.stockMovements.all, "by-product", productId] as const,
    stats: () => [...queryKeys.stockMovements.all, "stats"] as const,
  },

  // Dashboard
  dashboard: {
    all: ["dashboard"] as const,
    metrics: (period?: string) =>
      [...queryKeys.dashboard.all, "metrics", period] as const,
    lowStock: () => [...queryKeys.dashboard.all, "low-stock"] as const,
    pendingPayments: () =>
      [...queryKeys.dashboard.all, "pending-payments"] as const,
  },

  // Financial Reports
  financialReports: {
    all: ["financial-reports"] as const,
    profitLoss: (params?: Record<string, any>) =>
      [...queryKeys.financialReports.all, "profit-loss", params] as const,
    cashFlow: (params?: Record<string, any>) =>
      [...queryKeys.financialReports.all, "cash-flow", params] as const,
    salesAnalytics: (params?: Record<string, any>) =>
      [...queryKeys.financialReports.all, "sales-analytics", params] as const,
    expenseBreakdown: (params?: Record<string, any>) =>
      [...queryKeys.financialReports.all, "expense-breakdown", params] as const,
  },

  // Purchase Orders
  purchaseOrders: {
    all: ["purchase-orders"] as const,
    lists: () => [...queryKeys.purchaseOrders.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.purchaseOrders.lists(), params] as const,
    details: () => [...queryKeys.purchaseOrders.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.purchaseOrders.details(), id] as const,
    lookup: () => [...queryKeys.purchaseOrders.all, "lookup"] as const,
    receives: (id: number | string) =>
      [...queryKeys.purchaseOrders.detail(id), "receives"] as const,
    stats: () => [...queryKeys.purchaseOrders.all, "stats"] as const,
    receivesStats: () =>
      [...queryKeys.purchaseOrders.all, "receives-stats"] as const,
  },

  // Expense Categories
  expenseCategories: {
    all: ["expense-categories"] as const,
    lists: () => [...queryKeys.expenseCategories.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.expenseCategories.lists(), params] as const,
    details: () => [...queryKeys.expenseCategories.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.expenseCategories.details(), id] as const,
    lookup: () => [...queryKeys.expenseCategories.all, "lookup"] as const,
    stats: () => [...queryKeys.expenseCategories.all, "stats"] as const,
  },

  // Expenses
  expenses: {
    all: ["expenses"] as const,
    lists: () => [...queryKeys.expenses.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.expenses.lists(), params] as const,
    details: () => [...queryKeys.expenses.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.expenses.details(), id] as const,
    stats: () => [...queryKeys.expenses.all, "stats"] as const,
  },

  // Expense Payments
  expensePayments: {
    all: ["expense-payments"] as const,
    lists: (expenseId?: number | string) =>
      [...queryKeys.expensePayments.all, expenseId ?? "all", "list"] as const,
    list: (expenseId?: number | string, params?: Record<string, any>) =>
      [...queryKeys.expensePayments.lists(expenseId), params] as const,
    details: (expenseId?: number | string) =>
      [...queryKeys.expensePayments.all, expenseId ?? "all", "detail"] as const,
    detail: (expenseId: number | string, paymentId: number | string) =>
      [...queryKeys.expensePayments.details(expenseId), paymentId] as const,
  },

  // Supplier Transactions
  supplierTransactions: {
    all: ["supplier-transactions"] as const,
    lists: () => [...queryKeys.supplierTransactions.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.supplierTransactions.lists(), params] as const,
    bySupplier: (supplierId: number) =>
      [...queryKeys.supplierTransactions.all, "supplier", supplierId] as const,
    stats: () => [...queryKeys.supplierTransactions.all, "stats"] as const,
  },

  // Storefront Categories
  storeCategories: {
    all: ["store-categories"] as const,
    lists: () => [...queryKeys.storeCategories.all, "list"] as const,
    list: () => [...queryKeys.storeCategories.lists()] as const,
  },

  // Storefront Products
  storeProducts: {
    all: ["store-products"] as const,
    lists: () => [...queryKeys.storeProducts.all, "list"] as const,
    list: (params?: Record<string, any>) =>
      [...queryKeys.storeProducts.lists(), params] as const,
    details: () => [...queryKeys.storeProducts.all, "detail"] as const,
    detail: (id: number | string) =>
      [...queryKeys.storeProducts.details(), id] as const,
  },
} as const;

