/* VIEQUEST — learning game prototype
   Static front-end only. Progress is stored locally in this browser.
   Historical content is demo material and should be reviewed before classroom deployment.
*/
(() => {
  "use strict";

  const STORAGE_KEY = "viequest-progress-v1";

  const quests = [
    {
      id: "yentu",
      number: "01",
      category: "DI SẢN VĂN HÓA",
      title: "Dấu chân Trúc Lâm",
      place: "Yên Tử · Quảng Ninh",
      description: "Lần theo dấu tích của một dòng thiền mang bản sắc Việt qua núi thiêng và những trang sử.",
      duration: "8 phút",
      difficulty: "Cơ bản",
      symbol: "✧",
      theme: "yen",
      intro: "Một bản ghi chép cổ nhắc đến một dòng thiền hình thành trên vùng núi Yên Tử. Hãy đọc manh mối, kết nối dữ kiện và mở khóa câu chuyện.",
      sourceTitle: "UNESCO – Yen Tu–Vinh Nghiem–Con Son, Kiep Bac Complex of Monuments and Landscapes",
      sourceUrl: "https://whc.unesco.org/en/list/1732/",
      sourceNote: "UNESCO mô tả khu di sản gồm 12 điểm thành phần và gắn với sự ra đời, phát triển của Thiền phái Trúc Lâm từ thế kỷ XIII.",
      questions: [
        {
          prompt: "Dòng thiền nào gắn với vùng núi Yên Tử và được UNESCO mô tả là truyền thống Thiền mang bản sắc Việt?",
          answers: ["Thiền phái Trúc Lâm", "Thiền phái Tào Động", "Thiền phái Lâm Tế", "Thiền phái Hoàng Bá"],
          correct: 0,
          explanation: "Thiền phái Trúc Lâm là truyền thống Thiền mang bản sắc Việt, gắn với vùng Yên Tử và sự nghiệp của các vua Trần, đặc biệt là Trần Nhân Tông.",
          fact: "Trúc Lâm là một truyền thống Thiền mang dấu ấn riêng của lịch sử và tư tưởng Việt Nam."
        },
        {
          prompt: "Theo UNESCO, Thiền phái Trúc Lâm được hình thành vào khoảng thế kỷ nào?",
          answers: ["Thế kỷ X", "Thế kỷ XIII", "Thế kỷ XVII", "Thế kỷ XIX"],
          correct: 1,
          explanation: "UNESCO xác định Thiền phái Trúc Lâm được các vua Trần sáng lập vào thế kỷ XIII, nổi bật là Phật hoàng Trần Nhân Tông.",
          fact: "Một dòng tư tưởng không tồn tại tách rời xã hội: câu chuyện Trúc Lâm còn gắn với bối cảnh triều Trần và đời sống tinh thần Đại Việt."
        },
        {
          prompt: "Hồ sơ UNESCO về quần thể Yên Tử – Vĩnh Nghiêm – Côn Sơn, Kiếp Bạc bao gồm bao nhiêu điểm thành phần?",
          answers: ["5 điểm", "8 điểm", "12 điểm", "20 điểm"],
          correct: 2,
          explanation: "Hồ sơ UNESCO mô tả di sản gồm 12 điểm thành phần, trải trên núi rừng, vùng thấp và thung lũng sông.",
          fact: "Di sản được nhìn như một quần thể liên kết, không chỉ là một ngôi chùa hoặc một điểm tham quan đơn lẻ."
        }
      ]
    },
    {
      id: "halong",
      number: "02",
      category: "DI SẢN THIÊN NHIÊN",
      title: "Mật mã vịnh đá",
      place: "Hạ Long – Cát Bà",
      description: "Giải mã cảnh quan đá vôi, dấu vết địa chất và mối liên hệ giữa biển với núi đá.",
      duration: "7 phút",
      difficulty: "Cơ bản",
      symbol: "◒",
      theme: "sea",
      intro: "Trên tấm bản đồ hàng hải là những đường nét kỳ lạ của một vùng biển có hàng nghìn đảo đá. Hãy tìm hiểu vì sao cảnh quan này đặc biệt.",
      sourceTitle: "UNESCO – Ha Long Bay–Cat Ba Archipelago",
      sourceUrl: "https://whc.unesco.org/en/list/672/",
      sourceNote: "UNESCO mô tả khu di sản rộng 65.650 ha, gồm 1.133 đảo và đảo nhỏ, thuộc Quảng Ninh và thành phố Hải Phòng.",
      questions: [
        {
          prompt: "Những tháp và cột đá nổi bật trên mặt biển Hạ Long – Cát Bà chủ yếu được cấu tạo từ loại đá nào?",
          answers: ["Đá bazan", "Đá vôi", "Đá granite", "Đá sa thạch đỏ"],
          correct: 1,
          explanation: "UNESCO mô tả khu di sản là cảnh quan karst đá vôi bị biển xâm thực, tạo nên các tháp đá, hang và dấu vết xói mòn ven bờ.",
          fact: "Karst là dạng địa hình hình thành do quá trình hòa tan đá dễ tan, thường tạo ra hang, tháp và các dạng địa hình độc đáo."
        },
        {
          prompt: "Khu di sản Hạ Long – Cát Bà nằm trên địa bàn của những địa phương nào?",
          answers: ["Quảng Ninh và Hải Phòng", "Quảng Ninh và Lạng Sơn", "Hải Phòng và Thái Bình", "Hà Nội và Quảng Ninh"],
          correct: 0,
          explanation: "Theo UNESCO, khu di sản nằm ở vùng Đông Bắc Việt Nam, thuộc tỉnh Quảng Ninh và thành phố Hải Phòng.",
          fact: "Tên di sản hiện nay phản ánh sự kết nối giữa Vịnh Hạ Long và quần đảo Cát Bà."
        },
        {
          prompt: "UNESCO mô tả đặc trưng địa chất nổi bật của khu vực này bằng dạng cảnh quan nào?",
          answers: ["Sa mạc cát ven biển", "Karst tháp bị biển xâm thực", "Đồng bằng núi lửa", "Sông băng trên núi cao"],
          correct: 1,
          explanation: "Đây là ví dụ nổi bật về địa hình karst tháp bị biển xâm thực, với các cụm đỉnh và tháp đá vôi nhô lên từ mặt nước.",
          fact: "Cảnh quan là kết quả của quá trình địa chất lâu dài, không chỉ là vẻ đẹp để ngắm nhìn mà còn là tư liệu tự nhiên có giá trị khoa học."
        }
      ]
    }
  ];

  const knowledge = [
    {
      id: "k-yentu",
      type: "history",
      icon: "✧",
      tag: "LỊCH SỬ · TƯ TƯỞNG",
      title: "Thiền phái Trúc Lâm",
      text: "Truyền thống Thiền mang bản sắc Việt, gắn với các vua Trần và vùng núi Yên Tử từ thế kỷ XIII.",
      source: "UNESCO World Heritage Centre",
      url: "https://whc.unesco.org/en/list/1732/"
    },
    {
      id: "k-complex",
      type: "heritage",
      icon: "⌂",
      tag: "DI SẢN · QUẦN THỂ",
      title: "Một di sản, nhiều điểm thành phần",
      text: "Quần thể Yên Tử – Vĩnh Nghiêm – Côn Sơn, Kiếp Bạc gồm 12 điểm thành phần, phản ánh nhiều giai đoạn phát triển của Thiền phái Trúc Lâm.",
      source: "UNESCO World Heritage Centre",
      url: "https://whc.unesco.org/en/list/1732/"
    },
    {
      id: "k-halong",
      type: "heritage",
      icon: "◒",
      tag: "THIÊN NHIÊN · ĐỊA CHẤT",
      title: "Karst đá vôi Hạ Long – Cát Bà",
      text: "Cảnh quan gồm các đảo và tháp đá vôi với dấu vết xói mòn, hang và hốc ven bờ do biển tác động.",
      source: "UNESCO World Heritage Centre",
      url: "https://whc.unesco.org/en/list/672/"
    },
    {
      id: "k-scope",
      type: "heritage",
      icon: "◎",
      tag: "DI SẢN · PHẠM VI",
      title: "Hạ Long – Cát Bà qua những con số",
      text: "Hồ sơ UNESCO nêu diện tích 65.650 ha và 1.133 đảo, đảo nhỏ trong khu di sản.",
      source: "UNESCO World Heritage Centre",
      url: "https://whc.unesco.org/en/list/672/"
    }
  ];

  const defaultProgress = { xp: 0, completed: [], unlocked: [], bestScores: {} };
  let progress = loadProgress();
  let currentView = "explore";
  let activeQuest = null;
  let questionIndex = 0;
  let selectedAnswer = null;
  let answerChecked = false;
  let correctCount = 0;
  let sessionAnswers = [];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function loadProgress() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!stored || typeof stored !== "object") return { ...defaultProgress };
      return {
        xp: Number(stored.xp) || 0,
        completed: Array.isArray(stored.completed) ? stored.completed : [],
        unlocked: Array.isArray(stored.unlocked) ? stored.unlocked : [],
        bestScores: stored.bestScores && typeof stored.bestScores === "object" ? stored.bestScores : {}
      };
    } catch {
      return { ...defaultProgress };
    }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch { showToast("Không thể lưu tiến trình trên trình duyệt này."); }
    renderProgress();
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderQuestCards() {
    const grid = $("#quest-grid");
    grid.innerHTML = quests.map(quest => {
      const done = progress.completed.includes(quest.id);
      return `
        <article class="quest-card" data-quest="${quest.id}" tabindex="0" role="button" aria-label="Mở hành trình ${quest.title}">
          ${done ? '<span class="done-mark">✓ ĐÃ HOÀN THÀNH</span>' : ""}
          <div class="quest-thumb ${quest.theme === "yen" ? "thumb-yen" : "thumb-halong"}"><span>${quest.symbol}</span></div>
          <div class="quest-info">
            <span class="card-tag">${quest.category}</span>
            <h3>${quest.title}</h3>
            <p>${quest.description}</p>
            <div class="quest-card-foot"><span>◷ ${quest.duration}</span><span>✦ ${quest.difficulty}</span><span class="quest-arrow">↗</span></div>
          </div>
        </article>`;
    }).join("");
  }

  function renderProgress() {
    const completedCount = progress.completed.length;
    const total = quests.length;
    const percent = Math.round((completedCount / total) * 100);
    $("#xp-total").textContent = `${progress.xp} XP`;
    $("#level-label").textContent = progress.xp >= 100 ? "Cấp 2 · Người tìm hiểu" : "Cấp 1 · Người mới";
    $("#progress-percent").textContent = percent + "%";
    $("#progress-ring").style.background = `conic-gradient(#4e8268 ${percent * 3.6}deg,#e8ece3 0deg)`;
    $("#progress-bar").style.width = percent + "%";
    $("#progress-count").textContent = `${completedCount}/${total} hành trình hoàn thành`;
    $("#progress-title").textContent = completedCount ? "Bạn đang tiến bộ!" : "Bắt đầu hành trình";
    $("#progress-description").textContent = completedCount
      ? "Mỗi hành trình mở ra thêm một góc nhìn về di sản."
      : "Hoàn thành nhiệm vụ đầu tiên để ghi dấu khám phá của bạn.";
    $("#stat-completed").textContent = completedCount;
    $("#stat-xp").textContent = progress.xp;
    $("#stat-cards").textContent = progress.unlocked.length;
    renderQuestCards();
    renderMapQuestList();
  }

  function renderMapQuestList() {
    $("#map-quest-list").innerHTML = quests.map(q => `
      <div class="map-quest-item">
        <div class="map-mini-icon">${q.symbol}</div>
        <div><strong>${q.title}</strong><small>${q.place}</small></div>
        <button data-quest="${q.id}" aria-label="Mở ${q.title}">↗</button>
      </div>`).join("");
  }

  function renderLibrary(filter = "all", query = "") {
    const normalized = query.trim().toLocaleLowerCase("vi");
    const items = knowledge.filter(item => (filter === "all" || item.type === filter)
      && [item.title, item.text, item.tag].join(" ").toLocaleLowerCase("vi").includes(normalized));
    $("#library-grid").innerHTML = items.length ? items.map(item => `
      <article class="knowledge-card">
        <div class="knowledge-icon">${item.icon}</div>
        <small>${item.tag}</small>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">Nguồn: ${item.source} ↗</a>
      </article>`).join("") : '<div class="empty-state">Không tìm thấy tư liệu phù hợp. Thử một từ khóa khác.</div>';
  }

  function showView(view) {
    const titles = { explore: "Tổng quan", map: "Bản đồ di sản", library: "Thư viện kiến thức", classroom: "Góc lớp học" };
    if (!titles[view]) return;
    currentView = view;
    $$(".view").forEach(el => el.classList.toggle("active", el.id === "view-" + view));
    $$(".nav-item").forEach(el => el.classList.toggle("active", el.dataset.view === view));
    $("#breadcrumb-current").textContent = titles[view];
    $("#sidebar").classList.remove("open");
    if (view === "classroom") renderProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openQuest(id) {
    const quest = quests.find(item => item.id === id);
    if (!quest) return;
    activeQuest = quest;
    questionIndex = 0;
    selectedAnswer = null;
    answerChecked = false;
    correctCount = 0;
    sessionAnswers = [];
    $("#game-modal").classList.add("open");
    $("#game-modal").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    renderGameIntro();
  }

  function closeGame() {
    $("#game-modal").classList.remove("open");
    $("#game-modal").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeQuest = null;
  }

  function updateGameProgress() {
    const total = activeQuest.questions.length;
    const percent = Math.round((questionIndex / total) * 100);
    $("#game-progress-fill").style.width = percent + "%";
    $("#game-kicker").textContent = `CHƯƠNG ${activeQuest.number} · THỬ THÁCH`;
  }

  function renderGameIntro() {
    updateGameProgress();
    $("#game-content").innerHTML = `
      <div class="game-chapter-art"><strong>${activeQuest.title}</strong></div>
      <h2>${activeQuest.place}</h2>
      <p class="game-subtitle">${activeQuest.intro}</p>
      <div class="source-notice"><strong>Trước khi bắt đầu</strong><p>${activeQuest.sourceNote}</p></div>
      <div class="game-actions"><small>3 câu hỏi · +20 XP cho mỗi câu đúng</small><button class="game-next" id="begin-quest">Bắt đầu →</button></div>`;
    $("#begin-quest").addEventListener("click", renderQuestion);
  }

  function renderQuestion() {
    const q = activeQuest.questions[questionIndex];
    selectedAnswer = null;
    answerChecked = false;
    updateGameProgress();
    $("#game-progress-fill").style.width = Math.round((questionIndex / activeQuest.questions.length) * 100) + "%";
    $("#game-content").innerHTML = `
      <div class="question-count">MANH MỐI ${String(questionIndex + 1).padStart(2, "0")} / ${String(activeQuest.questions.length).padStart(2, "0")}</div>
      <h2 class="question-text">${q.prompt}</h2>
      <div class="answer-list" id="answer-list">${q.answers.map((answer, index) => `
        <button class="answer-option" data-answer="${index}">
          <span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>
        </button>`).join("")}</div>
      <div class="feedback-box" id="answer-feedback"></div>
      <div class="game-actions"><small id="answer-hint">Chọn một đáp án để tiếp tục.</small><button class="game-next" id="check-answer" disabled>Kiểm tra đáp án</button></div>`;
    $$("#answer-list .answer-option").forEach(button => {
      button.addEventListener("click", () => {
        if (answerChecked) return;
        selectedAnswer = Number(button.dataset.answer);
        $$("#answer-list .answer-option").forEach(option => option.classList.toggle("selected", option === button));
        $("#check-answer").disabled = false;
        $("#answer-hint").textContent = "Bạn đã chọn một phương án.";
      });
    });
    $("#check-answer").addEventListener("click", checkAnswer);
  }

  function checkAnswer() {
    if (selectedAnswer === null || answerChecked) return;
    answerChecked = true;
    const q = activeQuest.questions[questionIndex];
    const correct = selectedAnswer === q.correct;
    if (correct) correctCount++;
    sessionAnswers.push({ correct, selected: selectedAnswer, expected: q.correct });
    $$("#answer-list .answer-option").forEach((button, index) => {
      button.disabled = true;
      if (index === q.correct) button.classList.add("correct");
      else if (index === selectedAnswer) button.classList.add("wrong");
    });
    const feedback = $("#answer-feedback");
    feedback.classList.add("show");
    feedback.innerHTML = `<strong>${correct ? "Chính xác! +20 XP tiềm năng" : "Chưa chính xác. Cùng xem manh mối nhé."}</strong><p>${q.explanation}</p><p><b>Ghi nhớ:</b> ${q.fact}</p>`;
    $("#answer-hint").textContent = correct ? "Bạn đã giải đúng manh mối." : "Đọc phần giải thích trước khi tiếp tục.";
    const nextButton = $("#check-answer");
    nextButton.textContent = questionIndex === activeQuest.questions.length - 1 ? "Xem kết quả →" : "Manh mối tiếp theo →";
    nextButton.disabled = false;
    nextButton.removeEventListener("click", checkAnswer);
    nextButton.addEventListener("click", () => {
      if (questionIndex < activeQuest.questions.length - 1) {
        questionIndex++;
        renderQuestion();
      } else {
        finishQuest();
      }
    }, { once: true });
  }

  function finishQuest() {
    const alreadyCompleted = progress.completed.includes(activeQuest.id);
    const earned = correctCount * 20;
    if (!alreadyCompleted) {
      progress.xp += earned;
      progress.completed.push(activeQuest.id);
      progress.unlocked.push(activeQuest.id);
    } else {
      progress.bestScores[activeQuest.id] = Math.max(progress.bestScores[activeQuest.id] || 0, correctCount);
    }
    progress.bestScores[activeQuest.id] = Math.max(progress.bestScores[activeQuest.id] || 0, correctCount);
    saveProgress();
    $("#game-progress-fill").style.width = "100%";
    const total = activeQuest.questions.length;
    const percent = Math.round((correctCount / total) * 100);
    $("#game-content").innerHTML = `
      <div class="result-panel">
        <div class="result-medal">✦</div>
        <div class="question-count">HÀNH TRÌNH ĐÃ KHÉP LẠI</div>
        <h2>${percent >= 67 ? "Bạn đã mở khóa câu chuyện!" : "Một hành trình đáng nhớ!"}</h2>
        <div class="result-score">${correctCount}/${total}</div>
        <p>Bạn trả lời đúng ${correctCount} trên ${total} câu hỏi. ${alreadyCompleted ? "Hành trình này đã được ghi nhận trước đó nên XP không cộng lặp lại." : `Bạn nhận ${earned} XP và mở khóa thẻ kiến thức.`}</p>
        <div class="source-notice" style="text-align:left"><strong>Tư liệu tham khảo</strong><p>${activeQuest.sourceNote}<br><a href="${activeQuest.sourceUrl}" target="_blank" rel="noopener noreferrer">${activeQuest.sourceTitle} ↗</a></p></div>
        <div class="result-actions"><button class="game-next" id="result-home">Về tổng quan</button><button class="secondary-light" id="result-library">Mở thư viện kiến thức</button></div>
      </div>`;
    $("#result-home").addEventListener("click", closeGame);
    $("#result-library").addEventListener("click", () => { closeGame(); showView("library"); });
    showToast(alreadyCompleted ? "Đã cập nhật kết quả tốt nhất." : `Đã nhận ${earned} XP!`);
  }

  function dailyQuest() {
    const next = quests.find(q => !progress.completed.includes(q.id)) || quests[0];
    openQuest(next.id);
  }

  function exportProgress() {
    const rows = [["quest_id", "title", "completed", "best_correct", "xp_total"]];
    quests.forEach(q => rows.push([q.id, q.title, progress.completed.includes(q.id) ? "yes" : "no", progress.bestScores[q.id] || 0, progress.xp]));
    const csv = rows.map(row => row.map(value => '"' + String(value).replace(/"/g, '""') + '"').join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "viequest-progress.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file tiến trình.");
  }

  // Navigation and delegated actions.
  $$("[data-view]").forEach(button => button.addEventListener("click", event => {
    const view = event.currentTarget.dataset.view;
    if (view) showView(view);
  }));

  document.addEventListener("click", event => {
    const questButton = event.target.closest("[data-quest]");
    if (questButton) {
      openQuest(questButton.dataset.quest);
      return;
    }
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    if (actionButton.dataset.action === "daily-quest" || actionButton.dataset.action === "start-feature") dailyQuest();
  });

  $("#close-game").addEventListener("click", closeGame);
  $("#game-modal").addEventListener("click", event => {
    if (event.target === $("#game-modal")) closeGame();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && $("#game-modal").classList.contains("open")) closeGame();
    if (event.key === "Escape") $("#sidebar").classList.remove("open");
  });
  $("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#help-button").addEventListener("click", () => showToast("Chọn một hành trình, đọc manh mối và trả lời câu hỏi để mở khóa kiến thức."));
  $("#library-search").addEventListener("input", event => {
    const activeFilter = $(".filter-tab.active")?.dataset.filter || "all";
    renderLibrary(activeFilter, event.target.value);
  });
  $$(".filter-tab").forEach(tab => tab.addEventListener("click", () => {
    $$(".filter-tab").forEach(item => item.classList.toggle("active", item === tab));
    renderLibrary(tab.dataset.filter, $("#library-search").value);
  }));
  $("#export-progress").addEventListener("click", exportProgress);
  $("#reset-progress").addEventListener("click", () => {
    if (!window.confirm("Đặt lại XP, huy hiệu và tiến trình trên trình duyệt này?")) return;
    progress = { ...defaultProgress, completed: [], unlocked: [], bestScores: {} };
    saveProgress();
    showToast("Đã đặt lại dữ liệu demo.");
  });

  renderProgress();
  renderLibrary();
  renderMapQuestList();
})();
