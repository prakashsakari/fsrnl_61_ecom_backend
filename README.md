# Sneakers Ecommerce Backend API

A comprehensive backend API for a sneakers ecommerce platform built with Node.js, Express, and MongoDB.

## Features

- 🔐 **Authentication**: JWT-based authentication with non-expiring tokens
- 👟 **Products**: Complete sneaker catalog with search and filtering
- ❤️ **Wishlist**: Add, remove, and manage favorite products
- 🛒 **Cart**: Shopping cart with quantity management
- 📍 **Address Management**: Multiple delivery addresses with default selection
- 📦 **Orders**: Order history and management
- ⭐ **Reviews & Comments**: Product reviews and user comments
- 🔍 **Search**: Advanced product search functionality

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## Project Structure

```
├── models/           # Database models
├── controllers/      # Business logic
├── routes/          # API routes
├── middleware/      # Custom middleware
├── scripts/         # Database seeding
├── config.env       # Environment variables
├── server.js        # Main server file
└── package.json     # Dependencies
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sneakers-ecommerce-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Update `config.env` with your MongoDB URI and JWT secret:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

4. **Seed the database with mock data**
   ```bash
   npm run seed
   ```

5. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. User Registration
```http
POST /auth/signup
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "user"
  }
}
```

### 2. User Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "role": "user"
  }
}
```

### 3. Get Current User
```http
GET /auth/me
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

---

## Product Endpoints

### 1. Get All Products
```http
GET /products
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `brand` - Filter by brand
- `color` - Filter by color
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort order: asc/desc (default: desc)

**Example:**
```http
GET /products?page=1&limit=5&brand=Nike&minPrice=10000&maxPrice=20000
```

### 2. Get Product by ID
```http
GET /products/:id
```

### 3. Search Products
```http
GET /products/search?q=search_term
```

**Query Parameters:**
- `q` - Search query (required)
- `page` - Page number
- `limit` - Items per page

### 4. Get Products by Brand
```http
GET /products/brand/:brand
```

### 5. Add Product Review
```http
POST /products/:id/reviews
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Great sneakers, very comfortable!"
}
```

### 6. Add Product Comment
```http
POST /products/:id/comments
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "comment": "Love the design!"
}
```

---

## Wishlist Endpoints

### 1. Add to Wishlist
```http
POST /wishlist
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "productId": "product_id_here"
}
```

### 2. Get Wishlist
```http
GET /wishlist
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 3. Check Wishlist Status
```http
GET /wishlist/check/:productId
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 4. Remove from Wishlist
```http
DELETE /wishlist/:productId
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

---

## Cart Endpoints

### 1. Add to Cart
```http
POST /cart
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "productId": "product_id_here",
  "quantity": 1,
  "size": "10",
  "color": "Black"
}
```

### 2. Get Cart
```http
GET /cart
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "cart": [...],
  "subtotal": "12000.00",
  "totalItems": 2
}
```

### 3. Update Cart Quantity
```http
PUT /cart/:cartId/quantity
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "quantity": 3
}
```

### 4. Remove from Cart
```http
DELETE /cart/:cartId
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 5. Clear Cart
```http
DELETE /cart
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

---

## Address Endpoints

### 1. Add Address
```http
POST /address
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "+1234567890",
  "addressLine1": "123 Main Street",
  "addressLine2": "Apt 4B",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001",
  "country": "USA",
  "isDefault": true,
  "addressType": "home"
}
```

### 2. Get All Addresses
```http
GET /address
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 3. Get Default Address
```http
GET /address/default
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 4. Update Address
```http
PUT /address/:addressId
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 5. Set Default Address
```http
PUT /address/:addressId/default
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 6. Delete Address
```http
DELETE /address/:addressId
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

---

## Order Endpoints

### 1. Get Order History
```http
GET /orders
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `page` - Page number
- `limit` - Items per page

### 2. Get Order Summary
```http
GET /orders/summary
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 3. Get Order by ID
```http
GET /orders/:orderId
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

### 4. Create Order
```http
POST /orders
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "shippingAddress": {
    "name": "John Doe",
    "phone": "+1234567890",
    "addressLine1": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001"
  },
  "paymentMethod": "cod"
}
```

### 5. Cancel Order
```http
PUT /orders/:orderId/cancel
```

**Headers:**
```
Authorization: Bearer <jwt_token>
```

---

## Product Data Structure

```json
{
  "_id": "product_id",
  "name": "Nike Air Max 270",
  "description": "Product description...",
  "brand": "Nike",
  "size": ["7", "8", "9", "10", "11", "12"],
  "originalPrice": 15000,
  "discountedPrice": 12000,
  "discountPercentage": 20,
  "color": ["Black", "White", "Red", "Blue"],
  "thumbnail": "image_url",
  "images": ["image_url1", "image_url2"],
  "category": "sneakers",
  "isInStock": true,
  "isInExpressDelivery": true,
  "stockQuantity": 50,
  "reviews": [...],
  "comments": [...],
  "averageRating": 4.5,
  "totalReviews": 10,
  "tags": ["running", "comfortable"],
  "material": "Mesh and synthetic",
  "weight": 300,
  "dimensions": {
    "length": 30,
    "width": 12,
    "height": 8
  },
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

---

## Error Responses

All endpoints return consistent error responses:

```json
{
  "error": "Error message here"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | - |
| `JWT_SECRET` | JWT secret key | - |
| `NODE_ENV` | Environment mode | development |

---

## Development

### Running in Development Mode
```bash
npm run dev
```

### Seeding Database
```bash
npm run seed
```

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with mock data

---

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Input validation with express-validator
- CORS enabled
- Environment variable configuration

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

## License

This project is licensed under the MIT License.

---

## Support

For support and questions, please open an issue in the repository. 