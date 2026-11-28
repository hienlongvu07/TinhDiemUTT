# Tính điểm học phần — Android

Ứng dụng Android WebView đóng gói chính mã React/TypeScript từ ZIP gốc. Tên hiển thị: Tính điểm học phần. Package: `vn.tinhdiem.hocphan`. Android 6.0+ (API 23+), compile SDK 35, target SDK 34. Không yêu cầu quyền Internet. Giao diện dùng font hệ thống khi offline. Giữ logic tính điểm và các ngưỡng xếp loại của nguồn; chưa kiểm định quy chế trường. Chỉ điều chỉnh bố cục điện thoại, bàn phím số, dấu phẩy thập phân, đường dẫn assets và router.

## 1. Build APK trên GitHub (không cần Android Studio)

1. Giải nén toàn bộ ZIP. Tạo repository GitHub mới, có thể để Private.
2. Upload tất cả file và thư mục trong project vào thư mục gốc của repository (bao gồm thư mục ẩn `.github`). Dùng GitHub Desktop hoặc Git để không bỏ sót `.github/workflows/build-apk.yml`.
3. Mở tab Actions, chọn Build Android APK, chọn Run workflow nếu chưa chạy tự động sau khi push main/master.
4. Khi job thành công, mở lần chạy, tải artifact `TinhDiemHocPhan-APK`. Giải nén artifact để lấy `TinhDiemHocPhan.apk`.
5. Chuyển APK sang điện thoại, mở file và cho phép nguồn cài đặt nếu Android yêu cầu.

APK debug được Gradle ký tự động, dùng để cài thử. Nếu muốn phát hành Google Play hoặc cập nhật ổn định cần cấu hình release signing riêng; khóa debug từ các máy build khác nhau có thể khác, cần gỡ bản cũ nếu chữ ký không khớp.

## 2. Build trên Windows bằng Android Studio

Cài Node.js 22, Android Studio và Android SDK Platform 35 + Build Tools 35.0.0. Chạy ở thư mục chứa package.json:

```sh
npm ci
npm run android:prepare
```

Mở Android Studio > Open > chọn thư mục `android`. Dùng Gradle 8.9 (có thể tải distribution từ https://services.gradle.org/distributions/gradle-8.9-bin.zip), Gradle JDK 17 hoặc JDK 21 tương thích. Sync project. Build > Build APK(s) (tên menu có thể thay đổi theo phiên bản Android Studio). Hoặc dùng Gradle 8.9 đã cài: `gradle -p android :app:assembleDebug` từ thư mục gốc. APK nằm ở `android/app/build/outputs/apk/debug/app-debug.apk`.

Sau khi chỉnh React, chạy lại `npm run android:prepare` rồi build APK lại.

## 3. Chạy bản web

```sh
npm ci
npm run dev
```

## 4. Trạng thái kiểm thử

Project Android, script copy tài nguyên và workflow được tạo, nhưng chưa biên dịch APK hay chạy trên thiết bị trong môi trường tạo file (không có Android SDK/Gradle, không truy cập registry npm). Workflow cần chạy thành công trên GitHub hoặc build trên máy có bộ công cụ để xác nhận.
