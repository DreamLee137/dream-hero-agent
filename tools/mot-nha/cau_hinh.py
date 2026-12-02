# Cấu hình "Một nhà = Mac mini" — danh sách dự án và nơi sao lưu trên OneDrive.
# Sửa ở đây khi thêm/bớt dự án. Không chứa bí mật.
import os

HOME = os.path.expanduser("~")
PROJECTS = os.path.join(HOME, "Projects")
OD = os.path.join(HOME, "Library/CloudStorage/OneDrive-TOWNSOFTVINA")

# Bản cũ (chỉ dùng khi chuyển nhà 06/11/2026)
OD_CU_CTY = os.path.join(OD, "[0] TOWNSOFT'S FILES/0. Project/0. Báo cáo Agent")
OD_CU_CANHAN = os.path.join(OD, "[1] PERSONAL/Heroes")

# Nơi sao lưu files/ mới (Mac -> OneDrive, để chia sẻ)
OD_MOI_CTY = os.path.join(OD, "[0] TOWNSOFT'S FILES/0. Project/0. Dự án Agent")
OD_MOI_CANHAN = os.path.join(OD, "[1] PERSONAL/Heroes - Dự án")

# key: (khu, thư mục Mac, tên hiển thị = tên thư mục OneDrive, nguồn cũ trên OneDrive)
DU_AN = {
    "lina":              ("company",  "company/lina",               "Lina",              [("Lina", "auto")]),
    "nhalo":             ("company",  "company/nhalo",              "NhàLo",             [("NhàLo", "auto")]),
    "balheh":            ("company",  "company/balheh",             "Balheh",            [("Balheh", "auto")]),
    "chinchu":           ("company",  "company/chinchu",            "ChinChu",           [("ChinChu", "auto")]),
    "homepages":         ("company",  "company/homepages",          "Homepages",         [("Homepages", "auto")]),
    "noi-tro":           ("company",  "company/noi-tro",            "Nội trợ",           [("Nội trợ", "auto")]),
    "phien-dich":        ("company",  "company/phien-dich",         "Phiên dịch",        [("Phiên dịch", "auto")]),
    "team":              ("company",  "company/team",               "team",              [("team", "auto"),
                                                                                           ("Báo cáo ngày", "output/bao-cao-ngay"),
                                                                                           ("Sổ giao việc.xlsx", "inbox/"),
                                                                                           ("Tệp giao việc", "inbox/")]),
    "nha-liu-lo":        ("personal", "personal/nha-liu-lo",        "Nhà Líu Lo",        [("Nhà Líu Lo", "auto")]),
    "cong-ty-huong-noi": ("personal", "personal/cong-ty-huong-noi", "Công ty Hướng Nội", [("Công ty Hướng Nội", "auto")]),
    "cat-stack":         ("personal", "personal/cat-stack",         "Cat Stack",         []),
    "puzzle-box":        ("personal", "personal/puzzle-box",        "Puzzle Box",        []),
    "everything-competition": ("personal", "personal/everything-competition", "Everything Competition", []),
    "tiny-lantern":      ("personal", "personal/tiny-lantern",      "Tiny Lantern Survivors", []),
    "corner-shop":       ("personal", "personal/corner-shop",       "Grandmas Corner Shop", []),
    "torchdelve":        ("personal", "personal/torchdelve",        "Torchdelve",        []),
    "game-365":          ("personal", "personal/game-365",          "Game 365",          []),
}

# Mục con có tên khớp -> inbox (tài liệu Hero đưa); còn lại -> output (Claude tạo ra)
INBOX_TEN = {"Giao việc", "Claude input", "Tệp giao việc", "Sổ giao việc.xlsx",
             "[Lina] CEO Claude 분석", "_video-tham-khao"}

# Không đưa lên OneDrive (tạo lại được, làm nghẽn OneDrive)
LOAI_TRU = ["node_modules", ".git", ".dart_tool", "build", ".gradle", "Pods",
            ".DS_Store", ".next", "dist", "__pycache__", "*.tmp", "~$*"]


# Từ cuối 11/2026 thư mục công ty nằm trên ổ MacDev (/Volumes/MacDev/Projects/...).
# mac_dir thử lần lượt các gốc, gốc nào có thư mục dự án thì dùng gốc đó.
GOC_MAC = [PROJECTS, "/Volumes/MacDev/Projects"]


def mac_dir(key):
    rel = DU_AN[key][1]
    for g in GOC_MAC:
        p = os.path.join(g, rel)
        if os.path.isdir(p):
            return p
    return os.path.join(PROJECTS, rel)


# File đồng bộ riêng (2 chiều, file mới hơn thắng, bản bị đè lưu vào <thư mục Mac>/_ban-truoc/):
# (dự án, đường dẫn tương đối trong thư mục dự án trên Mac, đường dẫn tương đối từ gốc OneDrive)
FILE_RIENG = [
    ("noi-tro", "so-quan-tri/Sổ quản trị Nội trợ.xlsx", "[0] TOWNSOFT'S FILES/Sổ quản trị Nội trợ.xlsx"),
]


def od_moi(key):
    khu, _, ten, _ = DU_AN[key]
    return os.path.join(OD_MOI_CTY if khu == "company" else OD_MOI_CANHAN, ten)


def od_cu(key, src):
    khu = DU_AN[key][0]
    return os.path.join(OD_CU_CTY if khu == "company" else OD_CU_CANHAN, src)
