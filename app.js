/* ==========================================================================
   Toán cao cấp 2 — Bộ đề số 490 (IUH)
   Interactive Study, 60-Min Timed Quiz & Quick Answer Key Controller
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "tcc2_de490_state_v1";
  const THEME_KEY = "tcc2_de490_theme_v1";

  const meta = window.EXAM_META;
  const topics = window.EXAM_TOPICS;
  const questions = window.EXAM_QUESTIONS;

  const state = {
    mode: "study", // 'study' | 'quiz' | 'key'
    activeQuestionId: 1,
    topicFilter: "ALL",
    searchQuery: "",
    wrongOnlyFilter: false,
    selfTestHidden: false,
    expandedSolutions: new Set([1]),
    studyPicks: {},
    quizAnswers: {},
    flaggedQuestions: new Set(),
    quizSubmitted: false,
    confirmSubmitPending: false,
    secondsLeft: meta.durationMinutes * 60,
    timerRunning: false,
    timerIntervalId: null,
    theme: "light"
  };

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  const searchableCache = new Map();
  questions.forEach((q) => {
    const text = [
      `cau ${q.id}`,
      String(q.id),
      q.topic,
      q.shortAnswer,
      stripHtml(q.promptHtml),
      q.options.map((o) => stripHtml(o.html)).join(" "),
      q.steps.map((s) => `${s.title} ${stripHtml(s.bodyHtml)}`).join(" ")
    ].join(" ");
    searchableCache.set(q.id, normalizeText(text));
  });

  function loadStorage() {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark" || savedTheme === "light") {
        state.theme = savedTheme;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        state.theme = "dark";
      }

      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (parsed.quizAnswers && typeof parsed.quizAnswers === "object") {
            state.quizAnswers = parsed.quizAnswers;
          }
          if (Array.isArray(parsed.flaggedQuestions)) {
            state.flaggedQuestions = new Set(parsed.flaggedQuestions);
          }
          if (typeof parsed.quizSubmitted === "boolean") {
            state.quizSubmitted = parsed.quizSubmitted;
          }
          if (typeof parsed.secondsLeft === "number" && parsed.secondsLeft >= 0) {
            state.secondsLeft = parsed.secondsLeft;
          }
        }
      }
    } catch (_err) {
      // Ignore localStorage restrictions under strict browser privacy policies
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(THEME_KEY, state.theme);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          quizAnswers: state.quizAnswers,
          flaggedQuestions: Array.from(state.flaggedQuestions),
          quizSubmitted: state.quizSubmitted,
          secondsLeft: state.secondsLeft
        })
      );
    } catch (_err) {
      // Ignore write errors
    }
  }

  function applyTheme() {
    if (state.theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.innerHTML =
        state.theme === "dark"
          ? `<span aria-hidden="true">☀️</span><span>Giao diện sáng</span>`
          : `<span aria-hidden="true">🌙</span><span>Giao diện tối</span>`;
    }
  }

  function formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function startTimer() {
    if (state.timerRunning || state.quizSubmitted) return;
    state.timerRunning = true;
    state.timerIntervalId = window.setInterval(() => {
      if (state.secondsLeft > 0) {
        state.secondsLeft -= 1;
        updateTimerDom();
        if (state.secondsLeft % 5 === 0) {
          saveStorage();
        }
      } else {
        stopTimer();
        submitQuiz(true);
      }
    }, 1000);
    renderSidebar();
  }

  function stopTimer() {
    state.timerRunning = false;
    if (state.timerIntervalId !== null) {
      window.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
    saveStorage();
  }

  function updateTimerDom() {
    const el = document.getElementById("quizTimerDisplay");
    if (el) {
      el.textContent = formatTime(state.secondsLeft);
      el.classList.toggle("is-urgent", state.secondsLeft <= 300 && !state.quizSubmitted);
    }
  }

  function resetQuiz() {
    stopTimer();
    state.quizAnswers = {};
    state.flaggedQuestions.clear();
    state.quizSubmitted = false;
    state.confirmSubmitPending = false;
    state.wrongOnlyFilter = false;
    state.secondsLeft = meta.durationMinutes * 60;
    saveStorage();
    renderAll();
  }

  function submitQuiz(force) {
    const answeredCount = Object.keys(state.quizAnswers).length;
    if (!force && answeredCount < questions.length && !state.confirmSubmitPending) {
      state.confirmSubmitPending = true;
      renderSidebar();
      return;
    }
    stopTimer();
    state.quizSubmitted = true;
    state.confirmSubmitPending = false;
    saveStorage();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getFilteredQuestions() {
    const qNorm = normalizeText(state.searchQuery.trim());
    return questions.filter((q) => {
      if (state.topicFilter !== "ALL" && q.topic !== state.topicFilter) {
        return false;
      }
      if (state.mode === "quiz" && state.quizSubmitted && state.wrongOnlyFilter) {
        const picked = state.quizAnswers[q.id];
        if (picked === q.answer) return false;
      }
      if (qNorm) {
        const hay = searchableCache.get(q.id) || "";
        if (!hay.includes(qNorm)) return false;
      }
      return true;
    });
  }

  function getQuizStats() {
    let correct = 0;
    let answered = 0;
    const byTopic = {};
    topics.forEach((t) => {
      byTopic[t] = { total: 0, correct: 0 };
    });

    questions.forEach((q) => {
      byTopic[q.topic].total += 1;
      const picked = state.quizAnswers[q.id];
      if (picked) {
        answered += 1;
        if (picked === q.answer) {
          correct += 1;
          byTopic[q.topic].correct += 1;
        }
      }
    });

    const score10 = ((correct / questions.length) * 10).toFixed(2);
    return { correct, answered, total: questions.length, score10, byTopic };
  }

  function renderHeaderTabs() {
    document.querySelectorAll(".mode-tab").forEach((btn) => {
      const m = btn.getAttribute("data-mode");
      btn.classList.toggle("active", m === state.mode);
      btn.setAttribute("aria-selected", m === state.mode ? "true" : "false");
    });
  }

  function renderSidebar() {
    const navGrid = document.getElementById("navGrid");
    if (navGrid) {
      navGrid.innerHTML = questions
        .map((q) => {
          const classes = ["nav-pill"];
          if (state.activeQuestionId === q.id && state.mode !== "key") {
            classes.push("is-active");
          }
          if (state.flaggedQuestions.has(q.id)) {
            classes.push("is-flagged");
          }
          const picked = state.mode === "quiz" ? state.quizAnswers[q.id] : state.studyPicks[q.id];
          if (state.mode === "quiz") {
            if (state.quizSubmitted) {
              classes.push(picked === q.answer ? "is-correct" : "is-wrong");
            } else if (picked) {
              classes.push("is-selected");
            }
          } else if (state.mode === "study" && !state.selfTestHidden) {
            classes.push("is-correct");
          } else if (state.mode === "study" && state.selfTestHidden && picked) {
            classes.push(picked === q.answer ? "is-correct" : "is-wrong");
          }

          return `<button type="button" class="${classes.join(" ")}" data-jump="${q.id}" title="Câu ${q.id}: ${q.topic}">${String(
            q.id
          ).padStart(2, "0")}</button>`;
        })
        .join("");
    }

    const sidebarModeCard = document.getElementById("sidebarModeCard");
    if (!sidebarModeCard) return;

    if (state.mode === "quiz") {
      const stats = getQuizStats();
      const pct = Math.round((stats.answered / stats.total) * 100);
      const unanswered = stats.total - stats.answered;

      let submitBlock = "";
      if (!state.quizSubmitted) {
        if (state.confirmSubmitPending) {
          submitBlock = `
            <div class="scan-warning" style="margin-bottom:10px;">
              Còn <b>${unanswered}</b> câu chưa chọn đáp án. Bạn có chắc chắn muốn nộp bài?
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-success btn-sm" id="confirmSubmitBtn" style="flex:1;">Xác nhận nộp</button>
              <button type="button" class="btn btn-sm" id="cancelSubmitBtn">Làm tiếp</button>
            </div>
          `;
        } else {
          submitBlock = `
            <button type="button" class="btn btn-primary btn-block" id="submitQuizBtn">
              Nộp bài &amp; Chấm điểm
            </button>
          `;
        }
      } else {
        submitBlock = `
          <div class="stat-row">
            <span>Điểm số (thang 10):</span>
            <strong>${stats.score10} / 10</strong>
          </div>
          <div class="stat-row">
            <span>Số câu đúng:</span>
            <strong>${stats.correct} / ${stats.total}</strong>
          </div>
          <button type="button" class="btn btn-primary btn-block" id="resetQuizBtn" style="margin-top:8px;">
            Làm lại bài thi
          </button>
        `;
      }

      sidebarModeCard.innerHTML = `
        <h3 class="sidebar-card-title">
          <span>Đồng hồ thi thử</span>
          <span>60 phút</span>
        </h3>
        <div id="quizTimerDisplay" class="timer-display ${state.secondsLeft <= 300 && !state.quizSubmitted ? "is-urgent" : ""}">
          ${formatTime(state.secondsLeft)}
        </div>
        ${
          !state.quizSubmitted
            ? `<div class="btn-row" style="margin-bottom:12px;">
                <button type="button" class="btn btn-sm" id="toggleTimerBtn" style="flex:1;">
                  ${state.timerRunning ? "⏸ Tạm dừng" : "▶ Bắt đầu"}
                </button>
                <button type="button" class="btn btn-sm" id="resetQuizBtn" title="Làm lại từ đầu">↺ Đặt lại</button>
              </div>`
            : ""
        }
        <div class="stat-row">
          <span>Tiến độ làm bài</span>
          <strong>${stats.answered}/${stats.total} câu</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="stat-row" style="margin-bottom:12px;">
          <span>Đánh dấu xem lại</span>
          <strong>${state.flaggedQuestions.size} câu</strong>
        </div>
        ${submitBlock}
      `;
    } else {
      const expandedCount = state.expandedSolutions.size;
      sidebarModeCard.innerHTML = `
        <h3 class="sidebar-card-title">
          <span>Thông tin đề thi</span>
          <span>Mã ${meta.setNumber}</span>
        </h3>
        <div class="stat-row">
          <span>Môn thi:</span>
          <strong>${meta.subject}</strong>
        </div>
        <div class="stat-row">
          <span>Ngày thi:</span>
          <strong>${meta.date}</strong>
        </div>
        <div class="stat-row">
          <span>Thời gian:</span>
          <strong>${meta.durationMinutes} phút</strong>
        </div>
        <div class="stat-row" style="margin-bottom:12px;">
          <span>Đang mở lời giải:</span>
          <strong>${expandedCount}/${questions.length} câu</strong>
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-sm" id="sidebarSwitchQuizBtn" style="flex:1;">
            ⏱ Chuyển sang Thi thử
          </button>
        </div>
      `;
    }
  }

  function renderMain() {
    const main = document.getElementById("mainContent");
    if (!main) return;

    const bannerHtml = `
      <section class="exam-banner" aria-label="Thông tin kỳ thi">
        <div class="banner-kicker">${meta.university}</div>
        <h2>${meta.subject} — Bộ đề số ${meta.setNumber} (Có lời giải chi tiết)</h2>
        <div class="meta-chips">
          <span class="meta-chip">Kỳ thi: ${meta.examCode}</span>
          <span class="meta-chip">Ngày thi: ${meta.date}</span>
          <span class="meta-chip">Thời gian: ${meta.durationMinutes} phút</span>
          <span class="meta-chip">Số câu: ${meta.totalQuestions} câu trắc nghiệm</span>
        </div>
        <div class="banner-note">
          <strong>Ghi chú bản scan:</strong> ${meta.scanNote}
        </div>
      </section>
    `;

    if (state.mode === "key") {
      main.innerHTML = bannerHtml + renderQuickKeyView();
      return;
    }

    let resultHtml = "";
    if (state.mode === "quiz" && state.quizSubmitted) {
      const stats = getQuizStats();
      const usedSecs = meta.durationMinutes * 60 - state.secondsLeft;
      const topicCards = topics
        .map((t) => {
          const item = stats.byTopic[t];
          return `
            <div class="topic-stat-box">
              <div class="topic-stat-name">${t}</div>
              <div class="topic-stat-val">${item.correct}/${item.total} câu đúng</div>
            </div>
          `;
        })
        .join("");

      resultHtml = `
        <section class="result-banner" aria-label="Kết quả bài thi">
          <div class="result-header">
            <div>
              <h3 style="margin:0 0 4px; font-size:18px;">Kết quả chấm điểm tự động</h3>
              <div style="font-size:13.5px; color:var(--text-muted);">
                Thời gian làm bài: ${formatTime(usedSecs)} • Đã trả lời ${stats.answered}/${stats.total} câu
              </div>
            </div>
            <div class="score-badge">
              <span class="score-main">${stats.score10}</span>
              <span class="score-sub">điểm (${stats.correct}/${stats.total} đúng)</span>
            </div>
          </div>
          <div class="topic-breakdown">${topicCards}</div>
          <div class="btn-row">
            <button type="button" class="btn btn-sm ${state.wrongOnlyFilter ? "btn-primary" : ""}" id="toggleWrongOnlyBtn">
              ${state.wrongOnlyFilter ? "✓ Đang lọc câu sai / bỏ trống" : "Chỉ xem các câu sai / bỏ trống"}
            </button>
            <button type="button" class="btn btn-sm" id="expandAllBtn">Mở tất cả lời giải</button>
            <button type="button" class="btn btn-sm" id="resetQuizBtnMain">Làm lại bài thi</button>
          </div>
        </section>
      `;
    }

    const topicCounts = {};
    topics.forEach((t) => (topicCounts[t] = 0));
    questions.forEach((q) => (topicCounts[q.topic] += 1));

    const filterPillsHtml = [
      `<button type="button" class="filter-pill ${state.topicFilter === "ALL" ? "active" : ""}" data-topic="ALL">Tất cả (${questions.length})</button>`,
      ...topics.map(
        (t) =>
          `<button type="button" class="filter-pill ${state.topicFilter === t ? "active" : ""}" data-topic="${t}">${t} (${topicCounts[t]})</button>`
      )
    ].join("");

    const studyActionsHtml =
      state.mode === "study"
        ? `
          <div class="toolbar-actions">
            <button type="button" class="btn btn-sm ${state.selfTestHidden ? "btn-primary" : ""}" id="toggleSelfTestBtn">
              ${state.selfTestHidden ? "👁 Đang ẩn đáp án (Bấm để hiện)" : "🙈 Tự kiểm tra (Ẩn đáp án)"}
            </button>
            <button type="button" class="btn btn-sm" id="expandAllBtn">Mở hết lời giải</button>
            <button type="button" class="btn btn-sm" id="collapseAllBtn">Thu gọn hết</button>
          </div>
        `
        : `
          <div class="toolbar-actions">
            ${
              state.quizSubmitted
                ? `<button type="button" class="btn btn-sm" id="expandAllBtn">Mở hết lời giải</button>
                   <button type="button" class="btn btn-sm" id="collapseAllBtn">Thu gọn hết</button>`
                : `<span style="font-size:13px; color:var(--text-muted);">Chọn trực tiếp A/B/C/D trên từng câu hỏi</span>`
            }
          </div>
        `;

    const toolbarHtml = `
      <section class="toolbar" aria-label="Bộ lọc câu hỏi">
        <div class="toolbar-top">
          <div class="search-wrap">
            <span class="search-icon" aria-hidden="true">🔍</span>
            <input
              type="search"
              id="searchInput"
              class="search-input"
              placeholder="Tìm số câu hoặc từ khóa (vd: chéo hóa, hạng, 15...)"
              value="${escapeAttr(state.searchQuery)}"
            />
          </div>
          ${studyActionsHtml}
        </div>
        <div class="filter-pills">${filterPillsHtml}</div>
      </section>
    `;

    const filtered = getFilteredQuestions();
    const cardsHtml =
      filtered.length > 0
        ? filtered.map((q) => renderQuestionCard(q)).join("")
        : `<div class="empty-state">Không tìm thấy câu hỏi phù hợp với bộ lọc hiện tại. <br/><button type="button" class="btn btn-sm" id="clearFiltersBtn" style="margin-top:10px;">Xóa bộ lọc</button></div>`;

    main.innerHTML = `${bannerHtml}${resultHtml}<div class="main-column">${toolbarHtml}<div class="questions-list">${cardsHtml}</div></div>`;
  }

  function renderQuestionCard(q) {
    const isQuiz = state.mode === "quiz";
    const picked = isQuiz ? state.quizAnswers[q.id] : state.studyPicks[q.id];
    const canRevealAnswer =
      (isQuiz && state.quizSubmitted) ||
      (!isQuiz && (!state.selfTestHidden || Boolean(picked) || state.expandedSolutions.has(q.id)));
    const canToggleSolution = !isQuiz || state.quizSubmitted;
    const isSolutionOpen = canToggleSolution && state.expandedSolutions.has(q.id);
    const isFlagged = state.flaggedQuestions.has(q.id);

    let statusPill = "";
    if (isQuiz && state.quizSubmitted) {
      if (picked === q.answer) {
        statusPill = `<span class="q-status-pill correct">✓ Đúng (${q.answer})</span>`;
      } else if (picked) {
        statusPill = `<span class="q-status-pill wrong">✕ Sai (Chọn ${picked} • Đúng ${q.answer})</span>`;
      } else {
        statusPill = `<span class="q-status-pill wrong">Chưa trả lời • Đáp án ${q.answer}</span>`;
      }
    } else if (!isQuiz && state.selfTestHidden && picked) {
      statusPill =
        picked === q.answer
          ? `<span class="q-status-pill correct">✓ Chính xác (${q.answer})</span>`
          : `<span class="q-status-pill wrong">✕ Chưa đúng (Đáp án ${q.answer})</span>`;
    } else if (canRevealAnswer) {
      statusPill = `<span class="q-status-pill correct">Đáp án: ${q.answer}</span>`;
    } else {
      statusPill = `<span class="q-status-pill neutral">Đang ẩn đáp án</span>`;
    }

    const interactiveOptions = (isQuiz && !state.quizSubmitted) || (!isQuiz && state.selfTestHidden);

    const optionsHtml = q.options
      .map((opt) => {
        const cls = ["option-item"];
        if (!interactiveOptions) cls.push("is-static");
        if (picked === opt.key) cls.push("is-selected");
        if (canRevealAnswer) {
          if (opt.key === q.answer) {
            cls.push("is-correct");
          } else if (picked === opt.key && picked !== q.answer) {
            cls.push("is-wrong");
          }
        }
        return `
          <button
            type="button"
            class="${cls.join(" ")}"
            data-q="${q.id}"
            data-opt="${opt.key}"
            ${interactiveOptions ? "" : 'tabindex="-1"'}
          >
            <span class="option-key">${opt.key}</span>
            <span class="option-body">${opt.html}</span>
          </button>
        `;
      })
      .join("");

    const scanWarningHtml = q.scanNote ? `<div class="scan-warning">⚠️ ${q.scanNote}</div>` : "";

    const solutionBtnHtml = canToggleSolution
      ? `<button type="button" class="btn btn-sm ${isSolutionOpen ? "btn-primary" : ""}" data-toggle-sol="${q.id}">
          ${isSolutionOpen ? "▲ Ẩn lời giải chi tiết" : "▼ Xem lời giải chi tiết"}
        </button>`
      : `<span style="font-size:12.5px; color:var(--text-muted);">Lời giải sẽ mở sau khi nộp bài</span>`;

    const flagBtnHtml = `
      <button type="button" class="btn btn-sm" data-flag="${q.id}" title="Đánh dấu câu hỏi để xem lại">
        ${isFlagged ? "🔖 Đã đánh dấu" : "🏷 Đánh dấu"}
      </button>
    `;

    const solutionBoxHtml = isSolutionOpen
      ? `
        <div class="solution-box">
          <div class="solution-title">
            <span>Lời giải chi tiết — Câu ${q.id} (Đáp án ${q.answer})</span>
          </div>
          <div class="solution-steps">
            ${q.steps
              .map(
                (s) => `
                <div class="solution-step">
                  <div class="step-heading">${s.title}</div>
                  <div class="step-body">${s.bodyHtml}</div>
                </div>
              `
              )
              .join("")}
          </div>
          ${q.tip ? `<div class="solution-tip">💡 <strong>Mẹo giải nhanh:</strong> ${q.tip}</div>` : ""}
        </div>
      `
      : "";

    return `
      <article class="question-card" id="q-${q.id}" data-question-id="${q.id}">
        <div class="q-header">
          <div class="q-header-left">
            <span class="q-number">Câu ${q.id}</span>
            <span class="q-topic-tag">${q.topic}</span>
          </div>
          ${statusPill}
        </div>
        <div class="q-prompt">${q.promptHtml}</div>
        <div class="options-grid">${optionsHtml}</div>
        ${scanWarningHtml}
        <div class="q-actions">
          ${solutionBtnHtml}
          ${flagBtnHtml}
        </div>
        ${solutionBoxHtml}
      </article>
    `;
  }

  function renderQuickKeyView() {
    const topicCounts = {};
    topics.forEach((t) => (topicCounts[t] = 0));
    questions.forEach((q) => (topicCounts[q.topic] += 1));

    const barsHtml = topics
      .map((t) => {
        const count = topicCounts[t];
        const pct = Math.round((count / questions.length) * 100);
        return `
          <div class="topic-bar-row">
            <strong>${t}</strong>
            <div class="topic-bar-track">
              <div class="topic-bar-fill" style="width:${pct}%"></div>
            </div>
            <span style="text-align:right; color:var(--text-muted);">${count} câu (${pct}%)</span>
          </div>
        `;
      })
      .join("");

    const rowsHtml = questions
      .map(
        (q) => `
        <tr data-open-question="${q.id}" title="Nhấn để xem đề và lời giải chi tiết Câu ${q.id}">
          <td><strong>Câu ${String(q.id).padStart(2, "0")}</strong></td>
          <td><span class="q-topic-tag">${q.topic}</span></td>
          <td><span class="ans-badge">${q.answer}</span></td>
          <td>${q.shortAnswer}</td>
          <td style="color:var(--primary); font-weight:600; white-space:nowrap;">Xem giải →</td>
        </tr>
      `
      )
      .join("");

    return `
      <section class="key-card" aria-label="Phân bổ chuyên đề">
        <h3 style="margin:0 0 4px; font-size:17px;">Phân bổ nội dung Bộ đề ${meta.setNumber}</h3>
        <p style="margin:0; font-size:13.5px; color:var(--text-muted);">
          Tổng hợp ${meta.totalQuestions} câu hỏi thuộc 5 chuyên đề trọng tâm môn ${meta.subject}.
        </p>
        <div class="topic-bars">${barsHtml}</div>
      </section>

      <section class="key-card" aria-label="Bảng đáp án nhanh 23 câu">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
          <div>
            <h3 style="margin:0 0 4px; font-size:17px;">Bảng đáp án nhanh (Câu 1 – Câu 23)</h3>
            <p style="margin:0; font-size:13.5px; color:var(--text-muted);">
              Nhấn vào bất kỳ dòng nào để mở ngay đề bài và lời giải chi tiết của câu đó.
            </p>
          </div>
          <button type="button" class="btn btn-sm" id="printKeyBtn">🖨 In bảng đáp án</button>
        </div>
        <div class="key-table-wrap">
          <table class="key-table">
            <thead>
              <tr>
                <th>Câu</th>
                <th>Chuyên đề</th>
                <th>Đáp án</th>
                <th>Kết quả tóm tắt</th>
                <th>Chi tiết</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderAll() {
    applyTheme();
    renderHeaderTabs();
    renderSidebar();
    renderMain();
  }

  function escapeAttr(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function jumpToQuestion(id, openSolution) {
    state.activeQuestionId = id;
    if (state.mode === "key") {
      state.mode = "study";
    }
    if (openSolution) {
      state.expandedSolutions.add(id);
    }
    const q = questions.find((item) => item.id === id);
    if (q && state.topicFilter !== "ALL" && state.topicFilter !== q.topic) {
      state.topicFilter = "ALL";
    }
    if (state.searchQuery) {
      state.searchQuery = "";
    }
    if (state.wrongOnlyFilter) {
      state.wrongOnlyFilter = false;
    }
    renderAll();
    window.requestAnimationFrame(() => {
      const target = document.getElementById(`q-${id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const modeBtn = e.target.closest(".mode-tab");
      if (modeBtn) {
        const nextMode = modeBtn.getAttribute("data-mode");
        if (nextMode && nextMode !== state.mode) {
          state.mode = nextMode;
          renderAll();
        }
        return;
      }

      if (e.target.closest("#themeToggleBtn")) {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveStorage();
        applyTheme();
        return;
      }

      if (e.target.closest("#printBtn") || e.target.closest("#printKeyBtn")) {
        if (state.mode === "study") {
          questions.forEach((q) => state.expandedSolutions.add(q.id));
          renderMain();
        }
        window.print();
        return;
      }

      const jumpBtn = e.target.closest("[data-jump]");
      if (jumpBtn) {
        const id = Number(jumpBtn.getAttribute("data-jump"));
        jumpToQuestion(id, false);
        return;
      }

      const openRow = e.target.closest("[data-open-question]");
      if (openRow) {
        const id = Number(openRow.getAttribute("data-open-question"));
        jumpToQuestion(id, true);
        return;
      }

      const filterBtn = e.target.closest("[data-topic]");
      if (filterBtn) {
        state.topicFilter = filterBtn.getAttribute("data-topic") || "ALL";
        renderMain();
        return;
      }

      if (e.target.closest("#clearFiltersBtn")) {
        state.topicFilter = "ALL";
        state.searchQuery = "";
        state.wrongOnlyFilter = false;
        renderMain();
        return;
      }

      const optBtn = e.target.closest("[data-opt][data-q]");
      if (optBtn) {
        const canSelect =
          (state.mode === "quiz" && !state.quizSubmitted) ||
          (state.mode === "study" && state.selfTestHidden);
        if (!canSelect) return;

        const qId = Number(optBtn.getAttribute("data-q"));
        const optKey = optBtn.getAttribute("data-opt");
        state.activeQuestionId = qId;
        if (state.mode === "quiz") {
          state.quizAnswers[qId] = optKey;
          state.confirmSubmitPending = false;
          saveStorage();
        } else {
          state.studyPicks[qId] = optKey;
        }
        renderSidebar();
        renderMain();
        return;
      }

      const toggleSolBtn = e.target.closest("[data-toggle-sol]");
      if (toggleSolBtn) {
        const qId = Number(toggleSolBtn.getAttribute("data-toggle-sol"));
        state.activeQuestionId = qId;
        if (state.expandedSolutions.has(qId)) {
          state.expandedSolutions.delete(qId);
        } else {
          state.expandedSolutions.add(qId);
        }
        renderSidebar();
        renderMain();
        return;
      }

      const flagBtn = e.target.closest("[data-flag]");
      if (flagBtn) {
        const qId = Number(flagBtn.getAttribute("data-flag"));
        if (state.flaggedQuestions.has(qId)) {
          state.flaggedQuestions.delete(qId);
        } else {
          state.flaggedQuestions.add(qId);
        }
        saveStorage();
        renderSidebar();
        renderMain();
        return;
      }

      if (e.target.closest("#expandAllBtn")) {
        questions.forEach((q) => state.expandedSolutions.add(q.id));
        renderSidebar();
        renderMain();
        return;
      }

      if (e.target.closest("#collapseAllBtn")) {
        state.expandedSolutions.clear();
        renderSidebar();
        renderMain();
        return;
      }

      if (e.target.closest("#toggleSelfTestBtn")) {
        state.selfTestHidden = !state.selfTestHidden;
        if (state.selfTestHidden) {
          state.expandedSolutions.clear();
          state.studyPicks = {};
        }
        renderSidebar();
        renderMain();
        return;
      }

      if (e.target.closest("#sidebarSwitchQuizBtn")) {
        state.mode = "quiz";
        renderAll();
        return;
      }

      if (e.target.closest("#toggleTimerBtn")) {
        if (state.timerRunning) {
          stopTimer();
          renderSidebar();
        } else {
          startTimer();
        }
        return;
      }

      if (e.target.closest("#submitQuizBtn")) {
        submitQuiz(false);
        return;
      }

      if (e.target.closest("#confirmSubmitBtn")) {
        submitQuiz(true);
        return;
      }

      if (e.target.closest("#cancelSubmitBtn")) {
        state.confirmSubmitPending = false;
        renderSidebar();
        return;
      }

      if (e.target.closest("#resetQuizBtn") || e.target.closest("#resetQuizBtnMain")) {
        resetQuiz();
        return;
      }

      if (e.target.closest("#toggleWrongOnlyBtn")) {
        state.wrongOnlyFilter = !state.wrongOnlyFilter;
        renderMain();
        return;
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "searchInput") {
        const caretPos = e.target.selectionStart;
        state.searchQuery = e.target.value;
        renderMain();
        const inputEl = document.getElementById("searchInput");
        if (inputEl) {
          inputEl.focus();
          if (typeof caretPos === "number") {
            inputEl.setSelectionRange(caretPos, caretPos);
          }
        }
      }
    });
  }

  function init() {
    loadStorage();
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
