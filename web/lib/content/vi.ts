import type { SiteContent } from "./types";

export const vi: SiteContent = {
  meta: {
    projectName: "AI Training B2B",
    tagline:
      "Nghiên cứu validate dịch vụ đào tạo AI cho SME và nhà cung cấp tier-2/3 FDI tại Việt Nam — mô hình bậc thang “đào tạo → xây dựng → vận hành AI tự hành”.",
    updatedAt: "16/07/2026",
    disclaimer:
      "Kết quả hiện tại là desk research do multi-agent tổng hợp — CHƯA qua kiểm chứng khách hàng thật (WS1). Dùng để định hướng, không dùng để chốt giá hay pilot.",
  },

  nav: [
    { slug: "", label: "Tổng quan" },
    { slug: "lo-trinh", label: "Lộ trình" },
    { slug: "hien-trang", label: "Hiện trạng" },
    { slug: "khung-chuong-trinh", label: "Khung chương trình" },
  ],

  common: {
    sourceLabel: "Nguồn",
    statusLabels: {
      go: "GO",
      insufficient: "Chưa đủ căn cứ",
      pending: "Chờ dữ liệu",
    },
    automationLabels: {
      full: "Tự động hóa được",
      partial: "Một phần",
      none: "Cần người thật",
    },
    langNote: "Đa ngôn ngữ — hiện có tiếng Việt, English sẽ bổ sung sau.",
    footerNote:
      "Trang tổng hợp trạng thái nghiên cứu. Số liệu desk research, phần lớn ở mức tin cậy thấp/trung bình.",
  },

  overview: {
    eyebrow: "Đang tìm hiểu gì",
    title: "Một dịch vụ đào tạo AI có bằng chứng số đứng sau",
    lead: "Mục tiêu sau 10–12 tuần: đủ CON SỐ để ra 3 quyết định — chọn phân khúc nào, đóng gói & định giá ra sao, và lộ trình nâng cấp lên dịch vụ AI tự hành có khả thi không.",
    goal: "Không đi đọc cho biết. Mỗi workstream phải trả về một ngưỡng số để ra quyết định GO / NO-GO.",
    stats: [
      { value: "7", label: "Workstream", hint: "WS1–WS7, chia 2 wave" },
      { value: "5", label: "Giả thuyết cốt lõi", hint: "H1–H5, có ngưỡng kiểm chứng" },
      { value: "3", label: "Cổng quyết định", hint: "G1 · G2 · G3" },
      { value: "8", label: "Chỉ số dashboard", hint: "Luật ≥6/8 → GO" },
    ],
    icpTitle: "Hai chân dung khách hàng mục tiêu",
    icp: [
      {
        name: "SME dịch vụ / bán lẻ",
        detail:
          "20–200 nhân sự, ngành bán lẻ, F&B, dịch vụ, thương mại, logistics nhỏ. Người quyết định: CEO/COO.",
      },
      {
        name: "Nhà cung cấp tier-2/3 cho FDI",
        detail:
          "Giám đốc nhà máy / trưởng phòng sản xuất tại Bắc Ninh, Thái Nguyên, Hải Phòng, Bình Dương. Nhu cầu tự động hóa + đào tạo song ngữ.",
      },
    ],
    principle:
      "Nguyên tắc vận hành: không có ngưỡng số = không phải research, chỉ là đọc cho biết.",
    hypothesesTitle: "5 giả thuyết đang kiểm chứng",
    hypothesesLead:
      "Viết ra trước khi research, để đi kiểm chứng chứ không đi tìm bằng chứng ủng hộ mình.",
    hypotheses: [
      {
        id: "H1",
        statement:
          "SME dịch vụ/bán lẻ 20–200 nhân sự sẵn sàng chi ≥50 triệu/năm cho đào tạo AI nếu có cam kết đo ROI.",
        metric: "% có pain rõ + đã từng chi tiền; % nêu được ngân sách ≥50tr/năm",
        threshold: "≥50% có pain rõ; ≥40% nêu ngân sách cụ thể",
        owner: "WS1A + WS1B",
      },
      {
        id: "H2",
        statement:
          "≥30% khách đào tạo sẽ chuyển đổi lên dịch vụ xây dựng/vận hành trong 6 tháng.",
        metric: "Tỉ lệ chuyển đổi đào tạo → dịch vụ tiếp theo",
        threshold: "≥25% trong mô hình; xác nhận thật tại pilot",
        owner: "WS6 → G3",
      },
      {
        id: "H3",
        statement:
          "Nhà cung cấp tier-2/3 cho FDI có ngân sách 200–500 triệu cho tự động hóa + đào tạo song ngữ.",
        metric: "% nêu được ngân sách trong khung này khi phỏng vấn",
        threshold: "≥40% nêu được ngân sách cụ thể",
        owner: "WS1A",
      },
      {
        id: "H4",
        statement:
          "Có thể tuyển/hợp tác trainer AI part-time ≤2 triệu/buổi mà vẫn giữ chất lượng.",
        metric: "Số trainer tuyển được / 4 tuần; chi phí giao 1 cohort trên giá bán",
        threshold: "≥3 trainer đạt chuẩn/4 tuần; chi phí ≤40% giá bán",
        owner: "WS4",
      },
      {
        id: "H5",
        statement:
          "Một agent tự hành cho SME vận hành với chi phí ≤5 triệu/tháng, khách chịu trả ≥10 triệu/tháng.",
        metric: "Chi phí vận hành thật/tháng so với giá thuê bao khách chịu trả",
        threshold: "Chi phí vận hành ≤ 1/2 giá thuê bao",
        owner: "WS7 (prototype đo thật)",
      },
    ],
  },

  roadmap: {
    eyebrow: "Lộ trình",
    title: "12 tuần, 7 workstream, 2 wave, 3 cổng quyết định",
    lead: "Desk research được tự động hóa bằng multi-agent (2 wave có phụ thuộc). Phần phỏng vấn khách thật và mystery shopping vẫn phải do người làm.",
    workstreamsTitle: "7 workstream",
    workstreams: [
      {
        id: "WS1",
        name: "Cầu thị trường — phỏng vấn & khảo sát khách thật",
        summary:
          "12–15 SME + 5–8 nhà cung cấp FDI. Pain thật, ngân sách thật, phản ứng giá. Quan trọng nhất — mọi thứ khác phụ thuộc vào đây.",
        automation: "none",
        wave: "Thủ công",
      },
      {
        id: "WS2",
        name: "Đối thủ — mystery shopping & mổ xẻ chương trình",
        summary:
          "Giá thật, syllabus, trải nghiệm bán hàng của 8–10 đối thủ. Phần desk (giá công khai) tự động; phần báo giá giả danh do người làm.",
        automation: "partial",
        wave: "Wave 1",
      },
      {
        id: "WS3",
        name: "Chuẩn năng lực & thiết kế sư phạm quốc tế",
        summary:
          "UNESCO, EU AI Act Điều 4, SFIA 9, DigComp, SkillsFuture. Mổ xẻ 5 chương trình hàng đầu. Nền của competency map.",
        automation: "full",
        wave: "Wave 1",
      },
      {
        id: "WS4",
        name: "Năng lực giao hàng & thị trường nhân lực",
        summary:
          "Giá trainer, AI engineer, automation builder; chi phí stack công cụ. Phần giá công khai tự động; chốt giá thật cần liên hệ trực tiếp.",
        automation: "partial",
        wave: "Wave 1",
      },
      {
        id: "WS5",
        name: "Pháp lý & tuân thủ",
        summary:
          "Luật AI 134/2025, Luật Bảo vệ dữ liệu 91/2025 + NĐ 356/2025, điều khoản hợp đồng. Tổng hợp văn bản tự động; tư vấn luật sư cần người.",
        automation: "partial",
        wave: "Wave 1",
      },
      {
        id: "WS6",
        name: "Kinh tế đơn vị & mô hình kinh doanh",
        summary:
          "Mô hình tài chính 3 dòng doanh thu, gross margin, budget ceiling. Chạy sau Wave 1 vì cần giá từ WS2/WS4/WS5.",
        automation: "full",
        wave: "Wave 2a",
      },
      {
        id: "WS7",
        name: "Con đường AI tự hành (agentic)",
        summary:
          "So sánh stack (WS7a) + chấm điểm use case (WS7b) + dựng 2 prototype đo chi phí thật. Prototype cần code tay.",
        automation: "partial",
        wave: "Wave 1 + 2b",
      },
    ],
    waveTitle: "Cấu trúc 2 wave (dependency DAG)",
    waveLead:
      "Không chạy 7 agent song song hết: WS6 cần giá từ Wave 1; WS7b cần budget ceiling thật từ WS6. Chạy sai thứ tự sẽ khiến agent bịa số thay vì dùng số thật.",
    waves: [
      {
        id: "Wave 1",
        title: "Desk research song song",
        detail:
          "WS2, WS3, WS4, WS5, WS7a — 5 agent độc lập chạy đồng thời, mỗi agent một workstream.",
      },
      {
        id: "Review",
        title: "Orchestrator rà soát",
        detail:
          "Tìm mâu thuẫn liên-workstream, rút pricing signals làm input cho WS6. Không tự tính margin ở bước này.",
      },
      {
        id: "Wave 2a",
        title: "WS6 — kinh tế đơn vị",
        detail:
          "Chạy một mình, dùng pricing signals thật. Xuất ra budget ceiling vận hành/tháng.",
      },
      {
        id: "Wave 2b",
        title: "WS7b — chấm điểm use case",
        detail:
          "Chạy sau WS6, dùng budget ceiling thật (không phải ước lượng) để lọc use case khả thi.",
      },
      {
        id: "Synthesis",
        title: "Tổng hợp cuối",
        detail:
          "Merge toàn bộ, chấm dashboard 8 chỉ số, viết báo cáo hợp nhất. WS1 nạp tay khi có.",
      },
    ],
    timelineTitle: "Lịch trình 12 tuần",
    timeline: [
      { id: "WS1A", label: "WS1A · Phỏng vấn", weeks: [true, true, true, true, false, false, false, false, false, false, false, false] },
      { id: "WS1B", label: "WS1B · Khảo sát", weeks: [false, false, true, true, false, false, false, false, false, false, false, false] },
      { id: "WS2", label: "WS2 · Đối thủ", weeks: [true, true, true, false, false, false, false, false, false, false, false, false] },
      { id: "WS3", label: "WS3 · Chuẩn năng lực", weeks: [false, true, true, true, true, false, false, false, false, false, false, false] },
      { id: "WS4", label: "WS4 · Nhân lực", weeks: [false, false, true, true, true, false, false, false, false, false, false, false] },
      { id: "WS5", label: "WS5 · Pháp lý", weeks: [false, false, false, true, true, true, false, false, false, false, false, false] },
      { id: "WS6", label: "WS6 · Kinh tế đơn vị", weeks: [false, false, false, false, true, true, true, false, false, false, false, false] },
      { id: "WS7", label: "WS7 · AI tự hành", weeks: [false, false, false, false, true, true, true, true, false, false, false, false] },
      { id: "Pilot", label: "Pilot", weeks: [false, false, false, false, false, false, false, false, false, true, true, true] },
    ],
    gatesTitle: "3 cổng quyết định",
    gates: [
      {
        id: "G1",
        when: "Cuối tuần 4",
        question: "SME-GenAI hay FDI-supplier? Hay dừng?",
        output: "Chốt 1 ICP duy nhất cho 12 tháng đầu.",
      },
      {
        id: "G2",
        when: "Cuối tuần 8",
        question: "Gói MVP gồm gì, giá bao nhiêu, margin đủ chưa?",
        output: "Competency map final + bảng giá + mô hình tài chính kịch bản cơ sở.",
      },
      {
        id: "G3",
        when: "Tuần 10–12",
        question: "Chạy pilot trả phí với ai?",
        output: "Bán 1–2 cohort pilot CÓ THU TIỀN (pilot miễn phí không tính).",
      },
    ],
  },

  status: {
    eyebrow: "Hiện trạng",
    title: "Đã có gì · Đang thiếu gì · Next steps",
    lead: "Desk research Wave 1 + 2 đã xong và được kiểm tra đối chiếu nguồn. Nhưng phần quyết định — dữ liệu cầu — vẫn trống.",
    verdictLabel: "Khuyến nghị tổng thể",
    verdict: "NO-GO (cơ học)",
    verdictNote:
      "Chỉ 1/8 chỉ số đạt GO. Đây là “CHƯA đủ căn cứ để GO”, không phải “mô hình sai”. Việc cần làm là đi làm nghiên cứu sơ cấp (WS1), không phải bỏ concept.",
    haveTitle: "Đã có",
    have: [
      { title: "Desk research Wave 1", detail: "WS2, WS3, WS4, WS5, WS7a — findings + số liệu + nguồn." },
      { title: "Desk research Wave 2", detail: "WS6 mô hình tài chính; WS7b chấm điểm 10 use case." },
      { title: "Báo cáo tổng hợp", detail: "Dashboard 8 chỉ số + mâu thuẫn liên-workstream + việc người cần làm." },
      { title: "Competency Map v1", detail: "5 bậc năng lực + khung đo ROI Kirkpatrick/Phillips (bản nháp)." },
      { title: "Phát hiện pháp lý", detail: "NĐ 13/2023 đã bị thay bởi Luật 91/2025 + NĐ 356/2025 (hiệu lực 1/1/2026)." },
    ],
    missingTitle: "Đang thiếu (cần người thật)",
    missing: [
      { title: "WS1 — phỏng vấn khách thật", detail: "12–15 SME + 5–8 nhà cung cấp FDI. Chân cầu, chưa chạy." },
      { title: "WS1B — khảo sát Van Westendorp", detail: "n ≥ 100 chủ DN để ra dải giá chấp nhận." },
      { title: "WS2 mystery shopping", detail: "Báo giá B2B thật từ ≥4 đối thủ (hocvienai, MindX, FPT.AI, PACISOFT)." },
      { title: "WS4 — giá trainer & nguồn cung thật", detail: "Cần tài khoản recruiter trả phí + liên hệ trung tâm." },
      { title: "WS5 — tư vấn luật sư", detail: "Chốt chi phí tuân thủ/năm để nạp vào COGS." },
      { title: "WS7 — 2 prototype đo thật", detail: "Giải mâu thuẫn WS6 (~7tr) vs WS7b (4,25tr) về chi phí vận hành." },
      { title: "G3 — pilot thu tiền", detail: "Chưa bán được cohort nào." },
    ],
    dashboardTitle: "Dashboard 8 chỉ số",
    dashboardLead:
      "Luật chơi: ≥6/8 GO → xây dịch vụ; 4–5/8 → sửa định vị; ≤3/8 → NO-GO. Trạng thái “chưa đủ căn cứ” KHÔNG tính là đạt.",
    dashboard: [
      { n: 1, name: "% ICP có ngân sách ≥50tr/năm", source: "WS1", thresholdGo: "≥40%", status: "insufficient", note: "WS1 chưa chạy — không được suy ra." },
      { n: 2, name: "Dải giá chấp nhận (Van Westendorp)", source: "WS1B", thresholdGo: "≥ giá vốn ×2", status: "insufficient", note: "WS1B chưa chạy; chỉ có giá phía cung." },
      { n: 3, name: "Số đối thủ đã làm trọn gói cho SME", source: "WS2", thresholdGo: "≤1", status: "insufficient", note: "Desk 0/10 nhưng confidence thấp; cần mystery shopping." },
      { n: 4, name: "Khách xác nhận competency map", source: "WS3 + WS1", thresholdGo: "≥3", status: "insufficient", note: "Đã có map v1 nhưng chưa khách nào xác nhận." },
      { n: 5, name: "Trainer cộng tác tuyển được / 4 tuần", source: "WS4", thresholdGo: "≥3", status: "insufficient", note: "Chỉ đếm được tin tuyển dụng (cầu), chưa tuyển thật." },
      { n: 6, name: "Gross margin đào tạo (mô hình)", source: "WS6", thresholdGo: "≥50%", status: "go", note: "~80–82% nhưng tin cậy thấp: giá neo vào khóa cá nhân B2C." },
      { n: 7, name: "Chi phí vận hành agent / giá thuê bao", source: "WS7", thresholdGo: "≤50%", status: "insufficient", note: "Tín hiệu desk nghiêng xấu (~58%); WS6↔WS7b mâu thuẫn." },
      { n: 8, name: "Cohort pilot trả phí bán được", source: "G3", thresholdGo: "≥1", status: "insufficient", note: "Hành động bán hàng thật, chưa có." },
    ],
    nextTitle: "Next steps (theo thứ tự bắt buộc)",
    nextSteps: [
      { order: 1, title: "WS1 + WS1B — lấy chân cầu", detail: "Phỏng vấn 12–15 SME + 5–8 FDI và khảo sát n≥100. Quan trọng nhất, đang chặn phần lớn dashboard." },
      { order: 2, title: "WS2 mystery shopping", detail: "Xin báo giá B2B thật từ ≥4 đối thủ để xác nhận có gói trọn gói hay không." },
      { order: 3, title: "Báo giá trainer + nguồn cung thật", detail: "Liên hệ 3–5 trung tâm; dùng tài khoản recruiter đếm hồ sơ." },
      { order: 4, title: "Tư vấn luật sư", detail: "Chốt chi phí tuân thủ/năm, nạp vào COGS WS6 để tính lại margin thật." },
      { order: 5, title: "Dựng 2 prototype WS7", detail: "Đo chi phí vận hành thật trên 1 khách để giải mâu thuẫn WS6 vs WS7b." },
      { order: 6, title: "Quay lại chấm dashboard + G3", detail: "Sau khi có số thật; ưu tiên tầng Đào tạo (margin cao) làm pilot thu tiền đầu tiên." },
    ],
  },

  program: {
    eyebrow: "Khung chương trình",
    title: "Bộ khung có thể trông như thế nào khi xong",
    lead: "Competency Map v1 — 5 bậc năng lực, bám sát cấu trúc “3 cấp tiến triển” của UNESCO/SFIA/DigComp, ánh xạ thẳng vào mô hình dịch vụ 3 tầng. Bản nháp, chờ WS1 xác nhận.",
    mapTitle: "Cây năng lực 5 bậc",
    mapLead:
      "Mỗi bậc có learning outcome đo được kiểu “sau module này, học viên tự làm được X”.",
    levels: [
      {
        level: 1,
        name: "AI Literacy — Nhận thức & an toàn",
        frameworks: "UNESCO Acquire · DigComp nền tảng · EU AI Act Điều 4",
        ladder: "Đào tạo",
        outcomes: [
          "Phân biệt đúng AI làm được/không làm được qua 10 tình huống test.",
          "Áp dụng checklist dữ liệu được/không đưa vào prompt ở ≥90% ca test bảo mật.",
          "Giải thích khái niệm cách LLM tạo câu trả lời, đủ để không tin mù quáng.",
          "Tự cấu hình tài khoản + bảo mật cơ bản cho ≥1 công cụ AI được duyệt.",
        ],
      },
      {
        level: 2,
        name: "Prompt & Tool Craft",
        frameworks: "UNESCO Deepen · SFIA cấp 1–2",
        ladder: "Đào tạo",
        outcomes: [
          "Viết prompt có cấu trúc tạo email/báo cáo/hợp đồng nháp dùng được sau ≤2 lần sửa.",
          "Dùng thành thạo ≥3 công cụ AI khác nhau vào công việc thật.",
          "Xây thư viện prompt tái sử dụng cho ≥3 tác vụ lặp lại.",
          "Fact-check output AI đạt ≥80% trên bài test có lỗi cài sẵn.",
        ],
      },
      {
        level: 3,
        name: "Workflow Automation",
        frameworks: "SFIA cấp 3 · DigComp giải quyết vấn đề",
        ladder: "Xây dựng",
        outcomes: [
          "Tự xây 1 workflow tự động xử lý ≥1 tác vụ lặp lại thật bằng no-code + AI.",
          "Kết nối ≥2 hệ thống qua pipeline có AI xử lý bước trung gian.",
          "Đo được thời gian tiết kiệm (trước/sau) làm dữ liệu tính ROI.",
          "Viết SOP vận hành 1 trang để đồng nghiệp khác chạy thay.",
        ],
      },
      {
        level: 4,
        name: "Agent Building",
        frameworks: "SFIA cấp 4–5 · UNESCO Create",
        ladder: "Vận hành AI tự hành",
        outcomes: [
          "Xây 1 AI agent (có tool-use) xử lý quy trình nhiều bước có rẽ nhánh điều kiện.",
          "Cấu hình RAG trả lời theo tài liệu nội bộ, độ chính xác ≥85%.",
          "Thiết lập human-in-the-loop cho hành động rủi ro.",
          "Tự debug khi agent sai/loop, xác định đúng nguyên nhân gốc ở ≥70% ca test.",
        ],
      },
      {
        level: 5,
        name: "AI Governance",
        frameworks: "EU AI Act Điều 4 (deployer) · SFIA AIDE cấp 3–6",
        ladder: "Vận hành AI tự hành",
        outcomes: [
          "Soạn chính sách dùng AI nội bộ đáp ứng AI literacy EU AI Act + bảo mật dữ liệu.",
          "Xây checklist đánh giá rủi ro trước khi triển khai use-case mới cho ≥3 use-case thật.",
          "Thiết kế lộ trình đào tạo nội bộ theo competency map, phân đúng người – đúng bậc.",
          "Vận hành đo hiệu quả theo Kirkpatrick: ≥2 chỉ số hành vi + ≥1 chỉ số kinh doanh.",
        ],
      },
    ],
    ladderTitle: "Ánh xạ vào bậc thang dịch vụ",
    ladderLead: "5 bậc năng lực khớp trực tiếp 3 tầng của service ladder.",
    ladder: [
      { tier: "Đào tạo", levels: "Bậc 1–2", desc: "Cửa vào. Gross margin cao nhất (~80%), rủi ro thấp — ứng viên tự nhiên cho pilot thu tiền đầu tiên." },
      { tier: "Xây dựng", levels: "Bậc 3", desc: "Dự án giá cố định theo use case. Margin khả thi (~55–66%) nếu build in-house." },
      { tier: "Vận hành AI tự hành", levels: "Bậc 4–5", desc: "Thuê bao tháng. Dòng chiến lược nhưng kinh tế đơn vị đang căng — cần đo prototype thật." },
    ],
    useCaseTitle: "3 use case chủ lực (WS7b)",
    useCaseLead:
      "Chấm điểm 10 use case theo (tiết kiệm − chi phí vận hành) × hệ số độ khó, lọc theo budget ceiling 4,8tr/tháng/khách từ WS6.",
    useCases: [
      { rank: 1, name: "CSKH đa kênh (chatbot Zalo/FB/Web)", score: "4,25", opex: "~2,25tr/tháng · 47% ceiling", inBudget: true, note: "Điểm cao nhất, gấp ~2x use case xếp sau; triển khai 1–5 ngày." },
      { rank: 2, name: "Theo dõi công nợ (nhắc nợ tự động)", score: "2,0", opex: "~1,0tr/tháng · 21% ceiling", inBudget: true, note: "Opex thấp nhất; nhu cầu lặp lại hàng tháng chắc chắn." },
      { rank: 3, name: "Tuyển dụng sơ loại CV", score: "2,0", opex: "~1,0tr/tháng · 21% ceiling", inBudget: true, note: "Opex thấp, nhưng mang tính mùa vụ — cân nhắc on-demand." },
    ],
  },
};
