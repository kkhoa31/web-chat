# QGIM Login Flow - Tài liệu Tổng hợp

> **Ngày tạo:** 5 tháng 11, 2025  
> **Phiên bản:** 1.0  
> **Tác giả:** Analysis Documentation

## 📚 Cấu trúc Tài liệu

Tài liệu này được chia thành các phần riêng biệt để dễ đọc và quản lý:

### [Phần 1: Tổng quan & Kiến trúc](./LOGIN_FLOW_PART_1_OVERVIEW.md)
- Giới thiệu chung về Login Flow
- Kiến trúc tổng thể
- Các thành phần chính
- Flow diagram tổng thể

### [Phần 2: Search Company & Registration](./LOGIN_FLOW_PART_2_SEARCH_REGISTER.md)
- Search Company Flow
- Registration Flow  
- API endpoints
- Captcha verification

### [Phần 3: Login Methods](./LOGIN_FLOW_PART_3_LOGIN_METHODS.md)
- QR Code Login Flow
- Phone/Password Login Flow
- Token management
- API endpoints chi tiết

### [Phần 4: Company Selection & Switching](./LOGIN_FLOW_PART_4_COMPANY_MANAGEMENT.md)
- Company selection flow
- Company switching mechanism
- Enterprise credentials management
- IM connection setup

### [Phần 5: API Reference & Data Models](./LOGIN_FLOW_PART_5_API_REFERENCE.md)
- Danh sách đầy đủ APIs
- Request/Response interfaces
- Data models
- Error handling

### [Phần 6: State Management & Storage](./LOGIN_FLOW_PART_6_STATE_STORAGE.md)
- LoginInfo class
- StorageService
- Session vs Local storage
- Credentials hierarchy

## 🎯 Mục đích

Tài liệu này cung cấp cái nhìn toàn diện về:
- **Flow hoàn chỉnh** từ tìm kiếm công ty → đăng ký → đăng nhập → chọn doanh nghiệp → kết nối IM
- **API endpoints** và cách sử dụng chúng
- **Data structures** và interfaces
- **State management** và credential storage
- **Best practices** và error handling

## 📖 Cách sử dụng

1. **Đọc theo thứ tự** nếu bạn muốn hiểu toàn bộ flow
2. **Nhảy đến phần cụ thể** nếu bạn chỉ cần tìm hiểu một chức năng
3. **Tham khảo API Reference** khi cần chi tiết về endpoints
4. **Xem State Management** để hiểu cách lưu trữ credentials

## 🔍 Quick Links

- [Architecture Overview](./LOGIN_FLOW_PART_1_OVERVIEW.md#kiến-trúc-tổng-thể)
- [QR Login Implementation](./LOGIN_FLOW_PART_3_LOGIN_METHODS.md#1-qr-code-login)
- [Company Switching](./LOGIN_FLOW_PART_4_COMPANY_MANAGEMENT.md#company-switching-flow)
- [API List](./LOGIN_FLOW_PART_5_API_REFERENCE.md#gateway-apis)
- [Storage Strategy](./LOGIN_FLOW_PART_6_STATE_STORAGE.md#credentials-hierarchy)

## 📝 Ghi chú

- Tất cả các API đều hỗ trợ **request/response encryption**
- Hệ thống sử dụng **dual-token architecture** (Gateway + Enterprise)
- **Session Storage** được ưu tiên cho enterprise data
- **localStorage** cho gateway credentials (persistent)

---

**Bắt đầu đọc từ:** [Phần 1 - Tổng quan & Kiến trúc →](./LOGIN_FLOW_PART_1_OVERVIEW.md)
