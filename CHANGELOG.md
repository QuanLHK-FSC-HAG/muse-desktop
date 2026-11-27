# Nhật ký thay đổi

[Tiếng Việt](CHANGELOG.md) · [English](CHANGELOG.en.md) · [Quay lại README](README.md)

Nhật ký này ghi lại các cập nhật tính năng, tăng cường bảo mật và sửa lỗi của MuseLink, được đồng bộ với các lần đẩy lên repo và các bản phát hành.

## [Unreleased]

### Thay đổi
- **Tiếng Việt làm ngôn ngữ mặc định**: Thêm đầy đủ bản dịch tiếng Việt cho toàn bộ giao diện và đặt tiếng Việt làm mặc định khi cài mới; chỉ giữ tiếng Việt và tiếng Anh, bỏ hoàn toàn tiếng Trung và tiếng Nhật khỏi giao diện, khay hệ thống, README và CHANGELOG.
- **README chính bằng tiếng Việt**: README mặc định của repo viết bằng tiếng Việt (kèm bản tiếng Anh), bỏ bản tiếng Trung và tiếng Nhật.
- **Cài đặt nhanh (1 lệnh)**: Thêm mục cài đặt nhanh vào README với một lệnh duy nhất cho Windows (PowerShell) và một lệnh duy nhất cho macOS (Terminal), chạy một lần là xong từ clone tới build.

## [v0.3.0] - 2026-11-27

### Mới thêm
- **Trình cập nhật tự động trong app & hộp thoại nhật ký thay đổi đồng bộ**:
  - **Kiểm tra & khởi động lại để cập nhật (bản cài Windows & Linux AppImage)**: Thêm kiểm tra cập nhật âm thầm khi khởi động và nút **Kiểm tra cập nhật** thủ công trên trang **Giới thiệu**, dựa trên manifest tĩnh `latest.json` của GitHub Releases và khóa công khai Minisign cố định lúc biên dịch (tránh giới hạn tốc độ của REST API ẩn danh). Phiên bản mới hiện trong thẻ góc dưới-phải có thể đóng được; quá trình tải hiển thị thanh tiến trình màu xanh theo thời gian thực trong khi các kết nối đang hoạt động không bị gián đoạn; khi cài đặt sẽ dừng hẳn các dịch vụ (kể cả `Everything.exe` được quản lý trên Windows) rồi tự động khởi động lại vào bản mới. Các bản Windows portable, Linux `.deb` và macOS/build từ mã nguồn kiểm tra cùng file `latest.json` tĩnh qua SemVer nên vẫn nhận được cảnh báo cập nhật, ghi chú phát hành và link tải trực tiếp.
  - **Hộp thoại nhật ký thay đổi & ghi chú phát hành đồng bộ trong app**: Đổi các nút trên trang **Giới thiệu** thành dạng ghost **Nhật ký thay đổi**, **GitHub** và **Kiểm tra cập nhật**. Cả **Nhật ký thay đổi** và **Ghi chú phát hành** đều mở hộp thoại trong app, hiển thị theo ngôn ngữ giao diện (tiếng Nhật sẽ dùng bản nhật ký tiếng Anh), ẩn mục `[Unreleased]` và phần đầu trang, hiển thị ngay lập tức từ bản sao kèm theo, âm thầm đồng bộ từ GitHub (dự phòng bằng ghi chú trong `latest.json`), và có biểu tượng link tới GitHub ở đầu hộp thoại.
  - **Quy trình phát hành tự động đa nền tảng**: Thêm `.github/workflows/release.yml` và `generate-updater-manifest.ps1` để chạy kiểm thử và build song song các gói Windows đã ký (ZIP portable + NSIS), Linux đã ký (AppImage Ubuntu 22.04 + `.deb`) và macOS Universal (`.dmg` + `.app.zip`) khi gắn thẻ `v*`, đồng thời tạo manifest cập nhật `latest.json` và file `SHA256SUMS.txt` đầy đủ lên bản nháp GitHub Release.
- **Hỗ trợ Linux**: MuseLink giờ build và chạy được trên Linux, gồm API tệp (list / read / write / mkdir) và thiết lập tunnel Tailscale / Cloudflare. Thực thi lệnh trong sandbox vẫn chỉ có trên Windows.
- **Hỗ trợ macOS**: MuseLink giờ build và chạy được trên macOS (Apple Silicon & Intel), gồm API tệp (list / read / write / mkdir) và thiết lập tunnel Tailscale / Cloudflare (tự phát hiện gói ứng dụng Tailscale và bản cài Homebrew), kèm gói Universal `.dmg` và `.app.zip` build sẵn. Thực thi lệnh trong sandbox vẫn chỉ có trên Windows; gói macOS chỉ ký ad-hoc, chưa notarize (cho phép trong **Cài đặt hệ thống → Quyền riêng tư & Bảo mật** khi mở lần đầu).
- **Bản địa hóa tiếng Nhật**: Thêm locale tiếng Nhật (`ja`) bao phủ toàn bộ giao diện (kể cả hộp thoại cập nhật và nhật ký thay đổi), khay hệ thống và hướng dẫn thiết lập Muse, chọn được trong **Cài đặt → Chung**, kèm README tiếng Nhật và ảnh chụp màn hình xem trước.

## [v0.2.2] - 2026-11-27

### Cải tiến & Mới thêm
- **Nâng giới hạn đọc `/agent/v1/read`, đọc theo đoạn và tải nhị phân thô (sửa #4)**:
  - **Nâng giới hạn đọc toàn file JSON lên 10 MiB**: Tăng từ 2 MiB lên 10 MiB (bằng giới hạn ghi) để các connector hiện có đọc được ảnh độ phân giải cao mà không cần cập nhật prompt; yêu cầu vượt giới hạn trả về HTTP `413` kèm các trường `size`, `max_bytes`, `chunked_supported`, `recommended_limit`, `raw_supported` và `recommended_raw_limit`. API cũ `/api/read` giữ giới hạn 2 MiB của v0.3.
  - **Thêm đọc theo đoạn `offset` / `limit` (không giới hạn cứng tổng dung lượng file)**: Tìm và đọc trực tiếp từ handle hệ điều hành đã xác minh; đoạn JSON mặc định 2 MiB (tối đa 4 MiB) và trả về `offset`, `bytes_read`, `total_size`, `next_offset`, `has_more` và `etag`. Hỗ trợ tham số truy vấn `if_match` hoặc header `If-Match` (chấp nhận cả giá trị `ETag` có và không có dấu ngoặc kép) và trả về HTTP `409` nếu file thay đổi giữa chừng.
  - **Thêm truyền nhị phân thô `raw=1`**: Truyền trực tiếp byte thô với `Content-Type` tự nhận diện, không tốn 33% overhead Base64 (nhanh hơn ~40% qua tunnel, tối đa 32 MiB mỗi yêu cầu, kết hợp được với `offset`/`limit`), kèm header metadata `ETag` và `X-File-*`.
  - **Cập nhật hướng dẫn kết nối Muse (Prompt)**: Cập nhật hướng dẫn thiết lập song ngữ để Muse ưu tiên dùng `raw=1` cho file nhị phân/ảnh, dùng đoạn thô 4 MiB (hoặc đoạn JSON 2 MiB) cho file lớn, truyền `if_match` và thử lại từng đoạn khi kết nối rớt tạm thời.

## [v0.2.1] - 2026-11-25

### Cải tiến & Mới thêm
- **Thiết kế lại toàn bộ UI/UX & cấu trúc thông tin**:
  - **Tinh chỉnh component**: Đổi màu track của `Switch` khi bật thành `#48C52C` với nút gạt màu trắng; đổi `Input`, `Select` và ô URL endpoint trên trang Tổng quan sang kiểu chỉ viền trong suốt với viền sáng hơn khi hover; thêm ô tìm kiếm có biểu tượng trong trang Nhật ký; tô đỏ các thao tác nguy hiểm (Thu hồi token, Thu hồi quyền theo phiên) theo màu ngữ nghĩa; căn chỉnh khoảng cách thẻ và form trên mọi trang.
  - **Làm lại trang Kết nối & hướng dẫn thiết lập**: Thêm thẻ **Hướng dẫn thiết lập** riêng ở đầu trang, gọn **Tên thiết bị** thành một hàng inline, chuyển **Hướng dẫn kết nối Muse** (sao chép hướng dẫn / sao chép token) vào trang Kết nối, thống nhất thứ bậc nút chính/phụ, đặt nút **Sao chép hướng dẫn** và **Sao chép token chuyên dụng** cạnh nhau trong bước 3 của hướng dẫn thiết lập.
  - **Trang Quyền truy cập tệp tập trung hơn**: Chuyển **Lưu quyền** lên đầu thẻ, chuyển việc bảo trì chỉ mục và token sang Cài đặt, chỉ tập trung vào thư mục/ổ đĩa được ủy quyền và thực thi lệnh cục bộ.
  - **Trang Nhật ký gọn hơn**: Đưa bộ lọc khoảng thời gian lên thành thanh lọc chính một hàng cùng với bộ lọc kết quả, phạm vi và ô tìm kiếm theo biểu tượng, với một nút thao tác duy nhất **Tạm dừng đồng bộ / Tiếp tục đồng bộ**.
  - **Cài đặt chia thành Chung & Dữ liệu**: Gom thư mục dữ liệu cục bộ, chỉ mục tệp cục bộ (trạng thái, dung lượng đĩa, xóa/xây lại, mở thư mục chỉ mục), dữ liệu nhật ký (dung lượng đĩa, xóa nhật ký, xuất có lọc, mở thư mục) và token cục bộ (thu hồi, xoay, mở thư mục) vào mục **Dữ liệu**.
  - **Cải tiến khởi động & hành vi khay**: Tự khởi động tắt mặc định và mở âm thầm vào khay qua `--autostart` khi bật; mở thủ công luôn hiện cửa sổ chính; thay nút bật thu nhỏ khi khởi động bằng **Thu nhỏ vào khay khi đóng** (bật mặc định; tắt đi thì đóng cửa sổ sẽ thoát hẳn).
- **Bỏ Cloudflare quick tunnel**: Bỏ tùy chọn quick tunnel `trycloudflare.com` khỏi cả giao diện và backend Rust sau khi xác nhận nó không ổn định với Muse; MuseLink giờ tập trung vào Tailscale Funnel và Cloudflare named tunnel (tự động dùng Tailscale Funnel khi tải cấu hình cũ `cloudflare_quick`).
- **Long-polling thời gian thực cho phê duyệt lệnh và trạng thái thực thi**: `GET /agent/v1/exec/{job_id}` giờ hỗ trợ tham số truy vấn tùy chọn `?wait_ms=` (mặc định `0` để tương thích hoàn toàn, tối đa `25000` ms, nên dùng `20000` ms). Việc chờ chạy bất đồng bộ mà không giữ slot yêu cầu hay khóa truy cập, thức dậy ngay khi bạn bấm **Cho phép** hoặc **Từ chối**, khi phê duyệt hết hạn, hoặc khi job hoàn thành — không cần trả lời trong chat sau khi phê duyệt trên Windows.
- **Cập nhật hướng dẫn kết nối Muse (Prompt)**: Cập nhật hướng dẫn connector cả tiếng Anh và tiếng Trung để Muse tiếp tục poll `GET /agent/v1/exec/<job_id>?wait_ms=20000` liên tục cho tới trạng thái cuối thay vì dừng chờ trả lời thủ công, với xử lý rõ ràng cho `expired` / `denied` và giới hạn poll có chặn trên (người dùng hiện tại có thể sao chép lại và gửi hướng dẫn đã cập nhật cho Muse).
- **Ngăn bấm nhầm khi phê duyệt hết hạn**: Vô hiệu hóa nút trên hộp thoại phê duyệt khi đếm ngược về 0 giây.
- **Xuất nhật ký có lọc & lối tắt thư mục nhật ký**: Thêm **Xóa nhật ký**, hộp thoại **Xuất nhật ký** và **Mở thư mục** trong **Cài đặt → Dữ liệu → Dữ liệu nhật ký**. Lọc theo phạm vi nhật ký (Tất cả / Tệp / Thực thi lệnh / Mọi truy cập / Runtime), kết quả, khoảng thời gian và từ khóa, rồi xuất theo thứ tự thời gian dạng `JSONL` hoặc `CSV` (kèm UTF-8 BOM và che token dư thừa) qua hộp thoại lưu gốc, hoặc nhảy thẳng tới các file nhật ký 10 MiB đã xoay trên đĩa.
- **Giấy phép mã nguồn mở MIT & thông báo**: Thêm [LICENSE](LICENSE) (Giấy phép MIT) ở gốc repo, đồng bộ `package.json`, `Cargo.toml`, README song ngữ, thông báo bên thứ ba, và kèm `LICENSE` trong gói phát hành.

### Sửa lỗi
- **Sửa job kẹt ở trạng thái `running` khi tiến trình cháu tách ra giữ pipe stdio**: Hủy và giải phóng `JobObject` Windows của từng job ngay sau khi lệnh chính thoát và trước khi join các luồng đọc stdout/stderr, tránh việc handle ghi của pipe được kế thừa chặn EOF vô thời hạn.

## [v0.2.0] - 2026-11-25

### Mới thêm
- **Thực thi lệnh cục bộ có kiểm soát (mặc định tắt)**: Thêm nút bật kèm xác nhận rủi ro trong **Quyền truy cập tệp → Công cụ tệp Muse**. Khi bật, Muse có thể chạy công cụ phát triển (chế độ `direct`) và lệnh `powershell` / `cmd` được kiểm soát trong các thư mục con của dự án được ủy quyền qua `/agent/v1/exec`, `/agent/v1/exec/{job_id}` và `/agent/v1/exec/{job_id}/cancel` (thư mục gốc ổ đĩa bị từ chối).
- **Sandbox Windows giới hạn ghi theo từng workspace**: Dùng `CreateRestrictedToken(WRITE_RESTRICTED)` với SID riêng suy ra từ SHA-256 cho từng đường dẫn workspace chuẩn hóa, để việc ghi chỉ giới hạn trong thư mục con của dự án đích và thư mục tạm riêng của từng job (thư mục anh em và thư mục cha không ghi được vào nhau). Áp dụng giới hạn bộ nhớ, số tiến trình và thời gian của `JobObject`, thất bại thì đóng kín mà không hạ xuống thực thi không sandbox.
- **Mô hình rủi ro 3 tầng & hộp thoại phê duyệt tự nâng**:
  - Lệnh chỉ đọc chuẩn và lệnh build/test của dự án chạy tự động, trả về HTTP 200 trực tiếp khi nhanh; lệnh direct chỉ đọc thuần túy bỏ qua hoàn toàn việc cập nhật ACL ghi của workspace.
  - Lần đầu dùng shell, thay đổi dependency hoặc `git push` trong một dự án sẽ đánh thức và tạm nâng hộp thoại phê duyệt cục bộ (hết hạn 120 giây mặc định là từ chối) với **Cho phép một lần** hoặc **Cho phép dự án này trong phiên** 4 giờ (thu hồi bất cứ lúc nào trong **Quyền truy cập tệp → Thu hồi quyền theo phiên**).
  - Đường dẫn nhạy cảm, duyệt thư mục cha (`..`), force push, xóa đệ quy/bắt buộc, công cụ quản trị hệ thống, script che giấu và yêu cầu `unsandboxed` luôn cần xác nhận một lần.
- **Đặt tên thiết bị & biên nhận đổi tên**: Cấu hình tên thiết bị riêng trong **Kết nối** cho thiết lập nhiều máy, kèm hướng dẫn đổi tên có thể sao chép và biên nhận xác nhận của Muse.
- **Bộ lọc nhật ký thực thi & nút Nhật ký thay đổi trong app**: Thêm bộ lọc **Thực thi lệnh** vào trang Nhật ký và nút **Nhật ký thay đổi** cạnh **Mở GitHub** trên trang **Giới thiệu**.

### Bảo mật & Ổn định
- **Thao tác tệp xác minh qua handle**: Việc đọc và ghi nguyên tử xác minh đường dẫn và thuộc tính đối tượng thực qua handle Windows đang mở, hỗ trợ bí danh đường dẫn ngắn của Windows, đồng thời chống thoát qua symlink/junction và hoán đổi TOCTOU.
- **Bảo vệ đường dẫn nhạy cảm nhiều lớp**: Loại trừ mặc định các thư mục chứa thông tin đăng nhập (`~/.muse-bridge`, `~/.ssh`, `~/.aws`, `~/.gnupg`) và bảo vệ ghi cho thư mục hệ thống, thư mục Startup, shell profile, `.gitconfig` và thư mục app.
- **Dọn dẹp cây tiến trình con sạch sẽ**: Gắn các tiến trình con được quản lý `Everything.exe`, `cloudflared` và lệnh vào `JobObject` của Windows để khi thoát hoặc tắt thực thi sẽ kết thúc toàn bộ cây tiến trình, không còn tiến trình mồ côi.
- **Che log & giữ quyền**: Tự động che token `mfa_` trong nhật ký kiểm toán/runtime; đưa endpoint `/agent/v1/*` vào nhật ký **Tệp** mặc định; giữ nguyên quyền đã cấp khi chuyển giữa chế độ thư mục và ổ đĩa; áp dụng giới hạn 10 MiB cho ghi base64; thắt chặt CSP; nâng `url` để xử lý `RUSTSEC-2026-0592`.
- **Mã lỗi khi tắt có cấu trúc**: Trả về HTTP 403 với `{"error": "exec_disabled", "message": "command execution is disabled"}` khi thực thi lệnh đang tắt.

### Kỹ thuật & CI
- Thêm workflow build và kiểm thử GitHub Actions trên Windows, bao phủ định dạng, build frontend, kiểm thử Rust, kiểm thử thoát symlink/junction và kiểm thử sandbox kernel Windows thực.

## [v0.1.0] - 2026-11-24

### Bản phát hành đầu tiên
- **Thiết lập có hướng dẫn & quyền truy cập tệp**: Ủy quyền thư mục cụ thể hoặc ổ đĩa cố định cục bộ, kèm lập chỉ mục tên file nền bằng Everything và xây lại chỉ mục theo yêu cầu.
- **Token Muse chuyên dụng & API tệp**: Endpoint `/agent/v1` riêng và `agent-token` chuyên dụng (cấp, sao chép, hiện, xoay, thu hồi) hỗ trợ tìm kiếm, liệt kê, đọc, ghi và tạo thư mục.
- **Tunnel công khai & điều khiển khay**: Tailscale Funnel mặc định, cộng thêm Cloudflare quick và named tunnel, điều khiển bắt đầu/dừng từ khay, thống kê truy cập và nhật ký, giao diện tiếng Anh / tiếng Trung giản thể.
- **Phân phối Windows**: Gói ZIP portable, trình cài NSIS và `SHA256SUMS.txt`.
