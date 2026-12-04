/* ==========================================================================
   Toán cao cấp 2 — Bộ đề số 490 (IUH)
   Full Exam Data, Offline Math Helpers & Verified Step-by-Step Solutions
   ========================================================================== */

(function () {
  "use strict";

  const M = {
    m(html) {
      return `<span class="math">${html}</span>`;
    },

    block(html) {
      return `<div class="math-block"><span class="math">${html}</span></div>`;
    },

    frac(num, den) {
      return `<span class="m-frac"><span class="m-frac-num">${num}</span><span class="m-frac-den">${den}</span></span>`;
    },

    mat(rows) {
      const cols = rows[0].length;
      const cells = rows
        .map((row) => row.map((cell) => `<span class="m-cell">${cell}</span>`).join(""))
        .join("");
      return (
        `<span class="m-mat">` +
        `<span class="m-paren-l" aria-hidden="true"></span>` +
        `<span class="m-grid" style="grid-template-columns: repeat(${cols}, auto);">${cells}</span>` +
        `<span class="m-paren-r" aria-hidden="true"></span>` +
        `</span>`
      );
    },

    det(rows) {
      const cols = rows[0].length;
      const cells = rows
        .map((row) => row.map((cell) => `<span class="m-cell">${cell}</span>`).join(""))
        .join("");
      return (
        `<span class="m-det">` +
        `<span class="m-grid" style="grid-template-columns: repeat(${cols}, auto);">${cells}</span>` +
        `</span>`
      );
    },

    augMat(rows, augColIndex) {
      const cols = rows[0].length;
      const splitAt = augColIndex !== undefined ? augColIndex : cols - 1;
      const cells = rows
        .map((row) =>
          row
            .map((cell, idx) => {
              const cls = idx === splitAt ? "m-cell m-aug-sep" : "m-cell";
              return `<span class="${cls}">${cell}</span>`;
            })
            .join("")
        )
        .join("");
      return (
        `<span class="m-mat m-aug">` +
        `<span class="m-paren-l" aria-hidden="true"></span>` +
        `<span class="m-grid" style="grid-template-columns: repeat(${cols}, auto);">${cells}</span>` +
        `<span class="m-paren-r" aria-hidden="true"></span>` +
        `</span>`
      );
    },

    sys(eqs) {
      const rowsHtml = eqs.map((eq) => `<span class="m-sys-row">${eq}</span>`).join("");
      return (
        `<span class="m-sys">` +
        `<svg class="m-brace" viewBox="0 0 14 100" preserveAspectRatio="none" aria-hidden="true">` +
        `<path d="M12,2 C6,2 6,8 6,22 L6,38 C6,46 2,49 1,50 C2,51 6,54 6,62 L6,78 C6,92 6,98 12,98" ` +
        `fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round"/>` +
        `</svg>` +
        `<span class="m-sys-rows">${rowsHtml}</span>` +
        `</span>`
      );
    },

    col(items) {
      return M.mat(items.map((v) => [v]));
    }
  };

  window.MATH = M;

  window.EXAM_META = {
    university: "Industrial University of Ho Chi Minh City (IUH)",
    department: "Phòng khảo thí & Đảm bảo chất lượng - IUH",
    examCode: "HK1 (2025 - 2026) CK_TCC 2_DH_03.12.2025_T5-6_2",
    subject: "Toán cao cấp 2",
    date: "03/12/2025",
    durationMinutes: 60,
    setNumber: "490",
    totalQuestions: 23,
    scanNote:
      "Lưu ý từ bản scan PDF gốc (5 trang): Trang 5 bị trắng hoàn toàn nên Câu 23 chỉ hiển thị 2 phương án A và B ở cuối Trang 4. Tuy nhiên đáp án chính xác của Câu 23 là B đã có đầy đủ và đã được kiểm chứng bằng tính toán chính xác."
  };

  window.EXAM_TOPICS = [
    "Định thức & Ma trận",
    "Hệ phương trình tuyến tính",
    "Không gian vector & Cơ sở",
    "Trị riêng & Chéo hóa",
    "Ánh xạ tuyến tính"
  ];

  window.EXAM_QUESTIONS = [
    {
      id: 1,
      topic: "Định thức & Ma trận",
      answer: "D",
      shortAnswer: "Phương trình f(x) = 0 có 3 nghiệm phân biệt {-3, 0, 3}",
      promptHtml:
        `Cho hàm số ${M.m("<i>f</i>(<i>x</i>) =")} ${M.det([
          ["<i>x</i>", "3", "<i>x</i>"],
          ["7", "2", "<i>x</i> + 7"],
          ["3", "<i>x</i>", "3"]
        ])}. Chọn khẳng định đúng:`,
      options: [
        { key: "A", html: `${M.m("<i>f</i>(<i>x</i>) &lt; 0")} với mọi ${M.m("<i>x</i> &lt; −3")}.` },
        {
          key: "B",
          html: `Tổng tất cả các nghiệm của phương trình ${M.m("<i>f</i>(<i>x</i>) = 0")} (kể cả nghiệm bội) có giá trị là ${M.m("3")}.`
        },
        { key: "C", html: `${M.m("<i>f</i>(<i>x</i>) &gt; 0")} với mọi ${M.m("−3 &lt; <i>x</i> &lt; 3")}.` },
        { key: "D", html: `Phương trình ${M.m("<i>f</i>(<i>x</i>) = 0")} có ba nghiệm phân biệt.` }
      ],
      steps: [
        {
          title: "Bước 1: Biến đổi cột để rút gọn định thức",
          bodyHtml:
            `Thực hiện phép biến đổi cột ${M.m("<i>C</i><sub>3</sub> ← <i>C</i><sub>3</sub> − <i>C</i><sub>1</sub>")} (không làm đổi giá trị định thức):` +
            M.block(
              `<i>f</i>(<i>x</i>) = ${M.det([
                ["<i>x</i>", "3", "0"],
                ["7", "2", "<i>x</i>"],
                ["3", "<i>x</i>", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Khai triển theo cột 3",
          bodyHtml:
            `Cột 3 chỉ có một phần tử khác 0 ở vị trí hàng 2, cột 3 nên:` +
            M.block(
              `<i>f</i>(<i>x</i>) = (−1)<sup>2+3</sup> · <i>x</i> · ${M.det([
                ["<i>x</i>", "3"],
                ["3", "<i>x</i>"]
              ])} = −<i>x</i>(<i>x</i><sup>2</sup> − 9) = −<i>x</i>(<i>x</i> − 3)(<i>x</i> + 3)`
            )
        },
        {
          title: "Bước 3: Kiểm tra từng khẳng định",
          bodyHtml:
            `• Nghiệm của ${M.m("<i>f</i>(<i>x</i>) = 0")} là ${M.m("<i>x</i> = −3, <i>x</i> = 0, <i>x</i> = 3")} → <b>có 3 nghiệm phân biệt</b> (<b>D đúng</b>).<br/>` +
            `• Tổng các nghiệm là ${M.m("−3 + 0 + 3 = 0 ≠ 3")} → B sai.<br/>` +
            `• Với ${M.m("<i>x</i> = −4 &lt; −3")}: ${M.m("<i>f</i>(−4) = −(−4)(16 − 9) = 28 &gt; 0")} → A sai.<br/>` +
            `• Với ${M.m("<i>x</i> = −1 ∈ (−3; 3)")}: ${M.m("<i>f</i>(−1) = −(−1)(1 − 9) = −8 &lt; 0")} → C sai.`
        }
      ],
      tip: "Lấy C3 − C1 giúp triệt tiêu ngay 2 phần tử ở cột 3, tính cực nhanh và tránh nhầm dấu so với quy tắc Sarrus."
    },

    {
      id: 2,
      topic: "Định thức & Ma trận",
      answer: "B",
      shortAnswer: "∀x ∈ ℝ vì det(B) = x² + 1 > 0",
      promptHtml:
        `Cho ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["0", "−1"],
          ["1", "0"]
        ])} và ${M.m("<i>B</i> = <i>xI</i><sub>2</sub> + <i>A</i>")} với ${M.m("<i>x</i> ∈ ℝ")}. Tìm ${M.m("<i>x</i>")} để ma trận ${M.m("<i>B</i><sup>100</sup>")} khả nghịch.`,
      options: [
        { key: "A", html: M.m("<i>x</i> ≠ −1") },
        { key: "B", html: M.m("∀<i>x</i> ∈ ℝ") },
        { key: "C", html: M.m("<i>x</i> ≠ 1") },
        { key: "D", html: "Không tồn tại " + M.m("<i>x</i>") }
      ],
      steps: [
        {
          title: "Bước 1: Xác định ma trận B",
          bodyHtml:
            M.block(
              `<i>B</i> = <i>x</i> ${M.mat([
                ["1", "0"],
                ["0", "1"]
              ])} + ${M.mat([
                ["0", "−1"],
                ["1", "0"]
              ])} = ${M.mat([
                ["<i>x</i>", "−1"],
                ["1", "<i>x</i>"]
              ])}`
            )
        },
        {
          title: "Bước 2: Điều kiện khả nghịch của B¹⁰⁰",
          bodyHtml:
            `Ma trận ${M.m("<i>B</i><sup>100</sup>")} khả nghịch khi và chỉ khi ${M.m("det(<i>B</i><sup>100</sup>) ≠ 0")}.<br/>` +
            `Mà ${M.m("det(<i>B</i>) = <i>x</i>·<i>x</i> − 1·(−1) = <i>x</i><sup>2</sup> + 1 ≥ 1 &gt; 0")} với mọi ${M.m("<i>x</i> ∈ ℝ")}.<br/>` +
            `Do đó ${M.m("det(<i>B</i><sup>100</sup>) = (det <i>B</i>)<sup>100</sup> = (<i>x</i><sup>2</sup> + 1)<sup>100</sup> ≥ 1 ≠ 0, ∀<i>x</i> ∈ ℝ")}.`
        }
      ],
      tip: "Không bao giờ tính lũy thừa B¹⁰⁰ trực tiếp; hãy dùng tính chất det(Bⁿ) = (det B)ⁿ."
    },

    {
      id: 3,
      topic: "Định thức & Ma trận",
      answer: "B",
      shortAnswer: "AB xác định (cỡ 5×2), BA không xác định",
      promptHtml:
        `Cho hai ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["1", "2", "3"],
          ["−1", "1", "4"],
          ["−2", "−7", "1"],
          ["0", "1", "2"],
          ["0", "0", "1"]
        ])} và ${M.m("<i>B</i> =")} ${M.mat([
          ["0", "1"],
          ["2", "3"],
          ["0", "4"]
        ])}. Khẳng định nào sau đây đúng?`,
      options: [
        { key: "A", html: `${M.m("<i>AB</i>")} và ${M.m("<i>BA</i>")} đều không xác định` },
        { key: "B", html: `${M.m("<i>AB</i>")} xác định nhưng ${M.m("<i>BA</i>")} không xác định` },
        {
          key: "C",
          html: `${M.m("<i>BA</i> =")} ${M.mat([
            ["1", "1", "1"],
            ["2", "2", "2"]
          ])}`
        },
        { key: "D", html: M.m("<i>AB</i> = <i>BA</i>") }
      ],
      steps: [
        {
          title: "Bước 1: Xác định kích thước của A và B",
          bodyHtml:
            `• Ma trận ${M.m("<i>A</i>")} có 5 hàng và 3 cột → cỡ ${M.m("5 × 3")}.<br/>` +
            `• Ma trận ${M.m("<i>B</i>")} có 3 hàng và 2 cột → cỡ ${M.m("3 × 2")}.`
        },
        {
          title: "Bước 2: Áp dụng quy tắc nhân ma trận",
          bodyHtml:
            `• Tích ${M.m("<i>A</i><sub>5×3</sub> · <i>B</i><sub>3×2</sub>")}: số cột của ${M.m("<i>A</i>")} bằng số hàng của ${M.m("<i>B</i>")} (cùng bằng 3) → <b>${M.m("<i>AB</i>")} xác định</b> (kích thước ${M.m("5 × 2")}).<br/>` +
            `• Tích ${M.m("<i>B</i><sub>3×2</sub> · <i>A</i><sub>5×3</sub>")}: số cột của ${M.m("<i>B</i>")} là 2 khác số hàng của ${M.m("<i>A</i>")} là 5 → <b>${M.m("<i>BA</i>")} không xác định</b>.`
        }
      ]
    },

    {
      id: 4,
      topic: "Định thức & Ma trận",
      answer: "B",
      shortAnswer: "m = 6 ∨ m = 3",
      promptHtml:
        `Tìm ${M.m("<i>m</i>")} để ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["8", "2<i>m</i> + 5", "7", "5"],
          ["2", "11", "−5", "−1"],
          ["−5", "1", "−5<i>m</i> − 1", "−7"],
          ["1", "4", "−1", "0"]
        ])} có hạng bằng 3.`,
      options: [
        { key: "A", html: M.m("<i>m</i> = 1 ∨ <i>m</i> = 3") },
        { key: "B", html: M.m("<i>m</i> = 6 ∨ <i>m</i> = 3") },
        { key: "C", html: M.m("<i>m</i> = 1 ∨ <i>m</i> = 12") },
        { key: "D", html: M.m("<i>m</i> = 6 ∨ <i>m</i> = 12") }
      ],
      steps: [
        {
          title: "Bước 1: Đưa phần tử 1 ở hàng 4 lên làm chốt và khử cột 1",
          bodyHtml:
            `Hoán vị ${M.m("<i>H</i><sub>1</sub> ↔ <i>H</i><sub>4</sub>")} (hạng ma trận không đổi), sau đó khử cột 1 bằng các phép biến đổi ${M.m("<i>H</i><sub>2</sub> ← <i>H</i><sub>2</sub> − 2<i>H</i><sub>1</sub>")}, ${M.m("<i>H</i><sub>3</sub> ← <i>H</i><sub>3</sub> + 5<i>H</i><sub>1</sub>")}, ${M.m("<i>H</i><sub>4</sub> ← <i>H</i><sub>4</sub> − 8<i>H</i><sub>1</sub>")}:` +
            M.block(
              `<i>A</i> → ${M.mat([
                ["1", "4", "−1", "0"],
                ["0", "3", "−3", "−1"],
                ["0", "21", "−5<i>m</i> − 6", "−7"],
                ["0", "2<i>m</i> − 27", "15", "5"]
              ])}`
            )
        },
        {
          title: "Bước 2: Triệt tiêu hàng 3 theo hàng 2",
          bodyHtml:
            `Thực hiện ${M.m("<i>H</i><sub>3</sub> ← <i>H</i><sub>3</sub> − 7<i>H</i><sub>2</sub>")}:` +
            M.block(
              `→ ${M.mat([
                ["1", "4", "−1", "0"],
                ["0", "3", "−3", "−1"],
                ["0", "0", "5(3 − <i>m</i>)", "0"],
                ["0", "2<i>m</i> − 27", "15", "5"]
              ])}`
            )
        },
        {
          title: "Bước 3: Tính định thức và biện luận hạng r(A) = 3",
          bodyHtml:
            `Khai triển định thức khối ${M.m("3 × 3")} theo hàng 3:` +
            M.block(
              `det(<i>A</i>) = −1 · 5(3 − <i>m</i>) · ${M.det([
                ["3", "−1"],
                ["2<i>m</i> − 27", "5"]
              ])} = −5(3 − <i>m</i>)(2<i>m</i> − 12) = 10(<i>m</i> − 3)(<i>m</i> − 6)`
            ) +
            `• Để ${M.m("<i>r</i>(<i>A</i>) &lt; 4")} thì buộc ${M.m("det(<i>A</i>) = 0 ⇔ <i>m</i> = 3")} hoặc ${M.m("<i>m</i> = 6")}.<br/>` +
            `• Với ${M.m("<i>m</i> = 3")}: định thức con tạo bởi 3 cột 1, 2, 4 của 3 hàng 1, 2, 4 là ${M.m("1·(15 + 2·3 − 27) = −6 ≠ 0")} nên ${M.m("<i>r</i>(<i>A</i>) = 3")}.<br/>` +
            `• Với ${M.m("<i>m</i> = 6")}: phần tử ${M.m("5(3 − 6) = −15 ≠ 0")} cùng 2 chốt đầu tạo thành 3 hàng độc lập tuyến tính nên ${M.m("<i>r</i>(<i>A</i>) = 3")}.<br/>` +
            `Vậy ${M.m("<i>m</i> = 6 ∨ <i>m</i> = 3")}.`
        }
      ],
      tip: "Luôn chọn hàng có hệ số ±1 làm hàng 1 (ở đây là hàng 4) để tránh phân số khi khử Gauss."
    },

    {
      id: 5,
      topic: "Định thức & Ma trận",
      answer: "A",
      shortAnswer: "det(A) = 0 hoặc 9",
      promptHtml:
        `Cho ${M.m("<i>A</i>")} là ma trận vuông cấp hai thỏa mãn ${M.m("<i>A</i><sup>2</sup> = −3<i>A</i>")}. Tính ${M.m("det(<i>A</i>)")}.`,
      options: [
        { key: "A", html: "0 hoặc 9" },
        { key: "B", html: "0 hoặc 3" },
        { key: "C", html: "0 hoặc 6" },
        { key: "D", html: "0" }
      ],
      steps: [
        {
          title: "Bước 1: Lấy định thức hai vế",
          bodyHtml:
            `Vì ${M.m("<i>A</i>")} là ma trận vuông cấp ${M.m("<i>n</i> = 2")}, áp dụng tính chất ${M.m("det(<i>kA</i>) = <i>k</i><sup><i>n</i></sup> det(<i>A</i>)")} và ${M.m("det(<i>A</i><sup>2</sup>) = (det <i>A</i>)<sup>2</sup>")}:` +
            M.block(
              `det(<i>A</i><sup>2</sup>) = det(−3<i>A</i>) ⇔ (det <i>A</i>)<sup>2</sup> = (−3)<sup>2</sup> det(<i>A</i>) = 9 det(<i>A</i>)`
            )
        },
        {
          title: "Bước 2: Giải phương trình theo det(A) và kiểm tra tồn tại",
          bodyHtml:
            `${M.m("det(<i>A</i>) · [det(<i>A</i>) − 9] = 0 ⇔ det(<i>A</i>) = 0")} hoặc ${M.m("det(<i>A</i>) = 9")}.<br/>` +
            `Kiểm tra tồn tại: với ${M.m("<i>A</i> = 0")} thì ${M.m("det(<i>A</i>) = 0")}; với ${M.m("<i>A</i> = −3<i>I</i><sub>2</sub>")} thì ${M.m("<i>A</i><sup>2</sup> = 9<i>I</i><sub>2</sub> = −3<i>A</i>")} và ${M.m("det(<i>A</i>) = 9")}. Cả hai giá trị đều đạt được.`
        }
      ],
      tip: "Cẩn thận bẫy quên bình phương hằng số −3! Với ma trận cấp 2, det(−3A) = (−3)² det(A) = 9 det(A)."
    },

    {
      id: 6,
      topic: "Định thức & Ma trận",
      answer: "B",
      shortAnswer: "Δ = −10",
      promptHtml:
        `Tính định thức ${M.m("Δ =")} ${M.det([
          ["−1", "2", "1", "1", "2"],
          ["−1", "−2", "0", "0", "0"],
          ["0", "0", "1", "1", "1"],
          ["2", "3", "0", "−2", "0"],
          ["2", "−1", "0", "0", "0"]
        ])}.`,
      options: [
        { key: "A", html: M.m("Δ = 8") },
        { key: "B", html: M.m("Δ = −10") },
        { key: "C", html: M.m("Δ = −8") },
        { key: "D", html: M.m("Δ = 10") }
      ],
      steps: [
        {
          title: "Bước 1: Khai triển liên tiếp theo các hàng/cột nhiều số 0",
          bodyHtml:
            `• Hàng 3 chỉ có ba số 1 ở cuối, còn cột 5 chỉ có hai số khác 0 ở hàng 1 và hàng 3; đặc biệt hàng 2 và hàng 5 chỉ khác 0 ở cột 1 và cột 2!<br/>` +
            `Cách nhanh nhất: đổi chỗ cột 3 với cột 5 rồi khai triển, hoặc nhận ra khối con ở <b>hàng (2, 5) × cột (1, 2)</b> toàn số 0 ở cột 3, 4, 5.<br/>` +
            `Cụ thể hơn, khai triển lần lượt từ dưới lên theo các hàng/cột đơn giản:` +
            M.block(
              `Δ: hoán vị H<sub>2</sub> ↔ H<sub>3</sub> (đổi dấu) và H<sub>3</sub> ↔ H<sub>5</sub> (đổi dấu) → dấu giữ nguyên (+)`
            ) +
            `Hoặc khai triển trực tiếp:<br/>` +
            `1) Cột 5 có phần tử ở H<sub>1</sub> và H<sub>3</sub>, hoặc nhìn theo khối Laplace:<br/>` +
            `• Các hàng {2, 5} chỉ có phần tử khác 0 ở các cột {1, 2}.<br/>` +
            `• Khi bỏ đi 2 hàng {2, 5} và 2 cột {1, 2}, các hàng còn lại là {1, 3, 4} trên các cột {3, 4, 5}.`
        },
        {
          title: "Bước 2: Áp dụng công thức định thức khối tam giác (Laplace)",
          bodyHtml:
            `Đưa hàng 2, 5 lên hàng 1, 2 (thực hiện 3 lần đổi chỗ hàng kề: 2→1 [1 lần], 5→2 [3 lần], tổng 4 lần → dấu ${M.m("(−1)<sup>4</sup> = +1")}):` +
            M.block(
              `Δ = ${M.det([
                ["−1", "−2", "0", "0", "0"],
                ["2", "−1", "0", "0", "0"],
                ["−1", "2", "1", "1", "2"],
                ["0", "0", "1", "1", "1"],
                ["2", "3", "0", "−2", "0"]
              ])} = ${M.det([
                ["−1", "−2"],
                ["2", "−1"]
              ])} · ${M.det([
                ["1", "1", "2"],
                ["1", "1", "1"],
                ["0", "−2", "0"]
              ])}`
            )
        },
        {
          title: "Bước 3: Tính hai định thức con",
          bodyHtml:
            `• ${M.m("<i>D</i><sub>1</sub> = (−1)(−1) − 2(−2) = 1 + 4 = 5")}.<br/>` +
            `• Khai triển ${M.m("<i>D</i><sub>2</sub>")} theo hàng 3: ${M.m("<i>D</i><sub>2</sub> = (−1)<sup>3+2</sup>·(−2)·")} ${M.det([
              ["1", "2"],
              ["1", "1"]
            ])} ${M.m("= 2·(1 − 2) = −2")}.<br/>` +
            `• Vậy ${M.m("Δ = 5 · (−2) = −10")}.`
        }
      ],
      tip: "Khi ma trận cấp 5 có nhiều số 0, hãy gom các hàng có cùng vùng số 0 để tách thành định thức khối tam giác."
    },

    {
      id: 7,
      topic: "Định thức & Ma trận",
      answer: "D",
      shortAnswer: "r(A) = 2",
      promptHtml:
        `Hạng ${M.m("<i>r</i>(<i>A</i>)")} của ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["1", "3", "4", "8"],
          ["2", "−1", "1", "2"],
          ["3", "2", "5", "10"],
          ["3", "−5", "−2", "−4"],
          ["1", "17", "18", "36"]
        ])} là:`,
      options: [
        { key: "A", html: M.m("<i>r</i>(<i>A</i>) = 1") },
        { key: "B", html: M.m("<i>r</i>(<i>A</i>) = 4") },
        { key: "C", html: M.m("<i>r</i>(<i>A</i>) = 3") },
        { key: "D", html: M.m("<i>r</i>(<i>A</i>) = 2") }
      ],
      steps: [
        {
          title: "Bước 1: Nhận xét sự phụ thuộc tuyến tính giữa các cột",
          bodyHtml:
            `Quan sát trực tiếp 4 cột của ma trận ${M.m("<i>A</i>")}:<br/>` +
            `• ${M.m("<i>C</i><sub>3</sub> = <i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>")} (kiểm tra từng hàng: ${M.m("1+3=4; 2−1=1; 3+2=5; 3−5=−2; 1+17=18")}).<br/>` +
            `• ${M.m("<i>C</i><sub>4</sub> = 2<i>C</i><sub>3</sub>")} (mọi phần tử cột 4 đều gấp đôi cột 3).<br/>` +
            `Do đó cột 3 và cột 4 là tổ hợp tuyến tính của ${M.m("<i>C</i><sub>1</sub>, <i>C</i><sub>2</sub>")}, suy ra ${M.m("<i>r</i>(<i>A</i>) ≤ 2")}.`
        },
        {
          title: "Bước 2: Kết luận hạng của A",
          bodyHtml:
            `Xét định thức con cấp 2 ở góc trên bên trái: ${M.det([
              ["1", "3"],
              ["2", "−1"]
            ])} ${M.m("= −1 − 6 = −7 ≠ 0")}.<br/>` +
            `Nên ${M.m("<i>C</i><sub>1</sub>, <i>C</i><sub>2</sub>")} độc lập tuyến tính → ${M.m("<i>r</i>(<i>A</i>) = 2")}.`
        }
      ],
      tip: "Với ma trận nhiều hàng ít cột, kiểm tra nhanh quan hệ giữa các cột thường cho đáp án chỉ trong 5 giây!"
    },

    {
      id: 8,
      topic: "Không gian vector & Cơ sở",
      answer: "A",
      shortAnswer: "r = 2",
      promptHtml:
        `Tìm hạng ${M.m("<i>r</i>")} của hệ vector sau:<br/>` +
        M.block(
          `{<i>u</i><sub>1</sub> = (2; 4; −2; 8), <i>u</i><sub>2</sub> = (2; 5; −2; 8), <i>u</i><sub>3</sub> = (−3; −3; 3; −12), <i>u</i><sub>4</sub> = (1; 3; −1; 4)}`
        ),
      options: [
        { key: "A", html: M.m("<i>r</i> = 2") },
        { key: "B", html: M.m("<i>r</i> = 4") },
        { key: "C", html: M.m("<i>r</i> = 1") },
        { key: "D", html: M.m("<i>r</i> = 3") }
      ],
      steps: [
        {
          title: "Bước 1: Lập ma trận và đưa hàng 4 lên đầu để khử Gauss",
          bodyHtml:
            `Xếp 4 vector thành các hàng, hoán vị ${M.m("<i>H</i><sub>1</sub> ↔ <i>H</i><sub>4</sub>")}:` +
            M.block(
              `${M.mat([
                ["1", "3", "−1", "4"],
                ["2", "4", "−2", "8"],
                ["2", "5", "−2", "8"],
                ["−3", "−3", "3", "−12"]
              ])} → ${M.mat([
                ["1", "3", "−1", "4"],
                ["0", "−2", "0", "0"],
                ["0", "−1", "0", "0"],
                ["0", "6", "0", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Kết luận hạng của hệ vector",
          bodyHtml:
            `Ba hàng 2, 3, 4 đều tỉ lệ với nhau (${M.m("(0; 1; 0; 0)")}), nên khi khử tiếp chỉ còn 2 hàng khác không:` +
            M.block(
              `${M.mat([
                ["1", "3", "−1", "4"],
                ["0", "1", "0", "0"],
                ["0", "0", "0", "0"],
                ["0", "0", "0", "0"]
              ])}`
            ) +
            `Vậy hạng của hệ vector là ${M.m("<i>r</i> = 2")}.`
        }
      ]
    },

    {
      id: 9,
      topic: "Không gian vector & Cơ sở",
      answer: "D",
      shortAnswer: "m ≠ −1 ∧ m ≠ 6",
      promptHtml:
        `Xác định ${M.m("<i>m</i>")} để hệ vector sau đây tạo thành một cơ sở của ${M.m("ℝ<sup>3</sup>")}:<br/>` +
        M.block(
          `{<i>u</i> = (<i>m</i> − 6; −1; −3), <i>v</i> = (0; <i>m</i> + 1; −8), <i>w</i> = (0; 0; −1)}`
        ),
      options: [
        { key: "A", html: M.m("<i>m</i> = −1 ∨ <i>m</i> = −6") },
        { key: "B", html: M.m("<i>m</i> ≠ 1 ∧ <i>m</i> ≠ 6") },
        { key: "C", html: M.m("<i>m</i> ≠ 1 ∧ <i>m</i> ≠ −6") },
        { key: "D", html: M.m("<i>m</i> ≠ −1 ∧ <i>m</i> ≠ 6") }
      ],
      steps: [
        {
          title: "Bước 1: Điều kiện để 3 vector lập thành cơ sở của ℝ³",
          bodyHtml:
            `Hệ gồm đúng 3 vector trong không gian 3 chiều ${M.m("ℝ<sup>3</sup>")} là một cơ sở khi và chỉ khi 3 vector đó độc lập tuyến tính, tức định thức của ma trận tạo bởi 3 vector phải khác 0.`
        },
        {
          title: "Bước 2: Tính định thức ma trận tam giác",
          bodyHtml:
            M.block(
              `det = ${M.det([
                ["<i>m</i> − 6", "−1", "−3"],
                ["0", "<i>m</i> + 1", "−8"],
                ["0", "0", "−1"]
              ])} = (<i>m</i> − 6)(<i>m</i> + 1)(−1) ≠ 0`
            ) +
            `Suy ra ${M.m("<i>m</i> − 6 ≠ 0")} và ${M.m("<i>m</i> + 1 ≠ 0")}, tức là ${M.m("<i>m</i> ≠ −1 ∧ <i>m</i> ≠ 6")}.`
        }
      ]
    },

    {
      id: 10,
      topic: "Hệ phương trình tuyến tính",
      answer: "B",
      shortAnswer: "x = 1 + 3α, y = α, z = 0; α ∈ ℝ",
      promptHtml:
        `Giải hệ phương trình ${M.sys([
          "<i>x</i> − 3<i>y</i> + 4<i>z</i> = 1",
          "5<i>x</i> − 15<i>y</i> + 21<i>z</i> = 5"
        ])}`,
      options: [
        { key: "A", html: "Hệ phương trình vô nghiệm" },
        { key: "B", html: M.m("<i>x</i> = 1 + 3α, <i>y</i> = α, <i>z</i> = 0; α ∈ ℝ") },
        { key: "C", html: M.m("<i>x</i> = 1 + 17α, <i>y</i> = 7α, <i>z</i> = α; α ∈ ℝ") },
        { key: "D", html: M.m("<i>x</i> = 1 − 17α, <i>y</i> = 7α, <i>z</i> = α; α ∈ ℝ") }
      ],
      steps: [
        {
          title: "Bước 1: Khử Gauss trên ma trận mở rộng",
          bodyHtml:
            `Thực hiện ${M.m("<i>H</i><sub>2</sub> ← <i>H</i><sub>2</sub> − 5<i>H</i><sub>1</sub>")}:` +
            M.block(
              `${M.augMat([
                ["1", "−3", "4", "1"],
                ["5", "−15", "21", "5"]
              ])} → ${M.augMat([
                ["1", "−3", "4", "1"],
                ["0", "0", "1", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Giải ngược tìm nghiệm tổng quát",
          bodyHtml:
            `• Từ hàng 2: ${M.m("<i>z</i> = 0")}.<br/>` +
            `• Các ẩn chính là ${M.m("<i>x</i>, <i>z</i>")}; ẩn tự do là ${M.m("<i>y</i> = α ∈ ℝ")}.<br/>` +
            `• Thay vào hàng 1: ${M.m("<i>x</i> − 3α + 4(0) = 1 ⇒ <i>x</i> = 1 + 3α")}.<br/>` +
            `Vậy nghiệm tổng quát là ${M.m("<i>x</i> = 1 + 3α, <i>y</i> = α, <i>z</i> = 0; α ∈ ℝ")}.`
        }
      ]
    },

    {
      id: 11,
      topic: "Hệ phương trình tuyến tính",
      answer: "B",
      shortAnswer: "m = −1 ∨ m = 2",
      promptHtml:
        `Tìm ${M.m("<i>m</i>")} để hệ phương trình tuyến tính<br/>` +
        M.block(
          M.sys([
            "<i>x</i> + <i>my</i> + <i>z</i> = <i>m</i>",
            "<i>x</i> + 2<i>y</i> + 2<i>z</i> = 1",
            "2<i>x</i> + (<i>m</i> + 2)<i>y</i> + (<i>m</i><sup>2</sup> + 2)<i>z</i> = 2<i>m</i>"
          ])
        ) +
        `vô nghiệm.`,
      options: [
        { key: "A", html: M.m("<i>m</i> = 4") },
        { key: "B", html: M.m("<i>m</i> = −1 ∨ <i>m</i> = 2") },
        { key: "C", html: M.m("<i>m</i> = 0") },
        { key: "D", html: M.m("<i>m</i> = 3") }
      ],
      steps: [
        {
          title: "Bước 1: Biến đổi ma trận mở rộng",
          bodyHtml:
            `Nhận xét đặc biệt ở hàng 3: lấy ${M.m("<i>H</i><sub>3</sub> ← <i>H</i><sub>3</sub> − <i>H</i><sub>1</sub> − <i>H</i><sub>2</sub>")} và ${M.m("<i>H</i><sub>2</sub> ← <i>H</i><sub>2</sub> − <i>H</i><sub>1</sub>")}:` +
            M.block(
              `${M.augMat([
                ["1", "<i>m</i>", "1", "<i>m</i>"],
                ["1", "2", "2", "1"],
                ["2", "<i>m</i> + 2", "<i>m</i><sup>2</sup> + 2", "2<i>m</i>"]
              ])} → ${M.augMat([
                ["1", "<i>m</i>", "1", "<i>m</i>"],
                ["0", "2 − <i>m</i>", "1", "1 − <i>m</i>"],
                ["0", "0", "<i>m</i><sup>2</sup> − 1", "<i>m</i> − 1"]
              ])}`
            )
        },
        {
          title: "Bước 2: Biện luận các trường hợp làm det(A) = 0",
          bodyHtml:
            `Hệ chỉ có thể vô nghiệm khi ${M.m("det(<i>A</i>) = (2 − <i>m</i>)(<i>m</i><sup>2</sup> − 1) = 0 ⇔ <i>m</i> ∈ {−1, 1, 2}")}.<br/>` +
            `• Với ${M.m("<i>m</i> = 1")}: hàng 3 thành ${M.m("(0, 0, 0 | 0)")}, hàng 2 là ${M.m("(0, 1, 1 | 0)")} → ${M.m("<i>r</i>(<i>A</i>) = <i>r</i>(<i>Ā</i>) = 2")} (vô số nghiệm).<br/>` +
            `• Với ${M.m("<i>m</i> = −1")}: hàng 3 thành ${M.m("(0, 0, 0 | −2)")} → phương trình ${M.m("0 = −2")} → <b>vô nghiệm</b>.<br/>` +
            `• Với ${M.m("<i>m</i> = 2")}: hàng 2 cho ${M.m("<i>z</i> = −1")}, còn hàng 3 cho ${M.m("3<i>z</i> = 1 ⇒ <i>z</i> = 1/3")} (mâu thuẫn; khử ${M.m("<i>H</i><sub>3</sub> − 3<i>H</i><sub>2</sub>")} ra ${M.m("0 = 4")}) → <b>vô nghiệm</b>.<br/>` +
            `Vậy hệ vô nghiệm khi ${M.m("<i>m</i> = −1 ∨ <i>m</i> = 2")}.`
        }
      ],
      tip: "Trừ H3 cho (H1 + H2) triệt tiêu đồng thời cả ẩn x và y, giúp nhìn thấy ngay dạng bậc thang!"
    },

    {
      id: 12,
      topic: "Không gian vector & Cơ sở",
      answer: "B",
      shortAnswer: "[x]_U = (1 −1 −1)ᵀ",
      promptHtml:
        `Trong không gian vector ${M.m("ℝ<sup>3</sup>")}, cho biết ma trận chuyển từ cơ sở ${M.m("<i>U</i>")} sang cơ sở ${M.m("<i>V</i>")} là<br/>` +
        M.block(
          `<i>P</i><sub><i>U</i>→<i>V</i></sub> = ${M.mat([
            ["1", "−1", "2"],
            ["1", "−1", "1"],
            ["1", "0", "2"]
          ])}`
        ) +
        `và tọa độ của vector ${M.m("<i>x</i>")} đối với cơ sở ${M.m("<i>V</i>")} là ${M.m("[<i>x</i>]<sub><i>V</i></sub> = (−5 −2 2)<sup><i>T</i></sup>")}. Tọa độ của vector ${M.m("<i>x</i>")} đối với cơ sở ${M.m("<i>U</i>")} là:`,
      options: [
        { key: "A", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (−8 −7 3)<sup><i>T</i></sup>") },
        { key: "B", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (1 −1 −1)<sup><i>T</i></sup>") },
        { key: "C", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (−1 1 1)<sup><i>T</i></sup>") },
        { key: "D", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (8 7 −3)<sup><i>T</i></sup>") }
      ],
      steps: [
        {
          title: "Bước 1: Áp dụng công thức đổi tọa độ",
          bodyHtml:
            `Công thức liên hệ giữa ma trận chuyển cơ sở ${M.m("<i>P</i><sub><i>U</i>→<i>V</i></sub>")} và tọa độ của cùng một vector ${M.m("<i>x</i>")}:` +
            M.block(`[<i>x</i>]<sub><i>U</i></sub> = <i>P</i><sub><i>U</i>→<i>V</i></sub> · [<i>x</i>]<sub><i>V</i></sub>`)
        },
        {
          title: "Bước 2: Nhân ma trận trực tiếp",
          bodyHtml:
            M.block(
              `[<i>x</i>]<sub><i>U</i></sub> = ${M.mat([
                ["1", "−1", "2"],
                ["1", "−1", "1"],
                ["1", "0", "2"]
              ])} ${M.col(["−5", "−2", "2"])} = ${M.col([
                "1(−5) + (−1)(−2) + 2(2)",
                "1(−5) + (−1)(−2) + 1(2)",
                "1(−5) + 0(−2) + 2(2)"
              ])} = ${M.col(["1", "−1", "−1"])}`
            ) +
            `Vậy ${M.m("[<i>x</i>]<sub><i>U</i></sub> = (1 −1 −1)<sup><i>T</i></sup>")}.`
        }
      ],
      tip: "Ghi nhớ quy tắc khử chỉ số nối tiếp: [x]_U = P_{U→V} · [x]_V (chỉ số V đứng cạnh nhau triệt tiêu). Đừng nhầm với P⁻¹[x]_V (đó là đáp án nhiễu A)."
    },

    {
      id: 13,
      topic: "Không gian vector & Cơ sở",
      answer: "A",
      shortAnswer: "{u₁, u₃}",
      promptHtml:
        `Trong không gian vector ${M.m("ℝ<sup>4</sup>")}, một cơ sở của không gian con sinh bởi hệ vector<br/>` +
        M.block(
          `{<i>u</i><sub>1</sub> = (2; −3; 1; 5), <i>u</i><sub>2</sub> = (−5; −10; 5; −15), <i>u</i><sub>3</sub> = (3; −1; 0; 8), <i>u</i><sub>4</sub> = (1; 2; −1; 3)}`
        ) +
        `là:`,
      options: [
        { key: "A", html: M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>3</sub>}") },
        { key: "B", html: M.m("{<i>u</i><sub>2</sub>, <i>u</i><sub>4</sub>}") },
        { key: "C", html: M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>3</sub>, <i>u</i><sub>4</sub>}") },
        { key: "D", html: M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>, <i>u</i><sub>3</sub>}") }
      ],
      steps: [
        {
          title: "Bước 1: Tìm các quan hệ tuyến tính giữa các vector",
          bodyHtml:
            `Quan sát các tọa độ:<br/>` +
            `• ${M.m("<i>u</i><sub>2</sub> = (−5; −10; 5; −15) = −5(1; 2; −1; 3) = −5<i>u</i><sub>4</sub>")} → ${M.m("<i>u</i><sub>2</sub>, <i>u</i><sub>4</sub>")} phụ thuộc tuyến tính (loại phương án B).<br/>` +
            `• ${M.m("<i>u</i><sub>1</sub> + <i>u</i><sub>4</sub> = (2+1; −3+2; 1−1; 5+3) = (3; −1; 0; 8) = <i>u</i><sub>3</sub>")} → cả hệ chỉ được sinh bởi 2 vector (loại phương án C và D có 3 vector).`
        },
        {
          title: "Bước 2: Kiểm tra độc lập tuyến tính của {u₁, u₃}",
          bodyHtml:
            `Hai vector ${M.m("<i>u</i><sub>1</sub> = (2; −3; 1; 5)")} và ${M.m("<i>u</i><sub>3</sub> = (3; −1; 0; 8)")} không tỉ lệ với nhau (tọa độ thứ ba bằng 1 và 0) nên độc lập tuyến tính, và ${M.m("dim = 2")}.<br/>` +
            `Vậy ${M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>3</sub>}")} là một cơ sở của không gian con đang xét.`
        }
      ]
    },

    {
      id: 14,
      topic: "Không gian vector & Cơ sở",
      answer: "C",
      shortAnswer: "[x]_U = (−3 −13 11)ᵀ",
      promptHtml:
        `Trong không gian vector ${M.m("ℝ<sup>3</sup>")}, cho một cơ sở<br/>` +
        M.block(
          `<i>U</i> = {<i>u</i><sub>1</sub> = (−1; 0; 0), <i>u</i><sub>2</sub> = (3; −1; 4), <i>u</i><sub>3</sub> = (3; −1; 5)}.`
        ) +
        `Tìm tọa độ của vector ${M.m("<i>x</i> = (−3; 2; 3)")} theo cơ sở ${M.m("<i>U</i>")}.`,
      options: [
        { key: "A", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (−2 −15 12)<sup><i>T</i></sup>") },
        { key: "B", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (3 13 −11)<sup><i>T</i></sup>") },
        { key: "C", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (−3 −13 11)<sup><i>T</i></sup>") },
        { key: "D", html: M.m("[<i>x</i>]<sub><i>U</i></sub> = (2 15 −12)<sup><i>T</i></sup>") }
      ],
      steps: [
        {
          title: "Bước 1: Thiết lập hệ phương trình tọa độ",
          bodyHtml:
            `Gọi ${M.m("[<i>x</i>]<sub><i>U</i></sub> = (<i>a</i>; <i>b</i>; <i>c</i>)<sup><i>T</i></sup>")}, ta có ${M.m("<i>a u</i><sub>1</sub> + <i>b u</i><sub>2</sub> + <i>c u</i><sub>3</sub> = <i>x</i>")}:` +
            M.block(
              M.sys([
                "−<i>a</i> + 3<i>b</i> + 3<i>c</i> = −3",
                "−<i>b</i> − <i>c</i> = 2",
                "4<i>b</i> + 5<i>c</i> = 3"
              ])
            )
        },
        {
          title: "Bước 2: Giải hệ từ hai phương trình sau",
          bodyHtml:
            `• Từ PT (2): ${M.m("<i>b</i> + <i>c</i> = −2 ⇒ <i>b</i> = −2 − <i>c</i>")}.<br/>` +
            `• Thế vào PT (3): ${M.m("4(−2 − <i>c</i>) + 5<i>c</i> = 3 ⇒ −8 + <i>c</i> = 3 ⇒ <i>c</i> = 11")}.<br/>` +
            `• Suy ra ${M.m("<i>b</i> = −2 − 11 = −13")}.<br/>` +
            `• Thế vào PT (1): ${M.m("−<i>a</i> + 3(<i>b</i> + <i>c</i>) = −3 ⇒ −<i>a</i> + 3(−2) = −3 ⇒ −<i>a</i> = 3 ⇒ <i>a</i> = −3")}.<br/>` +
            `Vậy ${M.m("[<i>x</i>]<sub><i>U</i></sub> = (−3 −13 11)<sup><i>T</i></sup>")}.`
        }
      ]
    },

    {
      id: 15,
      topic: "Không gian vector & Cơ sở",
      answer: "C",
      shortAnswer: "[[4, 0, −1], [−1, 4, 4], [−1, −1, −2]]",
      promptHtml:
        `Trong không gian vector ${M.m("ℝ<sup>3</sup>")}, cho hai cơ sở<br/>` +
        M.block(
          `<i>A</i> = {<i>u</i><sub>1</sub> = (1; 1; 1), <i>u</i><sub>2</sub> = (1; 1; 2), <i>u</i><sub>3</sub> = (1; 2; 3)} &nbsp;và&nbsp; <i>B</i> = {<i>v</i><sub>1</sub> = (2; 1; −1), <i>v</i><sub>2</sub> = (3; 2; 5), <i>v</i><sub>3</sub> = (1; −1; 1)}.`
        ) +
        `Ma trận chuyển từ cơ sở ${M.m("<i>A</i>")} sang cơ sở ${M.m("<i>B</i>")} là:`,
      options: [
        {
          key: "A",
          html: `${M.m("<i>P</i><sub><i>A</i>→<i>B</i></sub> =")} ${M.mat([
            ["4", "0", "−1"],
            ["1", "4", "4"],
            ["−1", "−1", "−2"]
          ])}`
        },
        {
          key: "B",
          html: `${M.m("<i>P</i><sub><i>A</i>→<i>B</i></sub> =")} ${M.mat([
            ["4", "0", "−1"],
            ["1", "4", "4"],
            ["−1", "−1", "2"]
          ])}`
        },
        {
          key: "C",
          html: `${M.m("<i>P</i><sub><i>A</i>→<i>B</i></sub> =")} ${M.mat([
            ["4", "0", "−1"],
            ["−1", "4", "4"],
            ["−1", "−1", "−2"]
          ])}`
        },
        {
          key: "D",
          html: `${M.m("<i>P</i><sub><i>A</i>→<i>B</i></sub> =")} ${M.mat([
            ["4", "0", "1"],
            ["−1", "4", "4"],
            ["−1", "−1", "2"]
          ])}`
        }
      ],
      steps: [
        {
          title: "Bước 1: Công thức tìm ma trận chuyển cơ sở P_{A→B}",
          bodyHtml:
            `Lập các ma trận cột từ 2 cơ sở ${M.m("<i>A</i>, <i>B</i>")}:` +
            M.block(
              `<i>M</i><sub><i>A</i></sub> = ${M.mat([
                ["1", "1", "1"],
                ["1", "1", "2"],
                ["1", "2", "3"]
              ])}, &nbsp; <i>M</i><sub><i>B</i></sub> = ${M.mat([
                ["2", "3", "1"],
                ["1", "2", "−1"],
                ["−1", "5", "1"]
              ])}`
            ) +
            `Khi đó ${M.m("<i>P</i><sub><i>A</i>→<i>B</i></sub> = <i>M</i><sub><i>A</i></sub><sup>−1</sup> · <i>M</i><sub><i>B</i></sub>")}.`
        },
        {
          title: "Bước 2: Khử Gauss trên ma trận ghép [M_A | M_B]",
          bodyHtml:
            `Thực hiện biến đổi hàng sơ cấp để đưa khối trái về ${M.m("<i>I</i><sub>3</sub>")}:` +
            M.block(
              `${M.augMat(
                [
                  ["1", "1", "1", "2", "3", "1"],
                  ["1", "1", "2", "1", "2", "−1"],
                  ["1", "2", "3", "−1", "5", "1"]
                ],
                3
              )} → ${M.augMat(
                [
                  ["1", "1", "1", "2", "3", "1"],
                  ["0", "0", "1", "−1", "−1", "−2"],
                  ["0", "1", "2", "−3", "2", "0"]
                ],
                3
              )} → ${M.augMat(
                [
                  ["1", "0", "0", "4", "0", "−1"],
                  ["0", "1", "0", "−1", "4", "4"],
                  ["0", "0", "1", "−1", "−1", "−2"]
                ],
                3
              )}`
            ) +
            `Vậy ${M.m("<i>P</i><sub><i>A</i>→<i>B</i></sub> =")} ${M.mat([
              ["4", "0", "−1"],
              ["−1", "4", "4"],
              ["−1", "−1", "−2"]
            ])}.`
        }
      ],
      tip: "Kiểm tra nhanh bằng cột 1: 4u₁ − u₂ − u₃ = (4−1−1; 4−1−2; 4−2−3) = (2; 1; −1) = v₁ (khớp!)."
    },

    {
      id: 16,
      topic: "Hệ phương trình tuyến tính",
      answer: "B",
      shortAnswer: "2 chiều, cơ sở {u=(−2;−2;1;0), v=(0;2;0;1)}",
      promptHtml:
        `Chỉ ra số chiều và một cơ sở của không gian con các nghiệm của hệ phương trình<br/>` +
        M.block(
          M.sys([
            "<i>x</i> + <i>y</i> + 4<i>z</i> − 2<i>t</i> = 0",
            "3<i>x</i> + 2<i>y</i> + 10<i>z</i> − 4<i>t</i> = 0"
          ])
        ),
      options: [
        { key: "A", html: `1 chiều và một cơ sở là ${M.m("{<i>u</i> = (−2; 2; 1; 0)}")}` },
        {
          key: "B",
          html: `2 chiều và một cơ sở là ${M.m("{<i>u</i> = (−2; −2; 1; 0), <i>v</i> = (0; 2; 0; 1)}")}`
        },
        {
          key: "C",
          html: `2 chiều và một cơ sở là ${M.m("{<i>u</i> = (1; 0; 0; 0), <i>v</i> = (0; 2; 0; 1)}")}`
        },
        {
          key: "D",
          html: `2 chiều và một cơ sở là ${M.m("{<i>u</i> = (−2; 2; 1; 0), <i>v</i> = (0; 0; 0; 1)}")}`
        }
      ],
      steps: [
        {
          title: "Bước 1: Khử Gauss tìm hạng và số chiều",
          bodyHtml:
            `Thực hiện ${M.m("<i>H</i><sub>2</sub> ← <i>H</i><sub>2</sub> − 3<i>H</i><sub>1</sub>")}:` +
            M.block(
              `${M.mat([
                ["1", "1", "4", "−2"],
                ["3", "2", "10", "−4"]
              ])} → ${M.mat([
                ["1", "1", "4", "−2"],
                ["0", "−1", "−2", "2"]
              ])}`
            ) +
            `Hạng ma trận hệ số là ${M.m("<i>r</i>(<i>A</i>) = 2")}, số ẩn ${M.m("<i>n</i> = 4")} → số chiều không gian nghiệm là ${M.m("dim = <i>n</i> − <i>r</i>(<i>A</i>) = 4 − 2 = 2")}.`
        },
        {
          title: "Bước 2: Giải nghiệm tổng quát và chọn cơ sở",
          bodyHtml:
            `Chọn 2 ẩn tự do ${M.m("<i>z</i> = α, <i>t</i> = β")}:<br/>` +
            `• Hàng 2: ${M.m("−<i>y</i> − 2<i>z</i> + 2<i>t</i> = 0 ⇒ <i>y</i> = −2α + 2β")}.<br/>` +
            `• Hàng 1: ${M.m("<i>x</i> = −<i>y</i> − 4<i>z</i> + 2<i>t</i> = (2α − 2β) − 4α + 2β = −2α")}.<br/>` +
            `Suy ra ${M.m("(<i>x</i>; <i>y</i>; <i>z</i>; <i>t</i>) = α(−2; −2; 1; 0) + β(0; 2; 0; 1)")}.<br/>` +
            `Lần lượt cho ${M.m("(α; β) = (1; 0)")} và ${M.m("(0; 1)")} thu được cơ sở ${M.m("{<i>u</i> = (−2; −2; 1; 0), <i>v</i> = (0; 2; 0; 1)}")}.`
        }
      ],
      tip: "Cách thử đáp án trong 3 giây: thay từng vector vào PT1 (x + y + 4z − 2t = 0). Chỉ ở câu B thì cả u và v đều cho kết quả bằng 0."
    },

    {
      id: 17,
      topic: "Không gian vector & Cơ sở",
      answer: "B",
      shortAnswer: "x₁ = −m, x₂ = −m, x₃ = m",
      promptHtml:
        `Tìm tọa độ ${M.m("(<i>x</i><sub>1</sub> &nbsp; <i>x</i><sub>2</sub> &nbsp; <i>x</i><sub>3</sub>)<sup><i>T</i></sup>")} của vector ${M.m("<i>u</i> = (<i>m</i>; <i>m</i>; 4<i>m</i>)")} theo cơ sở<br/>` +
        M.block(
          `{<i>u</i><sub>1</sub> = (1; 2; 3), <i>u</i><sub>2</sub> = (3; 7; 9), <i>u</i><sub>3</sub> = (5; 10; 16)}.`
        ),
      options: [
        { key: "A", html: M.m("<i>x</i><sub>1</sub> = <i>m</i>, <i>x</i><sub>2</sub> = <i>m</i>, <i>x</i><sub>3</sub> = <i>m</i>") },
        { key: "B", html: M.m("<i>x</i><sub>1</sub> = −<i>m</i>, <i>x</i><sub>2</sub> = −<i>m</i>, <i>x</i><sub>3</sub> = <i>m</i>") },
        { key: "C", html: M.m("<i>x</i><sub>1</sub> = 4<i>m</i>, <i>x</i><sub>2</sub> = −<i>m</i>, <i>x</i><sub>3</sub> = 0") },
        { key: "D", html: M.m("<i>x</i><sub>1</sub> = 0, <i>x</i><sub>2</sub> = −<i>m</i>, <i>x</i><sub>3</sub> = 4<i>m</i>/5") }
      ],
      steps: [
        {
          title: "Bước 1: Lập hệ phương trình tìm (x₁, x₂, x₃)",
          bodyHtml:
            `Từ ${M.m("<i>x</i><sub>1</sub><i>u</i><sub>1</sub> + <i>x</i><sub>2</sub><i>u</i><sub>2</sub> + <i>x</i><sub>3</sub><i>u</i><sub>3</sub> = <i>u</i>")}, ta có ma trận mở rộng:` +
            M.block(
              `${M.augMat([
                ["1", "3", "5", "<i>m</i>"],
                ["2", "7", "10", "<i>m</i>"],
                ["3", "9", "16", "4<i>m</i>"]
              ])} → ${M.augMat([
                ["1", "3", "5", "<i>m</i>"],
                ["0", "1", "0", "−<i>m</i>"],
                ["0", "0", "1", "<i>m</i>"]
              ])}`
            )
        },
        {
          title: "Bước 2: Giải ngược tìm nghiệm",
          bodyHtml:
            `• Hàng 3: ${M.m("<i>x</i><sub>3</sub> = <i>m</i>")}.<br/>` +
            `• Hàng 2: ${M.m("<i>x</i><sub>2</sub> = −<i>m</i>")}.<br/>` +
            `• Hàng 1: ${M.m("<i>x</i><sub>1</sub> = <i>m</i> − 3(−<i>m</i>) − 5(<i>m</i>) = −<i>m</i>")}.<br/>` +
            `Vậy ${M.m("<i>x</i><sub>1</sub> = −<i>m</i>, <i>x</i><sub>2</sub> = −<i>m</i>, <i>x</i><sub>3</sub> = <i>m</i>")}.`
        }
      ],
      tip: "Kiểm tra nhanh với đáp án B: −u₁ − u₂ + u₃ = (−1−3+5; −2−7+10; −3−9+16) = (1; 1; 4), nhân m ra đúng (m; m; 4m)!"
    },

    {
      id: 18,
      topic: "Trị riêng & Chéo hóa",
      answer: "D",
      shortAnswer: "P_A(λ) = −(λ − 2)(λ − 5)(λ − 1)",
      promptHtml:
        `Tính đa thức đặc trưng của ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["1", "−1", "0"],
          ["0", "2", "0"],
          ["−8", "−5", "5"]
        ])}.`,
      options: [
        { key: "A", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = −(λ + 8)(λ + 9)(λ − 4)") },
        { key: "B", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = −(λ + 4)(λ + 6)(λ − 8)") },
        { key: "C", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = −(λ + 8)(λ + 4)(λ − 6)") },
        { key: "D", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = −(λ − 2)(λ − 5)(λ − 1)") }
      ],
      steps: [
        {
          title: "Bước 1: Lập định thức det(A − λI₃)",
          bodyHtml:
            M.block(
              `<i>P</i><sub><i>A</i></sub>(λ) = det(<i>A</i> − λ<i>I</i><sub>3</sub>) = ${M.det([
                ["1 − λ", "−1", "0"],
                ["0", "2 − λ", "0"],
                ["−8", "−5", "5 − λ"]
              ])}`
            )
        },
        {
          title: "Bước 2: Khai triển theo cột 3",
          bodyHtml:
            `Cột 3 chỉ có phần tử ${M.m("5 − λ")} khác 0 nên:` +
            M.block(
              `<i>P</i><sub><i>A</i></sub>(λ) = (5 − λ) · ${M.det([
                ["1 − λ", "−1"],
                ["0", "2 − λ"]
              ])} = (5 − λ)(1 − λ)(2 − λ) = −(λ − 2)(λ − 5)(λ − 1)`
            ) +
            `Kiểm tra dấu: tích 3 dấu trừ từ ba nhân tử ${M.m("(−1)<sup>3</sup> = −1")}, khớp hoàn toàn với phương án D.`
        }
      ]
    },

    {
      id: 19,
      topic: "Trị riêng & Chéo hóa",
      answer: "B",
      shortAnswer: "x = (0; 0; 1)",
      promptHtml:
        `Vector riêng ứng với trị riêng ${M.m("λ = 1")} của ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["1", "2", "0"],
          ["−1", "4", "0"],
          ["3", "−9", "1"]
        ])} là:`,
      options: [
        { key: "A", html: M.m("<i>x</i> = (0; 6; 6)") },
        { key: "B", html: M.m("<i>x</i> = (0; 0; 1)") },
        { key: "C", html: M.m("<i>x</i> = (7; −6; −3)") },
        { key: "D", html: M.m("<i>x</i> = (2; 6; −4)") }
      ],
      steps: [
        {
          title: "Bước 1: Giải hệ (A − λI)x = 0 với λ = 1",
          bodyHtml:
            M.block(
              `<i>A</i> − <i>I</i><sub>3</sub> = ${M.mat([
                ["0", "2", "0"],
                ["−1", "3", "0"],
                ["3", "−9", "0"]
              ])}`
            ) +
            `Hệ phương trình là:` +
            M.block(
              M.sys([
                "2<i>x</i><sub>2</sub> = 0",
                "−<i>x</i><sub>1</sub> + 3<i>x</i><sub>2</sub> = 0",
                "3<i>x</i><sub>1</sub> − 9<i>x</i><sub>2</sub> = 0"
              ])
            )
        },
        {
          title: "Bước 2: Chọn vector riêng",
          bodyHtml:
            `• Từ PT (1) suy ra ${M.m("<i>x</i><sub>2</sub> = 0")}; thế vào PT (2) được ${M.m("<i>x</i><sub>1</sub> = 0")}; còn ${M.m("<i>x</i><sub>3</sub> = <i>t</i> ∈ ℝ \\ {0}")} tùy ý.<br/>` +
            `• Chọn ${M.m("<i>t</i> = 1")} ta được vector riêng ${M.m("<i>x</i> = (0; 0; 1)")}.`
        }
      ],
      tip: "Có thể thử trực tiếp: cột 3 của ma trận A là (0; 0; 1)ᵀ = 1·(0; 0; 1)ᵀ, nên e₃ = (0; 0; 1) hiển nhiên là vector riêng ứng với λ = 1!"
    },

    {
      id: 20,
      topic: "Ánh xạ tuyến tính",
      answer: "A",
      shortAnswer: "[[−7, −4, 0], [−9, −6, −1], [6, 5, 2]]",
      promptHtml:
        `Cho ánh xạ tuyến tính ${M.m("<i>f</i> : ℝ<sup>3</sup> → ℝ<sup>3</sup>")} xác định bởi<br/>` +
        M.block(
          `<i>f</i>(<i>x</i><sub>1</sub>; <i>x</i><sub>2</sub>; <i>x</i><sub>3</sub>) = (−7<i>x</i><sub>1</sub> − 3<i>x</i><sub>2</sub> − 3<i>x</i><sub>3</sub>; −6<i>x</i><sub>1</sub> − 3<i>x</i><sub>2</sub> − <i>x</i><sub>3</sub>; −8<i>x</i><sub>1</sub> − 4<i>x</i><sub>2</sub> − <i>x</i><sub>3</sub>)`
        ) +
        `Tìm ma trận của ${M.m("<i>f</i>")} trong cơ sở ${M.m("<i>U</i> = {<i>u</i><sub>1</sub> = (−1; −1; −1), <i>u</i><sub>2</sub> = (0; −1; −2), <i>u</i><sub>3</sub> = (1; −1; −2)}")}.`,
      options: [
        {
          key: "A",
          html: M.mat([
            ["−7", "−4", "0"],
            ["−9", "−6", "−1"],
            ["6", "5", "2"]
          ])
        },
        {
          key: "B",
          html: M.mat([
            ["−1", "0", "1"],
            ["−1", "−1", "−1"],
            ["−1", "−2", "−2"]
          ])
        },
        {
          key: "C",
          html: M.mat([
            ["−7", "−3", "−3"],
            ["−6", "−3", "−1"],
            ["−8", "−4", "−1"]
          ])
        },
        {
          key: "D",
          html: M.mat([
            ["0", "−2", "1"],
            ["−1", "3", "−2"],
            ["1", "−2", "1"]
          ])
        }
      ],
      steps: [
        {
          title: "Bước 1: Viết ma trận chính tắc A của f và ma trận chuyển P",
          bodyHtml:
            M.block(
              `<i>A</i> = ${M.mat([
                ["−7", "−3", "−3"],
                ["−6", "−3", "−1"],
                ["−8", "−4", "−1"]
              ])}, &nbsp; <i>P</i> = ${M.mat([
                ["−1", "0", "1"],
                ["−1", "−1", "−1"],
                ["−1", "−2", "−2"]
              ])}`
            ) +
            `Công thức ma trận của ${M.m("<i>f</i>")} trong cơ sở ${M.m("<i>U</i>")} là ${M.m("[<i>f</i>]<sub><i>U</i></sub> = <i>P</i><sup>−1</sup><i>AP</i>")}.`
        },
        {
          title: "Bước 2: Tính ảnh f(u₁), f(u₂), f(u₃) (chính là AP) và P⁻¹",
          bodyHtml:
            `• ${M.m("<i>f</i>(<i>u</i><sub>1</sub>) = (13; 10; 13)")}, ${M.m("<i>f</i>(<i>u</i><sub>2</sub>) = (9; 5; 6)")}, ${M.m("<i>f</i>(<i>u</i><sub>3</sub>) = (2; −1; −2)")}.<br/>` +
            `• Tìm nghịch đảo ${M.m("<i>P</i><sup>−1</sup>")} (bằng Gauss-Jordan):` +
            M.block(
              `<i>P</i><sup>−1</sup> = ${M.mat([
                ["0", "−2", "1"],
                ["−1", "3", "−2"],
                ["1", "−2", "1"]
              ])}`
            )
        },
        {
          title: "Bước 3: Nhân P⁻¹ · (AP)",
          bodyHtml:
            M.block(
              `[<i>f</i>]<sub><i>U</i></sub> = ${M.mat([
                ["0", "−2", "1"],
                ["−1", "3", "−2"],
                ["1", "−2", "1"]
              ])} ${M.mat([
                ["13", "9", "2"],
                ["10", "5", "−1"],
                ["13", "6", "−2"]
              ])} = ${M.mat([
                ["−7", "−4", "0"],
                ["−9", "−6", "−1"],
                ["6", "5", "2"]
              ])}`
            )
        }
      ],
      tip: "Lưu ý các đáp án nhiễu kinh điển: B là ma trận P, C là ma trận A trong cơ sở chính tắc, D là ma trận P⁻¹! Có thể kiểm tra nhanh vết (trace): tr(A) = −7 − 3 − 1 = −11, và tr(đáp án A) = −7 − 6 + 2 = −11 (trùng khớp!)."
    },

    {
      id: 21,
      topic: "Ánh xạ tuyến tính",
      answer: "B",
      shortAnswer: "f(u) = (m − 1; m)",
      promptHtml:
        `Cho ${M.m("<i>B</i> = {(1; 1), (0; 1)}")} là một cơ sở của ${M.m("ℝ<sup>2</sup>")} và ánh xạ tuyến tính ${M.m("<i>f</i> : ℝ<sup>2</sup> → ℝ<sup>2</sup>")} có<br/>` +
        M.block(
          `[<i>f</i>]<sub><i>B</i></sub><sup><i>B</i></sup> = ${M.mat([
            ["1", "<i>m</i>"],
            ["0", "1"]
          ])}`
        ) +
        `Nếu ${M.m("[<i>u</i>]<sub><i>B</i></sub> =")} ${M.col(["−1", "1"])} thì ${M.m("<i>f</i>(<i>u</i>)")} là:`,
      options: [
        { key: "A", html: M.m("<i>f</i>(<i>u</i>) = (1; <i>m</i>)") },
        { key: "B", html: M.m("<i>f</i>(<i>u</i>) = (<i>m</i> − 1; <i>m</i>)") },
        { key: "C", html: M.m("<i>f</i>(<i>u</i>) = (<i>m</i> − 1; <i>m</i> + 1)") },
        { key: "D", html: M.m("<i>f</i>(<i>u</i>) = (1; <i>m</i> + 1)") }
      ],
      steps: [
        {
          title: "Bước 1: Tính tọa độ của f(u) trong cơ sở B",
          bodyHtml:
            `Theo định nghĩa ma trận ánh xạ tuyến tính:` +
            M.block(
              `[<i>f</i>(<i>u</i>)]<sub><i>B</i></sub> = [<i>f</i>]<sub><i>B</i></sub><sup><i>B</i></sup> · [<i>u</i>]<sub><i>B</i></sub> = ${M.mat([
                ["1", "<i>m</i>"],
                ["0", "1"]
              ])} ${M.col(["−1", "1"])} = ${M.col(["<i>m</i> − 1", "1"])}`
            )
        },
        {
          title: "Bước 2: Quy đổi từ tọa độ theo cơ sở B về vector f(u)",
          bodyHtml:
            `Đề hỏi ${M.m("<i>f</i>(<i>u</i>)")} (trong hệ tọa độ chính tắc), chứ không phải ${M.m("[<i>f</i>(<i>u</i>)]<sub><i>B</i></sub>")}:` +
            M.block(
              `<i>f</i>(<i>u</i>) = (<i>m</i> − 1)(1; 1) + 1(0; 1) = (<i>m</i> − 1; <i>m</i> − 1 + 1) = (<i>m</i> − 1; <i>m</i>)`
            )
        }
      ],
      tip: "Cẩn thận phân biệt [f(u)]_B = (m−1; 1) với f(u) = (m−1; m)."
    },

    {
      id: 22,
      topic: "Trị riêng & Chéo hóa",
      answer: "D",
      shortAnswer: "A = [[−3, 0, 0], [0, 9, 6], [0, −4, −1]]",
      promptHtml:
        `Cho ma trận ${M.m("<i>P</i> =")} ${M.mat([
          ["0", "0", "1"],
          ["−1", "−3", "0"],
          ["1", "2", "0"]
        ])} làm chéo hóa ma trận ${M.m("<i>A</i>")} thành ma trận chéo ${M.m("<i>D</i> =")} ${M.mat([
          ["3", "0", "0"],
          ["0", "5", "0"],
          ["0", "0", "−3"]
        ])}. Ma trận ${M.m("<i>A</i>")} là:`,
      options: [
        {
          key: "A",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["3", "0", "0"],
            ["0", "9", "6"],
            ["0", "−4", "−1"]
          ])}`
        },
        {
          key: "B",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["−3", "0", "0"],
            ["0", "9", "6"],
            ["0", "4", "1"]
          ])}`
        },
        {
          key: "C",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["−3", "0", "0"],
            ["0", "−9", "−6"],
            ["0", "−4", "−1"]
          ])}`
        },
        {
          key: "D",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["−3", "0", "0"],
            ["0", "9", "6"],
            ["0", "−4", "−1"]
          ])}`
        }
      ],
      steps: [
        {
          title: "Bước 1: Dùng quan hệ P⁻¹AP = D ⇒ A = PDP⁻¹",
          bodyHtml:
            `Ta cần tìm ${M.m("<i>P</i><sup>−1</sup>")}. Vì ${M.m("<i>P</i>")} là ma trận khối gồm phần tử 1 ở (1, 3) và khối ${M.m("2 × 2")} là ${M.m("<i>M</i> =")} ${M.mat([
              ["−1", "−3"],
              ["1", "2"]
            ])} có ${M.m("det(<i>M</i>) = 1")}:` +
            M.block(
              `<i>M</i><sup>−1</sup> = ${M.mat([
                ["2", "3"],
                ["−1", "−1"]
              ])} ⇒ <i>P</i><sup>−1</sup> = ${M.mat([
                ["0", "2", "3"],
                ["0", "−1", "−1"],
                ["1", "0", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Nhân A = P · D · P⁻¹",
          bodyHtml:
            M.block(
              `<i>PD</i> = ${M.mat([
                ["0", "0", "1"],
                ["−1", "−3", "0"],
                ["1", "2", "0"]
              ])} ${M.mat([
                ["3", "0", "0"],
                ["0", "5", "0"],
                ["0", "0", "−3"]
              ])} = ${M.mat([
                ["0", "0", "−3"],
                ["−3", "−15", "0"],
                ["3", "10", "0"]
              ])}`
            ) +
            M.block(
              `<i>A</i> = (<i>PD</i>)<i>P</i><sup>−1</sup> = ${M.mat([
                ["0", "0", "−3"],
                ["−3", "−15", "0"],
                ["3", "10", "0"]
              ])} ${M.mat([
                ["0", "2", "3"],
                ["0", "−1", "−1"],
                ["1", "0", "0"]
              ])} = ${M.mat([
                ["−3", "0", "0"],
                ["0", "9", "6"],
                ["0", "−4", "−1"]
              ])}`
            )
        }
      ],
      tip: "Mẹo siêu tốc 3 giây: cột 3 của P là e₁ = (1; 0; 0)ᵀ ứng với trị riêng −3 ở cột 3 của D → A·e₁ = −3·e₁ → cột 1 của A phải là (−3; 0; 0)ᵀ (loại A). Lại có tr(A) = tr(D) = 3 + 5 − 3 = 5, chỉ có đáp án D thỏa −3 + 9 − 1 = 5!"
    },

    {
      id: 23,
      topic: "Ánh xạ tuyến tính",
      answer: "B",
      shortAnswer: "[[0, −11, −5], [2, 8, 3], [−3, −11, −4]]",
      scanNote:
        "Trang 5 trong file PDF bị trắng nên không hiển thị phương án C và D. Hai phương án A, B hiển thị đầy đủ ở Trang 4 và đáp án đúng là B.",
      promptHtml:
        `Cho ánh xạ tuyến tính ${M.m("<i>f</i> : ℝ<sup>3</sup> → ℝ<sup>3</sup>")}, biết<br/>` +
        M.block(
          `<i>f</i>(1; −1; 2) = (1; 0; 0), &nbsp; <i>f</i>(−7; 3; −5) = (−8; −5; 8), &nbsp; <i>f</i>(1; −2; 4) = (2; −2; 3).`
        ) +
        `Ma trận của ${M.m("<i>f</i>")} trong cơ sở chính tắc ${M.m("<i>E</i><sub>3</sub>")} là:`,
      options: [
        {
          key: "A",
          html: M.mat([
            ["2", "23", "11"],
            ["0", "2", "1"],
            ["−1", "−9", "−4"]
          ])
        },
        {
          key: "B",
          html: M.mat([
            ["0", "−11", "−5"],
            ["2", "8", "3"],
            ["−3", "−11", "−4"]
          ])
        }
      ],
      steps: [
        {
          title: "Bước 1: Biểu diễn phương trình ma trận AV = W",
          bodyHtml:
            `Gọi ${M.m("<i>A</i>")} là ma trận của ${M.m("<i>f</i>")} trong cơ sở chính tắc ${M.m("<i>E</i><sub>3</sub>")}. Xếp 3 vector nguồn thành các cột của ${M.m("<i>V</i>")} và 3 vector ảnh thành các cột của ${M.m("<i>W</i>")}:` +
            M.block(
              `<i>V</i> = ${M.mat([
                ["1", "−7", "1"],
                ["−1", "3", "−2"],
                ["2", "−5", "4"]
              ])}, &nbsp; <i>W</i> = ${M.mat([
                ["1", "−8", "2"],
                ["0", "−5", "−2"],
                ["0", "8", "3"]
              ])}`
            ) +
            `Khi đó ${M.m("<i>AV</i> = <i>W</i> ⇒ <i>A</i> = <i>W</i> · <i>V</i><sup>−1</sup>")}.`
        },
        {
          title: "Bước 2: Tìm V⁻¹ bằng khử Gauss-Jordan",
          bodyHtml:
            M.block(
              `${M.augMat(
                [
                  ["1", "−7", "1", "1", "0", "0"],
                  ["−1", "3", "−2", "0", "1", "0"],
                  ["2", "−5", "4", "0", "0", "1"]
                ],
                3
              )} → ${M.augMat(
                [
                  ["1", "0", "0", "2", "23", "11"],
                  ["0", "1", "0", "0", "2", "1"],
                  ["0", "0", "1", "−1", "−9", "−4"]
                ],
                3
              )}`
            ) +
            `Do đó ${M.m("<i>V</i><sup>−1</sup> =")} ${M.mat([
              ["2", "23", "11"],
              ["0", "2", "1"],
              ["−1", "−9", "−4"]
            ])} (chính là phương án nhiễu A!).`
        },
        {
          title: "Bước 3: Nhân W · V⁻¹ để tìm A",
          bodyHtml:
            M.block(
              `<i>A</i> = ${M.mat([
                ["1", "−8", "2"],
                ["0", "−5", "−2"],
                ["0", "8", "3"]
              ])} ${M.mat([
                ["2", "23", "11"],
                ["0", "2", "1"],
                ["−1", "−9", "−4"]
              ])} = ${M.mat([
                ["0", "−11", "−5"],
                ["2", "8", "3"],
                ["−3", "−11", "−4"]
              ])}`
            ) +
            `Kiểm tra lại: ${M.m("<i>A</i>·(1; −1; 2)<sup><i>T</i></sup> = (11−10; 2−8+6; −3+11−8)<sup><i>T</i></sup> = (1; 0; 0)<sup><i>T</i></sup>")} (chính xác!).`
        }
      ],
      tip: "Cách thử đáp án trắc nghiệm không cần nghịch đảo ma trận: lấy từng ma trận đáp án nhân với (1; −1; 2)ᵀ xem có ra (1; 0; 0)ᵀ không!"
    }
  ];
})();
