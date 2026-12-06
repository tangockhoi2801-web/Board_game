# VIEQUEST — Mật mã di sản

**VIEQUEST** là web game giáo dục lịch sử và văn hóa địa phương theo hướng *learn by exploring*. Bản MVP kết hợp hai cơ chế chính:

- **Mystery Quest:** giải câu đố dựa trên tư liệu lịch sử và di sản.
- **Local Quest:** khám phá câu chuyện gắn với địa điểm có thật, có thể mở rộng bằng QR tại điểm tham quan.

## Chạy thử

Đây là static web app thuần HTML, CSS và JavaScript, không cần cài package hay API key.

1. Tải repository về máy hoặc mở bằng GitHub.
2. Mở `index.html` bằng trình duyệt.
3. Để có trải nghiệm ổn định hơn, có thể chạy bằng VS Code Live Server hoặc một static server tương đương.

Các tệp chính:

- `index.html`: cấu trúc trang và các màn hình.
- `styles.css`: giao diện responsive.
- `app.js`: dữ liệu chương chơi, câu hỏi, tiến trình và tương tác.

## Tính năng hiện có

- Trang tổng quan với các hành trình di sản.
- Bản đồ minh họa và điểm nhiệm vụ.
- Hai chương demo: Yên Tử – Thiền phái Trúc Lâm; Hạ Long – Cát Bà.
- Mini-game trắc nghiệm có phản hồi và giải thích sau mỗi câu.
- Điểm kinh nghiệm (XP), huy hiệu hoàn thành và tiến trình lưu bằng `localStorage`.
- Thư viện kiến thức có liên kết nguồn UNESCO.
- Góc lớp học với thống kê trên thiết bị hiện tại và xuất CSV.
- Tìm kiếm và lọc thẻ kiến thức.
- Bố cục tương thích desktop, tablet và mobile.

## Dữ liệu và tính chính xác

Dữ liệu trong bản demo được biên soạn từ các trang UNESCO World Heritage Centre:

- [Yen Tu–Vinh Nghiem–Con Son, Kiep Bac Complex of Monuments and Landscapes](https://whc.unesco.org/en/list/1732/)
- [Ha Long Bay–Cat Ba Archipelago](https://whc.unesco.org/en/list/672/)

Đây là **nội dung mẫu để kiểm tra gameplay**, không phải bộ học liệu hoàn chỉnh đã được thẩm định cho chương trình giáo dục địa phương. Trước khi đưa vào lớp học hoặc tour thương mại, cần:

1. Đối chiếu nội dung với tài liệu chính thức và nguồn tiếng Việt đáng tin cậy.
2. Mời giáo viên, nhà nghiên cứu hoặc chuyên gia địa phương thẩm định.
3. Bổ sung trích dẫn theo từng câu hỏi và ghi rõ điểm nào là dữ kiện, giả thuyết, truyền thuyết hoặc tái hiện sáng tạo.
4. Có sự đồng thuận của cộng đồng khi sử dụng lời kể, hình ảnh, âm thanh, tri thức hoặc thực hành văn hóa của họ.

## Lưu trữ dữ liệu

Bản MVP không có backend, tài khoản hay theo dõi người dùng. Tiến trình trò chơi được lưu cục bộ trên trình duyệt bằng `localStorage`. Dữ liệu không tự đồng bộ giữa các thiết bị và có thể mất khi người dùng xóa dữ liệu trình duyệt.

## Đưa lên GitHub Pages

1. Mở **Settings → Pages** của repository.
2. Trong **Build and deployment**, chọn **Deploy from a branch**.
3. Chọn branch `main`, folder `/ (root)`, rồi Save.
4. Sau khi GitHub Pages hoàn tất triển khai, URL trang sẽ xuất hiện tại phần Pages.

Không có bước build vì đây là website tĩnh.

## Hướng phát triển tiếp theo

- CMS để biên tập chương chơi mà không sửa code.
- Tài khoản và lớp học nhiều người dùng.
- Nhiệm vụ QR ngoài thực địa, chế độ offline và bản đồ chỉ đường đã kiểm chứng.
- Thêm dạng câu đố ghép bản đồ, sắp xếp dòng thời gian, nhận diện hiện vật và mô phỏng lựa chọn.
- Hệ thống báo cáo học tập trước/sau và kiểm tra ghi nhớ sau một khoảng thời gian.
- Quy trình kiểm duyệt học liệu và quản lý quyền sử dụng nội dung cộng đồng.

## Giấy phép

Chưa gắn giấy phép mã nguồn. Chủ repository cần chọn giấy phép phù hợp trước khi cho phép người khác tái sử dụng hoặc phân phối mã nguồn.
