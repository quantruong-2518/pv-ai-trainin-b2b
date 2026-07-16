# Kiến trúc Hệ thống Multi-Agent: Opus Điều phối × Sonnet Nghiên cứu
### Áp dụng cho 7 workstream trong "Kế hoạch Research Dịch vụ AI Doanh nghiệp"

---

## 0. Giới hạn cần thừa nhận trước tiên

Không phải cả 7 workstream đều tự động hóa được bằng agent. Việc này quyết định thiết kế:

| Workstream | Tự động hóa được bằng AI agent? |
|---|---|
| WS1 — Phỏng vấn khách hàng thật | **KHÔNG.** Đây là human-in-the-loop bắt buộc — không AI nào thay được việc bạn ngồi nói chuyện với 20 chủ doanh nghiệp. Agent chỉ hỗ trợ: viết script phỏng vấn, tổng hợp/mã hóa (coding) bản ghi sau khi bạn phỏng vấn xong. |
| WS1B — Khảo sát định lượng | Một phần. Agent thiết kế bảng hỏi + phân tích kết quả, nhưng việc phát tán khảo sát vẫn cần bạn/kênh thật. |
| WS2 — Mystery shopping | Một phần. Agent desk-research giá công khai + review công khai, nhưng **gửi yêu cầu báo giá giả danh khách hàng vẫn phải là người** (đóng vai khách hàng qua email/điện thoại thật). |
| WS3 — Chuẩn năng lực quốc tế | **Có.** Desk research thuần túy, agent làm tốt. |
| WS4 — Chi phí nhân lực | Một phần. Agent quét giá thị trường công khai (LinkedIn, job posting), nhưng phỏng vấn/chốt giá thật với trainer cụ thể vẫn cần người. |
| WS5 — Pháp lý | Một phần. Agent tổng hợp văn bản luật, nhưng tư vấn luật sư thật không thay được. |
| WS6 — Kinh tế đơn vị | **Có**, nhưng phụ thuộc số liệu đầu vào từ WS1/2/4/5 — càng nhiều input là "desk research proxy" (chưa kiểm chứng thật) thì mô hình càng chỉ mang tính giả định. |
| WS7 — Stack AI tự hành | **Có** cho phần so sánh công nghệ; **không** cho phần "tự dựng prototype đo chi phí thật" — cái đó cần bạn code tay. |

→ Hệ thống multi-agent dưới đây tăng tốc **desk research** (WS2, WS3, WS4-phần-giá-công-khai, WS5, WS7) và **tổng hợp/tính toán** (WS6). Nó không thay thế WS1 và các bước "người thật nói chuyện với người thật". Nếu kỳ vọng agent tự chạy toàn bộ 12 tuần mà không cần bạn phỏng vấng ai — kỳ vọng đó sai, và cần điều chỉnh trước khi đầu tư công sức dựng hệ thống.

---

## 1. Sơ đồ tổng quan (dependency DAG theo wave)

```
                         ┌───────────────────────────────┐
                         │      OPUS — ORCHESTRATOR       │
                         │  claude-opus-4-8, temp 0.2      │
                         │  dispatch › review › tổng hợp   │
                         └───────────────┬─────────────────┘
                                         │  WAVE 1 — dispatch song song
                                         │  (độc lập với nhau)
        ┌───────────┬───────────┬────────┼────────┬───────────┐
        ▼           ▼           ▼                 ▼           ▼
      WS2         WS3         WS4               WS5         WS7a
   (Sonnet)     (Sonnet)     (Sonnet)          (Sonnet)    (Sonnet)
  mystery-shop  competency  chi phí nhân      pháp lý     stack AI
  desk-research  framework   lực (giá công     tuân thủ    tự hành
                             khai)                         (so sánh)
        │           │           │                 │           │
        └───────────┴─────┬─────┴─────────────────┴───────────┘
                           │  kết quả JSON (data contract §3)
                           ▼
                ┌─────────────────────┐
                │  OPUS review Wave 1  │
                │  · phát hiện mâu     │
                │    thuẫn giữa agent  │
                │  · chọn input cho    │
                │    Wave 2            │
                └──────────┬───────────┘
                           │  WAVE 2 — dispatch (phụ thuộc Wave 1)
                    ┌──────┴───────┐
                    ▼              ▼
                  WS6            WS7b
               (Sonnet)        (Sonnet)
             unit economics   use-case scoring
             (dùng giá từ      cho AI tự hành
              WS2/4/5)         (dùng ngân sách
                                từ WS6)
                    │              │
                    └──────┬───────┘
                           ▼
                ┌───────────────────────┐
                │   OPUS — TỔNG HỢP     │
                │  · merge toàn bộ       │
                │  · chấm dashboard gate │
                │  · viết báo cáo cuối   │
                └───────────────────────┘
```

**Vì sao chia wave chứ không chạy 7 agent hoàn toàn song song:** WS6 cần giá từ WS2/WS4/WS5 để tính unit economics; WS7 (phần use-case scoring) cần ngân sách khả thi từ WS6. Chạy song song toàn bộ sẽ khiến WS6/WS7 tự bịa số thay vì dùng số thật từ các agent khác. WS1 nằm ngoài DAG vì không tự động hóa được — chạy độc lập, thủ công, kết quả nạp tay vào Orchestrator khi có.

---

## 2. Phân vai & lựa chọn model

| Vai trò | Model đề xuất | Lý do |
|---|---|---|
| Orchestrator | `claude-opus-4-8` | Cần suy luận liên-workstream, phát hiện mâu thuẫn tinh vi, giữ nhất quán khi tổng hợp báo cáo dài — đúng thế mạnh của Opus. |
| Research Agent (mỗi workstream) | `claude-sonnet-5` | Tác vụ desk-research + tool-use (web_search) có cấu trúc rõ, Sonnet đủ mạnh, nhanh và rẻ hơn nhiều khi chạy song song 5 agent cùng lúc. |
| (Tùy chọn) Pre-filter rẻ | `claude-haiku-4-5-20251001` | Nếu muốn lọc/rút gọn kết quả web_search thô trước khi đưa vào Sonnet, dùng Haiku cho bước trung gian rẻ tiền. |

**Nhiệt độ (temperature):** Orchestrator nên set thấp (0.1–0.3) để tổng hợp nhất quán, ít "sáng tạo" thêm số liệu. Research Agent có thể để mặc định hoặc 0.3–0.5.

---

## 3. Data contract — JSON schema chuẩn giao tiếp giữa các agent

Đây là hợp đồng dữ liệu bắt buộc mọi Research Agent phải tuân theo, để Orchestrator có thể merge tự động thay vì đọc văn xuôi tự do.

```json
{
  "workstream_id": "WS3",
  "workstream_name": "Chuẩn năng lực & thiết kế sư phạm",
  "key_findings": [
    {
      "finding": "Câu khẳng định cụ thể, có thể kiểm chứng",
      "evidence": "Số liệu/trích dẫn ngắn hỗ trợ",
      "source_url": "https://...",
      "confidence": "high | medium | low"
    }
  ],
  "numbers": [
    {"metric": "Giá trung bình khóa AI literacy", "value": "5", "unit": "triệu VND/người", "source": "..."}
  ],
  "gaps": ["Điều desk research KHÔNG trả lời được — cần primary research (phỏng vấn/khảo sát)"],
  "contradictions_internal": ["Mâu thuẫn giữa 2 nguồn mà chính agent này tìm thấy"],
  "recommendation": "1 khuyến nghị hành động cụ thể",
  "gate_signal": {
    "metric_name": "Tên chỉ số khớp với dashboard gate trong kế hoạch gốc",
    "estimated_value": "Giá trị ước tính",
    "confidence": "high | medium | low"
  }
}
```

**Nguyên tắc quan trọng: KHÔNG ép model trả JSON qua văn bản tự do.** Cách đáng tin cậy hơn nhiều là định nghĩa schema này thành một **tool** (function calling) và để model gọi tool đó sau khi đã web_search xong — API sẽ trả `input` đã là object JSON hợp lệ, không cần parse từ chuỗi text (tránh lỗi markdown code-fence, JSON hỏng cú pháp). Xem code mẫu §6.

---

## 4. Prompt templates

### 4.1 System prompt — Research Agent (dùng chung cho mọi workstream)

```
Bạn là một Research Agent trong một hệ thống nghiên cứu thị trường đa tác tử.
Bạn CHỈ chịu trách nhiệm cho MỘT workstream được giao — không lấn sang phạm vi khác.

Quy tắc bắt buộc:
1. Dùng công cụ web_search để tìm bằng chứng thật trước khi kết luận. Không suy đoán khi
   chưa có nguồn.
2. Với mọi phát hiện, gắn nguồn (URL) và mức độ tin cậy (high/medium/low). "high" chỉ dùng
   khi có ≥2 nguồn độc lập đồng thuận hoặc nguồn chính thức (báo cáo chính phủ, số liệu do
   chính công ty công bố).
3. Nếu không tìm đủ bằng chứng cho một câu hỏi trong đề bài, liệt kê vào "gaps" — KHÔNG bịa
   số để lấp chỗ trống.
4. Nếu tìm thấy 2 nguồn mâu thuẫn nhau, ghi cả hai vào "contradictions_internal", đừng tự ý
   chọn một bên.
5. Khi đã nghiên cứu xong, gọi tool "submit_research_findings" với dữ liệu đúng schema được
   cấp — đây là hành động BẮT BUỘC cuối cùng, không kết thúc bằng văn bản tự do.
6. Tuân thủ giới hạn bản quyền: paraphrase, không trích dẫn nguyên văn quá 1 câu ngắn/nguồn.
```

### 4.2 User prompt template (điền theo từng workstream, ví dụ WS3)

```
WORKSTREAM: WS3 — Chuẩn năng lực & thiết kế sư phạm quốc tế

Bối cảnh: Đang xây dịch vụ đào tạo AI tạo sinh cho SME và nhà cung cấp FDI tại Việt Nam,
mô hình "đào tạo → xây dựng → vận hành AI tự hành".

Nhiệm vụ nghiên cứu:
1. Tìm và tóm tắt các khung năng lực AI chuẩn quốc tế: UNESCO AI Competency Framework
   (2024), EU AI Act Điều 4 (AI literacy), SFIA 9, DigComp 2.2, Singapore SkillsFuture.
2. Mổ xẻ cấu trúc của 3-5 chương trình đào tạo AI doanh nghiệp hàng đầu (Section, Reforge,
   AWS Skill Builder, Microsoft Copilot Academy, Google AI Essentials): modality, cách
   assessment, mô hình giá nếu công khai.
3. Tìm cách các đơn vị giỏi đo ROI đào tạo (Kirkpatrick 4 cấp, Phillips ROI) — cụ thể cách
   đo cấp 3 (thay đổi hành vi) và cấp 4 (kết quả kinh doanh).

Trả lời theo đúng schema JSON đã cấp qua tool submit_research_findings.
```

*(Các workstream còn lại dùng cùng cấu trúc "Bối cảnh → Nhiệm vụ đánh số → yêu cầu schema", nội dung nhiệm vụ lấy trực tiếp từ mục "Tìm gì" của từng workstream trong file kế hoạch gốc `ke-hoach-research-dich-vu-ai.md`.)*

### 4.3 System prompt — Orchestrator

```
Bạn là Orchestrator của một hệ thống nghiên cứu đa tác tử. Bạn nhận đầu ra JSON có cấu trúc
từ nhiều Research Agent, mỗi agent phụ trách một workstream độc lập.

Nhiệm vụ của bạn, THEO ĐÚNG THỨ TỰ:
1. Rà soát chéo (cross-check) toàn bộ "key_findings" giữa các agent — tìm mâu thuẫn giữa
   WORKSTREAM này với WORKSTREAM khác (khác với "contradictions_internal" mà agent tự tìm
   trong phạm vi của nó).
2. Với mỗi "gate_signal", đánh giá xem bằng chứng đủ mạnh để chấm gate hay chưa (dựa trên
   "confidence" và số lượng nguồn). Nếu confidence phần lớn là "low" → gate đó CHƯA đủ căn
   cứ, phải nêu rõ cần primary research bù đắp.
3. Tổng hợp thành MỘT báo cáo thống nhất — không liệt kê tuần tự từng agent, mà VIẾT LẠI
   thành insight liên-workstream (ví dụ: nối "giá đối thủ" từ WS2 với "chi phí nhân lực" từ
   WS4 để ra kết luận về margin, thay vì trình bày rời rạc).
4. Liệt kê rõ ràng những khoảng trống mà KHÔNG agent nào bù đắp được bằng desk research —
   đây là danh sách việc bắt buộc con người phải làm tiếp (phỏng vấn, gọi báo giá thật...).
5. Gọi tool "submit_synthesis" với kết quả cuối.

Giữ giọng điềm tĩnh, dựa trên bằng chứng, không tô hồng. Nếu dữ liệu đầu vào yếu, nói thẳng
là yếu.
```

---

## 5. Orchestration logic (pseudocode)

```python
# Giả lập bằng Python, chạy NGOÀI môi trường chat này với API key riêng của bạn

async def run_pipeline():
    # WAVE 1 — 5 agent độc lập, chạy song song
    wave1_tasks = [
        run_research_agent("WS2", prompt_ws2),
        run_research_agent("WS3", prompt_ws3),
        run_research_agent("WS4", prompt_ws4),
        run_research_agent("WS5", prompt_ws5),
        run_research_agent("WS7a", prompt_ws7a),   # phần so sánh stack
    ]
    wave1_results = await asyncio.gather(*wave1_tasks, return_exceptions=True)
    wave1_results = handle_retries(wave1_results)   # xem §7

    # OPUS review Wave 1 trước khi dispatch Wave 2 — quyết định input cho WS6/WS7b
    wave1_review = await run_orchestrator_review(wave1_results, mode="pre-wave2")

    # WAVE 2 — phụ thuộc kết quả Wave 1
    wave2_tasks = [
        run_research_agent("WS6", prompt_ws6.format(inputs=wave1_review.pricing_signals)),
        run_research_agent("WS7b", prompt_ws7b.format(budget=wave1_review.budget_ceiling)),
    ]
    wave2_results = await asyncio.gather(*wave2_tasks, return_exceptions=True)
    wave2_results = handle_retries(wave2_results)

    # WS1 nạp tay — kết quả phỏng vấn thật do người dùng cung cấp, không tự động hóa
    ws1_manual_input = load_manual_ws1_results()  # đọc từ file bạn tự điền sau phỏng vấn

    # TỔNG HỢP CUỐI
    final_report = await run_orchestrator_final(
        all_results=wave1_results + wave2_results + [ws1_manual_input]
    )
    return final_report
```

---

## 6. Mã nguồn thực thi mẫu (chạy ngoài chat, dùng API key riêng của bạn)

```python
import anthropic
import asyncio

client = anthropic.AsyncAnthropic()  # đọc ANTHROPIC_API_KEY từ biến môi trường

# --- Định nghĩa tool ép cấu trúc output (thay vì xin JSON qua văn bản tự do) ---
SUBMIT_FINDINGS_TOOL = {
    "name": "submit_research_findings",
    "description": "Nộp kết quả nghiên cứu cuối cùng theo schema chuẩn.",
    "input_schema": {
        "type": "object",
        "properties": {
            "workstream_id": {"type": "string"},
            "key_findings": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "finding": {"type": "string"},
                        "evidence": {"type": "string"},
                        "source_url": {"type": "string"},
                        "confidence": {"type": "string", "enum": ["high", "medium", "low"]}
                    },
                    "required": ["finding", "confidence"]
                }
            },
            "numbers": {"type": "array", "items": {"type": "object"}},
            "gaps": {"type": "array", "items": {"type": "string"}},
            "contradictions_internal": {"type": "array", "items": {"type": "string"}},
            "recommendation": {"type": "string"},
            "gate_signal": {"type": "object"}
        },
        "required": ["workstream_id", "key_findings", "gaps", "recommendation"]
    }
}

async def run_research_agent(workstream_id: str, task_prompt: str) -> dict:
    response = await client.messages.create(
        model="claude-sonnet-5",
        max_tokens=4000,
        temperature=0.3,
        system=RESEARCH_AGENT_SYSTEM_PROMPT,   # nội dung §4.1
        tools=[
            {"type": "web_search_20250305", "name": "web_search"},
            SUBMIT_FINDINGS_TOOL
        ],
        tool_choice={"type": "auto"},   # cho phép model tự quyết: search trước, submit sau
        messages=[{"role": "user", "content": task_prompt}]
    )
    # Tìm block tool_use tên "submit_research_findings" — input đã là object, không cần parse
    for block in response.content:
        if block.type == "tool_use" and block.name == "submit_research_findings":
            return block.input
    raise ValueError(f"{workstream_id}: model không gọi tool submit — cần retry/kiểm tra prompt")


async def run_orchestrator_final(all_results: list[dict]) -> dict:
    response = await client.messages.create(
        model="claude-opus-4-8",
        max_tokens=8000,
        temperature=0.2,
        system=ORCHESTRATOR_SYSTEM_PROMPT,   # nội dung §4.3
        tools=[SUBMIT_SYNTHESIS_TOOL],
        tool_choice={"type": "tool", "name": "submit_synthesis"},  # ép gọi tool, không cần search
        messages=[{
            "role": "user",
            "content": f"Đây là kết quả JSON từ {len(all_results)} research agent:\n\n"
                       f"{all_results}"
        }]
    )
    for block in response.content:
        if block.type == "tool_use" and block.name == "submit_synthesis":
            return block.input
    raise ValueError("Orchestrator không gọi tool submit_synthesis")
```

**Vì sao dùng `tool_choice: "auto"` cho Research Agent nhưng `tool_choice: {"type": "tool", ...}` (ép buộc) cho Orchestrator:** Research Agent cần tự do gọi `web_search` nhiều lần trước khi submit, nên không thể ép tool ngay từ đầu. Orchestrator thì không cần search — chỉ tổng hợp dữ liệu đã có — nên ép gọi tool ngay để đảm bảo 100% có output cấu trúc, không rủi ro model "quên" gọi tool.

---

## 7. Vận hành: chi phí, rate limit, lỗi

- **Ước tính chi phí/lượt chạy đủ 7 workstream** (rough, còn tùy độ dài search): mỗi Research Agent thường tốn 3–6 lượt web_search + vài nghìn token input/output → tổng 7 agent + 2 lượt Orchestrator review nằm trong khoảng vài USD/lần chạy toàn bộ pipeline. Rẻ hơn nhiều so với thuê research analyst, nhưng KHÔNG miễn phí nếu chạy lặp lại nhiều lần để thử prompt.
- **Retry & lỗi:** luôn bọc try/except quanh mỗi agent; nếu một agent lỗi (rate limit, timeout, hoặc quên gọi tool), retry tối đa 2 lần với backoff, sau đó đánh dấu workstream đó là "cần chạy tay" thay vì để cả pipeline treo.
- **Rate limit:** chạy Wave 1 song song 5 agent có thể chạm rate limit theo tier tài khoản — nên có semaphore giới hạn số request đồng thời (ví dụ tối đa 3–4 cùng lúc) nếu tài khoản ở tier thấp.
- **Không tự tin tuyệt đối vào output:** vì đây là **desk research do AI tổng hợp**, bản chất vẫn kế thừa rủi ro của web_search (nguồn SEO thấp chất lượng, tin cũ). Orchestrator được thiết kế để gắn "confidence" và liệt kê "gaps" chính vì lý do này — luôn đọc phần "gaps" trước khi tin vào "key_findings".

---

## 8. Giới hạn của bản demo chạy ngay trong chat này (so với triển khai thật ở trên)

Chat này (claude.ai) cho phép artifact gọi thẳng `api.anthropic.com` mà không cần bạn nhập API key — nhưng **nền tảng sandbox giới hạn model cho mọi cuộc gọi trong artifact là `claude-sonnet-4-6`**, bất kể vai trò được gán là "Orchestrator" hay "Research Agent" trong thiết kế. Nghĩa là:

- Bản demo sau đây **chạy thật** (gọi API thật, web_search thật, tool-use thật) — không phải giả lập.
- Nhưng **cả "Opus Orchestrator" lẫn "Sonnet Research Agent" trong demo đều thực thi trên cùng một model** do giới hạn sandbox, không phải Opus 4.8 + Sonnet 5 như thiết kế ở trên.
- Nếu bạn triển khai script Python ở §6 với API key riêng ngoài môi trường này, bạn **mới thực sự** dùng đúng Opus cho Orchestrator và Sonnet cho Research Agent như thiết kế.

Bản demo dưới đây dùng để **kiểm chứng cơ chế** (dispatch song song → data contract → review chéo → tổng hợp) — không phải để chạy nghiên cứu thật thay bạn.
