# PayPal Integration Setup

## Environment Variables

Thêm các biến môi trường sau vào file `.env.local`:

```env
# PayPal Configuration
PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here
PAYPAL_BASE_URL=https://api-m.sandbox.paypal.com

# For production, use:
# PAYPAL_BASE_URL=https://api-m.paypal.com

# Application URLs
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## PayPal Developer Setup

1. Đăng ký tài khoản PayPal Developer tại: https://developer.paypal.com/
2. Tạo ứng dụng mới trong PayPal Developer Dashboard
3. Lấy Client ID và Client Secret
4. Cấu hình Redirect URLs:
   - Return URL: `http://localhost:3000/paypal/success`
   - Cancel URL: `http://localhost:3000/paypal/cancel`

## Flow hoạt động

1. User chọn PayPal payment method
2. Click "Checkout" → redirect đến PayPal
3. User đăng nhập và thanh toán trên PayPal
4. PayPal redirect về `/paypal/success` hoặc `/paypal/cancel`
5. System capture payment và tạo order

## Testing

- Sử dụng PayPal Sandbox để test
- Test với các tài khoản sandbox khác nhau
- Kiểm tra các trường hợp success và cancel

## Production

- Thay đổi `PAYPAL_BASE_URL` thành production URL
- Sử dụng production PayPal credentials
- Cập nhật redirect URLs cho domain thực
