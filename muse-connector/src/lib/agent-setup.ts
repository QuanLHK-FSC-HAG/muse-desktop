import type { FileAccessMode, FileAccessPolicy, FolderGrant } from "@/lib/use-bridge";
import type { Language, Translate } from "@/lib/i18n";

export const accessOperations = ["search", "read", "write"] as const;

export function folderGrantEnabled(policy: FileAccessPolicy, operation: keyof FolderGrant, alias: string) {
  return policy.folder_grants?.[alias]?.[operation] ?? true;
}

export function editFileAccessPolicy(
  saved: FileAccessPolicy | null,
  mode: FileAccessMode,
  roots: FileAccessPolicy["roots"],
  disks: string[] | null,
): FileAccessPolicy {
  const scope = mode === "full" ? "all_local" : "folders";
  const savedAliases = Object.keys(saved?.roots ?? {});
  const hasRestrictedFolders = (operation: keyof FolderGrant) => !!saved
    && saved[operation] === "folders"
    && savedAliases.some(alias => !folderGrantEnabled(saved, operation, alias));
  const operationScope = (operation: keyof FolderGrant) => {
    if (!saved) return scope;
    if (saved.mode === mode || saved[operation] === "off") return saved[operation];
    return mode === "full" && hasRestrictedFolders(operation) ? "folders" : scope;
  };
  const search = operationScope("search");
  const read = operationScope("read");
  const write = operationScope("write");
  const scopes = [search, read, write];
  const policy: FileAccessPolicy = {
    mode,
    roots: mode === "folders" || scopes.includes("folders") ? roots : saved?.mode === mode ? saved.roots : {},
    disks: scopes.includes("all_local") ? disks ?? undefined : undefined,
    search,
    read,
    write,
  };
  if (saved?.folder_grants && (saved.mode === mode || scopes.includes("folders"))) {
    const pathKey = (path: string) => path.replace(/\//g, "\\").replace(/\\+$/, "").toLowerCase();
    const aliasByPath = new Map(savedAliases.map(alias => [pathKey(saved.roots[alias]), alias]));
    const grantsForRoot = (alias: string | undefined, operation: keyof FolderGrant) => {
      if (alias !== undefined && (saved.mode === mode || saved[operation] === "folders")) {
        return folderGrantEnabled(saved, operation, alias);
      }
      if (saved[operation] !== "folders") return true;
      // New folders follow the operation's current policy.
      return savedAliases.some(previous => folderGrantEnabled(saved, operation, previous));
    };
    policy.folder_grants = Object.fromEntries(Object.entries(policy.roots).map(([alias, path]) => {
      const previous = saved.roots[alias] === path ? alias : aliasByPath.get(pathKey(path));
      return [alias, {
        search: grantsForRoot(previous, "search"),
        read: grantsForRoot(previous, "read"),
        write: grantsForRoot(previous, "write"),
      }];
    }));
  }
  return policy;
}

export function hasFileGrant(policy: FileAccessPolicy | null) {
  return !!policy && accessOperations.some(operation => policy[operation] === "all_local"
    || (policy[operation] === "folders" && Object.keys(policy.roots).some(alias => folderGrantEnabled(policy, operation, alias))));
}

export function accessPolicyKey(policy: FileAccessPolicy) {
  // Snapshot events and IPC replies can serialize object fields in different orders.
  const roots = Object.keys(policy.roots).sort().map(alias => [alias, policy.roots[alias]]);
  const grants = policy.folder_grants;
  const folderGrants = grants ? Object.keys(grants).sort().map(alias => {
    const { search, read, write } = grants[alias];
    return [alias, search, read, write];
  }) : null;
  const fields = [policy.mode, policy.search, policy.read, policy.write, roots, folderGrants];
  return JSON.stringify(policy.disks ? [...fields, [...policy.disks].sort()] : fields);
}

export const agentCredentialIssue = (t: Translate) => ({
  title: t("生成 Muse 专用令牌？"),
  description: t("连接开启时，持有此令牌的 Muse 可以按已保存的搜索、读取与写入权限访问本机文件。令牌应填入 Muse 安全卡片。"),
  action: t("生成专用令牌"),
  busy: t("正在生成 Muse 专用令牌"),
  done: t("Muse 专用令牌已生成"),
});

export function agentTrial(t: Translate, policy: FileAccessPolicy | null, preferredAlias?: string | null) {
  const operation = (["read", "search"] as const).find(key => policy?.[key] === "all_local"
    || (policy?.[key] === "folders" && Object.keys(policy.roots).some(alias => folderGrantEnabled(policy, key, alias))));
  const aliases = policy && operation && policy[operation] === "folders"
    ? Object.keys(policy.roots).filter(alias => folderGrantEnabled(policy, operation, alias)).sort()
    : [];
  const alias = preferredAlias && aliases.includes(preferredAlias) ? preferredAlias : aliases[0] ?? "";
  const folder = alias ? t("目录 {0}", JSON.stringify(alias)) : t("已授权的磁盘");

  if (operation === "read") return {
    aliases, alias, operation,
    prepare: alias ? t("请在目录「{0}」准备一份无敏感内容的 hello.txt。", alias) : t("请准备一份已授权、可以安全试读的文件。"),
    instruction: alias
      ? t("在 {0} 读取 hello.txt。若样本尚未准备，请先问我试读文件路径。", folder)
      : t("先问我要试读的文件路径，再在该路径所对应的授权目录内读取文件。"),
    confirm: t("我已在 Muse 读到文件"),
  };
  if (operation === "search") return {
    aliases, alias, operation,
    prepare: alias ? t("请选一个目录「{0}」里已知的文件名。", alias) : t("请选一个已授权磁盘里已知的文件名。"),
    instruction: t("先问我要找的文件名，再在{0}中搜索，返回实际匹配的路径。若索引仍在建立，请等候并重试。", folder),
    confirm: t("我已在 Muse 找到文件"),
  };
  return {
    aliases, alias, operation,
    prepare: t("你可以在 Muse 核对已授权的目录和权限。"),
    instruction: t("调用 GET /agent/v1/roots，告诉我各操作已授权的目录。确认授权即可，无需创建文件。"),
    confirm: t("我已在 Muse 核对授权"),
  };
}

export function deviceRenameBrief(language: Language, origin: string, deviceName: string, id: string) {
  const endpoint = `${origin}/agent/v1/device-name/confirm`;
  const body = JSON.stringify({ update_id: id });
  if (language === "en") return `Find my existing Custom Connector for ${origin}. Rename it to “Muse Local Files - ${deviceName}” and use “${deviceName}” as the device name in its instructions. Keep its existing endpoint, tools, and credentials. If you cannot identify or update that connector, stop and tell me.
After the change succeeds, use this connector's existing dedicated credential to send POST ${endpoint} with Content-Type: application/json and body ${body}. If the confirmation fails, report the HTTP status and error.`;
  return `Tìm Custom Connector hiện có của tôi cho ${origin}. Đổi tên nó thành “Muse Local Files - ${deviceName}” và dùng “${deviceName}” làm tên thiết bị trong hướng dẫn của connector. Giữ nguyên endpoint, công cụ và thông tin xác thực hiện có. Nếu không xác định hoặc không cập nhật được connector đó, hãy dừng lại và báo cho tôi.
Sau khi thay đổi thành công, dùng thông tin xác thực chuyên dụng hiện có của connector này để gửi POST ${endpoint} với Content-Type: application/json và body ${body}. Nếu xác nhận thất bại, hãy báo mã trạng thái HTTP và lỗi.`;
}

export function connectorBrief(language: Language, origin: string, trialInstruction: string, deviceName: string, execEnabled = false) {
  if (language === "en") {
    const introduction = deviceName
      ? `Set up a Custom Connector for the device “${deviceName}”, named “Muse Local Files - ${deviceName}”. Its HTTPS base URL is ${origin} and its API prefix is /agent/v1.
Confirm the device name with me before creating or renaming the connector. If a connector already uses this URL, update its display name. If the requested name exists for a different URL, ask me to choose a distinct name before proceeding.
This connector serves only “${deviceName}”. Ask me which device to use if I haven't specified one or the name is ambiguous. If I name this device, use only this connector. If it is unavailable, report that and don't switch to a different device. Use this connector for the setup test below.`
      : `Set up a Custom Connector named “Muse Local Files”. Its HTTPS base URL is ${origin} and its API prefix is /agent/v1.`;
    const execSection = execEnabled ? `
- POST /agent/v1/exec runs a command inside an authorized project subfolder (never a bare drive root). Prefer {"root":"alias","cwd":"relative project folder","mode":"direct","program":"git","args":["status"],"reason":"brief intent"}. For shell pipelines or scripts, set mode to "powershell" or "cmd" and pass "command" instead of program/args. Commands run inside a Windows write-restricted sandbox by default. Fast auto-allowed commands return HTTP 200 directly; long-running or approval-required jobs return HTTP 202 with job_id, status ("running" or "awaiting_approval"), and retry_after_ms. When status is "awaiting_approval" or "running", do NOT stop and wait for me to reply in chat—the approval dialog pops up automatically on Windows (120s timeout). Immediately keep polling GET /agent/v1/exec/<job_id>?wait_ms=20000 until status reaches a terminal state ("completed", "failed", "timed_out", "cancelled", "denied", or "expired"). The endpoint returns immediately once I approve/deny or the job finishes. If status becomes "expired" or "denied", report it clearly instead of retrying automatically. Cap polling at 8 consecutive calls for "awaiting_approval" and 18 consecutive calls for "running"; if still unfinished, report the job_id and current status and ask whether to cancel via POST /agent/v1/exec/<job_id>/cancel.` : "";
    return `${introduction}
Use a security card to collect the dedicated agent-token. Send Authorization: Bearer <token> on each request. Store it separately and use it only for requests to ${origin}/agent/v1/. Show only the results in the conversation.

The API returns JSON. Send Content-Type: application/json for POST requests and URL-encode GET query parameters. Use the authorized alias as root and the relative path within it as path.
- GET /agent/v1/roots returns roots.search, roots.read, and roots.write, each listing the aliases authorized for that operation.
- GET /agent/v1/locations/desktop returns root, path, and the absolute_path of the Windows Desktop. Use this to locate the Desktop if it is within the authorized scope.
- POST /agent/v1/search accepts {"name":"part of the file name","limit":30}. Optional fields: root, extensions, modified_since_ms, modified_before_ms, and cursor. If you know the drive letter, pass its root alias first. Results include hits, complete, scanning, backend, scopes, and optional next_cursor and retry_after_ms. Each hit has root, path, kind, size, and modified_ms. When scanning is true, show the current results and scopes still being indexed, wait for retry_after_ms, and try again. If indexing is unfinished or complete is false, say that coverage is incomplete. To paginate, pass next_cursor as cursor and keep the other query parameters the same.
- If search returns HTTP 409 with search_index_cleared, ask the user to open Settings → Data in MuseLink and select Rebuild index. Wait for the user before searching again.
- GET /agent/v1/list?root=<alias>&path=<relative-folder> lists a folder. Use an empty path to list the root.
- GET /agent/v1/read?root=<alias>&path=<relative-file> returns encoding ("text" or "base64") and content for files up to 10 MiB. For images or binary files, prefer adding &raw=1 to receive raw bytes directly (no Base64 overhead; metadata in Content-Type, ETag, and X-File-* headers). For files larger than 4 MiB—or after HTTP 413—read in chunks using &offset=<bytes>&limit=<bytes> (recommended: &raw=1&limit=4194304, or JSON chunking with &limit=2097152, max 4 MiB per JSON chunk). Pass &if_match=<etag> on subsequent chunks to guard against concurrent edits, and if a chunk drops mid-transfer, retry only that chunk.
- POST /agent/v1/write accepts {"root":"alias","path":"relative file","content":"file content","encoding":"text"}. Encoding may also be base64. Write files only at my explicit request.
- POST /agent/v1/mkdir accepts {"root":"alias","path":"relative folder"}. Create folders only at my explicit request.${execSection}

Verify the connector once setup is complete. ${trialInstruction} If a request fails, report the endpoint, HTTP status, and actual error.`;
  }

  const introduction = deviceName
    ? `Thiết lập một Custom Connector cho thiết bị “${deviceName}”, tên là “Muse Local Files - ${deviceName}”. URL gốc HTTPS của nó là ${origin} và tiền tố API là /agent/v1.
Hãy xác nhận tên thiết bị với tôi trước khi tạo hoặc đổi tên connector. Nếu đã có connector dùng URL này, hãy cập nhật tên hiển thị của nó. Nếu tên yêu cầu đã tồn tại cho một URL khác, hãy hỏi tôi chọn một tên khác trước khi tiếp tục.
Connector này chỉ phục vụ thiết bị “${deviceName}”. Hãy hỏi tôi nên dùng thiết bị nào nếu tôi chưa chỉ định hoặc tên không rõ ràng. Nếu tôi gọi tên thiết bị này, chỉ dùng connector này. Nếu nó không khả dụng, hãy báo lại và đừng chuyển sang thiết bị khác. Dùng connector này cho bước kiểm tra thiết lập bên dưới.`
    : `Thiết lập một Custom Connector tên là “Muse Local Files”. URL gốc HTTPS của nó là ${origin} và tiền tố API là /agent/v1.`;
  const execSection = execEnabled ? `
- POST /agent/v1/exec chạy một lệnh bên trong thư mục con của dự án đã được cấp quyền (không bao giờ chạy trực tiếp ở thư mục gốc của ổ đĩa). Ưu tiên dùng {"root":"alias","cwd":"relative project folder","mode":"direct","program":"git","args":["status"],"reason":"brief intent"}. Đối với pipeline shell hoặc script, đặt mode thành "powershell" hoặc "cmd" và truyền "command" thay cho program/args. Lệnh mặc định chạy trong sandbox Windows giới hạn ghi. Lệnh nhanh được tự động cho phép sẽ trả về HTTP 200 trực tiếp; tác vụ chạy lâu hoặc cần phê duyệt sẽ trả về HTTP 202 kèm job_id, status ("running" hoặc "awaiting_approval") và retry_after_ms. Khi status là "awaiting_approval" hoặc "running", KHÔNG dừng lại và chờ tôi trả lời trong chat — hộp thoại phê duyệt sẽ tự bật lên trên Windows (hết hạn sau 120 giây). Hãy tiếp tục thăm dò GET /agent/v1/exec/<job_id>?wait_ms=20000 ngay lập tức cho đến khi status đạt trạng thái kết thúc ("completed", "failed", "timed_out", "cancelled", "denied" hoặc "expired"). Endpoint sẽ trả về ngay khi tôi phê duyệt/từ chối hoặc tác vụ kết thúc. Nếu status trở thành "expired" hoặc "denied", hãy báo rõ thay vì tự động thử lại. Giới hạn thăm dò tối đa 8 lần liên tiếp cho "awaiting_approval" và 18 lần liên tiếp cho "running"; nếu vẫn chưa xong, hãy báo job_id và status hiện tại, rồi hỏi có nên hủy qua POST /agent/v1/exec/<job_id>/cancel không.` : "";
  return `${introduction}
Dùng thẻ bảo mật để thu thập agent-token chuyên dụng. Gửi Authorization: Bearer <token> trong mỗi yêu cầu. Lưu trữ riêng và chỉ dùng nó cho các yêu cầu tới ${origin}/agent/v1/. Chỉ hiển thị kết quả trong cuộc trò chuyện.

API trả về JSON. Gửi Content-Type: application/json cho các yêu cầu POST và mã hóa URL cho các tham số truy vấn GET. Dùng alias đã được cấp quyền làm root và đường dẫn tương đối bên trong nó làm path.
- GET /agent/v1/roots trả về roots.search, roots.read và roots.write, mỗi mục liệt kê các alias được cấp quyền cho thao tác đó.
- GET /agent/v1/locations/desktop trả về root, path và absolute_path của Windows Desktop. Dùng API này để xác định vị trí Desktop nếu nó nằm trong phạm vi đã cấp quyền.
- POST /agent/v1/search nhận {"name":"part of the file name","limit":30}. Các trường tùy chọn: root, extensions, modified_since_ms, modified_before_ms và cursor. Nếu biết ký tự ổ đĩa, hãy truyền root alias của nó trước. Kết quả gồm hits, complete, scanning, backend, scopes và next_cursor, retry_after_ms (tùy chọn). Mỗi hit có root, path, kind, size và modified_ms. Khi scanning là true, hãy hiển thị kết quả hiện tại và các scope vẫn đang được lập chỉ mục, chờ retry_after_ms rồi thử lại. Nếu quá trình lập chỉ mục chưa xong hoặc complete là false, hãy nói rằng phạm vi bao phủ chưa đầy đủ. Để phân trang, truyền next_cursor làm cursor và giữ nguyên các tham số truy vấn khác.
- Nếu search trả về HTTP 409 kèm search_index_cleared, hãy yêu cầu người dùng mở Settings → Data trong MuseLink và chọn Rebuild index. Chờ người dùng trước khi tìm kiếm lại.
- GET /agent/v1/list?root=<alias>&path=<relative-folder> liệt kê một thư mục. Dùng path rỗng để liệt kê thư mục gốc.
- GET /agent/v1/read?root=<alias>&path=<relative-file> trả về encoding ("text" hoặc "base64") và content cho các tệp tối đa 10 MiB. Đối với ảnh hoặc tệp nhị phân, ưu tiên thêm &raw=1 để nhận trực tiếp các byte thô (không tốn thêm dung lượng Base64; siêu dữ liệu nằm trong các header Content-Type, ETag và X-File-*). Đối với tệp lớn hơn 4 MiB — hoặc sau HTTP 413 — hãy đọc theo từng phần bằng &offset=<bytes>&limit=<bytes> (khuyến nghị: &raw=1&limit=4194304, hoặc chia phần JSON với &limit=2097152, tối đa 4 MiB mỗi phần JSON). Truyền &if_match=<etag> cho các phần tiếp theo để đề phòng có chỉnh sửa đồng thời, và nếu một phần bị rớt giữa chừng khi truyền, chỉ thử lại phần đó.
- POST /agent/v1/write nhận {"root":"alias","path":"relative file","content":"file content","encoding":"text"}. Encoding cũng có thể là base64. Chỉ ghi tệp khi tôi yêu cầu rõ ràng.
- POST /agent/v1/mkdir nhận {"root":"alias","path":"relative folder"}. Chỉ tạo thư mục khi tôi yêu cầu rõ ràng.${execSection}

Hãy xác minh connector sau khi thiết lập xong. ${trialInstruction} Nếu một yêu cầu thất bại, hãy báo endpoint, mã trạng thái HTTP và lỗi thực tế.`;
}
