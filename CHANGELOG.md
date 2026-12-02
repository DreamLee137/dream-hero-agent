# Changelog quy trình

## 2026-12-02
- dong_bo: thư mục công ty đã chuyển sang /Volumes/MacDev/Projects nên đồng bộ files/ của dự án công ty bị bỏ qua im lặng từ ~06/11. `cau_hinh.mac_dir` giờ thử ~/Projects rồi /Volumes/MacDev/Projects; dong_bo ghi log khi không thấy thư mục dự án. Thêm `FILE_RIENG`: đồng bộ 2 chiều từng file tới vị trí riêng trên OneDrive (Sổ quản trị Nội trợ ở gốc [0] TOWNSOFT'S FILES), bản bị đè lưu `_ban-truoc/`.

## 2026-11-06
- 12/11: Bảng việc web: sửa tick tự mất (Netlify Blobs đọc strong, mỗi tick 1 khoá riêng thay vì 1 danh sách chung); thêm thanh "✓ Đã tick" — việc đã tick rời khỏi danh sách, hiện trạng thái chờ ghi / đã ghi vào sổ, đã ghi thì tự ẩn sau 1 giờ.
- Nhắc lịch qua Discord 15 phút trước (nhac_lich.py + launchd); báo cáo sáng tự nạp lịch Outlook trong ngày.
- Discord can-hero: chỉ báo khi Bảng việc thay đổi (mới / đổi trạng thái), chỉ liệt kê phần đổi; giờ yên lặng 20:00–7:00 gom vào báo cáo sáng.
- Thêm trạng thái 🦹 Cần Anti-hero (việc cần sếp cho ý kiến / báo cáo / họp) + tab riêng trên trang Bảng việc.
- Bỏ 9 agent đặt tên (chỉ còn Sidekick; việc dự án làm trong Project). Dọn Discord còn 3 kênh: bao-cao, can-hero, khan-cap. Thêm `docs/INTEGRATION-CHINCHU.md` ở BE NhàLo (nhánh riêng). Claude Code: `.claude/settings.json` ở nhalo/chinchu tự thêm thư mục bên kia (chỉ đọc).
- "Một nhà = Mac mini": mỗi dự án 1 thư mục (CLAUDE.md, STATUS.md, files/inbox, files/output, repo); chỉ files/ đồng bộ OneDrive `0. Dự án Agent/` 2 chiều mỗi giờ, không xoá. Bỏ sổ chung TRANG-THAI.md trên OneDrive. Bảng việc 🔴/👀 + BANG-VIEC.md + báo Discord can-hero. Agent tên khác thành vai tuỳ chọn; bỏ quán cafe Tiệm Heroes. Công cụ `tools/mot-nha/`, runbook `runbooks/MOT-NHA.md`.
- 06/11: Dọn: bỏ `tiem/` (văn phòng pixel), `tools/tiem-status.sh`, `TIEM-HEROES.md` → `DISCORD.md`; `BACKLOG.md` + `inbox/README.md` chuyển vào `company/team` (STATUS.md, files/inbox). Sao lưu STATUS.md/CLAUDE.md lên OneDrive `_so-mac/`. Thêm trang Bảng việc Netlify (`web/bang-viec/`): xem + tick xong, Mac ghi ngược vào STATUS.md mỗi giờ.

## 2026-11-01
- Khởi tạo đội v1: Sidekick, Hoa tiêu, Kiến trúc sư, Thợ may, Thợ xây, Thợ săn, Gác cổng, Hát rong.
- Luật trong từng SKILL.md rút từ retro dự án NhàLo (08–10/2026).
- Thêm PLAYBOOK.md (quy trình dự án 0→9) và SECRETS.md (quy tắc chìa khoá).
- Thêm TOOLS.md; Sidekick báo cáo qua OneDrive + Outlook; Gác cổng deploy qua GitHub Actions có duyệt.
- Báo cáo 8:00 + 17:30; ngân sách thử nghiệm Hát rong vòng 1 = 0đ; Facebook dùng Business Portfolio.
- RULE công cụ Thợ xây: bộ cố định + bộ theo loại sản phẩm (Mobile, Backend, Web app, Landing, Zalo Mini App).
- Thêm nhóm chat Discord "Tiệm Heroes" (webhook, tools/discord-say.sh) + concept văn phòng pixel quán cà phê sân vườn.
- Đổi tên Quán Hero → Tiệm Heroes; tiệm có nhạc; báo cáo cuối ngày gửi cả Discord #📋-bao-cao; hướng dẫn tạo webhook.
- Hai khu vực Công ty/Cá nhân + PERSONAL.md (demo miễn phí, sẵn sàng chuyển server); rà lô 11 bài Facebook vào inbox.
- Luật API: mặc định không dùng API, đề xuất theo mẫu; rà ảnh Top 10 plugin.
- Ghi repo BE + Mini App của NhàLo; cấm agent lệnh quản trị GitHub; Sidekick chuẩn bị gặp sếp; đường dẫn OneDrive báo cáo.
- Thêm agent Nội trợ; dự án Lina ưu tiên số 1; Sidekick làm thư ký nhắc việc (lịch Outlook); cách nói chuyện trực tiếp với 1 agent.
- Lina: repo chỉ đọc.
- Lina: Project Lina là nguồn chính, Sidekick đọc file status hằng ngày trên OneDrive.
- Quy tắc nơi lưu; Lina: hoãn quy trình nhắc tự động (trao đổi đã chuyển sang Balheh).
- Thêm Balheh (công ty, Hero không code, agent chỉ đọc repo) và Nhà Líu Lo (cá nhân).
- 02/11: chuyển repo về Mac mini (Projects/), danh bạ đủ 13 repo + quyền từng dự án.
- 02/11: tạo ~/.secrets, chỉnh quyền khoá, thư mục cá nhân OneDrive Heroes.
- 02/11: Discord Tiệm Heroes chạy thật (bot + 12 kênh + webhook); Sổ cấp quyền truy cập do Nội trợ giữ.
- Luật docs: repo đã có docs thì dùng mục lục docs/README.md, không tạo docs/product/.
- Nháp cấu hình quyền Claude Code + runbook dream-agent-deploy.
- 02/11: cài luật quyền Claude Code toàn máy; gh đăng nhập.
- 02/11: dream-agent-deploy tren server Balheh + agent-ops.
- 02/11: Server Balheh: agent dung khoa dreambalheh, moi lan SSH Hero duyet, chi chay agent-ops.
- 02/11: thu hoi dream-agent-deploy (xoa user server + khoa tren Mac).
- 02/11: BACKLOG.md; Noi tro them cham cong/luong/lich thanh toan (cho ban giao).
- 2026-11-02: Tiệm Heroes bản Artifact trên claude.ai (tranh nền Gemini, trạng thái realtime qua db, chat trong trang, hàng chờ giao việc) — xem tiem/ARTIFACT.md
- 2026-11-02: Thêm agent Phiên dịch (team/phien-dich). Tiệm Heroes: tab Giao việc lên đầu, chọn nhiều dự án khi giao việc; Sổ giao việc.xlsx trên OneDrive; báo cáo sáng chỉ nhắn Discord, không email.
- 2026-11-03 · TM-0311-6MB · Yêu cầu: vẽ lại nhân vật Tiệm Heroes theo phong cách tranh nền · Đã đổi: tiem/tiem-heroes.html — bảng màu dịu, nét mực nâu ấm, đổ bóng mềm theo hướng nắng, điểm sáng tóc, filter nét vẽ tay + loang màu nước, bóng đổ dưới chân mờ · Nhánh tm-0311-6mb-nhan-vat-tranh-nen (chưa xuất bản trang, chờ Hero duyệt).
- 2026-11-03 · TM-0311-6MB (bổ sung) · Đồng bộ repo với bản trang đang chạy: trạng thái "cho-mac" (🖥 Chờ Quầy Mac) + nút "Gọi Quầy Mac" trong tab Giao việc · Nhánh tm-0311-6mb-dong-bo-quay-mac (PR, chờ Hero merge). Trang đã xuất bản bản 13 (03/11) gồm cả nhân vật mới.
