# Báo cáo tổng hợp — Wave 1 & 2 (Desk Research tự động)

> Kết quả tạo tự động bởi pipeline multi-agent (9 agent: WS2/WS3/WS4/WS5/WS7a chạy song song →
> Orchestrator review → WS6 → WS7b → tổng hợp cuối do Orchestrator/Opus thực hiện), chạy ngày
> 16/07/2026.
>
> **ĐÂY LÀ KẾT QUẢ DESK RESEARCH DO AI TỔNG HỢP, CHƯA QUA XÁC NHẬN THẬT.** WS1 (phỏng vấn khách hàng
> thật — 12-15 SME + 5-8 nhà cung cấp tier-2/3 FDI) và WS1B (khảo sát định lượng Van Westendorp)
> **CHƯA CHẠY** — đây là hai nghiên cứu sơ cấp không thể tự động hoá, nằm ngoài phạm vi pipeline này
> theo đúng giới hạn đã nêu trong `kien-truc-multi-agent-research.md`. Toàn bộ số liệu giá/ngân sách
> trong báo cáo này chỉ dựa trên phía CUNG (giá đối thủ công khai + chi phí ước tính), không có phía
> CẦU.
>
> **WS3 (chuẩn năng lực & thiết kế sư phạm quốc tế) bị lỗi kết nối giữa chừng trong lần chạy tổng
> hợp này** (agent trả về NULL). Đã chạy bù riêng ngay sau đó — kết quả đầy đủ (Competency Map v1 +
> khung đo ROI Kirkpatrick/Phillips) nằm trong `wave1-desk-research-findings.md`. Bản chạy bù này
> KHÔNG đi qua bước rà soát mâu thuẫn liên-workstream hay tổng hợp dashboard của Orchestrator ở dưới
> đây — dashboard/báo cáo hợp nhất bên dưới vẫn phản ánh trạng thái "WS3 = null" tại thời điểm chạy.
> Điều này không đổi kết luận của chỉ số #4 ("Khách xác nhận competency map"): dù nay đã có bản nháp
> map, ngưỡng GO đòi hỏi xác nhận từ ≥3 khách thật (WS1) — vẫn hoàn toàn chưa có, nên #4 vẫn ở trạng
> thái "Chưa đủ bằng chứng".

---

## Khuyến nghị tổng thể

### **Khuyến nghị: NO-GO** (theo luật chơi cơ học đếm số chỉ số GO)

**Diễn giải quan trọng:** đây là kết luận "**CHƯA đủ căn cứ để GO**", KHÔNG phải "bằng chứng chứng
minh mô hình sai". Chỉ 1/8 chỉ số dashboard chấm được GO (và ở độ tin cậy thấp); 6/8 chỉ số ở trạng
thái "chưa đủ bằng chứng" vì phụ thuộc trực tiếp vào nghiên cứu sơ cấp chưa chạy (WS1, WS1B, WS3,
mystery shopping thật, pilot có thu tiền). Việc cần làm tiếp theo là đi làm nghiên cứu sơ cấp, không
phải bỏ concept dịch vụ.

---

## Dashboard 8 chỉ số

| # | Chỉ số | Giá trị ước tính | Ngưỡng GO | Trạng thái | Độ tin cậy |
|---|---|---|---|---|---|
| 1 | % ICP có ngân sách ≥50tr/năm | Không có dữ liệu — nguồn WS1 (phỏng vấn khách thật) KHÔNG chạy. Bắt buộc phỏng vấn sơ cấp, không được suy ra. | ≥40% | Chưa đủ bằng chứng | Thấp |
| 2 | Dải giá chấp nhận (Van Westendorp) | Không có dữ liệu — nguồn WS1B (khảo sát định lượng Van Westendorp) KHÔNG chạy. WS6 chỉ có giá phía cung (đối thủ), không có mức sẵn lòng chi trả từ khách. | ≥ giá vốn × 2 | Chưa đủ bằng chứng | Thấp |
| 3 | Số đối thủ đã làm trọn gói cho SME | Desk: 0/10 đối thủ CÔNG KHAI quảng cáo gói trọn gói 3 tầng — về hướng thì thỏa ≤1, NHƯNG WS2 tự chấm confidence LOW vì 10/10 giấu giá B2B; xác nhận thật đòi hỏi mystery shopping (việc người, chưa làm). | ≤1 | Chưa đủ bằng chứng | Thấp |
| 4 | Khách xác nhận competency map | Chặn kép: WS3 (competency map desk) trả về NULL do agent lỗi, và WS1 (xác nhận với khách) KHÔNG chạy. Chưa có cả bản nháp map lẫn khách xác nhận. | ≥3 | Chưa đủ bằng chứng | Thấp |
| 5 | Trainer cộng tác tuyển được trong 4 tuần | WS4 chỉ đếm được tin tuyển dụng (proxy CẦU), KHÔNG đếm được nguồn CUNG trainer (cần tài khoản LinkedIn Recruiter/TopCV Employer trả phí) và không có báo giá thù lao trainer. Ngưỡng này đòi hỏi tuyển thật ≥3 người. | ≥3 | Chưa đủ bằng chứng | Thấp |
| 6 | Gross margin đào tạo theo mô hình | WS6 mô hình cho GM đào tạo ~80-82% (đệm lớn trên ngưỡng 50%). CHẤM GO nhưng tin cậy THẤP: giá bán neo vào giá khóa CÁ NHÂN B2C (hocvienai), không phải giá cohort DOANH NGHIỆP thật; phí giảng viên là proxy. | ≥50% | **GO** | Thấp |
| 7 | Chi phí vận hành agent / giá thuê bao | Tín hiệu desk NGHIÊNG XẤU: WS6 ước tính opex thực tế ~7tr/thuê bao 12tr ≈ 58% > ngưỡng 50%. CHƯA chấm được vì (a) confidence LOW, (b) WS6↔WS7b mâu thuẫn nhau, (c) khối lượng token là số minh hoạ, chưa đo prototype thật. | ≤50% | Chưa đủ bằng chứng | Thấp |
| 8 | Cohort pilot trả phí bán được | Nguồn G3 (bán pilot có thu tiền) là hành động bán hàng thật, không có trong pipeline desk. Chưa bán được cohort nào. Pilot miễn phí không tính. | ≥1 | Chưa đủ bằng chứng | Thấp |

**Đếm: 1/8 chỉ số đạt GO** (chỉ số #6 — gross margin đào tạo, GO ở độ tin cậy thấp). Theo luật chơi
đếm status GO (insufficient_evidence KHÔNG tính là đạt): 1/8 ≤ 3 → NO-GO cơ học.

---

## Báo cáo hợp nhất

*(Nội dung nguyên văn từ synthesis agent — chỉ bỏ một tiền tố ký tự thừa/lỗi hiển thị "ated" ở đầu
dòng tiêu đề do lỗi kỹ thuật khi ghi output, không thuộc nội dung báo cáo.)*

# BÁO CÁO TỔNG HỢP ĐA TÁC TỬ (ORCHESTRATOR) — WAVE 1 + WAVE 2

## 0. Kết luận một dòng
Desk research KHÔNG thể đưa dự án qua cổng quyết định: 6/8 chỉ số dashboard bị chặn vì phụ thuộc
trực tiếp vào nghiên cứu sơ cấp chưa chạy (WS1 phỏng vấn, WS1B khảo sát giá, WS3 competency map bị
lỗi/null, mystery shopping thật, pilot có thu tiền). Chỉ số duy nhất có tín hiệu GO là gross margin
đào tạo (mô hình cho ~80%), nhưng cũng ở mức tin cậy THẤP vì neo vào giá B2C. Theo luật chơi cơ học
(đếm status GO), kết quả là **NO-GO** — nhưng phải hiểu đúng: đây là "CHƯA đủ căn cứ để GO", KHÔNG
phải "bằng chứng chứng minh mô hình sai". Việc cần làm là đi làm nghiên cứu sơ cấp, không phải bỏ
concept.

## 1. Chất lượng dữ liệu đầu vào — nói thẳng là YẾU ở phần quyết định
- **WS3 = null (agent lỗi hoàn toàn).** Đây là workstream desk-automatable (thuộc Wave 1) nhưng
  không trả về dữ liệu. Hậu quả: KHÔNG có bản nháp competency map để đưa đi xác nhận với khách → chỉ
  số #4 bị chặn kép (cả WS3 lẫn WS1 đều trống). Bắt buộc chạy lại WS3.
- **Toàn bộ Wave 2 (WS6, WS7b) tự đánh giá confidence chủ yếu LOW.** WS6 nói rõ mô hình "HOÀN TOÀN
  THIẾU dữ liệu cầu (WS3 null)" và mọi giá bán là ngoại suy từ phía cung. Đây là điểm mấu chốt: mô
  hình tài chính hiện tại chỉ có một chân (chi phí + giá đối thủ), thiếu hẳn chân cầu.
- **Các workstream còn lại (WS2, WS4, WS5, WS7a) có nhiều finding confidence high — NHƯNG chủ yếu ở
  phần bối cảnh (khung pháp lý, giá công cụ, cấu trúc syllabus), KHÔNG phải ở phần trả lời trực tiếp
  ngưỡng quyết định.** Mọi ngưỡng quyết định cốt lõi (giá B2B thật, số trainer tuyển được, chi phí
  vận hành thật/khách) đều rơi vào "gaps — ngoài phạm vi desk".

## 2. Tổng hợp liên-workstream (viết lại thành insight, không liệt kê theo agent)

### Insight A — "Khoảng trống thị trường" có thật ở tầng marketing, nhưng CHƯA xác nhận ở tầng giao dịch
Nối WS2 (đối thủ) với định vị bậc thang: 0/10 đối thủ khảo sát công khai quảng cáo gói tích hợp
trọn vẹn "đào tạo → xây dựng → vận hành + đo ROI" cho SME, và 0/10 công khai giá B2B (tất cả giấu
sau "liên hệ tư vấn"). Điều này vừa là tín hiệu white-space, vừa mở ra một đòn bẩy định vị: **minh
bạch giá ngay từ đầu** như điểm khác biệt với SME vốn ngại bị "giấu giá". TUY NHIÊN, chính vì 10/10
giấu giá B2B, hoàn toàn có khả năng họ ÂM THẦM bán gói trọn gói khi khách hỏi trực tiếp — nên "0/10"
chỉ là quan sát marketing, không thay được kết quả mystery shopping. WS2 tự chấm confidence LOW cho
gate này và nói rõ "không thay thế được ngưỡng quyết định chính thức".

### Insight B — Kinh tế đơn vị tầng "Vận hành AI tự hành" đang CĂNG, và hai workstream Wave 2 mâu thuẫn nhau về việc có khả thi hay không
Đây là phát hiện quan trọng nhất khi ghép WS4 + WS7a + WS6 + WS7b:
- WS7a cho **sàn chi phí nền tảng** ~1,7-1,9tr/tháng/khách (n8n Pro + Zalo OA) chưa gồm token.
- WS4 cho **chi phí nhân sự giám sát** (AI-ops 20-25tr/tháng), là chi phí bắt buộc của mô hình "tự
  hành có người trong vòng lặp" (HITL/HOTL mà WS7a và WS5 đều nhấn mạnh).
- WS6 ghép lại → **chi phí vận hành thực tế ước tính ~3,7-10,5tr/tháng/khách (điểm giữa ~7tr)**,
  VƯỢT trần ngân sách 4,8tr cần thiết để đạt GM≥60% ở giá thuê bao giả định 12tr/tháng. Tức tỷ lệ
  chi phí/thuê bao ~58% > ngưỡng ≤50% → tín hiệu desk nghiêng XẤU.
- Nhưng WS7b tính bộ 3 use-case chủ lực chỉ ~4,25tr/tháng, NẰM TRONG trần 4,8tr.
→ **Mâu thuẫn liên-workstream thực sự:** WS7b dường như tính nhẹ (hoặc không phân bổ đủ) chi phí
nhân sự giám sát mà WS6 coi là chi phí cố định bắt buộc/khách. Chênh lệch này quyết định trực tiếp
việc chỉ số #7 "đạt" hay "trượt". Chưa thể giải quyết bằng desk — cần đo thật qua prototype/pilot.

### Insight C — Tầng "Đào tạo" là điểm vào an toàn nhất về margin, nhưng giá vẫn treo trên giả định
Nối WS6 với WS2: dòng Đào tạo có GM ~80-82% (cao nhất, cấu trúc COGS thấp: giảng viên + tài liệu),
hoàn vốn gần như trong cùng chu kỳ bán. Đây là "cửa vào" hợp lý của service ladder. NHƯNG giá bán
(3,5tr/pax cơ sở) neo vào **giá khóa CÁ NHÂN B2C** của hocvienai (WS2), không phải giá cohort DOANH
NGHIỆP thật; và phí giảng viên là proxy suy luận, chưa có báo giá giảng viên AI chuyên biệt thật.
Margin cao có đệm lớn so với ngưỡng 50%, nhưng cả tử số (giá) lẫn mẫu số (chi phí giảng viên) đều
chưa được xác thực.

### Insight D — Pháp lý KHÔNG chặn, nhưng thêm chi phí chưa định lượng làm margin WS6 bị thổi phồng
WS5 xác nhận không có rào cản NO-GO (luật thậm chí có ưu đãi startup: sandbox, quỹ, phiếu hỗ trợ hạ
tầng). Nhưng rủi ro tốn kém nhất — **chuyển dữ liệu cá nhân xuyên biên giới khi dùng LLM API nước
ngoài xử lý dữ liệu thật** (hồ sơ đánh giá tác động, chờ tới 15 ngày, phạt tới 5% doanh thu) — đẩy
kiến trúc về hướng ẩn danh hoá/hạ tầng nội địa, làm TĂNG chi phí tầng Vận hành. WS5 chưa định lượng
được chi phí tuân thủ/năm bằng VNĐ, nên WS6 CHƯA đưa được khoản này vào COGS → các gross margin đã
tính (đặc biệt dòng Vận hành) đang bị **thổi phồng, thực tế sẽ thấp hơn**. Đây là chuỗi phụ thuộc
WS5→WS6 chưa khép kín.

### Insight E — Benchmark quốc tế chỉ định vị mô hình, không neo được giá VN
WS7a benchmark Mỹ 1.000-3.500 USD/tháng (~26-91tr VND), Singapore/Malaysia còn cao hơn — chênh hàng
chục lần so với giá giả định phù hợp sức mua VN (6-20tr) trong WS6. Không có dữ liệu cầu (WS3 null,
WS1 chưa chạy) để biết SME Việt thực sự trả bao nhiêu. Benchmark hữu ích để khẳng định mô hình
retainer giữ chân dài hạn là chuẩn ngành, nhưng vô dụng để định giá.

## 3. Đánh giá từng gate_signal — bằng chứng đủ mạnh để chấm chưa?
- **WS2 (đối thủ trọn gói):** confidence LOW, tự nhận không thay được mystery shopping → CHƯA đủ
  căn cứ.
- **WS4 (nhân lực/trainer):** đếm được tin tuyển dụng (proxy CẦU) nhưng KHÔNG đếm được nguồn CUNG
  trainer (cần tài khoản recruiter trả phí), và ngưỡng #5 đòi hỏi tuyển thật ≥3 người → CHƯA đủ căn
  cứ.
- **WS5 (pháp lý):** định tính vững (không rào cản), nhưng số chi phí tuân thủ/năm = gap, cần luật
  sư → phần định lượng CHƯA đủ.
- **WS7a (stack):** cho sàn chi phí phần mềm tin cậy medium, nhưng tự nói rõ không phải ngưỡng
  GO/NO-GO chính thức (thuộc prototype WS7b).
- **WS6 (unit economics):** gate budget_ceiling confidence LOW, tự cảnh báo opex thực tế vượt trần ở
  kịch bản thận trọng/cơ sở → CHƯA đủ, thậm chí nghiêng xấu.
- **WS7b (use-case):** confidence MEDIUM, nhưng dựa trên "giá trị tiết kiệm" suy luận (chưa kiểm
  chứng tại khách thật) và opex composite → cần WS1 xác nhận.

## 4. Chấm dashboard (chi tiết ở dashboard_scores)
Chỉ 1/8 chỉ số có thể chấm GO (chỉ số #6 — margin đào tạo, GO tin cậy thấp). 6/8 = insufficient_
evidence do phụ thuộc WS1/WS1B/WS3/mystery shopping/pilot chưa chạy. Chỉ số #7 để insufficient
nhưng ghi rõ tín hiệu desk NGHIÊNG XẤU (opex ~58% thuê bao > ngưỡng 50%). Theo luật chơi
(insufficient KHÔNG tính là đạt): 1/8 GO ≤ 3 → **NO-GO cơ học = cổng chưa mở, đi làm nghiên cứu sơ
cấp**.

## 5. Cảnh báo mâu thuẫn số liệu cần con người giải quyết trước khi vào mô hình tài chính chốt
- Lương AI Engineer mid/senior lệch gần 2x giữa nguồn (WS4) → cần báo cáo lương gốc
  (ITviec/VietnamWorks) trước khi dùng cho ngân sách nhân sự.
- Giá n8n lệch nhẹ giữa các agent (Starter €20 vs €24, Pro €50 vs €60, Business €667 vs €800 —
  WS4/WS7a/WS7b) và giá Claude Team chưa thống nhất (WS4) → chuẩn hoá lại bảng giá công cụ nền cho
  WS6.
- Neo giá dự án Xây dựng (autoflowvn 5-20tr, độ tin cậy thấp) < chi phí build in-house (~20tr) và
  << chi phí freelance (~117tr) → nếu tin neo thấp sẽ lỗ; phải lấy báo giá dự án B2B thật.

## 6. Khuyến nghị điều phối
KHÔNG chốt bất kỳ giá nào, KHÔNG cam kết pilot dựa trên báo cáo desk này. Trình tự việc người bắt
buộc: (1) chạy lại WS3; (2) WS1 + WS1B để có chân cầu; (3) mystery shopping + báo giá trainer thật;
(4) luật sư chốt chi phí tuân thủ; (5) dựng 2 prototype WS7 đo opex thật trên 1 khách để giải mâu
thuẫn WS6↔WS7b; rồi mới quay lại chấm dashboard. Tầng Đào tạo (margin cao, rủi ro thấp) là ứng viên
tự nhiên cho pilot thu tiền đầu tiên để vừa tạo dòng tiền vừa lấy dữ liệu cầu thật.

---

## Mâu thuẫn liên-workstream

| # | Mô tả | Workstream liên quan | Hướng giải quyết / câu hỏi mở |
|---|---|---|---|
| 1 | Chi phí vận hành/khách/tháng của tầng "Vận hành AI tự hành": WS6 ước tính thực tế ~3,7-10,5tr (điểm giữa ~7tr), VƯỢT trần ngân sách 4,8tr cần cho GM≥60% (opex ≈ 58% thuê bao 12tr). Ngược lại, WS7b tính bộ 3 use-case chủ lực chỉ ~4,25tr, NẰM TRONG trần. Nguyên nhân: WS6 coi chi phí nhân sự giám sát (HITL, ~1,5-2,5tr/khách phân bổ từ lương AI-ops 20-25tr) là chi phí cố định bắt buộc/khách, còn WS7b dường như chỉ tính chủ yếu nền tảng + token, tính nhẹ phần giám sát. Chênh lệch này quyết định trực tiếp chỉ số dashboard #7 "đạt" hay "trượt". | WS6, WS7b | Chưa giải được bằng desk. Phải đo qua prototype/pilot thật: (a) tỷ lệ khách/1 kỹ sư AI-ops khả thi khi vẫn đảm bảo SLA + báo cáo sự cố 72h theo NĐ142/2026; (b) khối lượng token thật/khách. Cần WS7b/điều phối làm rõ giả định "trần 4,8tr là cho TOÀN gói hay từng use case". |
| 2 | Giá thuê bao tầng Vận hành: WS6 giả định 6-20tr VND/tháng (cơ sở 12tr) theo sức mua VN, trong khi WS7a benchmark quốc tế cho Mỹ 1.000-3.500 USD/tháng (~26-91tr VND), Singapore/Malaysia còn cao hơn — chênh hàng chục lần. Không có dữ liệu cầu để biết mức nào khách VN thực sự chấp nhận. | WS6, WS7a | Chỉ WS1/WS1B (phỏng vấn + khảo sát Van Westendorp) mới xác định được mức giá VN thật. Benchmark quốc tế chỉ dùng để định vị mô hình retainer, KHÔNG neo được giá. |
| 3 | Chi phí công cụ nền lệch nhẹ giữa các agent: giá n8n (Cloud Starter €20 ở WS7a vs €24 ở WS4/WS7b; Pro €50 vs €60; self-host Business €667 vs $800) và giá Claude Team ($20-30/$100-125 chưa thống nhất ở WS4). Các số này cùng đổ vào "sàn chi phí nền tảng" mà WS6 dùng làm COGS. | WS4, WS7a, WS7b | Chuẩn hoá lại một bảng giá công cụ nền duy nhất (fetch trực tiếp trang giá chính thức từng nhà cung cấp) trước khi khoá mô hình tài chính. Tác động nhỏ nhưng nên dọn để tránh cộng dồn sai số. |
| 4 | Chi phí tuân thủ pháp lý (WS5) chưa định lượng bằng VNĐ nên WS6 KHÔNG đưa được vào COGS tầng Xây dựng/Vận hành → các gross margin WS6 (đặc biệt dòng Vận hành có rủi ro chuyển dữ liệu xuyên biên giới) đang bị THỔI PHỒNG, thực tế thấp hơn. Đây là chuỗi phụ thuộc WS5→WS6 chưa khép kín (không hẳn mâu thuẫn số liệu nhưng là lỗ hổng liên-workstream làm sai lệch kết luận margin). | WS5, WS6 | Cần buổi tư vấn luật sư (~5-10tr) để ra con số chi phí tuân thủ/năm, rồi nạp ngược vào COGS WS6 để tính lại margin thật của tầng Xây dựng/Vận hành. |

---

## Việc bắt buộc con người làm tiếp

- [ ] **WS1 + WS1B là việc quan trọng nhất cần làm tiếp theo và HOÀN TOÀN CHƯA CHẠY**: WS1 —
      phỏng vấn thật 12-15 SME + 5-8 nhà cung cấp tier-2/3 FDI; WS1B — khảo sát định lượng Van
      Westendorp (n≥100 chủ DN). Không có kết quả hai nghiên cứu sơ cấp này, mọi số liệu giá/ngân
      sách trong toàn bộ báo cáo Wave 1+2 chỉ có phía cung, không có phía cầu, và không đủ căn cứ
      để chấm 4/8 chỉ số dashboard (#1, #2, #4 một phần, và gián tiếp #8).
- [x] ~~Chạy lại WS3 (competency map desk research)~~ — đã chạy bù, xem Competency Map v1 trong
      `wave1-desk-research-findings.md`. Vẫn cần WS1 để validate với khách thật (chỉ số #4).
- [ ] WS1 — Phỏng vấn thật SME + nhà cung cấp tier-2/3 FDI: xác nhận % ICP ngân sách ≥50tr/năm
      (#1), mức sẵn lòng chi trả 3 tầng, xác nhận Competency Map v1 với ≥3 khách (#4).
- [ ] WS1B — Khảo sát định lượng Van Westendorp (n≥100 chủ DN) để ra dải giá chấp nhận cho gói đào
      tạo/người và vận hành/tháng (#2).
- [ ] WS2 mystery shopping — Người thật xin báo giá B2B chuẩn hoá từ ≥4 đối thủ (hocvienai, MindX,
      FPT.AI, PACISOFT) để xác nhận họ có bán gói trọn gói hay không (#3).
- [ ] WS4 — Dùng tài khoản LinkedIn Recruiter/TopCV Employer đếm nguồn cung trainer thật; liên hệ
      3-5 trung tâm xin báo giá thù lao giảng viên AI; tuyển thật ≥3 trainer trong 4 tuần (#5).
- [ ] WS5 — Tư vấn luật sư công nghệ (~5-10tr VND): chốt phân loại rủi ro, rà hợp đồng khung, và
      định lượng chi phí tuân thủ/năm để nạp vào COGS WS6.
- [ ] Dựng + đo 2 prototype WS7 trên khách thật để lấy tỷ lệ chi phí vận hành/giá thuê bao thật
      (#7), giải mâu thuẫn WS6 (~7tr) vs WS7b (4,25tr).
- [ ] G3 — Bán ≥1 cohort pilot CÓ THU TIỀN (#8); ưu tiên tầng Đào tạo (margin cao, rủi ro thấp) làm
      wedge.
- [ ] Giải mâu thuẫn số liệu trước khi khoá mô hình tài chính: lương AI Engineer mid/senior lệch
      ~2x; giá n8n/Claude Team lệch giữa agent; neo giá dự án Xây dựng quá thấp so với chi phí build
      thật.
