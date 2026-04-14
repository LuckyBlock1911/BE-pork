# Pork Shop BE

Backend cho dự án quản lý thịt heo, cung cấp API cho dashboard và frontend.

## Cấu trúc thư mục

- `src/`
  - `server.js` - entrypoint khởi chạy Express.
  - `app.js` - cấu hình Express, middleware, route.
  - `routes/` - định nghĩa các route API.
    - `dashboard.js`
    - `meatParts.js`
    - `inventory.js`
    - `orders.js`
    - `pork.js`
  - `controllers/` - xử lý logic request/response.
  - `services/` - logic nghiệp vụ, truy vấn dữ liệu.
  - `middlewares/` - middleware chung.
  - `config/` - cấu hình môi trường.

- `prisma/`
  - `schema.prisma` - model dữ liệu Prisma.

- `.env.example` - ví dụ biến môi trường.

## API mẫu

- `GET /api/dashboard/overview`
- `GET /api/meat-parts`
- `POST /api/meat-parts`
- `GET /api/meat-parts/:id`
- `PUT /api/meat-parts/:id`
- `DELETE /api/meat-parts/:id`
- `GET /api/inventory`
- `POST /api/inventory`
- `GET /api/inventory/:id`
- `PUT /api/inventory/:id`
- `DELETE /api/inventory/:id`
- `GET /api/orders`
- `POST /api/orders`
- `GET /api/orders/:id`

## Chạy project

1. Sao chép `.env.example` thành `.env`
2. Chạy `npm install`
3. Chạy `npm run prisma:generate`
4. Chạy `npm run prisma:dbpush`
5. Chạy `npm start`

