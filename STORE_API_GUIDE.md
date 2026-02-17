# Storefront API Documentation

This guide documents the API endpoints for the Customer Storefront application, including Store features, Customer Authentication, and Address Management.

## Base URL

All endpoints are prefixed with `/api/v1` (or your configured global prefix).

## Response Format

All API responses follow a standardized wrapper structure:

### Success Response (Single Object)
```json
{
  "data": {
    // ... object properties
  },
  "error": null
}
```

### Success Response (Array)
```json
{
  "data": [
    // ... array items
  ],
  "error": null
}
```

### Success Response (Paginated)
```json
{
  "data": {
    "items": [
      // ... array items
    ],
    "meta": {
      "page": 1,
      "limit": 12,
      "total": 50,
      "totalPages": 5
    }
  },
  "error": null
}
```

### Error Response
```json
{
  "data": null,
  "error": {
    "key": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

---

## 1. Store Module

### 1.1 Get Categories
Get all active product categories.

- **Endpoint:** `GET /store/categories`
- **Access:** Public
- **Response:** `StoreCategoryDto[]`

```json
{
  "data": [
    {
      "id": 1,
      "slug": "beverages",
      "nameAr": "مشروبات",
      "nameEn": "Beverages",
      "description": "All beverage products"
    }
  ],
  "error": null
}
```

### 1.2 Get Products
Get paginated list of products with optional filtering.

- **Endpoint:** `GET /store/products`
- **Access:** Public
- **Query Parameters:**
  - `page` (number, optional, default: 1): Page number
  - `limit` (number, optional, default: 12): Items per page
  - `categoryId` (number, optional): Filter by category
  - `search` (string, optional): Search by name (Ar/En)
  - `sortBy` (string, optional): Sort field (`createdAt`, `salePrice`, `name`, `id`)
  - `sortOrder` (string, optional): `ASC` or `DESC`

- **Response:** Paginated `StoreProductSummaryDto`

```json
{
  "data": {
    "items": [
      {
        "id": 1,
        "nameEn": "Fresh Orange Juice",
        "nameAr": "عصير برتقال طازج",
        "salePrice": 25.99,
        "unit": "kg",
        "type": "FRESH",
        "imageUrl": "...",
        "isLowStock": false,
        "category": { "id": 1, "nameEn": "Beverages", ... }
      }
    ],
    "meta": {
      "page": 1,
      "limit": 12,
      "total": 50,
      "totalPages": 5
    }
  },
  "error": null
}
```

### 1.3 Get Product Details
Get detailed information for a specific product.

- **Endpoint:** `GET /store/products/:id`
- **Access:** Public
- **Response:** `StoreProductDetailDto`

```json
{
  "data": {
    "id": 1,
    "nameEn": "Fresh Orange Juice",
    "shelfLifeDays": 7,
    "requiresColdStorage": true,
    // ... other summary fields
  },
  "error": null
}
```

### 1.4 Checkout
Create a new order. Supports both guest checkout and logged-in customers.

- **Endpoint:** `POST /store/checkout`
- **Access:** Public (Optional Auth)
- **Headers:**
  - `idempotency-key` (Required): Unique UUID for the request to prevent duplicate orders.
  - `Authorization` (Optional): `Bearer <token>` if customer is logged in.

- **Request Body:** `StoreCheckoutDto`

```json
{
  "name": "John Doe",
  "phone": "01012345678",
  "address": "123 Street",
  "addressDetails": "Apt 4",
  "area": "Downtown",
  "addressId": 1, // Optional: Use saved address ID instead of address fields (Logged-in only)
  "notes": "Extra spicy",
  "paymentMethod": "CASH",
  "deliveryDistanceKM": 5.2,
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ]
}
```

- **Response:** `StoreCheckoutResponseDto`

```json
{
  "data": {
    "orderNumber": "ORD-20240128-0001"
  },
  "error": null
}
```

### 1.4.1 Checkout Preview (Discount/Coupon)
Preview checkout totals with optional coupon code before placing an order.

- **Endpoint:** `POST /store/checkout/preview`
- **Access:** Public (Optional Auth)
- **Request Body:** `StoreCheckoutPreviewDto`

```json
{
  "phone": "01012345678",
  "couponCode": "WELCOME10",
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ]
}
```

- **Response:** `StoreCheckoutPreviewResponseDto`

```json
{
  "data": {
    "subtotal": 250,
    "discount": 25,
    "totalAmount": 225,
    "discountId": 5,
    "discountCode": "WELCOME10",
    "discountName": "Welcome 10% Off",
    "discountKind": "COUPON"
  },
  "error": null
}
```

### 1.5 Track Order (Public)
Track an order status using order number and phone number.

- **Endpoint:** `POST /store/track`
- **Access:** Public
- **Request Body:** `StoreTrackDto`

```json
{
  "orderNumber": "ORD-20240128-0001",
  "phone": "01012345678"
}
```

- **Response:** `StoreTrackingResponseDto`

```json
{
  "data": {
    "orderNumber": "ORD-20240128-0001",
    "status": "PREPARING",
    "createdAt": "2024-01-28T10:00:00Z",
    "items": [
      {
        "productName": "Fresh Orange Juice",
        "quantity": 2,
        "unit": "kg"
      }
    ]
  },
  "error": null
}
```

### 1.6 Get My Orders
Get order history for logged-in customer.

- **Endpoint:** `GET /me/orders`
- **Access:** Protected (Customer)
- **Query Parameters:**
  - `page`, `limit`
  - `status`: Filter by status
  - `sortBy`: `createdAt`, `totalAmount`, `status`

- **Response:** Paginated `CustomerOrderSummaryDto`

### 1.7 Get My Order Detail
Get full details of a specific order for logged-in customer.

- **Endpoint:** `GET /me/orders/:orderNumber`
- **Access:** Protected (Customer)
- **Response:** `CustomerOrderDetailDto`

---

## 2. Customer Auth Module

### 2.1 Signup
Register a new customer account.

- **Endpoint:** `POST /customer-auth/signup`
- **Access:** Public
- **Request Body:** `CustomerSignupDto`

```json
{
  "name": "John Doe",
  "phone": "01012345678",
  "password": "securepassword",
  "address": "123 Street",
  "addressDetails": "Apt 4", // Optional
  "area": "Downtown" // Optional
}
```

- **Response:** `CustomerAuthResponseDto`
  - Sets HTTP-Only cookies: `customer_access_token`, `customer_refresh_token`

```json
{
  "data": {
    "accessToken": "eyJhbG...",
    "customer": {
      "id": 1,
      "name": "John Doe",
      "phone": "01012345678"
    }
  },
  "error": null
}
```

### 2.2 Login
Authenticate existing customer.

- **Endpoint:** `POST /customer-auth/login`
- **Access:** Public
- **Request Body:** `CustomerLoginDto`

```json
{
  "phone": "01012345678",
  "password": "securepassword"
}
```

- **Response:** `CustomerAuthResponseDto` (Same as Signup)
  - Sets HTTP-Only cookies.

### 2.3 Refresh Token
Refresh expired access token using the http-only refresh token cookie.

- **Endpoint:** `POST /customer-auth/refresh`
- **Access:** Public (Requires `customer_refresh_token` cookie)
- **Response:** `CustomerAuthResponseDto`
  - Returns new `accessToken` in body and sets new cookies.

### 2.4 Logout
Invalidate tokens and clear cookies.

- **Endpoint:** `POST /customer-auth/logout`
- **Access:** Protected (Customer)
- **Response:**
  - Clears `customer_access_token` and `customer_refresh_token` cookies.

```json
{
  "data": {
    "message": "Logout successful"
  },
  "error": null
}
```

### 2.5 Get Profile
Get current logged-in customer details.

- **Endpoint:** `GET /customer-auth/profile`
- **Access:** Protected (Customer)
- **Response:** `CustomerProfileDto`

```json
{
  "data": {
    "id": 1,
    "name": "John Doe",
    "phone": "01012345678"
  },
  "error": null
}
```

---

## 3. Customer Addresses Module

### 3.1 List Addresses
Get all saved addresses for the current customer.

- **Endpoint:** `GET /me/addresses`
- **Access:** Protected (Customer)
- **Response:** `CustomerAddressResponseDto[]`

```json
{
  "data": [
    {
      "id": 1,
      "address": "123 Street",
      "addressDetails": "Apt 4",
      "area": "Downtown",
      "isDefault": true,
      "createdAt": "..."
    }
  ],
  "error": null
}
```

### 3.2 Get Address
Get specific address by ID.

- **Endpoint:** `GET /me/addresses/:id`
- **Access:** Protected (Customer)
- **Response:** `CustomerAddressResponseDto`

### 3.3 Create Address
Add a new saved address.

- **Endpoint:** `POST /me/addresses`
- **Access:** Protected (Customer)
- **Request Body:** `CreateCustomerAddressDto`

```json
{
  "address": "456 Avenue",
  "addressDetails": "Villa 2",
  "area": "Uptown",
  "isDefault": false
}
```

### 3.4 Update Address
Update an existing address.

- **Endpoint:** `PATCH /me/addresses/:id`
- **Access:** Protected (Customer)
- **Request Body:** `UpdateCustomerAddressDto` (Partial of Create DTO)

### 3.5 Delete Address
Remove a saved address.

- **Endpoint:** `DELETE /me/addresses/:id`
- **Access:** Protected (Customer)
- **Response:**

```json
{
  "data": {
    "message": "Address deleted successfully"
  },
  "error": null
}
```

### 3.6 Set Default Address
Set a specific address as the default one.

- **Endpoint:** `POST /me/addresses/:id/set-default`
- **Access:** Protected (Customer)
- **Response:** `CustomerAddressResponseDto` (The updated address)

---

## Authentication Notes

- **Cookies**: The Storefront uses `httpOnly` cookies for security (`customer_access_token`, `customer_refresh_token`).
- **Authorization Header**: For environments where cookies might not work (e.g. mobile apps or during development if configured differently), you can extract the `accessToken` from the Login/Signup response and send it in the header:
  `Authorization: Bearer <accessToken>`
- **Refresh Flow**: If an API call returns `401 Unauthorized`, the frontend should attempt to call `/customer-auth/refresh`. If that succeeds, retry the original request. If it fails, redirect to login.
