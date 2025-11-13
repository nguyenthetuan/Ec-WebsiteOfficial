# Firebase Cloud Messaging (FCM) Setup Guide

## 📋 Tổng quan
Hệ thống nhận thông báo realtime từ backend khi có bill mới hoặc thanh toán thành công.

## 🔧 Cài đặt Firebase Project

### Bước 1: Tạo Firebase Project

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Click **Add project** (hoặc chọn project có sẵn)
3. Nhập tên project: `Sumix-Ecommerce`
4. Enable Google Analytics (optional)
5. Click **Create project**

### Bước 2: Add Web App

1. Trong Firebase Console, click vào icon **Web** (</>) để thêm web app
2. Nhập App nickname: `Sumix-Web`
3. Check **"Also set up Firebase Hosting"** (optional)
4. Click **Register app**

### Bước 3: Get Firebase Config

Sau khi register, bạn sẽ nhận được config như sau:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};
```

### Bước 4: Enable Cloud Messaging

1. Trong Firebase Console, vào **Build** → **Cloud Messaging**
2. Click tab **Cloud Messaging API (Legacy)** 
3. Click **Enable**
4. Vào tab **Web configuration**
5. Generate **Web Push certificates** (VAPID key)
6. Copy **Key pair** (VAPID key)

### Bước 5: Cấu hình trong code

#### File 1: `EC-WebOfficial/src/lib/firebase.ts`

Update Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",              // Thay bằng API key từ step 3
  authDomain: "YOUR_AUTH_DOMAIN",      // Thay bằng auth domain
  projectId: "YOUR_PROJECT_ID",        // Thay bằng project ID
  storageBucket: "YOUR_STORAGE_BUCKET", // Thay bằng storage bucket
  messagingSenderId: "YOUR_SENDER_ID", // Thay bằng messaging sender ID
  appId: "YOUR_APP_ID"                 // Thay bằng app ID
};

// Update VAPID key trong requestFCMToken function:
const token = await getToken(messaging, {
  vapidKey: 'YOUR_VAPID_KEY'  // Thay bằng VAPID key từ step 4
});
```

#### File 2: `EC-WebOfficial/public/firebase-messaging-sw.js`

Update Firebase config trong service worker (cùng config như trên):

```javascript
firebase.initializeApp({
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
});
```

### Bước 6: Update Environment Variables

Tạo file `.env.local`:

```bash
NEXT_PUBLIC_BASE_URL=http://localhost:5000
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
NEXT_PUBLIC_FIREBASE_VAPID_KEY=YOUR_VAPID_KEY
```

## 🚀 Backend API Update

### Tạo endpoint để update FCM Token

Trong `SumixBE/NMQ.API/Controllers/UserController.cs`:

```csharp
[HttpPost("update-fcm-token")]
[AllowAnonymous]
public IActionResult UpdateFCMToken([FromBody] UpdateFCMTokenDto model)
{
    try
    {
        var user = _userBS.GetById(model.UserId);
        if (user == null)
            return NotFound(new { message = "User not found" });

        user.FCMToken = model.FCMToken;
        _userBS.Update(user);

        return Ok(new { 
            success = true, 
            message = "FCM token updated successfully" 
        });
    }
    catch (Exception ex)
    {
        return StatusCode(500, new { 
            success = false, 
            message = ex.Message 
        });
    }
}

public class UpdateFCMTokenDto
{
    public int UserId { get; set; }
    public string FCMToken { get; set; }
}
```

## 📱 Testing

### Test 1: Request Permission

1. Start dev server: `npm run dev`
2. Open browser: `http://localhost:3000`
3. Browser sẽ hỏi permission để show notifications
4. Click **Allow**
5. Check console log để xem FCM token

### Test 2: Send Test Notification từ Firebase Console

1. Vào Firebase Console → **Cloud Messaging**
2. Click **Send your first message**
3. Nhập notification title và body
4. Click **Next**
5. Select **Target** → **FCM registration token**
6. Paste FCM token từ console log
7. Click **Test** hoặc **Next** → **Review** → **Publish**

### Test 3: Send Notification từ Backend

Sau khi admin tạo bill:

```bash
POST /api/WareHouse/update-bill/123

Body:
{
  "warehouseItemId": 123,
  "amount": 50.00,
  "title": "Phí vận chuyển bổ sung",
  "message": "Bạn cần thanh toán thêm phí vận chuyển"
}
```

User sẽ nhận notification ngay lập tức!

## 🎨 Customization

Component notification ở: `EC-WebOfficial/src/components/Notification/FCMNotificationToast.tsx`

Bạn có thể custom:
- Style và animation
- Duration hiển thị
- Click behavior
- Icon và màu sắc
- Position trên màn hình

## 🔍 Troubleshooting

### Lỗi: "Messaging: We are unable to register the default service worker"

**Solution:**
- Đảm bảo file `firebase-messaging-sw.js` nằm trong thư mục `public/`
- Clear browser cache và reload
- Check Console → Application → Service Workers

### Lỗi: "FCM token is null"

**Solution:**
- Check Firebase config trong code
- Verify VAPID key đúng
- Đảm bảo Cloud Messaging đã được enable
- Check notification permission trong browser settings

### Notification không hiện trên iOS Safari

**Solution:**
- iOS Safari chưa support Web Push Notifications
- Cần sử dụng native app hoặc PWA

### Service Worker không load

**Solution:**
```javascript
// Đảm bảo trong next.config.js:
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  }
};
```

## 📚 Flow hoàn chỉnh

1. **User login** → FCM token được tạo
2. **Frontend gửi FCM token** lên backend → Lưu vào `Users.FCMToken`
3. **Admin tạo bill** → Backend call `FirebaseNotificationService.SendNotificationToUserAsync()`
4. **Firebase gửi notification** → User nhận realtime
5. **User click notification** → Redirect đến trang thanh toán hoặc chi tiết đơn hàng
6. **User thanh toán qua PayPal** → Backend capture payment
7. **Backend gửi notification success** → User biết đã thanh toán thành công

## 🔐 Security Notes

- **KHÔNG commit** Firebase config vào git (use .env)
- Restrict Firebase API key trong Firebase Console
- Validate FCM token trên backend trước khi gửi notification
- Rate limit notification endpoints

## 📞 Support

Nếu cần hỗ trợ:
1. Check Firebase Console logs
2. Check browser console logs
3. Test với Firebase Console test message
4. Verify service worker registration

