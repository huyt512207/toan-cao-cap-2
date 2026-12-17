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

  const exam490Meta = {
    id: "490",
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
    "Chương 1: Ma trận, định thức, hạng",
    "Chương 2: Hệ phương trình tuyến tính",
    "Chương 3: Không gian vector",
    "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa"
  ];

  const exam490Questions = [
    {
      id: 1,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 6: Tính định thức (có tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Thay m (hoặc x) bằng 2 số khác nhau, ví dụ 2 và 3, tính Determinant(MatA) mỗi lần, so với biểu thức ở từng phương án tại cùng giá trị.",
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
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 7: Điều kiện để ma trận khả nghịch",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Thay x (hoặc m) bằng vài giá trị thử, tính Determinant(MatB). det ≠ 0 với mọi giá trị thử ⇒ khả nghịch. Gặp det = 0 ở giá trị nào thì loại phương án chứa giá trị đó.",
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
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 1–2: Phép nhân ma trận / lũy thừa",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập A vào MatA. Ra màn hình tính: OPTN → MatA, bấm x² (hoặc MatA×MatB) → =. Đọc phần tử cần tìm trên kết quả.",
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
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 4: Tính hạng ma trận (có tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Thử từng phương án: thay giá trị m vào, nhập MatA, OPTN → Ref/Rref(MatA) → đếm dòng khác 0. Giá trị m nào cho đúng hạng cần tìm thì chọn.",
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
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 8: Tính chất của định thức",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Lấy ma trận cụ thể thỏa giả thiết (ví dụ A chéo với det cho trước), nhập MatA, MatB và tính trực tiếp Determinant của biểu thức đề hỏi.",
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
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 5: Tính định thức (không tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập ma trận vào MatA → OPTN → Determinant → MatA → =.",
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
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 3: Tính hạng ma trận (không tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập A vào MatA. OPTN → Ref/Rref → MatA → = (nếu OPTN có mục này). Đếm số dòng khác 0 = hạng. Nếu A vuông: OPTN → Determinant(MatA) ≠ 0 ⇒ hạng đủ.",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 13: Tìm hạng của hệ vector",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập các vector làm dòng của MatA → OPTN → Ref/Rref(MatA) → đếm dòng khác 0 = hạng hệ vector.",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 14: Điều kiện tham số để hệ vector độc lập tuyến tính",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Xếp 3 vector thành cột MatA (để m dạng số: thử từng giá trị m ở phương án). Determinant(MatA) = 0 ⇒ phụ thuộc. Giá trị m làm det = 0 là giá trị bị loại.",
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
      topic: "Chương 2: Hệ phương trình tuyến tính",
      matrixItem: "Câu 10: Giải hệ phương trình",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Hệ đủ 3 phương trình 3 ẩn: MENU → Equation/Func → Hệ phương trình → 3 ẩn → nhập hệ số. Hệ ít phương trình hơn ẩn: bỏ qua bước này, chỉ thế phương án. Máy báo Infinite Solutions (vô số nghiệm) hoặc No Solution. Với vô số nghiệm: cho α = 1 vào từng phương án, thế bộ (x;y;z) vào hệ bằng CALC.",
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
      topic: "Chương 2: Hệ phương trình tuyến tính",
      matrixItem: "Câu 12: Hệ phương trình có tham số (3 ẩn)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MENU → Equation/Func → Hệ phương trình → 3 ẩn. Thay lần lượt các giá trị m ở phương án: máy báo No Solution ⇒ vô nghiệm, Infinite Solutions ⇒ vô số nghiệm.",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 18: Cho ma trận chuyển cơ sở, tìm tọa độ",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = P, MatB = tọa độ đã biết (cột). Biết [x]_V tìm [x]_U: MatA × MatB. Biết [x]_U tìm [x]_V: MatA⁻¹ × MatB.",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 19: Cơ sở của không gian sinh bởi hệ vector",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập các vector làm cột MatA → Ref/Rref(MatA) ⇒ hạng r. Kiểm tra phương án: nhập riêng các vector của phương án, Ref/Rref phải có đủ số dòng khác 0 = số vector = r.",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 15: Tọa độ vector theo cơ sở (không tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập cơ sở U (vector xếp cột) vào MatA, x (cột) vào MatB. Tính MatA⁻¹ × MatB → = ⇒ [x]_U.",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 17: Ma trận chuyển cơ sở U → V",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = cơ sở nguồn (xếp cột), MatB = cơ sở đích (xếp cột). Tính MatA⁻¹ × MatB → = ⇒ P. (Nếu nguồn là E₃ thì P = MatB.)",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 20: Số chiều và cơ sở của không gian nghiệm",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập ma trận hệ số vào MatA → Ref/Rref(MatA). r = số dòng khác 0, số chiều = số ẩn − r. Đọc Rref để viết ẩn chính theo ẩn tự do; kiểm tra phương án bằng MatA × (vector cột) = 0.",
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
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 16: Tọa độ vector theo cơ sở (có tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Cho m = 1 (rồi m = 2) để kiểm tra: MatA = cơ sở xếp cột, MatB = u. MatA⁻¹×MatB, so với phương án tại cùng m.",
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
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 25: Tìm đa thức đặc trưng",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Tính tr(A) (cộng đường chéo) và OPTN → Determinant(MatA). Với 3×3: P(λ) = −λ³ + tr·λ² − S₂·λ + det. Hoặc nhanh: thay λ = 0 thì P(0) phải bằng det A; loại phương án sai.",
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
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 27: Cơ sở không gian con riêng (vector riêng)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = A, MatB = vector ở phương án (cột). Tính MatA × MatB: kết quả = λ × MatB thì đúng là vector riêng ứng với λ.",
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
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 21: Cho f và cặp cơ sở, tìm [f]",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = ma trận chính tắc của f (hệ số từng thành phần là một dòng), MatB = U (xếp cột). Tính MatB⁻¹ × MatA × MatB → = ⇒ [f]_U.",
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
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 24: Tìm f(u) khi biết [f] và u",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = [f]_B, MatB = [u]_B (cột), MatC = B (xếp cột). Tính MatC × MatA × MatB ⇒ f(u). Có tham số m: thay m = 2 rồi so phương án.",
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
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 28: Chéo hóa ma trận vuông",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = P, MatB = D. Tính MatA × MatB × MatA⁻¹ → = ⇒ A.",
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
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 23: Cho f(xᵢ) = yᵢ, tìm f",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = X (các vector x_i xếp cột), MatB = Y (các f(x_i) xếp cột). Tính MatB × MatA⁻¹ → = ⇒ ma trận của f trong E.",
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

  /* ==========================================================================
     Bộ đề số 447 — HK2 (2024 - 2025) CK_TCC 2_DH_2305_13-14_1 (25 câu)
     ========================================================================== */

  const exam447Meta = {
    id: "447",
    university: "Industrial University of Ho Chi Minh City (IUH)",
    department: "FB.com/TCCIUH — Đề thi & Hướng dẫn giải IUH",
    examCode: "HK2 (2024 - 2025) CK_TCC 2_DH_2305_13-14_1",
    subject: "Toán cao cấp 2",
    date: "23/05/2025",
    durationMinutes: 60,
    setNumber: "447",
    totalQuestions: 25,
    scanNote:
      "Bộ đề gồm 25 câu trắc nghiệm kèm cả lời giải Tự luận lẫn mẹo bấm máy Casio. Lưu ý nhỏ ở Câu 24: bản PDF gốc có lỗi đánh máy số 9 thay cho số 8 ở tọa độ thứ 3 của f(−7; 3; −5); đáp án chính xác của đề thi gốc là D (ứng với f(−7; 3; −5) = (−8; −5; 8))."
  };

  const exam447Questions = [
    {
      id: 1,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 1–2: Phép nhân ma trận / lũy thừa",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập A vào MatA. Ra màn hình tính: OPTN → MatA, bấm x² (hoặc MatA×MatB) → =. Đọc phần tử cần tìm trên kết quả.",
      answer: "D",
      shortAnswer: "20100 (= 1 + 2 + … + 200)",
      promptHtml:
        `Cho ${M.m("<i>A</i>")} là ma trận vuông cấp ${M.m("200")}, trong đó các phần tử ở dòng thứ ${M.m("<i>i</i>")} đều bằng ${M.m("<i>i</i>")}. Phần tử ở dòng một và cột bốn của ma trận ${M.m("<i>A</i><sup>2</sup>")} là:`,
      options: [
        { key: "A", html: M.m("20101") },
        { key: "B", html: M.m("20103") },
        { key: "C", html: M.m("20102") },
        { key: "D", html: M.m("20100") }
      ],
      steps: [
        {
          title: "Bước 1: Viết dạng tường minh của ma trận A",
          bodyHtml:
            `Vì các phần tử ở dòng thứ ${M.m("<i>i</i>")} đều bằng ${M.m("<i>i</i>")} nên:` +
            M.block(
              `<i>A</i> = ${M.mat([
                ["1", "1", "⋯", "1"],
                ["2", "2", "⋯", "2"],
                ["⋮", "⋮", "⋱", "⋮"],
                ["200", "200", "⋯", "200"]
              ])}`
            )
        },
        {
          title: "Bước 2: Tính phần tử hàng 1, cột 4 của A²",
          bodyHtml:
            `Phần tử ở dòng 1, cột 4 của ${M.m("<i>A</i><sup>2</sup> = <i>A</i> · <i>A</i>")} bằng tích vô hướng của <b>dòng 1 ma trận A</b> và <b>cột 4 ma trận A</b>:` +
            M.block(
              `(1 &nbsp; 1 &nbsp; ⋯ &nbsp; 1) · ${M.col(["1", "2", "3", "⋮", "200"])} = 1 + 2 + 3 + ⋯ + 200 = ${M.frac("200 · 201", "2")} = 20100`
            )
        }
      ],
      tip: "Để dễ dàng xác định giá trị ở các cột và các dòng của ma trận A, hãy phác thảo nhanh vài dòng/cột đầu của ma trận A ra nháp."
    },

    {
      id: 2,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 6: Tính định thức (có tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Thay m (hoặc x) bằng 2 số khác nhau, ví dụ 2 và 3, tính Determinant(MatA) mỗi lần, so với biểu thức ở từng phương án tại cùng giá trị.",
      answer: "A",
      shortAnswer: "Δ = 2m²",
      promptHtml:
        `Tính định thức ${M.m("Δ =")} ${M.det([
          ["<i>m</i>", "0", "0", "0", "0"],
          ["0", "2", "0", "0", "0"],
          ["<i>m</i><sup>2</sup>", "1", "1", "0", "0"],
          ["0", "0", "0", "2<i>m</i>", "5<i>m</i>"],
          ["−3", "0", "−<i>m</i><sup>3</sup>", "1", "3"]
        ])} với ${M.m("<i>m</i>")} là tham số.`,
      options: [
        { key: "A", html: M.m("2<i>m</i><sup>2</sup>") },
        { key: "B", html: M.m("3<i>m</i> + 6") },
        { key: "C", html: M.m("12<i>m</i><sup>2</sup>") },
        { key: "D", html: M.m("12<i>m</i><sup>2</sup> − 5<i>m</i>") }
      ],
      steps: [
        {
          title: "Bước 1: Áp dụng định thức khối tam giác dưới",
          bodyHtml:
            `Nhận xét khối ${M.m("3 × 2")} ở góc trên bên phải toàn số 0, nên ma trận có dạng khối tam giác dưới:` +
            M.block(
              `Δ = ${M.det([
                ["<i>m</i>", "0", "0"],
                ["0", "2", "0"],
                ["<i>m</i><sup>2</sup>", "1", "1"]
              ])} · ${M.det([
                ["2<i>m</i>", "5<i>m</i>"],
                ["1", "3"]
              ])}`
            )
        },
        {
          title: "Bước 2: Tính tích hai định thức khối",
          bodyHtml:
            `• Khối ${M.m("3 × 3")} là ma trận tam giác dưới nên định thức bằng tích đường chéo chính: ${M.m("<i>m</i> · 2 · 1 = 2<i>m</i>")}.<br/>` +
            `• Khối ${M.m("2 × 2")}: ${M.m("2<i>m</i> · 3 − 5<i>m</i> · 1 = 6<i>m</i> − 5<i>m</i> = <i>m</i>")}.<br/>` +
            `Suy ra ${M.m("Δ = 2<i>m</i> · <i>m</i> = 2<i>m</i><sup>2</sup>")}.`
        }
      ],
      casioHtml:
        `Chọn ${M.m("<i>m</i> = 1")} rồi khai triển theo dòng 1 (hoặc bấm trực tiếp định thức cấp 4 trên máy tính):` +
        M.block(
          `Δ(1) = (−1)<sup>1+1</sup> · 1 · ${M.det([
            ["2", "0", "0", "0"],
            ["1", "1", "0", "0"],
            ["0", "0", "2", "5"],
            ["0", "−1", "1", "3"]
          ])} = 2`
        ) +
        `Thay ${M.m("<i>m</i> = 1")} vào 4 đáp án: chỉ có <b>A</b> (${M.m("2·1<sup>2</sup> = 2")}) cho kết quả bằng 2 (B cho 9, C cho 12, D cho 7).`
    },

    {
      id: 3,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 3: Tính hạng ma trận (không tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập A vào MatA. OPTN → Ref/Rref → MatA → = (nếu OPTN có mục này). Đếm số dòng khác 0 = hạng. Nếu A vuông: OPTN → Determinant(MatA) ≠ 0 ⇒ hạng đủ.",
      answer: "A",
      shortAnswer: "r(A) = 4 (vì det(A) = −450 ≠ 0)",
      promptHtml:
        `Hạng ${M.m("<i>r</i>(<i>A</i>)")} của ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["0", "−9", "−1", "−9"],
          ["6", "3", "−2", "−9"],
          ["−7", "0", "−9", "8"],
          ["3", "−4", "−3", "−10"]
        ])} là:`,
      options: [
        { key: "A", html: M.m("<i>r</i>(<i>A</i>) = 4") },
        { key: "B", html: M.m("<i>r</i>(<i>A</i>) = 1") },
        { key: "C", html: M.m("<i>r</i>(<i>A</i>) = 2") },
        { key: "D", html: M.m("<i>r</i>(<i>A</i>) = 3") }
      ],
      steps: [
        {
          title: "Bước 1: Đưa hàng 4 lên đầu và khử cột 1",
          bodyHtml:
            `Hoán vị ${M.m("<i>d</i><sub>1</sub> ↔ <i>d</i><sub>4</sub>")}, sau đó thực hiện ${M.m("<i>d</i><sub>2</sub> − 2<i>d</i><sub>1</sub> → <i>d</i><sub>2</sub>")} và ${M.m("3<i>d</i><sub>3</sub> + 7<i>d</i><sub>1</sub> → <i>d</i><sub>3</sub>")}:` +
            M.block(
              `<i>A</i> → ${M.mat([
                ["3", "−4", "−3", "−10"],
                ["6", "3", "−2", "−9"],
                ["−7", "0", "−9", "8"],
                ["0", "−9", "−1", "−9"]
              ])} → ${M.mat([
                ["3", "−4", "−3", "−10"],
                ["0", "11", "4", "11"],
                ["0", "−28", "−48", "−46"],
                ["0", "−9", "−1", "−9"]
              ])}`
            )
        },
        {
          title: "Bước 2: Đưa về ma trận bậc thang",
          bodyHtml:
            `Thực hiện ${M.m("11<i>d</i><sub>3</sub> + 28<i>d</i><sub>2</sub> → <i>d</i><sub>3</sub>")}, ${M.m("11<i>d</i><sub>4</sub> + 9<i>d</i><sub>2</sub> → <i>d</i><sub>4</sub>")} rồi ${M.m("416<i>d</i><sub>4</sub> + 25<i>d</i><sub>3</sub> → <i>d</i><sub>4</sub>")}:` +
            M.block(
              `→ ${M.mat([
                ["3", "−4", "−3", "−10"],
                ["0", "11", "4", "11"],
                ["0", "0", "−416", "−198"],
                ["0", "0", "25", "0"]
              ])} → ${M.mat([
                ["3", "−4", "−3", "−10"],
                ["0", "11", "4", "11"],
                ["0", "0", "−416", "−198"],
                ["0", "0", "0", "−4950"]
              ])}`
            ) +
            `Ma trận bậc thang có đủ 4 hàng khác 0 nên ${M.m("<i>r</i>(<i>A</i>) = 4")}.`
        }
      ],
      casioHtml:
        `Với ma trận vuông cấp 4, nhập ma trận ${M.m("<i>A</i>")} vào máy tính Casio (580VNX) và tính định thức:` +
        M.block(`det(<i>A</i>) = −450 ≠ 0 ⇒ <i>r</i>(<i>A</i>) = 4`)
    },

    {
      id: 4,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 8: Tính chất của định thức",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Lấy ma trận cụ thể thỏa giả thiết (ví dụ A chéo với det cho trước), nhập MatA, MatB và tính trực tiếp Determinant của biểu thức đề hỏi.",
      answer: "B",
      shortAnswer: "1/12",
      promptHtml:
        `Cho ${M.m("<i>A</i>, <i>B</i>")} là hai ma trận vuông cấp bốn sao cho ${M.m("det(<i>A</i>) = 2")} và ${M.m("det(<i>B</i>) = 3")}. Tính ${M.m("det((−<i>A</i><sup>2</sup><i>B</i><sup><i>T</i></sup>)<sup>−1</sup>)")}.`,
      options: [
        { key: "A", html: M.m(M.frac("−1", "12")) },
        { key: "B", html: M.m(M.frac("1", "12")) },
        { key: "C", html: M.m("12") },
        { key: "D", html: M.m("−12") }
      ],
      steps: [
        {
          title: "Bước 1: Áp dụng các tính chất của định thức",
          bodyHtml:
            `Với ma trận vuông cấp ${M.m("<i>n</i> = 4")}, dùng ${M.m("det(<i>M</i><sup>−1</sup>) = [det(<i>M</i>)]<sup>−1</sup>")}, ${M.m("det(−<i>M</i>) = (−1)<sup>4</sup> det(<i>M</i>)")} và ${M.m("det(<i>B</i><sup><i>T</i></sup>) = det(<i>B</i>)")}:` +
            M.block(
              `det((−<i>A</i><sup>2</sup><i>B</i><sup><i>T</i></sup>)<sup>−1</sup>) = [det(−<i>A</i><sup>2</sup><i>B</i><sup><i>T</i></sup>)]<sup>−1</sup> = [(−1)<sup>4</sup> · det(<i>A</i><sup>2</sup>) · det(<i>B</i><sup><i>T</i></sup>)]<sup>−1</sup>`
            )
        },
        {
          title: "Bước 2: Thay số và tính kết quả",
          bodyHtml:
            M.block(
              `= [(det <i>A</i>)<sup>2</sup> · det(<i>B</i>)]<sup>−1</sup> = (2<sup>2</sup> · 3)<sup>−1</sup> = ${M.frac("1", "12")}`
            )
        }
      ],
      casioHtml:
        `Chọn nhanh ${M.m("<i>A</i>, <i>B</i>")} là các ma trận đường chéo cấp 4 sao cho tích đường chéo chính bằng ${M.m("2")} và ${M.m("3")}:` +
        M.block(
          `<i>A</i> = diag(1, 1, 1, 2), &nbsp; <i>B</i> = diag(1, 1, 1, 3) ⇒ det((−<i>A</i><sup>2</sup><i>B</i><sup><i>T</i></sup>)<sup>−1</sup>) = ${M.frac("1", "12")}`
        )
    },

    {
      id: 5,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 7: Điều kiện để ma trận khả nghịch",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Thay x (hoặc m) bằng vài giá trị thử, tính Determinant(MatB). det ≠ 0 với mọi giá trị thử ⇒ khả nghịch. Gặp det = 0 ở giá trị nào thì loại phương án chứa giá trị đó.",
      answer: "D",
      shortAnswer: "∀x ∈ ℝ",
      promptHtml:
        `Cho ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["0", "−1"],
          ["1", "0"]
        ])} và ${M.m("<i>B</i> = <i>xI</i><sub>2</sub> + <i>A</i>")} với ${M.m("<i>x</i> ∈ ℝ")}. Tìm ${M.m("<i>x</i>")} để ma trận ${M.m("<i>B</i><sup>100</sup>")} khả nghịch.`,
      options: [
        { key: "A", html: M.m("<i>x</i> ≠ −1") },
        { key: "B", html: "Không tồn tại " + M.m("<i>x</i>") },
        { key: "C", html: M.m("<i>x</i> ≠ 1") },
        { key: "D", html: M.m("∀<i>x</i> ∈ ℝ") }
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
          title: "Bước 2: Biện luận tính khả nghịch của B¹⁰⁰",
          bodyHtml:
            `Ta có ${M.m("det(<i>B</i><sup>100</sup>) = [det(<i>B</i>)]<sup>100</sup>")}, nên ${M.m("<i>B</i><sup>100</sup>")} khả nghịch ${M.m("⇔ det(<i>B</i>) ≠ 0")}.<br/>` +
            `Mà ${M.m("det(<i>B</i>) = <i>x</i>·<i>x</i> − 1·(−1) = <i>x</i><sup>2</sup> + 1 ≥ 1 &gt; 0, ∀<i>x</i> ∈ ℝ")}.<br/>` +
            `Vậy ${M.m("<i>B</i><sup>100</sup>")} khả nghịch với ${M.m("∀<i>x</i> ∈ ℝ")}.`
        }
      ],
      casioHtml:
        `Thử lần lượt ${M.m("<i>x</i> = −1")} và ${M.m("<i>x</i> = 1")} vào ${M.m("det(<i>B</i>)")} trên máy tính đều thấy ${M.m("det(<i>B</i>) = 2 ≠ 0")} → Loại A, B, C → Chọn <b>D</b>.`
    },

    {
      id: 6,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 5: Tính định thức (không tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập ma trận vào MatA → OPTN → Determinant → MatA → =.",
      answer: "D",
      shortAnswer: "Δ = −50",
      promptHtml:
        `Tính định thức ${M.m("Δ =")} ${M.det([
          ["1", "−2", "−1", "4", "1"],
          ["2", "6", "−6", "3", "0"],
          ["0", "0", "0", "−1", "0"],
          ["1", "−4", "7", "2", "0"],
          ["1", "−3", "2", "7", "0"]
        ])}.`,
      options: [
        { key: "A", html: M.m("Δ = −2") },
        { key: "B", html: M.m("Δ = 14") },
        { key: "C", html: M.m("Δ = 5") },
        { key: "D", html: M.m("Δ = −50") }
      ],
      steps: [
        {
          title: "Bước 1: Khai triển theo cột 5",
          bodyHtml:
            `Cột 5 chỉ có duy nhất phần tử ${M.m("<i>a</i><sub>15</sub> = 1 ≠ 0")}:` +
            M.block(
              `Δ = (−1)<sup>1+5</sup> · 1 · ${M.det([
                ["2", "6", "−6", "3"],
                ["0", "0", "0", "−1"],
                ["1", "−4", "7", "2"],
                ["1", "−3", "2", "7"]
              ])}`
            )
        },
        {
          title: "Bước 2: Khai triển tiếp theo hàng 2 của định thức cấp 4",
          bodyHtml:
            `Hàng 2 chỉ có phần tử ${M.m("−1")} ở vị trí (2, 4):` +
            M.block(
              `Δ = (−1)<sup>2+4</sup> · (−1) · ${M.det([
                ["2", "6", "−6"],
                ["1", "−4", "7"],
                ["1", "−3", "2"]
              ])} = −1 · 50 = −50`
            )
        }
      ],
      casioHtml:
        `Sau khi khai triển cột 5 thành định thức cấp 4, nhập ngay ma trận cấp 4 vào Casio 580VNX bấm ${M.m("Det(MatA)")} ra kết quả ${M.m("−50")}.`
    },

    {
      id: 7,
      topic: "Chương 1: Ma trận, định thức, hạng",
      matrixItem: "Câu 4: Tính hạng ma trận (có tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Thử từng phương án: thay giá trị m vào, nhập MatA, OPTN → Ref/Rref(MatA) → đếm dòng khác 0. Giá trị m nào cho đúng hạng cần tìm thì chọn.",
      answer: "D",
      shortAnswer: "m = 0",
      promptHtml:
        `Giá trị ${M.m("<i>m</i>")} để hạng của ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["3", "<i>m</i>", "0", "1"],
          ["6", "2<i>m</i>", "<i>m</i>", "2"],
          ["9", "3<i>m</i>", "0", "<i>m</i> + 2"],
          ["15", "5<i>m</i>", "0", "7"]
        ])} bằng 2 là:`,
      options: [
        { key: "A", html: M.m("<i>m</i> = 2 ∨ <i>m</i> = 1") },
        { key: "B", html: M.m("<i>m</i> = 0 ∨ <i>m</i> = 1") },
        { key: "C", html: M.m("<i>m</i> = 2 ∨ <i>m</i> = 0") },
        { key: "D", html: M.m("<i>m</i> = 0") }
      ],
      steps: [
        {
          title: "Bước 1: Đưa ma trận A về dạng bậc thang",
          bodyHtml:
            `Thực hiện ${M.m("<i>d</i><sub>2</sub> − 2<i>d</i><sub>1</sub> → <i>d</i><sub>2</sub>")}, ${M.m("<i>d</i><sub>3</sub> − 3<i>d</i><sub>1</sub> → <i>d</i><sub>3</sub>")}, ${M.m("<i>d</i><sub>4</sub> − 5<i>d</i><sub>1</sub> → <i>d</i><sub>4</sub>")}, rồi đổi ${M.m("<i>d</i><sub>3</sub> ↔ <i>d</i><sub>4</sub>")} và khử ${M.m("2<i>d</i><sub>4</sub> − (<i>m</i> − 1)<i>d</i><sub>3</sub> → <i>d</i><sub>4</sub>")}:` +
            M.block(
              `<i>A</i> → ${M.mat([
                ["3", "<i>m</i>", "0", "1"],
                ["0", "0", "<i>m</i>", "0"],
                ["0", "0", "0", "<i>m</i> − 1"],
                ["0", "0", "0", "2"]
              ])} → ${M.mat([
                ["3", "<i>m</i>", "0", "1"],
                ["0", "0", "<i>m</i>", "0"],
                ["0", "0", "0", "2"],
                ["0", "0", "0", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Biện luận theo tham số m",
          bodyHtml:
            `• Nếu ${M.m("<i>m</i> = 0")}: hàng 2 bằng ${M.m("(0, 0, 0, 0)")}, chỉ còn 2 hàng khác 0 là ${M.m("(3, 0, 0, 1)")} và ${M.m("(0, 0, 0, 2)")} → ${M.m("<i>r</i>(<i>A</i>) = 2")} (thỏa mãn).<br/>` +
            `• Nếu ${M.m("<i>m</i> ≠ 0")}: có 3 hàng khác 0 độc lập tuyến tính → ${M.m("<i>r</i>(<i>A</i>) = 3")} (loại).<br/>` +
            `Vậy ${M.m("<i>m</i> = 0")}.`
        }
      ],
      casioHtml:
        `• Thay ${M.m("<i>m</i> = 0")}: cột 2 bằng 0, các dòng 1 và 2 tỉ lệ (6 = 2·3, 2 = 2·1), dòng 1 và 4 không tỉ lệ → ${M.m("<i>r</i>(<i>A</i>) = 2")} → Loại <b>A</b>.<br/>` +
        `• Kiểm tra với ${M.m("<i>m</i> = 1")} và ${M.m("<i>m</i> = 2")}: đều thấy ma trận có hạng bằng 3 → Loại <b>B</b> và <b>C</b> → Chọn <b>D</b>.`
    },

    {
      id: 8,
      topic: "Chương 2: Hệ phương trình tuyến tính",
      matrixItem: "Câu 12: Hệ phương trình có tham số (3 ẩn)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MENU → Equation/Func → Hệ phương trình → 3 ẩn. Thay lần lượt các giá trị m ở phương án: máy báo No Solution ⇒ vô nghiệm, Infinite Solutions ⇒ vô số nghiệm.",
      answer: "C",
      shortAnswer: "m ≠ 1",
      promptHtml:
        `Hệ phương trình tuyến tính ${M.sys([
          "4<i>x</i> + 3<i>y</i> + <i>z</i> = 7",
          "2<i>x</i> + 4<i>y</i> − 2<i>z</i> = <i>m</i> + 7",
          "<i>x</i> + 2<i>y</i> − <i>z</i> = 4"
        ])} vô nghiệm khi và chỉ khi:`,
      options: [
        { key: "A", html: M.m("<i>m</i> ≠ −1") },
        { key: "B", html: M.m("<i>m</i> ≠ −2") },
        { key: "C", html: M.m("<i>m</i> ≠ 1") },
        { key: "D", html: M.m("<i>m</i> ≠ 2") }
      ],
      steps: [
        {
          title: "Bước 1: Biến đổi ma trận mở rộng Ā",
          bodyHtml:
            `Đổi ${M.m("<i>d</i><sub>1</sub> ↔ <i>d</i><sub>3</sub>")}, rồi thực hiện ${M.m("<i>d</i><sub>2</sub> − 2<i>d</i><sub>1</sub> → <i>d</i><sub>2</sub>")}, ${M.m("<i>d</i><sub>3</sub> − 4<i>d</i><sub>1</sub> → <i>d</i><sub>3</sub>")} và đổi ${M.m("<i>d</i><sub>2</sub> ↔ <i>d</i><sub>3</sub>")}:` +
            M.block(
              `<i>Ā</i> = ${M.augMat([
                ["4", "3", "1", "7"],
                ["2", "4", "−2", "<i>m</i> + 7"],
                ["1", "2", "−1", "4"]
              ])} → ${M.augMat([
                ["1", "2", "−1", "4"],
                ["0", "−5", "5", "−9"],
                ["0", "0", "0", "<i>m</i> − 1"]
              ])}`
            )
        },
        {
          title: "Bước 2: Điều kiện hệ vô nghiệm",
          bodyHtml:
            `Ta luôn có ${M.m("<i>r</i>(<i>A</i>) = 2")}. Hệ đã cho <b>vô nghiệm</b> ${M.m("⇔ <i>r</i>(<i>A</i>) &lt; <i>r</i>(<i>Ā</i>) ⇔ <i>r</i>(<i>Ā</i>) = 3 ⇔ <i>m</i> − 1 ≠ 0 ⇔ <i>m</i> ≠ 1")}.`
        }
      ],
      casioHtml:
        `Bấm máy giải hệ bậc 3 khi lần lượt thay ${M.m("<i>m</i> = −1, −2, 1, 2")}: tại ${M.m("<i>m</i> = 1")} hệ vô số nghiệm, còn tại ${M.m("<i>m</i> = −1, −2, 2")} hệ đều vô nghiệm → Vậy vô nghiệm khi ${M.m("<i>m</i> ≠ 1")}.`
    },

    {
      id: 9,
      topic: "Chương 2: Hệ phương trình tuyến tính",
      matrixItem: "Câu 10: Giải hệ phương trình",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Hệ đủ 3 phương trình 3 ẩn: MENU → Equation/Func → Hệ phương trình → 3 ẩn → nhập hệ số. Hệ ít phương trình hơn ẩn: bỏ qua bước này, chỉ thế phương án. Máy báo Infinite Solutions (vô số nghiệm) hoặc No Solution. Với vô số nghiệm: cho α = 1 vào từng phương án, thế bộ (x;y;z) vào hệ bằng CALC.",
      answer: "D",
      shortAnswer: "x = −2, y = 1 + α, z = α; α ∈ ℝ",
      promptHtml:
        `Giải hệ phương trình ${M.sys([
          "5<i>x</i> + 12<i>y</i> − 12<i>z</i> = 2",
          "2<i>x</i> + 5<i>y</i> − 5<i>z</i> = 1",
          "3<i>x</i> + 7<i>y</i> − 7<i>z</i> = 1"
        ])}`,
      options: [
        { key: "A", html: M.m("<i>x</i> = −2, <i>y</i> = 1, <i>z</i> = 0.") },
        { key: "B", html: M.m("<i>x</i> = −2 + α, <i>y</i> = 1 + α, <i>z</i> = α; α ∈ ℝ.") },
        { key: "C", html: M.m("<i>x</i> = −2 − 2α, <i>y</i> = α, <i>z</i> = 1 + α; α ∈ ℝ.") },
        { key: "D", html: M.m("<i>x</i> = −2, <i>y</i> = 1 + α, <i>z</i> = α; α ∈ ℝ.") }
      ],
      steps: [
        {
          title: "Bước 1: Khử Gauss ma trận mở rộng",
          bodyHtml:
            `Thực hiện ${M.m("5<i>d</i><sub>2</sub> − 2<i>d</i><sub>1</sub> → <i>d</i><sub>2</sub>")}, ${M.m("5<i>d</i><sub>3</sub> − 3<i>d</i><sub>1</sub> → <i>d</i><sub>3</sub>")}, rồi ${M.m("<i>d</i><sub>3</sub> + <i>d</i><sub>2</sub> → <i>d</i><sub>3</sub>")}:` +
            M.block(
              `<i>Ā</i> = ${M.augMat([
                ["5", "12", "−12", "2"],
                ["2", "5", "−5", "1"],
                ["3", "7", "−7", "1"]
              ])} → ${M.augMat([
                ["5", "12", "−12", "2"],
                ["0", "1", "−1", "1"],
                ["0", "−1", "1", "−1"]
              ])} → ${M.augMat([
                ["5", "12", "−12", "2"],
                ["0", "1", "−1", "1"],
                ["0", "0", "0", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Giải ngược với 1 ẩn tự do",
          bodyHtml:
            `Vì ${M.m("<i>r</i>(<i>A</i>) = <i>r</i>(<i>Ā</i>) = 2 &lt; 3")} nên hệ có vô số nghiệm phụ thuộc ${M.m("3 − 2 = 1")} ẩn tự do:<br/>` +
            `• Đặt ${M.m("<i>z</i> = α ∈ ℝ")}.<br/>` +
            `• Từ PT (2): ${M.m("<i>y</i> − <i>z</i> = 1 ⇒ <i>y</i> = 1 + α")}.<br/>` +
            `• Thế vào PT (1): ${M.m("5<i>x</i> + 12(1 + α) − 12α = 2 ⇒ 5<i>x</i> + 12 = 2 ⇒ <i>x</i> = −2")}.`
        }
      ],
      casioHtml:
        `Bấm máy giải hệ thấy máy báo <b>Infinite Solutions (Vô số nghiệm)</b> → Loại <b>A</b>. Cho ${M.m("α = 1")} rồi thế thử bộ nghiệm từng đáp án vào hệ ban đầu, chỉ có <b>D</b> (${M.m("−2; 2; 1")}) thỏa cả 3 phương trình.`
    },

    {
      id: 10,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 20: Số chiều và cơ sở của không gian nghiệm",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập ma trận hệ số vào MatA → Ref/Rref(MatA). r = số dòng khác 0, số chiều = số ẩn − r. Đọc Rref để viết ẩn chính theo ẩn tự do; kiểm tra phương án bằng MatA × (vector cột) = 0.",
      answer: "B",
      shortAnswer: "Số chiều bằng 0",
      promptHtml:
        `Chỉ ra số chiều và một cơ sở của không gian con các nghiệm của hệ phương trình<br/>` +
        M.block(
          M.sys([
            "3<i>x</i> + 5<i>y</i> + 2<i>z</i> = 0",
            "4<i>x</i> + 7<i>y</i> + 5<i>z</i> = 0",
            "<i>x</i> + <i>y</i> − 4<i>z</i> = 0",
            "2<i>x</i> + 9<i>y</i> + 6<i>z</i> = 0"
          ])
        ),
      options: [
        { key: "A", html: `2 chiều và một cơ sở là ${M.m("<i>B</i> = {(1; 0; 0), (0; 0; 2)}")}.` },
        { key: "B", html: "Số chiều bằng 0." },
        { key: "C", html: `1 chiều và một cơ sở là ${M.m("<i>B</i> = {(1; 0; 0)}")}.` },
        { key: "D", html: `3 chiều và một cơ sở là ${M.m("<i>B</i> = {(1; 0; 0), (0; 0; 2), (1; 2; 3)}")}.` }
      ],
      steps: [
        {
          title: "Bước 1: Đưa ma trận hệ số về dạng bậc thang",
          bodyHtml:
            `Hoán vị ${M.m("<i>d</i><sub>1</sub> ↔ <i>d</i><sub>3</sub>")} để lấy phần tử 1 làm chốt, rồi khử các hàng dưới:` +
            M.block(
              `${M.mat([
                ["3", "5", "2"],
                ["4", "7", "5"],
                ["1", "1", "−4"],
                ["2", "9", "6"]
              ])} → ${M.mat([
                ["1", "1", "−4"],
                ["0", "3", "21"],
                ["0", "2", "14"],
                ["0", "7", "14"]
              ])} → ${M.mat([
                ["1", "1", "−4"],
                ["0", "3", "21"],
                ["0", "0", "−105"],
                ["0", "0", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Suy ra số chiều không gian nghiệm",
          bodyHtml:
            `Ta có ${M.m("<i>r</i>(<i>A</i>) = 3 = <i>n</i>")} (số ẩn). Hệ thuần nhất chỉ có nghiệm tầm thường ${M.m("(<i>x</i>; <i>y</i>; <i>z</i>) = (0; 0; 0)")}.<br/>` +
            `Do đó số chiều không gian nghiệm là ${M.m("dim = <i>n</i> − <i>r</i>(<i>A</i>) = 3 − 3 = 0")}.`
        }
      ],
      casioHtml:
        `Bấm máy giải hệ con gồm 3 phương trình đầu (dòng 1, 2, 3) thấy có nghiệm duy nhất ${M.m("<i>x</i> = <i>y</i> = <i>z</i> = 0")} → ${M.m("<i>r</i>(<i>A</i>) = 3")} → Số chiều = ${M.m("3 − 3 = 0")}.`
    },

    {
      id: 11,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 17: Ma trận chuyển cơ sở U → V",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = cơ sở nguồn (xếp cột), MatB = cơ sở đích (xếp cột). Tính MatA⁻¹ × MatB → = ⇒ P. (Nếu nguồn là E₃ thì P = MatB.)",
      answer: "A",
      shortAnswer: "[[−8, 2, 1], [0, 1, −7], [1, 0, −2]]",
      promptHtml:
        `Trong không gian vector ${M.m("ℝ<sup>3</sup>")}, cho cơ sở<br/>` +
        M.block(
          `<i>U</i> = {<i>u</i><sub>1</sub> = (−8; 0; 1); <i>u</i><sub>2</sub> = (2; 1; 0); <i>u</i><sub>3</sub> = (1; −7; −2)}.`
        ) +
        `Ma trận chuyển từ cơ sở chính tắc ${M.m("<i>E</i><sub>3</sub>")} sang cơ sở ${M.m("<i>U</i>")} là:`,
      options: [
        {
          key: "A",
          html: `${M.m("<i>P</i><sub><i>E</i><sub>3</sub>→<i>U</i></sub> =")} ${M.mat([
            ["−8", "2", "1"],
            ["0", "1", "−7"],
            ["1", "0", "−2"]
          ])}`
        },
        {
          key: "B",
          html: `${M.m("<i>P</i><sub><i>E</i><sub>3</sub>→<i>U</i></sub> =")} ${M.mat([
            ["−2", "−7", "−1"],
            ["4", "15", "2"],
            ["−15", "−56", "−8"]
          ])}`
        },
        {
          key: "C",
          html: `${M.m("<i>P</i><sub><i>E</i><sub>3</sub>→<i>U</i></sub> =")} ${M.mat([
            ["−8", "0", "1"],
            ["2", "1", "0"],
            ["1", "−7", "−2"]
          ])}`
        },
        {
          key: "D",
          html: `${M.m("<i>P</i><sub><i>E</i><sub>3</sub>→<i>U</i></sub> =")} ${M.mat([
            ["−2", "4", "−15"],
            ["−7", "15", "−56"],
            ["−1", "2", "−8"]
          ])}`
        }
      ],
      steps: [
        {
          title: "Bước 1: Áp dụng định nghĩa ma trận chuyển từ cơ sở chính tắc E₃ sang U",
          bodyHtml:
            `Cột thứ ${M.m("<i>j</i>")} của ma trận chuyển cơ sở ${M.m("<i>P</i><sub><i>E</i><sub>3</sub>→<i>U</i></sub>")} chính là tọa độ của vector ${M.m("<i>u</i><sub><i>j</i></sub>")} trong cơ sở chính tắc ${M.m("<i>E</i><sub>3</sub>")}.`
        },
        {
          title: "Bước 2: Xếp 3 vector thành 3 cột tương ứng",
          bodyHtml:
            M.block(
              `<i>P</i><sub><i>E</i><sub>3</sub>→<i>U</i></sub> = ([<i>u</i><sub>1</sub>]<sub><i>E</i><sub>3</sub></sub> &nbsp; [<i>u</i><sub>2</sub>]<sub><i>E</i><sub>3</sub></sub> &nbsp; [<i>u</i><sub>3</sub>]<sub><i>E</i><sub>3</sub></sub>) = ${M.mat([
                ["−8", "2", "1"],
                ["0", "1", "−7"],
                ["1", "0", "−2"]
              ])}`
            )
        }
      ],
      tip: "Cẩn thận phân biệt xếp theo CỘT (đáp án A) chứ không xếp theo HÀNG (đáp án nhiễu C) và không lấy ma trận nghịch đảo (đáp án nhiễu B, D)."
    },

    {
      id: 12,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 14: Điều kiện tham số để hệ vector độc lập tuyến tính",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Xếp 3 vector thành cột MatA (để m dạng số: thử từng giá trị m ở phương án). Determinant(MatA) = 0 ⇒ phụ thuộc. Giá trị m làm det = 0 là giá trị bị loại.",
      answer: "A",
      shortAnswer: "m ≠ −2 ∧ m ≠ 1",
      promptHtml:
        `Xác định ${M.m("<i>m</i>")} để hệ vector sau đây tạo thành một cơ sở của ${M.m("ℝ<sup>3</sup>")}:<br/>` +
        M.block(
          `{<i>u</i> = (1; 1; −4), <i>v</i> = (−3; <i>m</i> − 4; <i>m</i> + 7), <i>w</i> = (−3; −3; <i>m</i> + 14)}`
        ),
      options: [
        { key: "A", html: M.m("<i>m</i> ≠ −2 ∧ <i>m</i> ≠ 1") },
        { key: "B", html: M.m("<i>m</i> = −2 ∨ <i>m</i> = −1") },
        { key: "C", html: M.m("<i>m</i> ≠ 2 ∧ <i>m</i> ≠ 1") },
        { key: "D", html: M.m("<i>m</i> ≠ 2 ∧ <i>m</i> ≠ −1") }
      ],
      steps: [
        {
          title: "Bước 1: Lập định thức của ma trận tạo bởi 3 vector",
          bodyHtml:
            `Thực hiện ${M.m("<i>d</i><sub>2</sub> + 3<i>d</i><sub>1</sub> → <i>d</i><sub>2</sub>")} và ${M.m("<i>d</i><sub>3</sub> + 3<i>d</i><sub>1</sub> → <i>d</i><sub>3</sub>")}:` +
            M.block(
              `det(<i>A</i>) = ${M.det([
                ["1", "1", "−4"],
                ["−3", "<i>m</i> − 4", "<i>m</i> + 7"],
                ["−3", "−3", "<i>m</i> + 14"]
              ])} = ${M.det([
                ["1", "1", "−4"],
                ["0", "<i>m</i> − 1", "<i>m</i> − 5"],
                ["0", "0", "<i>m</i> + 2"]
              ])} = (<i>m</i> − 1)(<i>m</i> + 2)`
            )
        },
        {
          title: "Bước 2: Điều kiện độc lập tuyến tính",
          bodyHtml:
            `Để 3 vector tạo thành một cơ sở của ${M.m("ℝ<sup>3</sup>")} thì chúng phải độc lập tuyến tính:` +
            M.block(`det(<i>A</i>) ≠ 0 ⇔ (<i>m</i> − 1)(<i>m</i> + 2) ≠ 0 ⇔ <i>m</i> ≠ −2 ∧ <i>m</i> ≠ 1`)
        }
      ],
      casioHtml:
        `Nhập ma trận chứa 3 vector vào Casio rồi lần lượt thử ${M.m("<i>m</i> = −2, −1, 1, 2")}: thấy ${M.m("det(<i>A</i>) = 0")} khi ${M.m("<i>m</i> ∈ {−2; 1}")} → Chọn <b>A</b> (${M.m("<i>m</i> ≠ −2 ∧ <i>m</i> ≠ 1")}).`
    },

    {
      id: 13,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 18: Cho ma trận chuyển cơ sở, tìm tọa độ",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = P, MatB = tọa độ đã biết (cột). Biết [x]_V tìm [x]_U: MatA × MatB. Biết [x]_U tìm [x]_V: MatA⁻¹ × MatB.",
      answer: "B",
      shortAnswer: "[x]_V = (−10 6 2)ᵀ",
      promptHtml:
        `Trong không gian vector ${M.m("ℝ<sup>3</sup>")}, cho biết ma trận chuyển từ cơ sở ${M.m("<i>U</i>")} sang cơ sở ${M.m("<i>V</i>")} là<br/>` +
        M.block(
          `<i>P</i><sub><i>U</i>→<i>V</i></sub> = ${M.mat([
            ["0", "−1", "2"],
            ["1", "0", "4"],
            ["2", "1", "7"]
          ])}`
        ) +
        `và tọa độ của vector ${M.m("<i>x</i>")} đối với cơ sở ${M.m("<i>U</i>")} là ${M.m("[<i>x</i>]<sub><i>U</i></sub> = (−2 −2 0)<sup><i>T</i></sup>")}. Tọa độ của vector ${M.m("<i>x</i>")} đối với cơ sở ${M.m("<i>V</i>")} là:`,
      options: [
        { key: "A", html: M.m("[<i>x</i>]<sub><i>V</i></sub> = (10 6 −2)<sup><i>T</i></sup>") },
        { key: "B", html: M.m("[<i>x</i>]<sub><i>V</i></sub> = (−10 6 2)<sup><i>T</i></sup>") },
        { key: "C", html: M.m("[<i>x</i>]<sub><i>V</i></sub> = (10 −6 −2)<sup><i>T</i></sup>") },
        { key: "D", html: M.m("[<i>x</i>]<sub><i>V</i></sub> = (2 −2 −6)<sup><i>T</i></sup>") }
      ],
      steps: [
        {
          title: "Bước 1: Áp dụng công thức đổi tọa độ ngược",
          bodyHtml:
            `Vì ${M.m("[<i>x</i>]<sub><i>U</i></sub> = <i>P</i><sub><i>U</i>→<i>V</i></sub> · [<i>x</i>]<sub><i>V</i></sub>")} nên suy ra:` +
            M.block(`[<i>x</i>]<sub><i>V</i></sub> = <i>P</i><sub><i>U</i>→<i>V</i></sub><sup>−1</sup> · [<i>x</i>]<sub><i>U</i></sub>`)
        },
        {
          title: "Bước 2: Tính nghịch đảo (hoặc giải hệ P_{U→V}[x]_V = [x]_U)",
          bodyHtml:
            M.block(
              `[<i>x</i>]<sub><i>V</i></sub> = ${M.mat([
                ["0", "−1", "2"],
                ["1", "0", "4"],
                ["2", "1", "7"]
              ])}<sup>−1</sup> ${M.col(["−2", "−2", "0"])} = ${M.col(["−10", "6", "2"])}`
            )
        }
      ],
      casioHtml:
        `Trên Casio, thay vì nghịch đảo ma trận rồi nhân, bạn có thể bấm trực tiếp hệ phương trình tuyến tính 3 ẩn ${M.m("<i>P</i><sub><i>U</i>→<i>V</i></sub> · [<i>x</i>]<sub><i>V</i></sub> = (−2; −2; 0)<sup><i>T</i></sup>")} là ra ngay ${M.m("(−10; 6; 2)")}!`
    },

    {
      id: 14,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 19: Cơ sở của không gian sinh bởi hệ vector",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập các vector làm cột MatA → Ref/Rref(MatA) ⇒ hạng r. Kiểm tra phương án: nhập riêng các vector của phương án, Ref/Rref phải có đủ số dòng khác 0 = số vector = r.",
      answer: "A",
      shortAnswer: "{u₁, u₂, u₃}",
      promptHtml:
        `Các vector nào sau đây tạo thành một cơ sở của không gian con ${M.m("<i>W</i>")} của ${M.m("ℝ<sup>3</sup>")} sinh bởi hệ vector ${M.m("{<i>u</i><sub>1</sub> = (2; 3; 4), <i>u</i><sub>2</sub> = (5; −4; 0), <i>u</i><sub>3</sub> = (7; −1; 5)}")}?`,
      options: [
        { key: "A", html: M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>, <i>u</i><sub>3</sub>}") },
        { key: "B", html: M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>}") },
        { key: "C", html: M.m("{<i>u</i><sub>2</sub>, <i>u</i><sub>3</sub>}") },
        { key: "D", html: M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>3</sub>}") }
      ],
      steps: [
        {
          title: "Bước 1: Kiểm tra tính độc lập tuyến tính của 3 vector",
          bodyHtml:
            `Lập định thức tạo bởi 3 vector ${M.m("<i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>, <i>u</i><sub>3</sub>")}:` +
            M.block(
              `det(<i>A</i>) = ${M.det([
                ["2", "3", "4"],
                ["5", "−4", "0"],
                ["7", "−1", "5"]
              ])} = −23 ≠ 0`
            )
        },
        {
          title: "Bước 2: Kết luận cơ sở của W",
          bodyHtml:
            `Vì ${M.m("det(<i>A</i>) ≠ 0")} nên cả 3 vector đều độc lập tuyến tính, suy ra ${M.m("{<i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>, <i>u</i><sub>3</sub>}")} là một cơ sở của ${M.m("<i>W</i>")} (và ${M.m("<i>W</i> = ℝ<sup>3</sup>")}).`
        }
      ]
    },

    {
      id: 15,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 13: Tìm hạng của hệ vector",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập các vector làm dòng của MatA → OPTN → Ref/Rref(MatA) → đếm dòng khác 0 = hạng hệ vector.",
      answer: "A",
      shortAnswer: "Không có giá trị m (vì luôn có r = 3)",
      promptHtml:
        `Xác định ${M.m("<i>m</i>")} để hệ vector sau có hạng bằng 2:<br/>` +
        M.block(
          `{<i>u</i> = (<i>m</i>; 1; 0; 2), <i>v</i> = (<i>m</i>; <i>m</i> + 1; −1; 2), <i>w</i> = (2<i>m</i>; <i>m</i> + 2; −1; 5)}`
        ),
      options: [
        { key: "A", html: "Không có giá trị " + M.m("<i>m</i>") },
        { key: "B", html: M.m("<i>m</i>") + " tùy ý" },
        { key: "C", html: M.m("<i>m</i> = 1") },
        { key: "D", html: M.m("<i>m</i> = 0") }
      ],
      steps: [
        {
          title: "Bước 1: Đưa ma trận tạo bởi 3 vector về dạng bậc thang",
          bodyHtml:
            `Thực hiện ${M.m("<i>d</i><sub>2</sub> − <i>d</i><sub>1</sub> → <i>d</i><sub>2</sub>")}, ${M.m("<i>d</i><sub>3</sub> − 2<i>d</i><sub>1</sub> → <i>d</i><sub>3</sub>")}, sau đó lấy ${M.m("<i>d</i><sub>3</sub> − <i>d</i><sub>2</sub> → <i>d</i><sub>3</sub>")}:` +
            M.block(
              `<i>A</i> = ${M.mat([
                ["<i>m</i>", "1", "0", "2"],
                ["<i>m</i>", "<i>m</i> + 1", "−1", "2"],
                ["2<i>m</i>", "<i>m</i> + 2", "−1", "5"]
              ])} → ${M.mat([
                ["<i>m</i>", "1", "0", "2"],
                ["0", "<i>m</i>", "−1", "0"],
                ["0", "<i>m</i>", "−1", "1"]
              ])} → ${M.mat([
                ["<i>m</i>", "1", "0", "2"],
                ["0", "<i>m</i>", "−1", "0"],
                ["0", "0", "0", "1"]
              ])}`
            )
        },
        {
          title: "Bước 2: Biện luận hạng với mọi m",
          bodyHtml:
            `• Khi ${M.m("<i>m</i> = 0")}: các hàng là ${M.m("(0, 1, 0, 2)")}, ${M.m("(0, 0, −1, 0)")}, ${M.m("(0, 0, 0, 1)")} → ${M.m("<i>r</i>(<i>A</i>) = 3")}.<br/>` +
            `• Khi ${M.m("<i>m</i> ≠ 0")}: 3 chốt ở cột 1, 2, 4 đều khác 0 → ${M.m("<i>r</i>(<i>A</i>) = 3")}.<br/>` +
            `Vậy hệ luôn có hạng bằng 3 với mọi ${M.m("<i>m</i>")}, nên <b>không có giá trị ${M.m("<i>m</i>")}</b> để hạng bằng 2.`
        }
      ],
      casioHtml:
        `Thử lần lượt ${M.m("<i>m</i> = 0")} và ${M.m("<i>m</i> = 1")}: xét định thức con tạo bởi 3 cột cuối ${M.det([
          ["1", "0", "2"],
          ["<i>m</i> + 1", "−1", "2"],
          ["<i>m</i> + 2", "−1", "5"]
        ])} ${M.m("= −1 ≠ 0")} với mọi ${M.m("<i>m</i>")}, nên ${M.m("<i>r</i>(<i>A</i>) = 3")} luôn đúng → Chọn <b>A</b>.`
    },

    {
      id: 16,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 16: Tọa độ vector theo cơ sở (có tham số)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Cho m = 1 (rồi m = 2) để kiểm tra: MatA = cơ sở xếp cột, MatB = u. MatA⁻¹×MatB, so với phương án tại cùng m.",
      answer: "A",
      shortAnswer: "x₁ = −3, x₂ = m − 1, x₃ = 2",
      promptHtml:
        `Tìm tọa độ ${M.m("(<i>x</i><sub>1</sub> &nbsp; <i>x</i><sub>2</sub> &nbsp; <i>x</i><sub>3</sub>)<sup><i>T</i></sup>")} của vector ${M.m("<i>u</i> = (1; 2<i>m</i>; 2)")} theo cơ sở<br/>` +
        M.block(
          `{<i>u</i><sub>1</sub> = (1; 0; 0), <i>u</i><sub>2</sub> = (0; 2; 0), <i>u</i><sub>3</sub> = (2; 1; 1)}`
        ),
      options: [
        { key: "A", html: M.m("<i>x</i><sub>1</sub> = −3, <i>x</i><sub>2</sub> = <i>m</i> − 1, <i>x</i><sub>3</sub> = 2") },
        { key: "B", html: M.m("<i>x</i><sub>1</sub> = 1, <i>x</i><sub>2</sub> = <i>m</i>, <i>x</i><sub>3</sub> = 0") },
        { key: "C", html: M.m("<i>x</i><sub>1</sub> = 1, <i>x</i><sub>2</sub> = −<i>m</i>, <i>x</i><sub>3</sub> = 0") },
        { key: "D", html: M.m("<i>x</i><sub>1</sub> = −3, <i>x</i><sub>2</sub> = 2<i>m</i> − 2, <i>x</i><sub>3</sub> = 1") }
      ],
      steps: [
        {
          title: "Bước 1: Thiết lập hệ phương trình từ x₁u₁ + x₂u₂ + x₃u₃ = u",
          bodyHtml:
            M.block(
              M.sys([
                "<i>x</i><sub>1</sub> + 2<i>x</i><sub>3</sub> = 1",
                "2<i>x</i><sub>2</sub> + <i>x</i><sub>3</sub> = 2<i>m</i>",
                "<i>x</i><sub>3</sub> = 2"
              ])
            )
        },
        {
          title: "Bước 2: Thế ngược từ dưới lên",
          bodyHtml:
            `• ${M.m("<i>x</i><sub>3</sub> = 2")}.<br/>` +
            `• ${M.m("2<i>x</i><sub>2</sub> + 2 = 2<i>m</i> ⇒ <i>x</i><sub>2</sub> = <i>m</i> − 1")}.<br/>` +
            `• ${M.m("<i>x</i><sub>1</sub> + 2(2) = 1 ⇒ <i>x</i><sub>1</sub> = −3")}.<br/>` +
            `Vậy ${M.m("<i>x</i><sub>1</sub> = −3, <i>x</i><sub>2</sub> = <i>m</i> − 1, <i>x</i><sub>3</sub> = 2")}.`
        }
      ],
      casioHtml:
        `Cho ${M.m("<i>m</i> = 1")} (để phân biệt 4 đáp án), bấm máy giải hệ bậc 3 hoặc nhân ${M.mat([
          ["1", "0", "2"],
          ["0", "2", "1"],
          ["0", "0", "1"]
        ])}<sup>−1</sup> ${M.col(["1", "2", "2"])} = ${M.col(["−3", "0", "2"])} → Khớp duy nhất đáp án <b>A</b>.`
    },

    {
      id: 17,
      topic: "Chương 3: Không gian vector",
      matrixItem: "Câu 13: Tìm hạng của hệ vector",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Nhập các vector làm dòng của MatA → OPTN → Ref/Rref(MatA) → đếm dòng khác 0 = hạng hệ vector.",
      answer: "C",
      shortAnswer: "r = 2",
      promptHtml:
        `Tìm hạng ${M.m("<i>r</i>")} của hệ vector sau:<br/>` +
        M.block(
          `{<i>u</i><sub>1</sub> = (2; 4; −2; 8), <i>u</i><sub>2</sub> = (2; 5; −2; 8), <i>u</i><sub>3</sub> = (−3; −3; 3; −12), <i>u</i><sub>4</sub> = (1; 3; −1; 4)}.`
        ),
      options: [
        { key: "A", html: M.m("<i>r</i> = 3") },
        { key: "B", html: M.m("<i>r</i> = 4") },
        { key: "C", html: M.m("<i>r</i> = 2") },
        { key: "D", html: M.m("<i>r</i> = 1") }
      ],
      steps: [
        {
          title: "Bước 1: Đưa u₄ lên hàng đầu và khử Gauss",
          bodyHtml:
            `Hoán vị ${M.m("<i>d</i><sub>1</sub> ↔ <i>d</i><sub>4</sub>")}, rồi khử cột 1:` +
            M.block(
              `<i>A</i> = ${M.mat([
                ["2", "4", "−2", "8"],
                ["2", "5", "−2", "8"],
                ["−3", "−3", "3", "−12"],
                ["1", "3", "−1", "4"]
              ])} → ${M.mat([
                ["1", "3", "−1", "4"],
                ["2", "5", "−2", "8"],
                ["−3", "−3", "3", "−12"],
                ["2", "4", "−2", "8"]
              ])} → ${M.mat([
                ["1", "3", "−1", "4"],
                ["0", "−1", "0", "0"],
                ["0", "6", "0", "0"],
                ["0", "−2", "0", "0"]
              ])}`
            )
        },
        {
          title: "Bước 2: Triệt tiêu các hàng tỉ lệ",
          bodyHtml:
            `Thực hiện ${M.m("<i>d</i><sub>3</sub> + 6<i>d</i><sub>2</sub> → <i>d</i><sub>3</sub>")} và ${M.m("<i>d</i><sub>4</sub> − 2<i>d</i><sub>2</sub> → <i>d</i><sub>4</sub>")} thu được đúng 2 hàng khác 0:` +
            M.block(
              `→ ${M.mat([
                ["1", "3", "−1", "4"],
                ["0", "−1", "0", "0"],
                ["0", "0", "0", "0"],
                ["0", "0", "0", "0"]
              ])} ⇒ <i>r</i>(<i>A</i>) = 2`
            )
        }
      ],
      casioHtml:
        `Nhận xét ${M.m("<i>d</i><sub>1</sub>, <i>d</i><sub>2</sub>")} không tỉ lệ (${M.m("<i>r</i> ≥ 2")}). Kiểm tra thấy ${M.m("<i>d</i><sub>3</sub> = −4,5<i>d</i><sub>1</sub> + 3<i>d</i><sub>2</sub>")} và ${M.m("<i>d</i><sub>4</sub> = −0,5<i>d</i><sub>1</sub> + <i>d</i><sub>2</sub>")}, nghĩa là mọi vector đều biểu diễn được qua 2 vector đầu → ${M.m("<i>r</i> = 2")}.`
    },

    {
      id: 18,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 28: Chéo hóa ma trận vuông",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = P, MatB = D. Tính MatA × MatB × MatA⁻¹ → = ⇒ A.",
      answer: "A",
      shortAnswer: "A = [[8, 4, 0], [−6, −2, 0], [6, −1, −3]]",
      promptHtml:
        `Cho ma trận ${M.m("<i>P</i> =")} ${M.mat([
          ["1", "2", "0"],
          ["−1", "−3", "0"],
          ["1", "3", "−1"]
        ])} làm chéo hóa ma trận ${M.m("<i>A</i>")} thành ma trận chéo ${M.m("<i>D</i> =")} ${M.mat([
          ["4", "0", "0"],
          ["0", "2", "0"],
          ["0", "0", "−3"]
        ])}. Ma trận ${M.m("<i>A</i>")} là:`,
      options: [
        {
          key: "A",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["8", "4", "0"],
            ["−6", "−2", "0"],
            ["6", "−1", "−3"]
          ])}`
        },
        {
          key: "B",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["8", "4", "0"],
            ["6", "−2", "0"],
            ["−6", "1", "3"]
          ])}`
        },
        {
          key: "C",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["−8", "−4", "0"],
            ["−6", "−2", "0"],
            ["6", "−1", "−3"]
          ])}`
        },
        {
          key: "D",
          html: `${M.m("<i>A</i> =")} ${M.mat([
            ["8", "4", "0"],
            ["6", "2", "0"],
            ["6", "−1", "−3"]
          ])}`
        }
      ],
      steps: [
        {
          title: "Bước 1: Dùng công thức A = PDP⁻¹",
          bodyHtml:
            `Vì ${M.m("<i>P</i><sup>−1</sup><i>AP</i> = <i>D</i>")} nên ${M.m("<i>A</i> = <i>PDP</i><sup>−1</sup>")}. Tìm nghịch đảo ${M.m("<i>P</i><sup>−1</sup>")}:` +
            M.block(
              `<i>P</i><sup>−1</sup> = ${M.mat([
                ["3", "2", "0"],
                ["−1", "−1", "0"],
                ["0", "−1", "−1"]
              ])}`
            )
        },
        {
          title: "Bước 2: Nhân ba ma trận P · D · P⁻¹",
          bodyHtml:
            M.block(
              `<i>A</i> = ${M.mat([
                ["1", "2", "0"],
                ["−1", "−3", "0"],
                ["1", "3", "−1"]
              ])} ${M.mat([
                ["4", "0", "0"],
                ["0", "2", "0"],
                ["0", "0", "−3"]
              ])} ${M.mat([
                ["3", "2", "0"],
                ["−1", "−1", "0"],
                ["0", "−1", "−1"]
              ])} = ${M.mat([
                ["8", "4", "0"],
                ["−6", "−2", "0"],
                ["6", "−1", "−3"]
              ])}`
            )
        }
      ],
      casioHtml:
        `Nhập trực tiếp ${M.m("<i>P</i>")} và ${M.m("<i>D</i>")} vào máy tính rồi bấm ${M.m("MatP × MatD × MatP⁻¹")} ra ngay ma trận A!<br/>` +
        `Mẹo nhìn nhanh: cột 3 của ${M.m("<i>P</i>")} là ${M.m("−<i>e</i><sub>3</sub>")} ứng với trị riêng ${M.m("−3")} nên phần tử góc dưới phải ${M.m("<i>a</i><sub>33</sub> = −3")} (loại B); vết ${M.m("tr(<i>A</i>) = tr(<i>D</i>) = 4 + 2 − 3 = 3")}, chỉ có A thỏa ${M.m("8 − 2 − 3 = 3")}.`
    },

    {
      id: 19,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 25: Tìm đa thức đặc trưng",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Tính tr(A) (cộng đường chéo) và OPTN → Determinant(MatA). Với 3×3: P(λ) = −λ³ + tr·λ² − S₂·λ + det. Hoặc nhanh: thay λ = 0 thì P(0) phải bằng det A; loại phương án sai.",
      answer: "B",
      shortAnswer: "P_A(λ) = λ(λ² + 1)(λ − 2)",
      promptHtml:
        `Đa thức đặc trưng của ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["0", "1", "−2", "0"],
          ["−1", "0", "1", "0"],
          ["0", "0", "2", "0"],
          ["−7", "0", "0", "0"]
        ])} là:`,
      options: [
        { key: "A", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = λ(λ<sup>2</sup> + 1)(λ + 2)") },
        { key: "B", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = λ(λ<sup>2</sup> + 1)(λ − 2)") },
        { key: "C", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = λ(λ<sup>2</sup> − 1)(λ − 2)") },
        { key: "D", html: M.m("<i>P</i><sub><i>A</i></sub>(λ) = (λ<sup>2</sup> + 1)(λ − 2)<sup>2</sup>") }
      ],
      steps: [
        {
          title: "Bước 1: Khai triển det(A − λI₄) theo cột 4",
          bodyHtml:
            M.block(
              `det(<i>A</i> − λ<i>I</i><sub>4</sub>) = ${M.det([
                ["−λ", "1", "−2", "0"],
                ["−1", "−λ", "1", "0"],
                ["0", "0", "2 − λ", "0"],
                ["−7", "0", "0", "−λ"]
              ])} = (−1)<sup>4+4</sup>(−λ) · ${M.det([
                ["−λ", "1", "−2"],
                ["−1", "−λ", "1"],
                ["0", "0", "2 − λ"]
              ])}`
            )
        },
        {
          title: "Bước 2: Khai triển tiếp theo hàng 3",
          bodyHtml:
            M.block(
              `= (−λ) · (−1)<sup>3+3</sup>(2 − λ) · ${M.det([
                ["−λ", "1"],
                ["−1", "−λ"]
              ])} = (−λ)(2 − λ)(λ<sup>2</sup> + 1) = λ(λ<sup>2</sup> + 1)(λ − 2)`
            )
        }
      ],
      casioHtml:
        `Chọn ${M.m("λ = 1")}, bấm Casio tính ${M.m("det(<i>A</i> − <i>I</i><sub>4</sub>) = −2")}. Thay ${M.m("λ = 1")} vào 4 đáp án: A ra 6, <b>B ra −2</b>, C ra 0, D ra 4 → Chọn <b>B</b>.`
    },

    {
      id: 20,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 22: Cho [f], tìm biểu thức của f",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = [f]_U, MatB = U (xếp cột). Tính MatB × MatA × MatB⁻¹ ⇒ ma trận chính tắc; mỗi dòng là hệ số một thành phần của f.",
      answer: "A",
      shortAnswer: "f(x; y) = (x; y)",
      promptHtml:
        `Cho ánh xạ tuyến tính ${M.m("<i>f</i> : ℝ<sup>2</sup> → ℝ<sup>2</sup>")} có ma trận trong cơ sở ${M.m("<i>F</i> = {(1; 2), (3; 4)}")} là ${M.mat([
          ["1", "0"],
          ["0", "1"]
        ])}. Biểu thức của ${M.m("<i>f</i>")} là:`,
      options: [
        { key: "A", html: M.m("<i>f</i>(<i>x</i>; <i>y</i>) = (<i>x</i>; <i>y</i>)") },
        { key: "B", html: M.m("<i>f</i>(<i>x</i>; <i>y</i>) = (<i>x</i>; <i>x</i>)") },
        { key: "C", html: M.m("<i>f</i>(<i>x</i>; <i>y</i>) = (<i>y</i>; <i>y</i>)") },
        { key: "D", html: M.m("<i>f</i>(<i>x</i>; <i>y</i>) = (<i>y</i>; <i>x</i>)") }
      ],
      steps: [
        {
          title: "Bước 1: Đọc trực tiếp ảnh của hai vector cơ sở F",
          bodyHtml:
            `Vì ma trận của ${M.m("<i>f</i>")} trong cơ sở ${M.m("<i>F</i>")} là ma trận đơn vị ${M.m("<i>I</i><sub>2</sub>")} nên:<br/>` +
            `• ${M.m("<i>f</i>(1; 2) = 1·(1; 2) + 0·(3; 4) = (1; 2)")}<br/>` +
            `• ${M.m("<i>f</i>(3; 4) = 0·(1; 2) + 1·(3; 4) = (3; 4)")}`
        },
        {
          title: "Bước 2: Tìm biểu thức f(x; y) = (ax + by; cx + dy)",
          bodyHtml:
            M.block(
              M.sys([
                "<i>a</i> + 2<i>b</i> = 1",
                "3<i>a</i> + 4<i>b</i> = 3",
                "<i>c</i> + 2<i>d</i> = 2",
                "3<i>c</i> + 4<i>d</i> = 4"
              ]) + ` ⇔ <i>a</i> = 1, <i>b</i> = 0, <i>c</i> = 0, <i>d</i> = 1`
            ) +
            `Vậy ${M.m("<i>f</i>(<i>x</i>; <i>y</i>) = (<i>x</i>; <i>y</i>)")}.`
        }
      ],
      casioHtml:
        `Gọi ${M.m("<i>P</i> =")} ${M.mat([
          ["1", "3"],
          ["2", "4"]
        ])}, ${M.m("<i>B</i> = <i>I</i><sub>2</sub>")}. Ma trận chính tắc là ${M.m("[<i>f</i>]<sub><i>E</i><sub>2</sub></sub> = <i>P B P</i><sup>−1</sup> = <i>P I</i><sub>2</sub> <i>P</i><sup>−1</sup> = <i>I</i><sub>2</sub>")} → Ánh xạ đồng nhất ${M.m("<i>f</i>(<i>x</i>; <i>y</i>) = (<i>x</i>; <i>y</i>)")}!`
    },

    {
      id: 21,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 26: Tìm trị riêng",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> Lập P(λ) như câu 25, rồi MENU → Equation/Func → Đa thức (Polynomial) bậc 3 → nhập hệ số ⇒ các trị riêng.",
      answer: "B",
      shortAnswer: "|λ₁| + |λ₃| = |−2| + |1| = 3",
      promptHtml:
        `Biết rằng ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["−1", "2", "−1"],
          ["0", "−1", "0"],
          ["−2", "−2", "0"]
        ])} có ba giá trị riêng ${M.m("λ<sub><i>i</i></sub>, <i>i</i> = 1, 2, 3")} sao cho ${M.m("λ<sub>1</sub> ≤ λ<sub>2</sub> ≤ λ<sub>3</sub>")}, hãy tính ${M.m("|λ<sub>1</sub>| + |λ<sub>3</sub>|")}.`,
      options: [
        { key: "A", html: M.m("2") },
        { key: "B", html: M.m("3") },
        { key: "C", html: M.m("4") },
        { key: "D", html: M.m("1") }
      ],
      steps: [
        {
          title: "Bước 1: Tìm đa thức đặc trưng det(A − λI₃)",
          bodyHtml:
            `Khai triển theo hàng 2 (chỉ có phần tử ${M.m("−1 − λ")} khác 0):` +
            M.block(
              `det(<i>A</i> − λ<i>I</i><sub>3</sub>) = ${M.det([
                ["−1 − λ", "2", "−1"],
                ["0", "−1 − λ", "0"],
                ["−2", "−2", "−λ"]
              ])} = (−1)<sup>2+2</sup>(−1 − λ) · ${M.det([
                ["−1 − λ", "−1"],
                ["−2", "−λ"]
              ])}`
            ) +
            M.block(
              `= −(λ + 1)(λ<sup>2</sup> + λ − 2) = −(λ + 1)(λ − 1)(λ + 2)`
            )
        },
        {
          title: "Bước 2: Sắp xếp thứ tự các trị riêng và tính tổng",
          bodyHtml:
            `Nghiệm của phương trình đặc trưng theo thứ tự tăng dần:<br/>` +
            `• ${M.m("λ<sub>1</sub> = −2, &nbsp; λ<sub>2</sub> = −1, &nbsp; λ<sub>3</sub> = 1")}<br/>` +
            `Vậy ${M.m("|λ<sub>1</sub>| + |λ<sub>3</sub>| = |−2| + |1| = 3")}.`
        }
      ]
    },

    {
      id: 22,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 27: Cơ sở không gian con riêng (vector riêng)",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = A, MatB = vector ở phương án (cột). Tính MatA × MatB: kết quả = λ × MatB thì đúng là vector riêng ứng với λ.",
      answer: "D",
      shortAnswer: "x = (0; 2; −1)",
      promptHtml:
        `Vector riêng ứng với trị riêng ${M.m("λ = 3")} của ma trận ${M.m("<i>A</i> =")} ${M.mat([
          ["−2", "0", "0"],
          ["−8", "2", "−2"],
          ["0", "0", "3"]
        ])} là:`,
      options: [
        { key: "A", html: M.m("<i>x</i> = (3; 6; −2)") },
        { key: "B", html: M.m("<i>x</i> = (−6; 0; −7)") },
        { key: "C", html: M.m("<i>x</i> = (−2; 9; 5)") },
        { key: "D", html: M.m("<i>x</i> = (0; 2; −1)") }
      ],
      steps: [
        {
          title: "Bước 1: Giải hệ (A − 3I₃)X = 0",
          bodyHtml:
            M.block(
              `${M.mat([
                ["−5", "0", "0"],
                ["−8", "−1", "−2"],
                ["0", "0", "0"]
              ])} ${M.col(["<i>x</i><sub>1</sub>", "<i>x</i><sub>2</sub>", "<i>x</i><sub>3</sub>"])} = ${M.col(["0", "0", "0"])} ⇔ ${M.sys([
                "−5<i>x</i><sub>1</sub> = 0",
                "−8<i>x</i><sub>1</sub> − <i>x</i><sub>2</sub> − 2<i>x</i><sub>3</sub> = 0"
              ])} ⇔ ${M.sys([
                "<i>x</i><sub>1</sub> = 0",
                "<i>x</i><sub>2</sub> = −2α",
                "<i>x</i><sub>3</sub> = α ∈ ℝ"
              ])}`
            )
        },
        {
          title: "Bước 2: Chọn vector riêng",
          bodyHtml:
            `Với ${M.m("α ∈ ℝ \\ {0}")}, ta có ${M.m("(<i>x</i><sub>1</sub>; <i>x</i><sub>2</sub>; <i>x</i><sub>3</sub>) = −α(0; 2; −1)")}. Chọn ${M.m("α = −1")} được ${M.m("<i>x</i> = (0; 2; −1)")}.`
        }
      ],
      casioHtml:
        `Thử trực tiếp điều kiện ${M.m("<i>Ax</i> = 3<i>x</i>")} cho 4 đáp án:<br/>` +
        `• Với <b>D</b>: ${M.m("<i>A</i>·(0; 2; −1)<sup><i>T</i></sup> = (0; 6; −3)<sup><i>T</i></sup> = 3·(0; 2; −1)<sup><i>T</i></sup>")} (đúng ngay!).`
    },

    {
      id: 23,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 24: Tìm f(u) khi biết [f] và u",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = [f]_B, MatB = [u]_B (cột), MatC = B (xếp cột). Tính MatC × MatA × MatB ⇒ f(u). Có tham số m: thay m = 2 rồi so phương án.",
      answer: "D",
      shortAnswer: "f(u) = (3; −2)",
      promptHtml:
        `Cho ${M.m("<i>B</i> = {(−1; 1), (0; 1)}")} là một cơ sở của ${M.m("ℝ<sup>2</sup>")} và ánh xạ tuyến tính ${M.m("<i>f</i> : ℝ<sup>2</sup> → ℝ<sup>2</sup>")} có<br/>` +
        M.block(
          `[<i>f</i>]<sub><i>B</i></sub><sup><i>B</i></sup> = ${M.mat([
            ["1", "−2"],
            ["3", "4"]
          ])}`
        ) +
        `Nếu ${M.m("[<i>u</i>]<sub><i>B</i></sub> =")} ${M.col(["−1", "1"])} thì ${M.m("<i>f</i>(<i>u</i>)")} là:`,
      options: [
        { key: "A", html: M.m("<i>f</i>(<i>u</i>) = (3; 2)") },
        { key: "B", html: M.m("<i>f</i>(<i>u</i>) = (−3; 2)") },
        { key: "C", html: M.m("<i>f</i>(<i>u</i>) = (−3; −2)") },
        { key: "D", html: M.m("<i>f</i>(<i>u</i>) = (3; −2)") }
      ],
      steps: [
        {
          title: "Bước 1: Tính tọa độ [f(u)]_B",
          bodyHtml:
            M.block(
              `[<i>f</i>(<i>u</i>)]<sub><i>B</i></sub> = [<i>f</i>]<sub><i>B</i></sub><sup><i>B</i></sup> · [<i>u</i>]<sub><i>B</i></sub> = ${M.mat([
                ["1", "−2"],
                ["3", "4"]
              ])} ${M.col(["−1", "1"])} = ${M.col(["−3", "1"])}`
            )
        },
        {
          title: "Bước 2: Quy đổi từ tọa độ cơ sở B về f(u)",
          bodyHtml:
            M.block(
              `<i>f</i>(<i>u</i>) = −3·(−1; 1) + 1·(0; 1) = (3; −3 + 1) = (3; −2)`
            ) +
            `*(Hoặc tìm biểu thức ${M.m("<i>f</i>(<i>x</i>; <i>y</i>) = (3<i>x</i> + 2<i>y</i>; −2<i>x</i> + 2<i>y</i>)")} rồi thay ${M.m("<i>u</i> = −1(−1; 1) + 1(0; 1) = (1; 0)")} cũng ra ${M.m("(3; −2)")}.)*`
        }
      ],
      casioHtml:
        `Tính nhanh bằng công thức ma trận ${M.m("<i>M</i><sub><i>B</i></sub> · [<i>f</i>]<sub><i>B</i></sub><sup><i>B</i></sup> · [<i>u</i>]<sub><i>B</i></sub>")}:` +
        M.block(
          `${M.mat([
            ["−1", "0"],
            ["1", "1"]
          ])} ${M.mat([
            ["1", "−2"],
            ["3", "4"]
          ])} ${M.col(["−1", "1"])} = ${M.col(["3", "−2"])}`
        )
    },

    {
      id: 24,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 23: Cho f(xᵢ) = yᵢ, tìm f",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = X (các vector x_i xếp cột), MatB = Y (các f(x_i) xếp cột). Tính MatB × MatA⁻¹ → = ⇒ ma trận của f trong E.",
      answer: "D",
      shortAnswer: "[[0, −11, −5], [2, 8, 3], [−3, −11, −4]]",
      scanNote:
        "Lưu ý lỗi đánh máy trong PDF gốc: ở giả thiết f(−7; 3; −5), PDF ghi (−8; −5; 9) khiến phần Tự luận ra hàng 3 là (−3, −9, −3), còn phần Casio lại ra đúng (−3, −11, −4) như đáp án D. Giá trị chính xác từ đề thi gốc là f(−7; 3; −5) = (−8; −5; 8).",
      promptHtml:
        `Cho ánh xạ tuyến tính ${M.m("<i>f</i> : ℝ<sup>3</sup> → ℝ<sup>3</sup>")}, biết:<br/>` +
        M.block(
          `<i>f</i>(1; −1; 2) = (1; 0; 0), &nbsp; <i>f</i>(−7; 3; −5) = (−8; −5; 9*), &nbsp; <i>f</i>(1; −2; 4) = (2; −2; 3)`
        ) +
        `Ma trận của ${M.m("<i>f</i>")} trong cơ sở chính tắc ${M.m("<i>E</i><sub>3</sub>")} là:`,
      options: [
        {
          key: "A",
          html: M.mat([
            ["1", "−7", "1"],
            ["−1", "3", "−2"],
            ["2", "−5", "4"]
          ])
        },
        {
          key: "B",
          html: M.mat([
            ["1", "−8", "2"],
            ["0", "−5", "−2"],
            ["0", "8", "3"]
          ])
        },
        {
          key: "C",
          html: M.mat([
            ["2", "23", "11"],
            ["0", "2", "1"],
            ["−1", "−9", "−4"]
          ])
        },
        {
          key: "D",
          html: M.mat([
            ["0", "−11", "−5"],
            ["2", "8", "3"],
            ["−3", "−11", "−4"]
          ])
        }
      ],
      steps: [
        {
          title: "Bước 1: Thiết lập phương trình ma trận A · V = W",
          bodyHtml:
            `*(Dùng giá trị đề chuẩn ${M.m("<i>f</i>(−7; 3; −5) = (−8; −5; 8)")} khớp với phương án B và đáp án D)*:` +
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
            )
        },
        {
          title: "Bước 2: Tính [f]_{E₃} = W · V⁻¹",
          bodyHtml:
            `Tìm được ${M.m("<i>V</i><sup>−1</sup> =")} ${M.mat([
              ["2", "23", "11"],
              ["0", "2", "1"],
              ["−1", "−9", "−4"]
            ])} (đáp án nhiễu C), sau đó nhân:` +
            M.block(
              `[<i>f</i>]<sub><i>E</i><sub>3</sub></sub> = ${M.mat([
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
            )
        }
      ],
      casioHtml:
        `Nhập ma trận nguồn ${M.m("<i>V</i>")} (A) và ma trận ảnh ${M.m("<i>W</i>")} (B) rồi bấm ${M.m("MatB × MatA⁻¹")} sẽ ra trực tiếp ma trận đáp án <b>D</b>.`
    },

    {
      id: 25,
      topic: "Chương 4: Ánh xạ tuyến tính, trị riêng, chéo hóa",
      matrixItem: "Câu 21: Cho f và cặp cơ sở, tìm [f]",
      casio580Html: "<b>Nhập:</b> MENU 4 → chọn MatA → chọn số dòng, số cột → gõ từng phần tử, = sau mỗi số → AC.<br/><b>Bấm:</b> MatA = ma trận chính tắc của f (hệ số từng thành phần là một dòng), MatB = U (xếp cột). Tính MatB⁻¹ × MatA × MatB → = ⇒ [f]_U.",
      answer: "B",
      shortAnswer: "[[−16, 8, 13], [−19, 10, 11], [12, −7, −1]]",
      promptHtml:
        `Cho ánh xạ tuyến tính ${M.m("<i>f</i> : ℝ<sup>3</sup> → ℝ<sup>3</sup>")} xác định bởi<br/>` +
        M.block(
          `<i>f</i>(<i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, <i>x</i><sub>3</sub>) = (−5<i>x</i><sub>1</sub> + 4<i>x</i><sub>2</sub> + 2<i>x</i><sub>3</sub>; 8<i>x</i><sub>1</sub> − 8<i>x</i><sub>2</sub> + 5<i>x</i><sub>3</sub>; −7<i>x</i><sub>1</sub> + 5<i>x</i><sub>2</sub> + 6<i>x</i><sub>3</sub>)`
        ) +
        `Tìm ma trận ${M.m("<i>f</i>")} trong cơ sở ${M.m("<i>U</i> = {<i>u</i><sub>1</sub> = (1; −1; 0); <i>u</i><sub>2</sub> = (−1; 0; 0); <i>u</i><sub>3</sub> = (−1; 0; −1)}")}.`,
      options: [
        {
          key: "A",
          html: M.mat([
            ["0", "−1", "0"],
            ["−1", "−1", "1"],
            ["0", "0", "−1"]
          ])
        },
        {
          key: "B",
          html: M.mat([
            ["−16", "8", "13"],
            ["−19", "10", "11"],
            ["12", "−7", "−1"]
          ])
        },
        {
          key: "C",
          html: M.mat([
            ["1", "−1", "−1"],
            ["−1", "0", "0"],
            ["0", "0", "−1"]
          ])
        },
        {
          key: "D",
          html: M.mat([
            ["−5", "4", "2"],
            ["8", "−8", "5"],
            ["−7", "5", "6"]
          ])
        }
      ],
      steps: [
        {
          title: "Bước 1: Tính ảnh f(u₁), f(u₂), f(u₃)",
          bodyHtml:
            `Thay tọa độ các vector cơ sở ${M.m("<i>u</i><sub>1</sub>, <i>u</i><sub>2</sub>, <i>u</i><sub>3</sub>")} vào biểu thức ${M.m("<i>f</i>")}:<br/>` +
            `• ${M.m("<i>f</i>(<i>u</i><sub>1</sub>) = (−9; 16; −12)")}<br/>` +
            `• ${M.m("<i>f</i>(<i>u</i><sub>2</sub>) = (5; −8; 7)")}<br/>` +
            `• ${M.m("<i>f</i>(<i>u</i><sub>3</sub>) = (3; −13; 1)")}`
        },
        {
          title: "Bước 2: Tìm tọa độ của từng ảnh theo cơ sở U",
          bodyHtml:
            `Giải hệ ${M.m("<i>xu</i><sub>1</sub> + <i>yu</i><sub>2</sub> + <i>zu</i><sub>3</sub> = <i>f</i>(<i>u</i><sub><i>i</i></sub>)")} cho từng vector:<br/>` +
            `• ${M.m("[<i>f</i>(<i>u</i><sub>1</sub>)]<sub><i>U</i></sub> = (−16; −19; 12)<sup><i>T</i></sup>")}<br/>` +
            `• ${M.m("[<i>f</i>(<i>u</i><sub>2</sub>)]<sub><i>U</i></sub> = (8; 10; −7)<sup><i>T</i></sup>")}<br/>` +
            `• ${M.m("[<i>f</i>(<i>u</i><sub>3</sub>)]<sub><i>U</i></sub> = (13; 11; −1)<sup><i>T</i></sup>")}<br/>` +
            `Xếp thành 3 cột được ma trận ${M.m("[<i>f</i>]<sub><i>U</i></sub><sup><i>U</i></sup> =")} ${M.mat([
              ["−16", "8", "13"],
              ["−19", "10", "11"],
              ["12", "−7", "−1"]
            ])}.`
        }
      ],
      casioHtml:
        `Gọi ${M.m("<i>P</i> =")} ${M.mat([
          ["1", "−1", "−1"],
          ["−1", "0", "0"],
          ["0", "0", "−1"]
        ])} (đáp án nhiễu C) và ma trận ảnh ${M.m("<i>Q</i> =")} ${M.mat([
          ["−9", "5", "3"],
          ["16", "−8", "−13"],
          ["−12", "7", "1"]
        ])}. Bấm ${M.m("<i>P</i><sup>−1</sup> · <i>Q</i>")} ra ngay đáp án <b>B</b>! (Lưu ý A là ${M.m("<i>P</i><sup>−1</sup>")}, D là ma trận chính tắc của ${M.m("<i>f</i>")}).`
    }
  ];

  window.EXAM_SETS = [
    { id: "490", meta: exam490Meta, questions: exam490Questions },
    { id: "447", meta: exam447Meta, questions: exam447Questions }
  ];
  window.EXAM_META = exam490Meta;
  window.EXAM_QUESTIONS = exam490Questions;
})();
