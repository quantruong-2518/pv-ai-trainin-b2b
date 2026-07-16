# Contract còn thiếu: task prompt từng workstream + tool tổng hợp

> Bổ sung cho `kien-truc-multi-agent-research.md`. File gốc mới định nghĩa contract CHUNG
> (schema `submit_research_findings`, system prompt Research Agent, ví dụ WS3) và system
> prompt Orchestrator tổng hợp cuối — nhưng chưa viết task prompt cụ thể cho WS2/WS4/WS5/WS6/
> WS7a/WS7b, chưa định nghĩa schema `submit_synthesis`, và bước review giữa Wave 1→2 chưa có
> prompt/tool nào. File này lấp các khoảng trống đó.

## 0. Sửa lỗi trình tự Wave 2 (WS6 → WS7b phải TUẦN TỰ, không song song)

`kien-truc-multi-agent-research.md` §1 nói WS7b "dùng ngân sách từ WS6", nhưng §5 pseudocode
dispatch WS6 và WS7b cùng lúc trong một `asyncio.gather`, và WS7b nhận `wave1_review.budget_ceiling`
— một số ước lượng của Orchestrator *trước khi* WS6 chạy, không phải kết quả thật của WS6. Hai chỗ
này mâu thuẫn nhau.

**Trình tự đúng** (khớp với ý đồ đã nêu):

```
Wave 1 (song song): WS2, WS3, WS4, WS5, WS7a
        │
        ▼
Orchestrator — review Wave 1 (KHÔNG tính budget_ceiling ở bước này)
  → rút "pricing_signals" cho WS6
        │
        ▼
Wave 2a: WS6 chạy MỘT MÌNH → output có numbers.budget_ceiling_van_hanh_thang
        │
        ▼
Wave 2b: WS7b chạy, nhận budget_ceiling THẬT từ output WS6 (không phải ước lượng)
        │
        ▼
Orchestrator — tổng hợp cuối (submit_synthesis)
```

`budget_ceiling` chỉ được tính một lần, trong WS6 — bước review Wave 1→2 không tự bịa con số này.

---

## 1. Bước review Wave 1 → Wave 2 (còn thiếu trong file gốc)

### System prompt — Orchestrator (chế độ review giữa 2 wave)

```
Bạn là Orchestrator, đang ở bước RÀ SOÁT WAVE 1 — CHƯA phải tổng hợp báo cáo cuối.
Nhiệm vụ CHỈ gồm 2 việc, không làm gì thêm:
1. Rà soát "key_findings" và "numbers" của WS2, WS3, WS4, WS5, WS7a — tìm mâu thuẫn GIỮA
   các workstream với nhau (khác với "contradictions_internal" mà mỗi agent tự báo trong
   phạm vi riêng của nó).
2. Tổng hợp NGẮN GỌN các con số giá liên quan từ WS2 (giá đối thủ), WS4 (chi phí nhân lực),
   WS5 (chi phí tuân thủ) thành một đoạn "pricing_signals" — đoạn này sẽ được chèn thẳng vào
   prompt của WS6, nên viết súc tích, có số cụ thể kèm nguồn, không viết văn xuôi dài dòng.

KHÔNG tự tính gross margin, budget_ceiling, hay bất kỳ kết luận tài chính nào ở bước này —
đó là việc của WS6. Gọi tool "submit_wave1_review" khi xong.
```

### Tool `submit_wave1_review`

```json
{
  "name": "submit_wave1_review",
  "description": "Nộp kết quả rà soát Wave 1 trước khi dispatch WS6.",
  "input_schema": {
    "type": "object",
    "properties": {
      "cross_workstream_contradictions": {
        "type": "array",
        "items": {"type": "string"}
      },
      "pricing_signals": {
        "type": "string",
        "description": "Tóm tắt súc tích giá/chi phí từ WS2+WS4+WS5, dùng làm input cho prompt WS6."
      }
    },
    "required": ["pricing_signals"]
  }
}
```

---

## 2. Task prompt từng workstream

Mọi prompt dưới đây dùng chung Bối cảnh và điều kiện đóng khung như WS3 (§4.2 file gốc):

```
Bối cảnh: Đang xây dịch vụ đào tạo AI tạo sinh cho SME và nhà cung cấp FDI tại Việt Nam,
mô hình "đào tạo → xây dựng → vận hành AI tự hành".
```

### WS2 — Đối thủ (chỉ phần desk-research công khai)

> Phần gửi yêu cầu báo giá giả danh khách hàng do người thật thực hiện riêng, KHÔNG thuộc
> phạm vi agent này.

```
Nhiệm vụ nghiên cứu:
1. Với từng đối thủ trong 3 nhóm sau, tìm giá niêm yết công khai (nếu có), mô tả chương
   trình/syllabus công khai, định vị marketing, và đánh giá/review công khai (Google,
   Facebook, LinkedIn):
   - Nhóm đào tạo: MindX, FUNiX, Skills Bridge, hocvienai, và ít nhất 1-2 trung tâm đào tạo
     AI địa phương khác đang hoạt động.
   - Nhóm nền tảng/triển khai: FPT.AI, một đối tác Microsoft tại VN (vd PACISOFT), một
     agency chatbot/automation nhỏ.
   - Nhóm cao cấp (khung tham chiếu): FPT Digital hoặc một hãng tư vấn chuyển đổi số AI.
2. Với mỗi đối thủ, suy luận thêm nếu có thể: số giờ chương trình, tỉ lệ lý thuyết/thực
   hành, có capstone/chứng chỉ/đánh giá trước-sau không, có theo dõi sau khóa không.
3. Ghi rõ đối thủ nào KHÔNG công khai giá/chi tiết chương trình — bản thân điều này là một
   phát hiện (thị trường thiếu minh bạch giá), đưa vào "key_findings", không bỏ qua.

Trả lời theo đúng schema JSON đã cấp qua tool submit_research_findings. Đưa vào "gaps" mọi
thông tin cần báo giá thật để xác nhận (nằm ngoài phạm vi agent này).
```

### WS4 — Chi phí nhân lực & năng lực giao hàng (chỉ phần giá công khai)

```
Nhiệm vụ nghiên cứu:
1. Quét mức giá công khai cho các vai trò: trainer AI part-time (VND/buổi), AI
   engineer/automation builder (lương tháng hoặc giá freelance/dự án), instructional
   designer — nguồn: LinkedIn, TopCV, VietnamWorks, ITviec, job posting công khai.
2. Ước lượng quy mô nguồn cung: có bao nhiêu profile công khai ở Hà Nội/TP.HCM tự nhận có
   kỹ năng "AI training" / "prompt engineering" / "automation builder" (ước lượng qua số
   kết quả tìm kiếm, không cần liệt kê từng người).
3. Tổng hợp chi phí công khai của stack công cụ giao hàng: LMS phổ biến, nền tảng automation
   (n8n, Make), gói AI doanh nghiệp (ChatGPT Team, Microsoft Copilot, Claude for Work), chi
   phí hosting agent cơ bản.

Trả lời theo đúng schema JSON đã cấp qua tool submit_research_findings. Đưa vào "gaps": giá
thật đã chốt với trainer/freelancer cụ thể (cần liên hệ trực tiếp, ngoài phạm vi agent này),
và tốc độ/chi phí thật của mô hình train-the-trainer.
```

### WS5 — Pháp lý & tuân thủ

```
Nhiệm vụ nghiên cứu:
1. Tóm tắt Luật AI 134/2025 (hiệu lực 1/3/2026): nghĩa vụ cụ thể áp dụng cho "nhà cung cấp
   dịch vụ AI" — phân loại rủi ro, yêu cầu minh bạch, trách nhiệm khi agent gây lỗi cho
   khách hàng, có cơ chế sandbox/ưu đãi nào áp dụng được cho một startup nhỏ không.
2. Tóm tắt khung bảo vệ dữ liệu cá nhân HIỆN HÀNH — Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15
   + Nghị định 356/2025/NĐ-CP (cùng hiệu lực 1/1/2026, đã THAY THẾ Nghị định 13/2023 — cập
   nhật theo WS5, nguồn Bộ Công an): khi xây agent chạm vào dữ liệu khách hàng của khách (CRM,
   hội thoại CSKH) thì có cần hợp đồng xử lý dữ liệu (DPA) không, yêu cầu lưu trữ/xóa dữ liệu ra sao.
3. Liệt kê điều khoản mẫu cần có trong hợp đồng dịch vụ AI (giới hạn trách nhiệm khi AI trả
   lời sai, SLA, sở hữu tài sản số bàn giao) — dựa trên văn bản luật/thông lệ, KHÔNG bịa điều
   khoản không có căn cứ.

Trả lời theo đúng schema JSON đã cấp qua tool submit_research_findings. Đưa vào "gaps": buổi
tư vấn luật sư thật (ngoài phạm vi agent), hợp đồng mẫu thực tế của đối thủ (chờ lấy từ WS2
nếu có được).
```

### WS7a — Stack công nghệ AI tự hành (so sánh; KHÔNG gồm use-case scoring — đó là WS7b)

```
Nhiệm vụ nghiên cứu:
1. So sánh 3 lớp công nghệ khả thi cho Việt Nam theo tiêu chí [chi phí/tháng/khách, độ tin
   cậy, khả năng xử lý tiếng Việt, ai vận hành được (kỹ năng cần có), rủi ro khóa chặt/lock-in]:
   - No-code/low-code: n8n, Make, Microsoft Copilot Studio, Zalo OA + mini app.
   - Framework code: LangGraph, CrewAI, Claude API/Agent SDK.
   - Nền tảng nội địa: FPT AI Agents, C-OpenAI (hoặc tương đương hiện có).
2. Tìm benchmark quốc tế: agency automation/AI ở Mỹ và Đông Nam Á đang đóng gói "managed
   agent" thế nào — mô hình giá, tỉ lệ churn/gia hạn công khai (nếu có).
3. Tìm chuẩn vận hành công khai: mẫu SLA cho dịch vụ AI agent, thông lệ giám sát
   human-in-the-loop, cách nhà cung cấp tính chi phí token/hạ tầng cho mỗi khách.

Trả lời theo đúng schema JSON đã cấp qua tool submit_research_findings. Đưa vào "gaps": chi
phí vận hành THẬT (chỉ có được từ 2 prototype tự dựng, ngoài phạm vi agent này).
```

### WS6 — Kinh tế đơn vị & mô hình kinh doanh (Wave 2a — chạy một mình, KHÔNG song song với WS7b)

```
Bối cảnh bổ sung: Dữ liệu giá đã được Orchestrator tổng hợp từ Wave 1, chèn ở khối
PRICING_SIGNALS bên dưới. Dùng số liệu này làm nền — KHÔNG tự bịa giá nếu thiếu, ghi vào
"gaps".

PRICING_SIGNALS: {{pricing_signals — điền bởi Orchestrator từ submit_wave1_review}}

Nhiệm vụ nghiên cứu / tính toán:
1. Từ PRICING_SIGNALS (giá đối thủ từ WS2, chi phí nhân lực từ WS4, chi phí tuân thủ từ
   WS5), dựng mô hình tài chính sơ bộ cho 3 dòng doanh thu: Đào tạo (cohort/người), Xây dựng
   (dự án giá cố định), Vận hành AI tự hành (thuê bao tháng).
2. Với mỗi dòng: ước tính giá bán, giá vốn, gross margin, thời gian hoàn vốn 1 khách — gắn
   rõ "confidence" vì đây là proxy desk-research chưa kiểm chứng thật (đa số nên là
   medium/low trừ khi có ≥2 nguồn độc lập).
3. Chạy 3 kịch bản đơn giản (thận trọng/cơ sở/lạc quan), ước tính điểm hòa vốn theo số khách.
4. BẮT BUỘC: tính "budget_ceiling_van_hanh_thang" — chi phí vận hành tối đa/tháng/khách mà
   mô hình cho phép trong dòng "Vận hành AI tự hành" để vẫn đạt gross margin ≥60%. Đặt số
   này trong trường "numbers" với đúng tên metric trên — đây là input bắt buộc cho WS7b chạy
   sau.

Trả lời theo đúng schema JSON đã cấp qua tool submit_research_findings. Ghi "gaps" là danh
sách số liệu cần WS1 (phỏng vấn thật) xác nhận trước khi tin vào mô hình này.
```

### WS7b — Chấm điểm use case AI tự hành (Wave 2b — chạy SAU WS6, dùng output thật của WS6)

```
Bối cảnh bổ sung: BUDGET_CEILING bên dưới được trích từ trường
"numbers.budget_ceiling_van_hanh_thang" trong output THẬT của WS6 — không phải số ước lượng.

BUDGET_CEILING: {{budget_ceiling_van_hanh_thang — điền bởi Orchestrator từ output WS6}}

Nhiệm vụ nghiên cứu:
1. Chấm điểm 8-10 use case tự động hóa cho SME Việt Nam (CSKH đa kênh, chốt đơn, đối soát
   kế toán, tuyển dụng sơ loại, báo cáo tự động, theo dõi công nợ, và tối thiểu 2 use case
   khác bạn tìm thấy phù hợp) theo công thức [giá trị tiết kiệm ước tính/tháng × độ khó
   triển khai (thấp/vừa/cao) × chi phí vận hành ước tính/tháng].
2. Với mỗi use case, so sánh chi phí vận hành ước tính với BUDGET_CEILING — đánh dấu use
   case nào NẰM TRONG ngân sách trần, use case nào vượt.
3. Chọn ra 3 use case chủ lực có điểm cao nhất VÀ nằm trong ngân sách trần.

Trả lời theo đúng schema JSON đã cấp qua tool submit_research_findings.
```

---

## 3. Tool tổng hợp cuối — `submit_synthesis` (chưa từng được định nghĩa trong file gốc)

File gốc §6 gọi `tools=[SUBMIT_SYNTHESIS_TOOL]` nhưng chưa bao giờ định nghĩa schema này. Bổ
sung:

```json
{
  "name": "submit_synthesis",
  "description": "Nộp báo cáo tổng hợp cuối cùng sau khi rà soát toàn bộ kết quả các workstream.",
  "input_schema": {
    "type": "object",
    "properties": {
      "cross_workstream_contradictions": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "description": {"type": "string"},
            "workstreams_involved": {"type": "array", "items": {"type": "string"}},
            "resolution_or_open_question": {"type": "string"}
          },
          "required": ["description", "workstreams_involved"]
        }
      },
      "unified_report": {
        "type": "string",
        "description": "Báo cáo liên-workstream dạng văn xuôi — nối insight giữa các workstream, không liệt kê rời rạc theo agent."
      },
      "dashboard_scores": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "metric_name": {"type": "string"},
            "estimated_value": {"type": "string"},
            "threshold_go": {"type": "string"},
            "status": {"type": "string", "enum": ["GO", "NO-GO", "insufficient_evidence"]},
            "confidence": {"type": "string", "enum": ["high", "medium", "low"]}
          },
          "required": ["metric_name", "status", "confidence"]
        }
      },
      "overall_gate_recommendation": {"type": "string", "enum": ["GO", "REPOSITION", "NO-GO"]},
      "human_action_required": {
        "type": "array",
        "items": {"type": "string"},
        "description": "Việc bắt buộc con người làm tiếp vì desk research không bù đắp được (phỏng vấn, gọi báo giá thật, tư vấn luật sư...)."
      }
    },
    "required": ["unified_report", "dashboard_scores", "overall_gate_recommendation", "human_action_required"]
  }
}
```

`dashboard_scores` nên map trực tiếp vào bảng "Dashboard chỉ số tổng" trong
`ke-hoach-research-dich-vu-ai.md` (8 chỉ số, luật ≥6/8 GO / 4-5/8 reposition / ≤3/8 NO-GO) —
`overall_gate_recommendation` là kết quả áp luật đó, không phải phán đoán tự do của Orchestrator.
