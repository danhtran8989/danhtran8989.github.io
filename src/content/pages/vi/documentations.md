---
title: Tài liệu
lede: Một tập ghi chép và tài nguyên nhỏ, chân thật cho các dự án và bài viết trên site này. Được tạo kiểu theo tài liệu của NVIDIA NemoClaw.
eyebrow: DOCS / VĂN BẢN

overview: "Trang này là một mục lục tài liệu tạm thời. Nó mô phỏng cấu trúc của trang tài nguyên NVIDIA NemoClaw: một phần tổng quan ngắn, lưới thông số nhanh, bảng tài nguyên, các thẻ phiên bản hướng dẫn người dùng, và một tuyên bố từ chối trách nhiệm. Hãy thay nội dung mẫu bằng tài liệu thật khi chúng được viết ra."
documentsIntro: "Danh sách các tài liệu hiện có, mỗi tài liệu kèm tóm tắt ngắn và lần cập nhật cuối."
resourcesIntro: "Dùng các tài nguyên sau để khám phá ví dụ, bản trình diễn và tích hợp."
variantsIntro: "Chọn phiên bản hướng dẫn người dùng cho agent bạn ưa dùng."
disclaimer: "Tài liệu này được cung cấp nguyên trạng. Nội dung chỉ là mẫu và sẽ được thay bằng tài liệu đã kiểm chứng. Hãy xác minh mọi tham chiếu bên ngoài trước khi dùng."

headings:
  overview: Tổng quan
  documents: Tài liệu
  quickSpecs: Thông số nhanh
  resources: Tài nguyên
  variants: Chọn phiên bản hướng dẫn
  disclaimer: Tuyên bố từ chối trách nhiệm

labels:
  documentsRail: Tài liệu
  onThisPage: Trong trang này
  open: Mở →
  openShort: Mở

table:
  agent: Agent
  resource: Tài nguyên
  link: Liên kết

sections:
  - id: overview
    label: Tổng quan
  - id: documents
    label: Tài liệu
  - id: quick-specs
    label: Thông số nhanh
  - id: resources
    label: Tài nguyên
  - id: variants
    label: Phiên bản hướng dẫn người dùng
  - id: disclaimer
    label: Tuyên bố từ chối trách nhiệm

documents:
  - title: Bắt đầu
    slug: getting-started
    date: Tháng 12, 2026
    tag: Hướng dẫn
    body: Cài đặt, cấu hình và chạy dự án đầu tiên trong chưa đầy mười phút.
  - title: Tham chiếu cấu hình
    slug: configuration
    date: Tháng 12, 2026
    tag: Tham chiếu
    body: Mọi tuỳ chọn, giá trị mặc định và quy tắc kiểm tra của các tệp cấu hình.
  - title: Danh sách kiểm tra triển khai
    slug: deployment
    date: Tháng 11, 2026
    tag: Vận hành
    body: Các bước kiểm tra lần lượt trước khi đưa lên production.
  - title: Xác thực & bí mật
    slug: auth-secrets
    date: Tháng 11, 2026
    tag: Bảo mật
    body: Quản lý khoá, token và việc luân chuyển thông tin xác thực một cách an toàn.
  - title: Khả năng quan sát
    slug: observability
    date: Tháng 11, 2026
    tag: Vận hành
    body: Log, số liệu và trace cho hệ thống đang chạy.
  - title: Khắc phục sự cố
    slug: troubleshooting
    date: Tháng 10, 2026
    tag: Hướng dẫn
    body: Những lỗi thường gặp và cách phục hồi.
  - title: Tổng quan API
    slug: api-overview
    date: Tháng 10, 2026
    tag: Tham chiếu
    body: Endpoint, cấu trúc request và định dạng response.
  - title: Nhật ký thay đổi
    slug: changelog
    date: Tháng 12, 2026
    tag: Meta
    body: Những gì đã thay đổi trong mỗi bản phát hành.

quickSpecs:
  - label: TRẠNG THÁI
    value: Bản nháp
  - label: PHIÊN BẢN
    value: 0.1.0
  - label: GIẤY PHÉP
    value: MIT
  - label: CẬP NHẬT
    value: Tháng 12, 2026

resources:
  - agent: OpenClaw
    resource: Giải pháp cộng đồng
    href: /blog
  - agent: Hermes
    resource: Giải pháp cộng đồng
    href: /blog
  - agent: LangChain Deep Agents
    resource: Giải pháp cộng đồng
    href: /blog

variants:
  - title: OpenClaw
    body: Agent mặc định. Hướng dẫn nhập môn có chỉ dẫn, suy luận được quản lý và thực thi trong sandbox.
    href: /blog
    linkLabel: Đọc hướng dẫn →
  - title: Hermes
    body: Sandbox dành riêng cho Hermes. Runtime thay thế và lựa chọn nhà cung cấp.
    href: /blog
    linkLabel: Đọc hướng dẫn →
  - title: Deep Agents
    body: Agent terminal (dcode) với các luồng công việc Deep Agents.
    href: /blog
    linkLabel: Đọc hướng dẫn →
---
