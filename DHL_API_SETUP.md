# 🚚 DHL Express API Setup Guide

## 📋 Bước 1: Đăng ký DHL Developer Account

1. Truy cập: https://developer.dhl.com/
2. Click **"Sign Up"** → Tạo tài khoản miễn phí
3. Verify email

---

## 🔑 Bước 2: Lấy API Credentials

### **Option 1: Test Environment (Khuyến nghị cho dev)**

1. Login vào https://developer.dhl.com/
2. Vào **"My Apps"** → Click **"Create App"**
3. Chọn **"DHL Express MyDHL API"**
4. Nhận được:
   - **API Key** (Username)
   - **API Secret** (Password)

### **Option 2: Production Environment**

- Cần liên hệ DHL để upgrade từ test sang production
- Yêu cầu DHL Account Number thật

---

## 🛠️ Bước 3: Setup Environment Variables

Tạo file `.env.local` trong thư mục `EC-WebOfficial/`:

```env
# DHL Express API Credentials
NEXT_PUBLIC_DHL_API_KEY=your_api_key_here
NEXT_PUBLIC_DHL_API_SECRET=your_api_secret_here
NEXT_PUBLIC_DHL_ACCOUNT_NUMBER=your_account_number_here
```

**Ví dụ:**
```env
NEXT_PUBLIC_DHL_API_KEY=demo_key_abc123xyz
NEXT_PUBLIC_DHL_API_SECRET=demo_secret_456def789
NEXT_PUBLIC_DHL_ACCOUNT_NUMBER=123456789
```

---

## 🧪 Bước 4: Test API Connection

### **Test cơ bản với curl:**

```bash
# Encode credentials to Base64
echo -n "your_api_key:your_api_secret" | base64

# Test API call
curl -X GET "https://express.api.dhl.com/mydhlapi/test/rates?accountNumber=YOUR_ACCOUNT&originCountryCode=JP&originPostalCode=1000001&destinationCountryCode=VN&destinationPostalCode=700000&weight=2&length=30&width=20&height=10&plannedShippingDate=2025-10-30&isCustomsDeclarable=true&unitOfMeasurement=metric" \
  -H "Authorization: Basic YOUR_BASE64_ENCODED_CREDENTIALS" \
  -H "Content-Type: application/json"
```

### **Test trong app:**

1. Restart Next.js dev server sau khi thêm `.env.local`:
   ```bash
   npm run dev
   ```

2. Vào trang Cart với delivery type = "direct"
3. Mở Console (F12) để xem logs
4. Check:
   - ✅ "Fetching shipping rates from DHL Express..."
   - ✅ DHL rates hiển thị với giá và thời gian giao hàng

---

## 🔧 Troubleshooting

### **Lỗi: "Invalid Credentials"**

❌ Nguyên nhân:
- API Key hoặc Secret sai
- Chưa encode Base64 đúng cách
- Dùng production URL với test credentials

✅ Giải pháp:
```javascript
// Check trong browser console:
console.log('API Key:', process.env.NEXT_PUBLIC_DHL_API_KEY);
console.log('API Secret:', process.env.NEXT_PUBLIC_DHL_API_SECRET);

// Verify Basic Auth encoding:
const auth = btoa('your_key:your_secret');
console.log('Basic Auth:', auth);
```

### **Lỗi: "DHL API credentials missing"**

❌ Environment variables chưa được load

✅ Giải pháp:
1. Kiểm tra file `.env.local` có đúng vị trí (root của `EC-WebOfficial/`)
2. Restart dev server: `Ctrl+C` → `npm run dev`
3. Clear cache: `rm -rf .next` → `npm run dev`

### **Lỗi: "HTTP 401"**

❌ Authorization header sai format

✅ Kiểm tra:
- Basic Auth phải có chữ "Basic " ở đầu
- Credentials được encode đúng

### **Lỗi: "HTTP 400"**

❌ Request parameters thiếu hoặc sai format

✅ Check:
- `plannedShippingDate` phải là ngày tương lai (YYYY-MM-DD)
- `weight` phải > 0
- `destinationPostalCode` phải đúng format của quốc gia

---

## 📝 Required Parameters

Theo DHL API documentation:

| Parameter | Required | Example | Notes |
|-----------|----------|---------|-------|
| `accountNumber` | Yes | `123456789` | DHL account number |
| `originCountryCode` | Yes | `JP` | 2-letter ISO code |
| `originPostalCode` | Yes | `1000001` | Japan postal code |
| `destinationCountryCode` | Yes | `VN` | 2-letter ISO code |
| `destinationPostalCode` | Yes | `700000` | Destination postal code |
| `weight` | Yes | `2` | In KG |
| `length` | Yes | `30` | In CM |
| `width` | Yes | `20` | In CM |
| `height` | Yes | `10` | In CM |
| `plannedShippingDate` | Yes | `2025-10-30` | YYYY-MM-DD |
| `isCustomsDeclarable` | Yes | `true` | Boolean |
| `unitOfMeasurement` | Yes | `metric` | metric or imperial |

---

## 🌐 API Endpoints

### **Test Environment:**
```
https://express.api.dhl.com/mydhlapi/test/rates
```

### **Production Environment:**
```
https://express.api.dhl.com/mydhlapi/rates
```

---

## 🎯 Expected Response

Khi thành công, API trả về:

```json
{
  "products": [
    {
      "productCode": "P",
      "productName": "EXPRESS WORLDWIDE",
      "totalPrice": {
        "currency": "USD",
        "amount": 125.50
      },
      "deliveryTime": "2-3 business days",
      "pickupCutoffTime": "2025-10-25T18:00:00",
      "networkTypeCode": "DD"
    },
    {
      "productCode": "N",
      "productName": "EXPRESS 12:00",
      "totalPrice": {
        "currency": "USD",
        "amount": 185.75
      },
      "deliveryTime": "1-2 business days",
      "pickupCutoffTime": "2025-10-25T18:00:00",
      "networkTypeCode": "DD"
    }
  ]
}
```

---

## 📞 Support

- DHL Developer Portal: https://developer.dhl.com/
- API Documentation: https://developer.dhl.com/api-reference/dhl-express-mydhl-api
- Support Email: api.support@dhl.com

---

## ✅ Checklist

- [ ] Đã đăng ký DHL Developer account
- [ ] Đã tạo App và lấy API Key/Secret
- [ ] Đã tạo file `.env.local` với credentials
- [ ] Đã restart Next.js dev server
- [ ] Test API call thành công qua curl
- [ ] DHL rates hiển thị trong Cart page
- [ ] Có thể chọn shipping service và checkout

