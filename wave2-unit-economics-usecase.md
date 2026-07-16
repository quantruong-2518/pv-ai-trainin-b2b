# Wave 2 — Kinh tế đơn vị (WS6) & Chấm điểm Use Case AI tự hành (WS7b)

> Kết quả tạo tự động bởi pipeline multi-agent, chạy ngày 16/07/2026, ngay sau Wave 1 + Orchestrator
> review (xem `wave1-desk-research-findings.md`). Đây là kết quả **desk research/mô hình hoá thô,
> CHƯA qua xác nhận bằng primary research** — đặc biệt WS6/WS7b hoàn toàn THIẾU dữ liệu cầu vì WS3
> lỗi và WS1/WS1B chưa chạy. Không dùng các con số dưới đây để chốt giá cuối cùng.

---

## WS6 — Kinh tế đơn vị & mô hình kinh doanh

> **CALLOUT — INPUT BẮT BUỘC CHO WS7b:**
>
> **`budget_ceiling_van_hanh_thang` = 4,8 triệu VND/tháng/khách** (kịch bản cơ sở, giá thuê bao giả
> định 12 triệu VND/tháng, COGS tối đa 40% để đạt gross margin ≥60%).
> Dải theo 3 kịch bản giá thuê bao (6-20 triệu VND/tháng): **2,4 triệu (thận trọng) — 4,8 triệu (cơ
> sở) — 8,0 triệu (lạc quan)** VND/tháng/khách.
>
> **LƯU Ý QUAN TRỌNG:** chi phí vận hành thực tế ước tính (~3,7-10,5 triệu, điểm giữa ~7 triệu
> VND/tháng/khách) **VƯỢT** ngưỡng này ở kịch bản thận trọng và cơ sở — mục tiêu GM≥60% khó đạt trừ
> khi nâng giá thuê bao hoặc tối ưu chi phí đáng kể. Độ tin cậy của con số này: **Thấp**.

### Key findings

- **[Thấp]** Dòng Đào tạo (cohort 20 pax, chương trình chuẩn 16-24h/3 buổi) là dòng có gross margin
  cao nhất trong 3 dòng, ước tính ~80-82% ở cả 3 kịch bản, vì COGS trực tiếp thấp (chủ yếu phí giảng
  viên + tài liệu). Giá bán kịch bản cơ sở 3,5 triệu VND/pax neo theo giá khóa cá nhân
  hocvienai.com (2,99-5,99tr, đã giảm 25-33%) — LƯU Ý: đây là giá KHÓA CÁ NHÂN B2C, không phải giá
  cohort DOANH NGHIỆP thật (WS2 xác nhận 0/10 đối thủ công khai giá gói đào tạo DOANH NGHIỆP tại
  VN); phí giảng viên (1,0-2,2 triệu VND/buổi) là proxy suy luận, chưa có báo giá thị trường thật.
  (Nguồn: [hocvienai.com](https://hocvienai.com/))
- **[Thấp]** Dòng Xây dựng (dự án giá cố định, 1 use-case AI agent) đạt gross margin khả thi
  ~55-66% CHỈ KHI đội build là nhân sự in-house lương tháng (lương AI Engineer Fresher/Junior
  15-20tr VND/tháng). Nếu outsource theo giờ công freelance thị trường, chi phí 1 dự án ~100 giờ
  công lên tới ~117 triệu VND (100h × 45 USD/giờ mid-tier × 26.000 VND/USD) — vượt xa giá bán kịch
  bản cơ sở 50 triệu VND/dự án, dẫn tới lỗ trực tiếp nếu build ngoài. Không có giá dự án DOANH
  NGHIỆP VN nào đáng tin cậy để neo giá bán (autoflowvn.net 5-20M VND/dự án, độ tin cậy THẤP theo
  chính WS4).
- **[Thấp]** Dòng Vận hành AI tự hành (dòng chiến lược dài hạn của "service ladder") — không có giá
  đối thủ VN nào công khai (0/10 theo WS2). Mô hình đặt giá thuê bao giả định 6-20 triệu VND/tháng/
  khách, thấp hơn nhiều bậc độ lớn so với benchmark quốc tế (WS7a: Mỹ 1.000-3.500 USD/tháng ≈ 26-91
  triệu VND; Singapore 6.000-25.000 SGD/tháng; Malaysia từ 5.000 MYR/tháng ≈ 28-29 triệu VND) vì các
  thị trường đó không phản ánh sức mua SME/tier-2 supplier Việt Nam. Hoàn toàn thiếu dữ liệu cầu
  (WS3 = null) để xác nhận mức giá VN thực sự chấp nhận được.
- **[Thấp]** PHÁT HIỆN QUAN TRỌNG NHẤT: chi phí vận hành thực tế ước tính/tháng/khách (nền tảng
  1,7-6tr + token LLM minh hoạ 0,5-2tr + nhân sự giám sát phân bổ 1,5-2,5tr = dải 3,7-10,5tr, điểm
  giữa ~7tr VND) VƯỢT ngưỡng budget_ceiling ở cả kịch bản thận trọng (2,4tr) và cơ sở (4,8tr). Chỉ
  kịch bản giá lạc quan (20tr/tháng, ngưỡng 8,0tr) mới có khả năng đạt gần mục tiêu GM≥60%, và vẫn
  cần tối ưu chi phí thêm. Nhân sự dùng lương AI-ops 20-25tr/tháng (WS4) phân bổ giả định 10-15
  khách/người (CHƯA kiểm chứng khả thi thực tế); token LLM là số MINH HOẠ (không có dữ liệu khối
  lượng sử dụng thật của khách VN).
- **[Trung bình]** Chi phí tuân thủ (compliance) CHƯA đưa được vào COGS dòng Xây dựng/Vận hành vì
  WS5 chưa định lượng số VND/năm cụ thể — đây là rủi ro khiến các gross margin đã tính ở trên bị
  THỔI PHỒNG (thực tế sẽ thấp hơn), đặc biệt với dòng Vận hành xử lý dữ liệu cá nhân thật qua LLM
  API nước ngoài.
- **[Thấp]** Hòa vốn (breakeven) riêng dòng Vận hành, dùng giả định chi phí cố định nội bộ (KHÔNG có
  nguồn Wave 1 — hoàn toàn giả định modeling: 40tr/70tr/100tr VND/tháng cho 3 kịch bản): cần 9-20
  khách thuê bao ổn định tuỳ kịch bản (thận trọng 20 khách, cơ sở 14 khách, lạc quan 9 khách) để hoà
  vốn chi phí cố định, CHƯA cộng dồn lợi nhuận gộp từ 2 dòng Đào tạo/Xây dựng.
- **[Thấp]** Payback period 1 khách cho dòng Đào tạo và Xây dựng gần như tức thời trong CÙNG chu kỳ
  giao hàng (2-6 tuần) nếu chỉ tính COGS trực tiếp. Tuy nhiên con số này KHÔNG gồm CAC (chi phí thu
  hút khách qua sales/demo/POC) — hoàn toàn chưa có dữ liệu — nên payback thật có thể dài hơn đáng
  kể, đặc biệt dòng Xây dựng B2B thường có chu kỳ bán hàng nhiều tháng theo kinh nghiệm ngành (chưa
  xác thực bằng số liệu VN).
- **[Cao]** Tỷ giá quy đổi USD/VND dùng trong toàn bộ mô hình: ~26.000 VND/USD (Vietcombank mua
  26.073-26.102 / bán 26.462-26.463, đầu-giữa tháng 7/2026, tỷ giá trung tâm NHNN 25.220 VND/USD
  ngày 13/7/2026). (Nguồn: [thanhnien.vn](https://thanhnien.vn/gia-usd-hom-nay-772026-do-la-my-di-ngang-185260707080643477.htm))
- **[Thấp]** Giá thuê giảng viên freelance PHỔ THÔNG (không chuyên AI) tại VN: 200.000-1.000.000
  VND/buổi — dùng làm proxy CẬN DƯỚI cho phí giảng viên AI chuyên biệt, nhưng KHÔNG xác nhận áp dụng
  được cho giảng viên AI doanh nghiệp chuyên sâu. (Nguồn: [kienthuc.vlance.vn](https://kienthuc.vlance.vn/muc-phi-thue-freelancer-viet-nam-9791))
- **[Thấp]** Không tìm được benchmark % gross margin cụ thể cho ngành đào tạo/tư vấn doanh nghiệp
  tại Việt Nam qua tìm kiếm công khai — chỉ có nhận định định tính ngành dịch vụ/tư vấn có GM cao
  hơn sản xuất/bán lẻ, không có số % cụ thể để đối chiếu chéo với ước tính 80% GM dòng Đào tạo.
  (Nguồn: [fmit.vn](https://fmit.vn/tu-dien-quan-ly/gross-margin))

### Số liệu

| Metric | Giá trị | Đơn vị | Nguồn |
|---|---|---|---|
| **budget_ceiling_van_hanh_thang** | **4,8** | **triệu VND/tháng/khách** | WS6 tính toán: giá thuê bao cơ sở 12tr VND/tháng × 40% (COGS tối đa để GM≥60%) |
| budget_ceiling_van_hanh_thang_than_trong | 2,4 | triệu VND/tháng/khách | WS6 tính toán từ giá thuê bao thận trọng giả định 6tr VND/tháng |
| budget_ceiling_van_hanh_thang_lac_quan | 8,0 | triệu VND/tháng/khách | WS6 tính toán từ giá thuê bao lạc quan giả định 20tr VND/tháng |
| cogs_van_hanh_thang_uoc_tinh_thuc_te | 3,7-10,5 (điểm giữa minh hoạ ~7) | triệu VND/tháng/khách | WS6 tổng hợp: nền tảng 1,7-6tr (WS4/WS7a) + token LLM minh hoạ 0,5-2tr (giả định) + nhân sự vận hành phân bổ 1,5-2,5tr (lương AI-ops 20-25tr/tháng ÷ 10-15 khách/người, giả định) |
| gia_ban_dao_tao_pax_co_so | 3,5 | triệu VND/pax | WS6 neo theo giá khóa cá nhân hocvienai.com (2,99-5,99tr, WS2) |
| gross_margin_dao_tao_uoc_tinh | 80-82 | % | WS6 tính toán: cohort 20 pax, 3 kịch bản giá 2,5-5,5tr/pax, COGS 9-21,2tr/cohort |
| gia_ban_xay_dung_du_an_co_so | 50 | triệu VND/dự án | WS6 giả định (không có giá đối thủ DN VN đáng tin cậy; autoflowvn.net 5-20tr độ tin cậy thấp) |
| gross_margin_xay_dung_uoc_tinh | 55-66 | % | WS6 tính toán, dùng lương AI Engineer in-house 15-20tr/tháng |
| chi_phi_freelance_outsourced_du_an_100h | ~117 | triệu VND | WS6 tính toán: 100 giờ × 45 USD/giờ mid-tier × 26.000 VND/USD |
| gia_thue_bao_van_hanh_co_so | 12 | triệu VND/tháng/khách | WS6 giả định (0/10 đối thủ VN công khai giá theo WS2; định vị dưới benchmark quốc tế WS7a) |
| gross_margin_van_hanh_thuc_te_co_so | ~42 | % | WS6 tính toán: giá 12tr − COGS thực tế điểm giữa 7tr; THẤP HƠN mục tiêu 60% GM |
| so_khach_hoa_von_van_hanh_co_so | 14 | khách thuê bao | WS6 tính toán: chi phí cố định giả định nội bộ 70tr VND/tháng ÷ contribution margin 5tr/khách (giả định) |
| so_khach_hoa_von_van_hanh_than_trong | 20 | khách thuê bao | WS6 tính toán, giả định nội bộ F=40tr VND/tháng |
| so_khach_hoa_von_van_hanh_lac_quan | 9 | khách thuê bao | WS6 tính toán, giả định nội bộ F=100tr VND/tháng |
| ty_gia_usd_vnd_dung_trong_mo_hinh | 26.000 | VND/USD | Vietcombank, đầu-giữa tháng 7/2026 |
| gia_thue_giang_vien_freelance_pho_thong_theo_buoi | 0,2-1,0 | triệu VND/buổi | kienthuc.vlance.vn, careerviet.vn — giảng dạy phổ thông, KHÔNG xác nhận cho giảng viên AI chuyên biệt |

### Mâu thuẫn nội bộ

- Neo giá dự án Xây dựng theo autoflowvn.net (5-20 triệu VND/dự án, độ tin cậy THẤP theo chính WS4)
  thấp hơn nhiều so với chi phí nhân sự khả thi để build (COGS in-house base case ~20tr VND, hoặc
  ~117tr VND nếu thuê freelance theo giờ công thị trường) — nếu tin theo neo giá thấp này, mô hình
  sẽ lỗ hoặc margin âm; chưa rõ neo autoflowvn có cùng phạm vi dịch vụ hay không tương thích.
- Giá thuê bao Vận hành theo benchmark quốc tế (WS7a: Mỹ 1.000-3.500 USD/tháng ≈ 26-91tr VND;
  Singapore/Malaysia còn cao hơn) chênh lệch hàng chục lần so với giá giả định phù hợp sức mua VN
  (6-20tr VND/tháng) — chưa có dữ liệu cầu (WS3 null) để xác nhận mức giá nào khách VN thực sự chấp
  nhận trả.
- Ngưỡng ngân sách vận hành cho GM≥60% (2,4-8,0 triệu VND/tháng/khách tuỳ kịch bản) thấp hơn chi phí
  vận hành thực tế ước tính (3,7-10,5 triệu VND/tháng, điểm giữa ~7 triệu) ở kịch bản giá thận trọng
  và cơ sở — mâu thuẫn nội tại giữa mục tiêu margin 60% và cấu trúc chi phí thực (đặc biệt chi phí
  nhân sự giám sát bắt buộc cho dịch vụ "vận hành tự hành" có con người trong vòng lặp); chỉ kịch
  bản giá lạc quan mới có khả năng dung hoà, và vẫn cần tối ưu thêm.
- PRICING_SIGNALS ghi nhận WS4 có mâu thuẫn nội bộ chưa giải thích về giá M365 Copilot Business (18
  USD → 21 USD/user/tháng) — WS6 không dùng Copilot làm nền chi phí chính (dùng ChatGPT
  Business/Claude Team theo hướng WS7a) nên tác động thấp lên mô hình hiện tại, nhưng cần WS4 làm rõ
  nếu Copilot được đưa vào stack sau này.

### Gaps

- Dữ liệu cầu/phân khúc/mức sẵn lòng chi trả thực tế của SME + tier-2/3 supplier FDI (WS3 = null) —
  GAP LỚN NHẤT: toàn bộ mô hình giá 3 dòng doanh thu trong WS6 chỉ dựa vào phía cung (giá đối thủ +
  chi phí), CHƯA kiểm chứng phía cầu; cần WS1 (phỏng vấn thật) xác nhận trước khi chốt bất kỳ mức
  giá nào.
- Giá gói đào tạo/triển khai DOANH NGHIỆP của đối thủ tại VN: 0/10 đối thủ công khai — giá bán dòng
  Đào tạo (cohort) và đặc biệt dòng Xây dựng/Vận hành trong mô hình này là NGOẠI SUY từ giá khóa cá
  nhân B2C, chưa có neo giá cạnh tranh B2B trực tiếp.
- Báo giá thật cho giảng viên AI doanh nghiệp chuyên biệt theo buổi — không có nguồn thị trường xác
  thực; cần liên hệ trực tiếp 3-5 trung tâm/giảng viên.
- Chi phí tuân thủ/năm cụ thể (VND) — WS5 chưa định lượng được, cần tư vấn luật sư công nghệ thật
  (~5-10tr VND) để đưa vào COGS dòng Xây dựng/Vận hành.
- Khối lượng sử dụng token LLM thực tế/tháng của 1 khách SME điển hình — hoàn toàn chưa có dữ liệu;
  số trong mô hình (0,5-2 triệu VND/tháng) là MINH HOẠ/giả định, cần đo qua ít nhất 1 pilot khách
  thật.
- Chi phí vận hành cố định của công ty (nhân sự sales/CS, văn phòng, marketing, ~40-100tr VND/tháng
  dùng trong tính hoà vốn) — không phải output của workstream nào trong Wave 1, là giả định nội bộ
  WS6.
- CAC (chi phí thu hút 1 khách) cho cả 3 dòng doanh thu — không có dữ liệu.
- Chu kỳ bán hàng B2B thực tế (từ tiếp cận đến ký hợp đồng) cho SME/tier-2 supplier VN — chưa có số
  liệu, ảnh hưởng trực tiếp payback period thật.
- Tỷ lệ khách/nhân sự vận hành khả thi thực tế (bao nhiêu khách 1 kỹ sư AI-ops có thể quán xuyến mà
  vẫn đảm bảo SLA + báo cáo sự cố 72h theo NĐ 142/2026) — giả định 10-15 khách/người chưa qua kiểm
  chứng thực tế.
- Tỷ lệ churn/retention của khách thuê bao dòng Vận hành theo thời gian — ảnh hưởng trực tiếp LTV,
  hoàn toàn chưa có dữ liệu.
- Giờ công thực tế cần cho 1 dự án Xây dựng điển hình (design + build + test + handover) tại VN —
  mô hình dùng ước lượng suy luận (0,4-1,5 kỹ sư-tháng), chưa có dữ liệu dự án thật để hiệu chỉnh.

### Khuyến nghị

Mô hình sơ bộ (desk-research, đa số confidence low-medium) cho thấy: (1) Dòng Đào tạo khả thi nhất
để khởi động dòng tiền sớm — GM ~80%, hoàn vốn gần như trong cùng chu kỳ bán hàng — nhưng giá bán
chỉ neo được vào giá khóa CÁ NHÂN của đối thủ (không có giá cohort DN thật). (2) Dòng Xây dựng khả
thi về lý thuyết (GM ~55-66%) NHƯNG rất nhạy với cấu trúc nhân sự: PHẢI dùng đội build in-house
lương tháng và định giá dự án tối thiểu ~40-50 triệu VND — nếu outsource theo giờ công thị trường
hoặc định giá theo neo thấp thì dễ lỗ. (3) Dòng Vận hành AI tự hành — mục tiêu chiến lược dài hạn
của mô hình "service ladder" — là dòng RỦI RO NHẤT về kinh tế đơn vị: budget_ceiling_van_hanh_thang
tính được là 4,8 triệu VND/tháng/khách (kịch bản cơ sở) để đạt GM≥60%, nhưng chi phí vận hành thực
tế ước tính (~3,7-10,5tr, giữa ~7tr) VƯỢT ngưỡng này ở cả kịch bản thận trọng và cơ sở — nghĩa là
mục tiêu GM 60% khó đạt được trừ khi (a) nâng giá thuê bao lên vùng 15-20 triệu VND/tháng, (b) tối
ưu tỷ lệ khách/nhân sự vận hành lên >15 khách/người, hoặc (c) giảm đáng kể chi phí token/hạ tầng.
Toàn bộ mô hình HOÀN TOÀN THIẾU dữ liệu cầu (WS3 null) nên các con số giá bán và ngưỡng ngân sách
CHỈ nên dùng làm điểm khởi đầu cho thử nghiệm định giá thật, KHÔNG chốt giá cuối cùng dựa trên báo
cáo desk-research này. Ưu tiên tiếp theo: (1) WS1 phỏng vấn xác nhận mức sẵn lòng chi trả cho cả 3
dòng dịch vụ; (2) thu thập báo giá thật từ 3-5 giảng viên AI chuyên biệt và 3-5 nhà cung cấp
automation VN để thay proxy lương/freelance; (3) đo khối lượng token LLM thực tế qua ít nhất 1 pilot
khách; (4) chốt chi phí tuân thủ/năm với luật sư công nghệ (gap của WS5) trước khi định giá cuối
dòng Vận hành. WS7b nên dùng budget_ceiling_van_hanh_thang = 4,8 triệu VND/tháng/khách (dải
2,4-8,0tr) làm ràng buộc chi phí khi chấm điểm use-case, đồng thời lưu ý ràng buộc này có khả năng
KHÔNG khả thi ở mức chi phí vận hành thực tế đã ước tính.

### Gate signal

- **Chỉ số:** budget_ceiling_van_hanh_thang
- **Giá trị ước tính:** 4,8 triệu VND/tháng/khách (kịch bản cơ sở, giá thuê bao giả định 12tr/
  tháng); dải theo 3 kịch bản giá thuê bao 6-20tr/tháng: 2,4-8,0 triệu VND/tháng/khách. LƯU Ý QUAN
  TRỌNG: chi phí vận hành thực tế ước tính (~3,7-10,5tr, điểm giữa ~7tr VND/tháng/khách) VƯỢT ngưỡng
  này ở kịch bản thận trọng và cơ sở — mục tiêu GM≥60% khó đạt trừ khi nâng giá hoặc tối ưu chi phí
  đáng kể.
- **Độ tin cậy:** Thấp

---

## WS7b — Chấm điểm use case AI tự hành

> **GIẢ ĐỊNH & PHƯƠNG PHÁP:** Đề bài gốc cho công thức "[giá trị tiết kiệm/tháng × độ khó triển khai
> (thấp/vừa/cao) × chi phí vận hành/tháng]" — về mặt số học, nhân trực tiếp 1 số tiền × 1 nhãn phân
> loại × 1 số tiền khác không cho ra đại lượng có ý nghĩa kinh doanh. WS7b diễn giải lại thành công
> thức: **Điểm ưu tiên = (Giá trị tiết kiệm ước tính/tháng − Chi phí vận hành ước tính/tháng) × Hệ
> số độ khó**, với Hệ số độ khó Thấp=1,0 / Vừa=0,6 / Cao=0,3 (độ khó cao → giảm điểm vì rủi ro triển
> khai/chậm ROI). Toàn bộ số liệu "giá trị tiết kiệm" và "chi phí vận hành" là ƯỚC TÍNH TỔNG HỢP
> (composite estimate) suy từ dữ liệu thị trường (lương trung bình theo vị trí, giá SaaS/nền tảng
> công khai, % cải thiện do vendor công bố) — KHÔNG phải số đo thực tế tại một khách hàng cụ thể.

### Key findings

- **[Trung bình]** 3 use case chủ lực đề xuất (điểm ưu tiên cao nhất VÀ nằm trong ngân sách trần,
  xét cả gộp bundle): (1) CSKH đa kênh — điểm 4,25 (cao nhất, gấp ~2x use case #2), opex ~2,25tr/
  tháng (47% ceiling); (2) Theo dõi công nợ — điểm 2,0, opex ~1,0tr/tháng (21% ceiling); (3) Tuyển
  dụng sơ loại CV — điểm 2,0 (đồng hạng với công nợ), opex ~1,0tr/tháng (21% ceiling). Tổng opex 3
  use case gộp lại = 4,25tr/4,8tr ceiling (~89%), còn dư biên độ ~0,55tr/tháng. (Nguồn: [bizfly.vn](https://bizfly.vn/techblog/doanh-nghiep-nen-dau-tu-bao-nhieu-tien-cho-chatbot-de-dem-lai-hieu-qua.html))
- **[Trung bình]** Phát hiện cấu trúc quan trọng cho đóng gói sản phẩm: use case "CSKH đa kênh" một
  mình đã chiếm ~47% ngân sách trần vận hành (2,25tr/4,8tr), nên 2 use case còn lại trong gói chủ
  lực BẮT BUỘC phải có opex thấp (≤~1,2tr/tháng mỗi use case) để tổng bundle không vượt trần. Điều
  này loại các use case opex cao hơn (Đối soát kế toán ~3,0tr, Tồn kho dự báo ~3,0tr, Chốt đơn
  ~2,75tr) ra khỏi vai trò "use case thứ 2/3 đi kèm CSKH" dù điểm số riêng lẻ không thấp.
- **[Thấp]** Ví dụ thực tế duy nhất tìm được về ROI định lượng chatbot CSKH tại SME Việt Nam: một
  shop mỹ phẩm online đầu tư chatbot ~2 triệu VNĐ/tháng, sau 3 tháng cắt giảm được 1 nhân viên trực
  page (~7 triệu VNĐ/tháng lương) — ROI dương rõ rệt, nhưng đây là 1 case đơn lẻ không kiểm chứng
  độc lập. (Nguồn: [bizfly.vn](https://bizfly.vn/techblog/doanh-nghiep-nen-dau-tu-bao-nhieu-tien-cho-chatbot-de-dem-lai-hieu-qua.html))
- **[Cao]** Lương trung bình nhân viên CSKH tại Việt Nam ~10,5 triệu VNĐ/tháng (khoảng 8-13tr), dùng
  làm cơ sở ước tính "giá trị tiết kiệm" cho use case CSKH đa kênh (giả định AI thay thế/hỗ trợ
  0,5-0,75 FTE). (Nguồn: [jobsgo.vn](https://jobsgo.vn/muc-luong-nhan-vien-cham-soc-khach-hang.html))
- **[Trung bình]** Nhà cung cấp AI Agent trọn gói tại Việt Nam (SunDigi) tính phí bảo trì vận hành
  cố định 1.500.000 VNĐ/tháng SAU chi phí triển khai ban đầu (3-10 triệu VNĐ/hạng mục), CHƯA gồm chi
  phí API (OpenAI/Claude) tính riêng theo mức dùng — điểm neo quan trọng cho "chi phí vận hành nền
  tảng". (Nguồn: [sundigi.vn](https://sundigi.vn/bang-gia-dich-vu-ai-agent/))
- **[Trung bình]** Giải pháp OCR hoá đơn/chứng từ tại Việt Nam (Bizzi) tính phí theo giao dịch, từ
  250 VNĐ/hoá đơn — mức phí biến đổi rất thấp, khiến use case "Xử lý hoá đơn/chứng từ tự động" có
  chi phí vận hành thấp nhất trong nhóm "độ khó Vừa" (~1,15tr/tháng ước tính). (Nguồn: [bizzi.vn](https://bizzi.vn/phan-mem-xu-ly-hoa-don-ai/))

### Số liệu

| Metric | Giá trị | Đơn vị | Nguồn |
|---|---|---|---|
| BUDGET_CEILING vận hành (đầu vào từ WS6) | 4,8 | triệu VNĐ/tháng/khách | WS6 |
| Lương trung bình nhân viên CSKH Việt Nam | 10,5 (khoảng 8-13) | triệu VNĐ/tháng | jobsgo.vn, topcv.vn |
| Lương trung bình nhân viên kế toán Việt Nam | 12,5 (khoảng 10-15) | triệu VNĐ/tháng | topcv.vn/luong-ke-toan |
| Lương trung bình chuyên viên tuyển dụng | 10-15 | triệu VNĐ/tháng | digisource.vn |
| Gói chatbot AI cho SME (nền tảng, chưa gồm kịch bản/bảo trì) | 0,3-2 | triệu VNĐ/tháng | bizfly.vn |
| Phí bảo trì AI Agent trọn gói (SunDigi, chưa gồm API) | 1,5 | triệu VNĐ/tháng | sundigi.vn |
| n8n Cloud Starter | 24 | EUR/tháng (~630.000 VNĐ) cho 2.500 lượt chạy | sunteco.vn |
| n8n self-hosted VPS | 0,1-0,4 | triệu VNĐ/tháng | ikigaiteck.com |
| Xử lý hoá đơn OCR (Bizzi) | 250 | VNĐ/hoá đơn | bizzi.vn |
| Power BI Pro | 9,99 | USD/người dùng/tháng (~250.000 VNĐ) | datapot.vn |
| Google Looker Studio (bản cơ bản) | 0 | miễn phí (bản Pro: 9 USD/người dùng/tháng) | 200lab.io |
| Zalo OA gói Tiêu chuẩn | 1 | triệu VNĐ/12 tháng (~83.000 VNĐ/tháng) | miniai.vn |
| Tăng tỷ lệ chuyển đổi nhờ chatbot bám đuổi/chốt đơn AI (vendor, chưa kiểm chứng) | 20-35 | % | aifirst.vn |
| Giảm thời gian xử lý CV/hoá đơn nhờ AI (vendor, chưa kiểm chứng) | 80 | % | subiz.com.vn, bizzi.vn |
| Giá dịch thuật kỹ thuật tiếng Nhật (truyền thống, chưa AI) | 85.000-105.000 | VNĐ/trang | dichthuatphuongdong.com |

### Bảng chấm điểm 10 use case

*Đơn vị: triệu VNĐ/tháng, trừ khi ghi khác. "Tiết kiệm ròng" = Giá trị tiết kiệm − Chi phí vận hành.
"Điểm ưu tiên" = Tiết kiệm ròng × Hệ số độ khó (Thấp=1,0 / Vừa=0,6 / Cao=0,3).*

| # | Use case | Giá trị tiết kiệm (mid) | Độ khó | Chi phí vận hành (mid) | Điểm ưu tiên | % ngân sách trần | Trong ngân sách? |
|---|---|---|---|---|---|---|---|
| 1 | CSKH đa kênh (chatbot Zalo/FB/Web) | 6,5 | Thấp | 2,25 | **4,25** | 46,9% | CÓ |
| 2 | Theo dõi công nợ (nhắc nợ tự động SMS/Zalo/Email) | 3,0 | Thấp | 1,0 | **2,0** | 20,8% | CÓ |
| 3 | Tuyển dụng sơ loại CV | 3,0 | Thấp | 1,0 | **2,0** | 20,8% | CÓ |
| 4 | Dịch thuật kỹ thuật đa ngôn ngữ cho FDI (Nhật/Hàn) | 5,0* | Vừa | 1,75 | 1,95 | 36,5% | CÓ |
| 5 | Chốt đơn (AI bám đuổi/tư vấn bán hàng)** | 4,5* | Thấp | 2,75 | 1,75 | 57,3% | CÓ |
| 6 | Content marketing tự động | 3,25 | Thấp | 1,5 | 1,75 | 31,3% | CÓ |
| 7 | Xử lý hoá đơn/chứng từ tự động (OCR + nhập liệu) | 4,0 | Vừa | 1,15 | 1,71 | 24,0% | CÓ |
| 8 | Đối soát kế toán (công nợ phải thu/trả, kho–sổ sách) | 5,0 | Vừa | 3,0 | 1,2 | 62,5% | CÓ (sát ngưỡng) |
| 9 | Báo cáo tự động (BI tổng hợp đa nguồn) | 3,0 | Thấp | 2,0 | 1,0 | 41,7% | CÓ |
| 10 | Tồn kho — dự báo nhu cầu | 4,5 | Cao | 3,0 | 0,45 | 62,5% | CÓ (nhưng độ khó cao = rủi ro triển khai) |

\* Use case #4 và #5 có "giá trị tiết kiệm" biến động lớn/mang tính proxy: #4 dao động 2-8 tuỳ khối
lượng; #5 bản chất là tăng DOANH THU (chuyển đổi +20-35%), dùng proxy lương sales là gượng ép — xem
Gaps.

Tất cả 10 use case đều NẰM TRONG ngân sách trần khi xét RIÊNG LẺ (dao động 21%-63% ceiling) — không
có use case nào vượt trần một mình theo ước tính này.

**3 use case chủ lực đề xuất** (điểm cao nhất VÀ khả thi ngân sách kể cả khi gộp bundle):
1. **CSKH đa kênh** — điểm 4,25 (vượt trội, gấp ~2x use case xếp sau), độ khó thấp, nền tảng sẵn có
   trên thị trường (Sapo, Haravan, FPT.AI...), triển khai 1-5 ngày.
2. **Theo dõi công nợ** — điểm 2,0, opex thấp nhất nhóm (1,0tr), nhu cầu LẶP LẠI HÀNG THÁNG chắc
   chắn (khác tuyển dụng mang tính mùa vụ) — tiêu chí WS7b dùng để phá thế hoà điểm với use case #3.
3. **Tuyển dụng sơ loại CV** — điểm 2,0 (hoà #2), opex thấp (1,0tr), nhưng giá trị tiết kiệm thực tế
   theo tháng có thể KHÔNG ỔN ĐỊNH vì SME không tuyển liên tục — cân nhắc "on-demand" hơn "recurring".

**Kiểm tra ngân sách gộp cho bộ 3 này:** 2,25 + 1,0 + 1,0 = **4,25 triệu VNĐ/tháng, chiếm ~88,5%
của trần 4,8 triệu**, còn dư ~0,55 triệu VNĐ/tháng biên độ an toàn — bộ 3 này VẪN giữ được GM≥60%
như WS6 giả định.

**Lưu ý cho quyết định sản phẩm:** Use case #4 "Dịch thuật kỹ thuật đa ngôn ngữ cho FDI" (điểm 1,95,
sát nút với #2/#3) đặc biệt phù hợp với PHÂN KHÚC MỤC TIÊU của dự án (nhà cung cấp tier-2/3 cho FDI
— nhóm này giao tiếp thường xuyên với khách Nhật/Hàn). Nếu thay Dịch thuật (opex 1,75tr) vào bộ 3
thay cho Công nợ hoặc Tuyển dụng (opex 1,0tr mỗi use case), tổng opex sẽ tăng lên **~5,0 triệu
VNĐ/tháng — VƯỢT ngân sách trần 4,8tr**. Trade-off cần GM quyết định: (a) giữ bộ 3 hiện tại để đảm
bảo margin, hoặc (b) đưa Dịch thuật vào thay thế nhưng chấp nhận giảm margin dưới 60% GM hoặc tăng
giá thuê bao cho phân khúc FDI-supplier. Khuyến nghị: dùng bộ 3 hiện tại làm gói mặc định cho SME
nói chung; cân nhắc gói biến thể riêng (có Dịch thuật, giá cao hơn) cho nhà cung cấp FDI như upsell,
không phải gói chủ lực mặc định.

### Mâu thuẫn nội bộ

- Không phát hiện mâu thuẫn số liệu trực tiếp (2 nguồn cùng đo 1 chỉ số nhưng cho kết quả khác nhau)
  trong phạm vi tìm kiếm được.
- Điểm CẦN LÀM RÕ (không hẳn mâu thuẫn): chi phí nền tảng n8n dao động rất lớn tuỳ hình thức triển
  khai — Cloud Starter ~€24/tháng (~630.000 VNĐ) cho 2.500 lượt chạy, trong khi self-host VPS chỉ
  ~100.000–400.000 VNĐ/tháng không giới hạn lượt chạy. WS7b giả định dùng phương án self-host/tối ưu
  chi phí khi ước tính opex thấp cho use case đơn giản.

### Gaps

- Không tìm được case study định lượng "tiết kiệm X triệu VNĐ/tháng" cụ thể, độc lập cho phần lớn
  use case tại SME Việt Nam. Số liệu "giá trị tiết kiệm" trong bảng là suy luận gián tiếp từ (a)
  lương trung bình vị trí liên quan và (b) % cải thiện hiệu suất do chính vendor công bố (marketing,
  chưa kiểm chứng độc lập) — KHÔNG phải số đo thực tế. Cần WS1 xác nhận.
- Không có báo giá tách riêng "chi phí vận hành" theo từng use case từ bất kỳ nhà cung cấp nào — các
  gói trên thị trường đều bán trọn gói. Chi phí vận hành trong bảng là ước tính tổng hợp (composite),
  KHÔNG phải báo giá thực tế theo use case.
- Không tìm được số liệu chi phí token LLM API (OpenAI/Claude) theo VNĐ cho khối lượng sử dụng điển
  hình của SME Việt Nam — thành phần này bị gộp ước lượng vào "chi phí vận hành" composite, làm giảm
  độ tin cậy của con số opex.
- Use case "Chốt đơn" có bản chất là tăng DOANH THU (tỷ lệ chuyển đổi +20-35%), không phải tiết kiệm
  CHI PHÍ — áp công thức "giá trị tiết kiệm/tháng" bằng proxy lương nhân sự sales là gượng ép, đánh
  giá thấp giá trị thật. Cần thước đo riêng (uplift doanh thu) cho use case dạng revenue-generating.
- Chưa xác nhận được với WS6/điều phối viên: BUDGET_CEILING 4,8 triệu VNĐ/tháng là ngân sách TRẦN
  CHO TOÀN BỘ gói vận hành của một khách hàng (nhiều use case cộng lại) hay CHO TỪNG use case riêng
  lẻ. WS7b giả định là ngân sách cho TOÀN BỘ gói và đã tính thêm kiểm tra ngân sách gộp cho bộ 3 use
  case chủ lực — cần WS6 xác nhận lại giả định này.

### Khuyến nghị

Bộ 3 use case chủ lực đề xuất — **CSKH đa kênh + Theo dõi công nợ + Tuyển dụng sơ loại CV** — là gói
mặc định khả thi nhất theo mô hình desk-research này: điểm ưu tiên cao nhất, opex gộp 4,25tr/4,8tr
ceiling (~89%, còn dư ~0,55tr biên độ), và cả 3 đều có nền tảng thị trường sẵn có (triển khai 1-5
ngày, độ khó thấp). Use case "Dịch thuật kỹ thuật cho FDI" nên cân nhắc làm gói biến thể/upsell
riêng cho phân khúc nhà cung cấp tier-2/3 FDI (giá thuê bao cao hơn) thay vì đưa vào gói mặc định vì
sẽ đẩy tổng opex vượt trần. Độ tin cậy tổng thể của bảng chấm điểm: TRUNG BÌNH — vững ở phần "chi
phí vận hành nền tảng" (có báo giá thị trường thật), yếu hơn ở phần "giá trị tiết kiệm" (chủ yếu suy
luận, chưa kiểm chứng tại khách hàng thật — cần WS1 xác nhận bằng phỏng vấn).

### Gate signal

- **Chỉ số:** Chi phí vận hành gộp của 3 use case chủ lực / BUDGET_CEILING vận hành-tháng
- **Giá trị ước tính:** ~4,25 triệu / 4,8 triệu VNĐ (~89% ngân sách trần, còn dư ~0,55 triệu VNĐ/
  tháng biên độ) cho bộ 3: CSKH đa kênh + Theo dõi công nợ + Tuyển dụng sơ loại — tất cả 10 use case
  chấm điểm đều NẰM TRONG ngân sách trần khi xét riêng lẻ (dao động 21%-63% ceiling); rủi ro ngân
  sách chỉ xuất hiện khi GHÉP BUNDLE (vd. thêm use case Dịch thuật kỹ thuật FDI vào bộ 3 sẽ đẩy tổng
  lên ~5,0 triệu VNĐ, VƯỢT ngân sách trần).
- **Độ tin cậy:** Trung bình
