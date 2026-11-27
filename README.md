<p align="center">
  <img src="assets/muselink-logo.png" alt="Biểu tượng ứng dụng MuseLink" width="128">
</p>

<h1 align="center">MuseLink — Trình kết nối tệp Windows cho Muse</h1>

<p align="center">
  Cho phép Muse tìm kiếm, đọc và ghi tệp trong các thư mục và ổ đĩa Windows đã được bạn cho phép, và tùy chọn chạy lệnh của dự án trong một sandbox giới hạn quyền ghi với sự phê duyệt ngay trên máy.
</p>

<p align="center">
  <a href="README.md">Tiếng Việt</a> · <a href="README.en.md">English</a> ·
  <a href="https://github.com/QuanLHK-FSC-HAG/muse-desktop/releases/latest">Tải bản mới nhất</a> ·
  <a href="#bắt-đầu-nhanh">Bắt đầu nhanh</a> · <a href="#cài-đặt-từ-mã-nguồn">Cài đặt từ mã nguồn</a> ·
  <a href="CHANGELOG.md">Nhật ký thay đổi</a>
</p>

<p align="center">
  <img alt="Ứng dụng desktop Windows" src="https://img.shields.io/badge/Windows-Desktop-0078D4?logo=windows&amp;logoColor=white">
  <img alt="Tauri 2" src="https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&amp;logoColor=white">
  <a href="./LICENSE"><img alt="Giấy phép MIT" src="https://img.shields.io/badge/License-MIT-green"></a>
</p>

<p align="center"><em>Bản địa hoá tiếng Việt bởi QuanLHK with AI.</em></p>

![Tổng quan MuseLink hiển thị trạng thái kết nối, điểm truy cập công khai và hoạt động tệp](assets/readme/en/overview.png)

## Xem trước ứng dụng

Hướng dẫn cài đặt ở góc dưới bên phải sẽ đưa bạn qua các bước cấp quyền truy cập tệp, chuẩn bị kết nối công khai, kết nối Muse và dùng thử lần đầu. Quay lại **Quyền truy cập tệp** để điều chỉnh thư mục hoặc ổ đĩa đã cho phép và bật/tắt tính năng chạy lệnh trên máy, sao chép hướng dẫn kết nối và mã thông báo chuyên dụng trong **Kết nối**, hoặc quản lý chỉ mục tệp trên máy, nhật ký và mã thông báo trong **Cài đặt → Dữ liệu**.

<table>
  <tr>
    <td width="33%" align="center">
      <a href="assets/readme/en/setup-guide.png"><img src="assets/readme/en/setup-guide.png" alt="Tab Kết nối với hướng dẫn cài đặt lần đầu, hiển thị bước Kết nối Muse và các nút sao chép"></a><br>
      <sub>Cài đặt lần đầu · Kết nối Muse</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/en/file-access.png"><img src="assets/readme/en/file-access.png" alt="Tab Quyền truy cập tệp hiển thị các thư mục đã cho phép và công tắc sandbox giới hạn quyền ghi cho lệnh"></a><br>
      <sub>Quyền truy cập tệp · Quyền và sandbox lệnh</sub>
    </td>
    <td width="33%" align="center">
      <a href="assets/readme/en/settings.png"><img src="assets/readme/en/settings.png" alt="Tab Cài đặt hiển thị tùy chọn khởi động/khay hệ thống và quản lý dữ liệu"></a><br>
      <sub>Cài đặt · Chung &amp; Dữ liệu</sub>
    </td>
  </tr>
</table>

Các ảnh chụp màn hình trên hiển thị giao diện MuseLink với thư mục mẫu, địa chỉ demo và hoạt động tệp mẫu.

## Tính năng

| Tính năng | Mô tả |
| --- | --- |
| Quyền truy cập tệp | Cho phép các thư mục đã chọn cùng thư mục con, hoặc chọn từ các ổ đĩa cố định trên máy, với khả năng bảo vệ sẵn cho thông tin đăng nhập và các đường dẫn hệ thống nhạy cảm. |
| Công cụ tệp trên máy | Cho phép Muse tìm kiếm theo tên tệp, liệt kê thư mục, đọc tệp, đồng thời ghi hoặc tạo thư mục khi cần. |
| Chạy lệnh có kiểm soát | Mặc định tắt; khi bật, cho phép Muse chạy công cụ phát triển và PowerShell/cmd có kiểm soát trong các thư mục con của dự án đã cho phép, dưới sandbox giới hạn quyền ghi của Windows cho từng workspace và hộp thoại phê duyệt 3 tầng trên máy. |
| Kết nối công khai | Mặc định dùng Tailscale Funnel, hoặc chọn đường hầm có tên (named tunnel) của Cloudflare với tên miền riêng của bạn. |
| Mã thông báo chuyên dụng | Tạo và sao chép hướng dẫn kết nối Muse cùng mã thông báo chuyên dụng trong **Kết nối**; xoay vòng, thu hồi hoặc xác định vị trí mã thông báo trong **Cài đặt → Dữ liệu**, nhật ký tự động che mã thông báo. |
| Điều khiển trên desktop | Lọc và tìm kiếm nhật ký theo khoảng thời gian, kết quả, phạm vi và từ khóa; kiểm tra mức sử dụng ổ đĩa, xóa hoặc xuất nhật ký (`JSONL`/`CSV`), quản lý chỉ mục tệp trên máy trong **Cài đặt → Dữ liệu**; hỗ trợ kiểm tra cập nhật trong ứng dụng, thông báo cập nhật có thể tắt, cửa sổ nhật ký thay đổi/ghi chú phát hành đồng bộ trong ứng dụng, tự chạy ẩn khi khởi động, thu nhỏ xuống khay hệ thống khi đóng cửa sổ (có thể tùy chỉnh), dọn dẹp tiến trình con gọn gàng khi thoát, giao diện Tiếng Việt / English. |

## Tải xuống và cài đặt

Chọn bản Windows x64, Linux x64 hoặc macOS Universal (Apple Silicon & Intel) trong [GitHub Releases](https://github.com/QuanLHK-FSC-HAG/muse-desktop/releases/latest) (bản Windows cần có WebView2).

| Bản build | Tải xuống và khởi chạy |
| --- | --- |
| Windows Portable | Tải `MuseLink-<version>-windows-x64-portable.zip`, giải nén toàn bộ gói, rồi chạy `muse-connector.exe` (hỗ trợ cảnh báo cập nhật kèm liên kết tải trực tiếp). |
| Windows Installer | Tải `MuseLink-<version>-windows-x64-setup.exe` và chạy trình cài đặt (hỗ trợ cập nhật trong ứng dụng đã xác minh bằng Minisign với tự khởi động lại trong **Giới thiệu → Kiểm tra cập nhật**). |
| Linux AppImage | Tải `MuseLink-<version>-linux-x64.AppImage`, cấp quyền thực thi rồi chạy trực tiếp (hỗ trợ cập nhật trong ứng dụng đã xác minh bằng Minisign với tự khởi động lại). |
| Linux deb | Tải `MuseLink-<version>-linux-x64.deb` và cài đặt qua trình quản lý gói của bạn (hỗ trợ cảnh báo cập nhật, ghi chú phát hành và liên kết tải trực tiếp). |
| macOS Installer (Universal) | Tải `MuseLink-<version>-macos-universal.dmg`, mở ra rồi kéo `MuseLink.app` vào `Applications` (Apple Silicon & Intel; hỗ trợ cảnh báo cập nhật và liên kết tải trực tiếp). |
| macOS Portable (Universal) | Tải `MuseLink-<version>-macos-universal.app.zip` và giải nén để lấy `MuseLink.app` trực tiếp. |

Dùng tệp `SHA256SUMS.txt` trong cùng bản phát hành để xác minh tệp đã tải. Các tệp thực thi và trình cài đặt của MuseLink chưa được ký, vì vậy Windows có thể hiển thị cảnh báo nhà phát hành không xác định.

> **Lưu ý quan trọng khi khởi chạy lần đầu trên macOS:** Do bản macOS hiện chỉ được ký tạm (ad-hoc) và chưa được công chứng (notarize) bằng Apple Developer ID, Gatekeeper sẽ chặn bản tải từ trình duyệt khi khởi chạy lần đầu:
> 1. Thử mở `MuseLink.app` một lần, sau đó vào **Cài đặt hệ thống → Quyền riêng tư & Bảo mật**, cuộn xuống phần **Bảo mật** và bấm **Vẫn mở**.
> 2. Nếu macOS Sequoia (15+) vẫn báo ứng dụng "bị hỏng và không thể mở", hãy xóa thuộc tính cách ly tải xuống một lần trong Terminal:
>    ```bash
>    xattr -dr com.apple.quarantine /Applications/MuseLink.app
>    ```
> (Bạn cũng có thể tự build từ mã nguồn — xem [Cài đặt từ mã nguồn → Linux](#linux) / [macOS](#macos) bên dưới.)

## Cài đặt nhanh (1 lệnh)

Chỉ cần chạy một lệnh duy nhất để đi từ clone mã nguồn tới bản build hoàn chỉnh. Trước khi chạy, hãy chuẩn bị sẵn các công cụ cần thiết.

**Điều kiện cần có trước:**
- Windows: Git, Node.js 22.12 trở lên, pnpm, Rust (bộ công cụ MSVC), Visual Studio C++ Build Tools, WebView2.
- macOS: Git, Node.js 22.12 trở lên, pnpm, Rust, Xcode Command Line Tools.

**Windows** (chạy trong PowerShell):

```powershell
git clone https://github.com/QuanLHK-FSC-HAG/muse-desktop.git; cd muse-desktop; pnpm -C muse-connector install --frozen-lockfile; pnpm -C muse-connector build; pnpm -C muse-connector tauri build --bundles nsis --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

**macOS** (chạy trong Terminal):

```bash
git clone https://github.com/QuanLHK-FSC-HAG/muse-desktop.git && cd muse-desktop && pnpm -C muse-connector install --frozen-lockfile && pnpm -C muse-connector build && pnpm -C muse-connector tauri build --bundles app --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

> Lưu ý: bản build tự biên dịch trên máy chưa được ký, vì vậy Windows có thể cảnh báo nhà phát hành không xác định, còn macOS có thể bị Gatekeeper chặn — hãy làm theo hướng dẫn xử lý trong phần [Tải xuống và cài đặt](#tải-xuống-và-cài-đặt) ở trên.

## Bắt đầu nhanh

Với phương thức kết nối mặc định, hãy cài đặt [Tailscale for Windows](https://tailscale.com/download/windows) và đăng nhập.

1. Trong **Tổng quan** hoặc **Kết nối**, chọn **Bắt đầu hướng dẫn**.
2. Chọn thư mục hoặc ổ đĩa cần cho phép. Ở chế độ ổ đĩa, tất cả ổ đĩa cố định trên máy đều được chọn mặc định. Mở menu để thu hẹp lựa chọn.
3. Tạo mã thông báo Muse. Làm theo hướng dẫn để cho phép Funnel, bắt đầu kết nối và xác minh điểm truy cập công khai.
4. Lưu tên thiết bị cho máy tính này rồi gửi hướng dẫn kết nối cho Muse. Xác nhận Muse dùng tên đó để tạo hoặc cập nhật trình kết nối, sau đó dán mã thông báo vào thẻ bảo mật mà Muse gửi lại.
5. Chọn một tệp không chứa nội dung nhạy cảm trong phạm vi đã cho phép và kiểm tra nội dung mà Muse trả về.

Khi kết nối nhiều máy tính, hãy đặt cho mỗi máy một tên thiết bị khác nhau, một trình kết nối riêng và một mã thông báo riêng. Hãy gọi tên thiết bị khi nhờ Muse, ví dụ: "Tìm `hello.txt` trên Laptop". Để đổi tên một thiết bị đã kết nối, hãy lưu tên mới trong **Kết nối**, sau đó sao chép hướng dẫn đổi tên và dán vào Muse. Trạng thái chờ sẽ được xóa khi Muse gửi xác nhận. Bạn cũng có thể kiểm tra tên mới trong Muse rồi xác nhận thủ công trong **Kết nối**.

Quá trình lập chỉ mục tệp bắt đầu chạy nền sau lần đầu bạn lưu quyền. Quản lý dữ liệu trên máy, mức sử dụng/tái tạo chỉ mục tệp, dọn dẹp/xuất nhật ký và xoay vòng/thu hồi mã thông báo trong **Cài đặt → Dữ liệu**. Cấu hình ngôn ngữ hiển thị, tự chạy ẩn khi khởi động và thu nhỏ xuống khay hệ thống khi đóng cửa sổ trong **Cài đặt → Chung**.

## Giới hạn quyền truy cập và kết nối

- **Bảo vệ tệp & đường dẫn nhạy cảm**: Mọi thao tác tệp của Muse đều tuân theo phạm vi truy cập đã lưu và quyền của tài khoản Windows hiện tại. Các thư mục chứa thông tin đăng nhập (như `~/.muse-bridge`, `~/.ssh`, `~/.aws` và `~/.gnupg`) được loại trừ mặc định, còn thư mục hệ thống, thư mục Startup, shell profile, `.gitconfig` và thư mục của ứng dụng được bảo vệ chống ghi mặc định. Việc đọc và ghi nguyên tử (atomic write) được xác minh qua các handle hệ điều hành đã mở.
- **Sandbox giới hạn quyền ghi cho từng workspace**: Tính năng chạy lệnh trên máy mặc định tắt và có thể bật trong **Quyền truy cập tệp** (sau khi bật, hãy sao chép lại hướng dẫn cài đặt gửi cho Muse). Lệnh chạy trong sandbox giới hạn quyền ghi của Windows (`CreateRestrictedToken(WRITE_RESTRICTED)` + giới hạn cứng bộ nhớ và số tiến trình của `JobObject`; thời gian chờ thực thi được ép buộc bằng vòng lặp kiểm tra của runtime, không phải bằng giới hạn thời gian của Job Object) với một SID duy nhất suy ra từ SHA-256 cho mỗi workspace. Quyền ghi bị giới hạn trong thư mục con của dự án được chỉ định và một thư mục tạm riêng cho từng công việc (thư mục gốc của ổ đĩa bị từ chối, các thư mục ngang hàng hoặc thư mục cha không thể ghi vào nhau). Tuy nhiên, lưu ý rằng mã thông báo giới hạn cũng bao gồm các SID `Everyone` (S-1-1-0) và `RESTRICTED` (S-1-5-12), vì vậy mọi vị trí cấp quyền ghi cho các SID này (như thư mục chia sẻ cho phép mọi người ghi hoặc thư mục có ACL tùy chỉnh) vẫn có thể ghi được. Sandbox chỉ giới hạn quyền ghi; việc đọc không bị cô lập và chạy với quyền của người dùng đang thực thi. Các biến môi trường nội bộ bị loại bỏ, và nếu khởi tạo sandbox thất bại thì hệ thống từ chối chạy chứ không âm thầm chuyển sang chế độ không có sandbox.
- **Mô hình rủi ro 3 tầng & hộp thoại phê duyệt tự bật lên**:
  - **Tự động cho phép**: Các lệnh chỉ đọc thông thường và lệnh build/kiểm thử của dự án (như `git status`/`diff`/`log`, `cargo test`/`check`, `pnpm build`, `pytest`) chạy mà không làm phiền bạn và trả về HTTP 200 ngay khi hoàn thành nhanh; các lệnh trực tiếp thuần chỉ đọc bỏ qua hoàn toàn ACL ghi của workspace.
  - **Phê duyệt theo phiên cho từng dự án**: Lần đầu dùng `powershell`/`cmd`, cài đặt/cập nhật gói hoặc `git push` trong một dự án sẽ đánh thức cửa sổ MuseLink lên trên cùng (hết 120 giây không xác nhận sẽ mặc định từ chối) với long-polling qua `GET /agent/v1/exec/<job_id>?wait_ms=20000` để Muse nhận phê duyệt và kết quả ngay lập tức mà không cần chờ trả lời thủ công trong chat. Chọn **Cho phép một lần** hoặc **Cho phép dự án trong phiên này** (hiệu lực 4 giờ, giới hạn chặt theo từng thư mục, có thể thu hồi bất cứ lúc nào qua **Thu hồi quyền đã cấp trong phiên** trong **Quyền truy cập tệp**).
  - **Luôn cần xác nhận một lần**: Các đường dẫn nhạy cảm, truy cập thư mục cha (`..`), force push, xóa đệ quy/bắt buộc, công cụ quản trị hệ thống, script bị làm rối, hoặc yêu cầu `unsandboxed` luôn cần một lần phê duyệt riêng và không được dùng quyền theo phiên.
- **Công tắc ngắt khẩn cấp, che mã thông báo và dọn dẹp gọn gàng**: Tắt tính năng chạy lệnh, tạm dừng kết nối, hoặc xoay vòng/thu hồi mã thông báo sẽ ngay lập tức hủy các lệnh đang chạy và các phê duyệt đang chờ, đồng thời kết thúc cây tiến trình con. Nhật ký kiểm tra và nhật ký vận hành tự động che các mã thông báo `mfa_` và có thể lọc theo **Tệp** hoặc **Chạy lệnh**. Thoát MuseLink sẽ dọn dẹp gọn gàng các tiến trình con được quản lý gồm `Everything.exe`, `cloudflared` và các lệnh con qua Windows JobObjects.
- **Thay đổi quyền & tương thích với phiên bản cũ**: Khi bạn cho phép truy cập tệp lần đầu, Muse có thể tìm kiếm, đọc và ghi trong phạm vi đó. Chuyển sang các thư mục đã chọn chỉ giữ lại các thao tác thuộc phạm vi đã cấp trước đó; chuyển từ thư mục sang ổ đĩa cần xác nhận bật mọi thao tác trên các ổ đĩa đã chọn. Cài đặt chỉ đọc cũ của File Bridge vẫn áp dụng cho API cũ.
- **Mã thông báo & đường hầm**: Nhập mã thông báo chuyên dụng vào thẻ bảo mật của Muse. Tạm dừng kết nối hoặc thu hồi mã thông báo để dừng quyền truy cập, và cập nhật thẻ bảo mật sau khi xoay vòng mã. Đường hầm có tên của Cloudflare cần một tên miền khả dụng trong tài khoản của bạn; hãy cập nhật URL trong Muse mỗi khi đổi nhà cung cấp làm thay đổi điểm truy cập công khai.
- **Giới hạn kích thước tệp & đọc tệp lớn**: `/agent/v1/read` hỗ trợ đọc toàn bộ tệp dạng JSON tối đa **10 MiB**, cộng thêm đọc theo đoạn với `offset`/`limit` và **không giới hạn cứng tổng kích thước tệp** (mặc định 2 MiB / tối đa 4 MiB cho mỗi đoạn JSON, kèm kiểm tra nhất quán bằng `if_match` / `ETag`) và truyền phát nhị phân thô với `raw=1` (không tốn thêm dung lượng do Base64, tối đa 32 MiB mỗi yêu cầu; trên 4 MiB nên dùng đoạn 4 MiB để đường hầm ổn định hơn). Ghi một tệp giới hạn ở **10 MiB**, còn API cũ `/api/read` vẫn giữ mức **2 MiB** để tương thích với v0.3.

## Cài đặt từ mã nguồn

### Windows

Bạn cần Windows, WebView2, Node.js 22.12 trở lên, pnpm, bộ công cụ Rust MSVC và Visual Studio C++ Build Tools. Chạy các lệnh sau từ thư mục gốc của repository để bắt đầu phát triển.

```powershell
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector tauri dev
```

Chế độ phát triển dùng cài đặt riêng trên máy và kết nối mô phỏng. Các lệnh sau build giao diện, chạy kiểm thử và tạo trình cài đặt NSIS.

```powershell
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles nsis
```

Trình cài đặt được ghi vào `muse-connector/src-tauri/target/release/bundle/nsis/`. Nếu không có `TAURI_SIGNING_PRIVATE_KEY`, hãy thêm `--config '{\"bundle\":{\"createUpdaterArtifacts\":false}}'` để tạo trình cài đặt local chưa ký; hoặc chạy `pnpm -C muse-connector tauri build --no-bundle` để chỉ tạo `muse-connector/src-tauri/target/release/muse-connector.exe`.

### Linux

Bạn cần bộ công cụ Rust, Node.js 22.12 trở lên, pnpm và các gói hệ thống sau: `build-essential`, `pkg-config`, `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libayatana-appindicator3-dev`, `librsvg2-dev`, `libsoup-3.0-dev`, `libxdo-dev` và `libssl-dev`. Trên Debian/Ubuntu:

```bash
sudo apt install build-essential pkg-config libwebkit2gtk-4.1-dev libgtk-3-dev \
  libayatana-appindicator3-dev librsvg2-dev libsoup-3.0-dev libxdo-dev libssl-dev
```

Từ thư mục gốc của repository:

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --no-bundle
```

Tệp nhị phân phát hành được ghi vào `muse-connector/src-tauri/target/release/muse-connector`. Để phát triển giao diện trên máy, dùng `pnpm -C muse-connector tauri dev` (cùng cấu hình tách biệt như trên Windows).

**Cài đặt:** cài Tailscale cho Linux rồi chạy `sudo tailscale set --operator=$USER` một lần; nếu không, ứng dụng không thể cấu hình Funnel (cấu hình serve bị từ chối).

**Giới hạn:** tính năng chạy lệnh trong sandbox (`exec`) chỉ có trên Windows; trên Linux nó luôn tắt và thất bại một cách an toàn (fail closed).

### macOS

Bạn cần bộ công cụ Rust, Node.js 22.12 trở lên, pnpm và Xcode Command Line Tools (`xcode-select --install`). Từ thư mục gốc của repository:

```bash
pnpm -C muse-connector install --frozen-lockfile
pnpm -C muse-connector build
cargo test --manifest-path muse-connector/src-tauri/Cargo.toml --locked
pnpm -C muse-connector tauri build --bundles app --config '{"bundle":{"createUpdaterArtifacts":false}}'
```

Gói ứng dụng được ghi vào `muse-connector/src-tauri/target/release/bundle/macos/`. Chạy `pnpm -C muse-connector tauri build --no-bundle` để chỉ tạo tệp nhị phân tại `muse-connector/src-tauri/target/release/muse-connector`. Để phát triển giao diện trên máy, dùng `pnpm -C muse-connector tauri dev` (cùng cấu hình tách biệt như trên Windows).

**Cài đặt:** cài ứng dụng Tailscale từ trang web hoặc Mac App Store rồi đăng nhập; ứng dụng tự phát hiện CLI trong gói ứng dụng (`/Applications/Tailscale.app/Contents/MacOS/Tailscale`), và các bản cài Tailscale / `cloudflared` qua Homebrew (`/opt/homebrew/bin`) cũng được phát hiện.

**Giới hạn:** tính năng chạy lệnh trong sandbox (`exec`) chỉ có trên Windows; trên macOS nó luôn tắt và thất bại một cách an toàn (fail closed). Bản build macOS hiện chưa được ký và chưa công chứng, chỉ dùng để tự build từ mã nguồn trên máy; gói tải từ trình duyệt có thể bị Gatekeeper chặn.

## Cộng đồng

Dự án này liên kết và ghi nhận cộng đồng [LINUX DO](https://linux.do/), nơi dự án được chia sẻ và thảo luận. Các báo cáo lỗi công khai, phản hồi tương thích và đề xuất tính năng đều được chào đón qua GitHub Issues.

## Giấy phép và lời cảm ơn

MuseLink được phát hành mã nguồn mở theo [Giấy phép MIT](./LICENSE). API tệp cũ dựa trên giao thức [muse-file-bridge](https://github.com/TTNAN/muse-file-bridge) v0.3. Xem [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) để biết giấy phép của bên thứ ba và thông báo về các tệp nhị phân đi kèm.
