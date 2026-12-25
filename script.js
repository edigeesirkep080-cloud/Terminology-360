
// TERMINOLOGY 360 — основной скрипт
// Требует terms.js с массивом из 40 терминов.

(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const shuffle = (array) => [...array].sort(() => Math.random() - 0.5);
  const termId = (term) => String(term.id);

  if (typeof terms === "undefined" || !Array.isArray(terms) || !terms.length) {
    console.error("TERMINOLOGY 360: terms.js не загружен или список терминов пуст.");
    return;
  }

  const langs = ["kk", "ru", "en"];

  const translations = {
    ru: {
      home:"Главная", training:"Тренажёр", dictionary:"Словарь", about:"О проекте",
      heroTitle:"Изучай мир.<br>Запоминай термины.",
      heroDescription:"Интерактивная платформа для изучения географии и туризма на трёх языках.",
      start:"Начать обучение →", chooseMode:"Выбери способ обучения", flashcards:"Флеш-карточки",
      flashcardsDesc:"Изучай термины и определения.", visualDesc:"Определяй географические объекты по фото.",
      audioDesc:"Угадывай термины на слух.", matchDesc:"Соединяй термины на трёх языках.",
      aboutDescription:"Изучение профессиональной терминологии в области географии и туризма.",
      flashTitle:"Тренировка терминов", flashDescription:"Нажми на карточку, чтобы увидеть переводы.",
      flashHint:"Нажми, чтобы перевернуть", previous:"← Назад", flip:"Перевернуть", next:"Далее →",
      kazakh:"Казахский", russian:"Русский", english:"Английский",
      visualTitle:"Географический объект по изображению", visualDescText:"Посмотри на фотографию и выбери правильный термин.",
      audioTitle:"Угадай термин на слух", audioDescText:"Прослушай произношение и выбери термин.",
      matchTitle:"Соедини три языка", matchDescText:"Выбери одинаковый термин на казахском, русском и английском.",
      nextQuestion:"Следующий вопрос →", listen:"▶ Прослушать термин", newSet:"Новая подборка",
      question:"Вопрос", found:"Найдено совпадений", correct:"Верно! Отличная работа.",
      wrong:"Неправильно. Правильный ответ:", roundDone:"Раунд завершён! Начинаем заново.",
      noQuestions:"Нет доступных вопросов.", noSpeech:"Браузер не поддерживает озвучивание.",
      speechLang:"Язык озвучивания", matchFound:"Совпадение найдено!", mismatch:"Это разные термины. Попробуй ещё раз.",
      allMatched:"Отлично! Все четыре термина сопоставлены.",
      search:"Поиск терминов...", all:"Все категории", physical:"Физическая география",
      processes:"Географические процессы", tourism:"Туризм", recreation:"Рекреация и охрана природы", notFound:"Термины не найдены.",
      progressTitle:"Мой прогресс", points:"Баллов", correctCount:"Правильных ответов", known:"Изучено терминов",
      reset:"Сбросить прогресс", confirmReset:"Сбросить весь прогресс?", know:"✓ Знаю этот термин", learned:"✓ Уже изучено", learnedPlus:"✓ Изучено! +5"
    },

    kk: {
      home:"Басты бет", training:"Жаттығу", dictionary:"Сөздік", about:"Жоба туралы",
      heroTitle:"Әлемді таны.<br>Терминдерді жатта.",
      heroDescription:"География мен туризмді үш тілде үйренуге арналған интерактивті платформа.",
      start:"Оқуды бастау →", chooseMode:"Оқу тәсілін таңда", flashcards:"Флеш-карталар",
      flashcardsDesc:"Терминдер мен анықтамаларды үйрен.", visualDesc:"Географиялық нысандарды сурет арқылы анықта.",
      audioDesc:"Терминдерді тыңдау арқылы тап.", matchDesc:"Үш тілдегі терминдерді сәйкестендір.",
      aboutDescription:"География және туризм саласындағы кәсіби терминологияны үйрену.",
      flashTitle:"Терминдерді жаттықтыру", flashDescription:"Аудармаларды көру үшін карточканы бас.",
      flashHint:"Аудару үшін бас", previous:"← Артқа", flip:"Аудару", next:"Келесі →",
      kazakh:"Қазақша", russian:"Орысша", english:"Ағылшынша",
      visualTitle:"Сурет бойынша географиялық нысанды тап", visualDescText:"Суретке қарап, дұрыс терминді таңда.",
      audioTitle:"Терминді тыңдап тап", audioDescText:"Айтылымды тыңдап, терминді таңда.",
      matchTitle:"Үш тілді сәйкестендір", matchDescText:"Қазақша, орысша және ағылшынша бірдей терминдерді таңда.",
      nextQuestion:"Келесі сұрақ →", listen:"▶ Терминді тыңдау", newSet:"Жаңа топтама",
      question:"Сұрақ", found:"Сәйкестік табылды", correct:"Дұрыс! Жарайсың.",
      wrong:"Қате. Дұрыс жауап:", roundDone:"Раунд аяқталды! Қайта бастаймыз.",
      noQuestions:"Қолжетімді сұрақтар жоқ.", noSpeech:"Браузер дыбыстауды қолдамайды.",
      speechLang:"Дыбыстау тілі", matchFound:"Сәйкестік табылды!", mismatch:"Бұл әртүрлі терминдер. Қайталап көр.",
      allMatched:"Тамаша! Төрт терминнің бәрі сәйкестендірілді.",
      search:"Терминдерді іздеу...", all:"Барлық санаттар", physical:"Физикалық география",
      processes:"Географиялық үдерістер", tourism:"Туризм", recreation:"Рекреация және табиғатты қорғау", notFound:"Терминдер табылмады.",
      progressTitle:"Менің үлгерімім", points:"Ұпай", correctCount:"Дұрыс жауаптар", known:"Үйренген терминдер",
      reset:"Үлгерімді тазалау", confirmReset:"Барлық үлгерімді тазалайсыз ба?", know:"✓ Бұл терминді білемін", learned:"✓ Үйренілген", learnedPlus:"✓ Үйренілді! +5"
    },

    en: {
      home:"Home", training:"Training", dictionary:"Dictionary", about:"About",
      heroTitle:"Explore the world.<br>Learn the terms.",
      heroDescription:"An interactive platform for learning geography and tourism in three languages.",
      start:"Start learning →", chooseMode:"Choose your learning method", flashcards:"Flashcards",
      flashcardsDesc:"Learn terms and definitions.", visualDesc:"Identify geographical objects through images.",
      audioDesc:"Recognize terms by listening.", matchDesc:"Match terms in three languages.",
      aboutDescription:"Learning professional terminology in geography and tourism.",
      flashTitle:"Term practice", flashDescription:"Click the card to see the translations.",
      flashHint:"Click to flip", previous:"← Previous", flip:"Flip card", next:"Next →",
      kazakh:"Kazakh", russian:"Russian", english:"English",
      visualTitle:"Identify the geographical feature", visualDescText:"Look at the image and choose the correct term.",
      audioTitle:"Guess the term by listening", audioDescText:"Listen to the pronunciation and choose the term.",
      matchTitle:"Match the three languages", matchDescText:"Choose the same term in Kazakh, Russian and English.",
      nextQuestion:"Next question →", listen:"▶ Listen to the term", newSet:"New set",
      question:"Question", found:"Matches found", correct:"Correct! Well done.",
      wrong:"Not quite. Correct answer:", roundDone:"Round complete! Starting again.",
      noQuestions:"No questions available.", noSpeech:"Your browser does not support speech synthesis.",
      speechLang:"Speech language", matchFound:"Match found!", mismatch:"These are different terms. Try again.",
      allMatched:"Excellent! All four terms matched.",
      search:"Search terms...", all:"All categories", physical:"Physical Geography",
      processes:"Geographic Processes", tourism:"Tourism", recreation:"Recreation and Nature Conservation", notFound:"No terms found.",
      progressTitle:"My progress", points:"Points", correctCount:"Correct answers", known:"Terms learned",
      reset:"Reset progress", confirmReset:"Reset all progress?", know:"✓ I know this term", learned:"✓ Already learned", learnedPlus:"✓ Learned! +5"
    }
  };

  const categoryNames = {
    physical:"physical",
    processes:"processes",
    tourism:"tourism",
    recreation:"recreation"
  };

  const storage = {
    get(key, fallback) {
      try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
      } catch {
        return fallback;
      }
    },

    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        console.warn("Не удалось сохранить данные браузера:", error);
      }
    }
  };

  const defaultProgress = () => ({
    points:0,
    correct:0,
    knownFlashcards:[],
    matchedTerms:[],
    visualSolved:[],
    audioSolved:[]
  });

  let progress = {
    ...defaultProgress(),
    ...storage.get("terminology360_progress", {})
  };

  ["knownFlashcards","matchedTerms","visualSolved","audioSolved"].forEach(key => {
    if (!Array.isArray(progress[key])) progress[key] = [];
  });

  let currentLanguage = storage.get("selectedLanguage", "ru");

  if (!translations[currentLanguage]) {
    currentLanguage = "ru";
  }

  let currentCardIndex = 0;
  let isCardFlipped = false;

  let visualPool = [];
  let visualIndex = 0;
  let visualLocked = false;

  let audioPool = [];
  let audioIndex = 0;
  let audioLocked = false;

  let matchTerms = [];
  let matchSelections = { kk:null, ru:null, en:null };
  let matchFound = new Set();

  // Вопросы Visual Quiz — только реальные термины из terms.js.
  const visualQuestions = [
    {
      id:1,
      image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
      icon:"🏔️"
    },
    {
      id:7,
      image:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000",
      icon:"🏜️"
    },
    {
      id:9,
      image:"https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1000",
      icon:"💧"
    },
    {
      id:5,
      image:"https://images.unsplash.com/photo-1437482078695-73f8e088e6c8?w=1000",
      icon:"🏞️"
    },
    {
      id:6,
      image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000",
      icon:"🏞️"
    },
    {
      id:2,
      image:"https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1000",
      icon:"🧊"
    },
    {
      id:3,
      image:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1000",
      icon:"🌋"
    }
  ];

  function t(key) {
    return translations[currentLanguage][key] || key;
  }

  function safeText(element, value) {
    if (element) element.textContent = value;
  }

  // Начисление баллов без повторной награды за один термин.
  function record(points, listName, id) {
    const key = String(id);

    if (progress[listName].includes(key)) {
      return false;
    }

    progress[listName].push(key);
    progress.points += points;
    progress.correct += 1;

    saveProgress();
    return true;
  }

  function saveProgress() {
    storage.set("terminology360_progress", progress);
    updateProgressPanel();
  }

  // Панель прогресса.
  function createProgressPanel() {
    if (!$("main") || $("#progressPanel")) return;

    const panel = document.createElement("section");
    panel.id = "progressPanel";
    panel.className = "progress-panel";

    panel.innerHTML = `
      <p class="subtitle">MY LEARNING PROGRESS</p>
      <h2 id="progressHeading"></h2>

      <div class="progress-stats">
        <div class="progress-stat">
          <strong id="progressPoints">0</strong>
          <span id="progressPointsLabel"></span>
        </div>

        <div class="progress-stat">
          <strong id="progressCorrect">0</strong>
          <span id="progressCorrectLabel"></span>
        </div>

        <div class="progress-stat">
          <strong id="progressKnown">0</strong>
          <span id="progressKnownLabel"></span>
        </div>
      </div>

      <button id="resetProgress" type="button"></button>
    `;

    $("main").prepend(panel);

    $("#resetProgress").addEventListener("click", () => {
      if (!window.confirm(t("confirmReset"))) return;

      progress = defaultProgress();

      saveProgress();
      updateProgressLanguage();
      updateKnowButton();
    });

    updateProgressLanguage();
    updateProgressPanel();
  }

  function updateProgressLanguage() {
    safeText($("#progressHeading"), t("progressTitle"));
    safeText($("#progressPointsLabel"), t("points"));
    safeText($("#progressCorrectLabel"), t("correctCount"));
    safeText($("#progressKnownLabel"), t("known"));
    safeText($("#resetProgress"), t("reset"));
  }

  function updateProgressPanel() {
    safeText($("#progressPoints"), progress.points);
    safeText($("#progressCorrect"), progress.correct);

    const learned = new Set([
      ...progress.knownFlashcards,
      ...progress.matchedTerms
    ]);

    safeText($("#progressKnown"), learned.size);
  }

  // СЛОВАРЬ
  function updateDictionaryLanguage() {
    const input = $("#searchInput");
    const filter = $("#categoryFilter");

    if (input) {
      input.placeholder = t("search");
    }

    if (filter) {
      [...filter.options].forEach(option => {
        const key = option.value === "all"
          ? "all"
          : categoryNames[option.value];

        if (key) {
          option.textContent = t(key);
        }
      });
    }

    renderDictionary();
  }

  function renderDictionary() {
    const list = $("#termsList");

    if (!list) return;

    const query = ($("#searchInput")?.value || "")
      .trim()
      .toLocaleLowerCase();

    const category = $("#categoryFilter")?.value || "all";

    const filtered = terms.filter(term => {
      const matchesSearch = langs.some(language =>
        String(term[language]).toLocaleLowerCase().includes(query)
      );

      const matchesCategory =
        category === "all" || term.category === category;

      return matchesSearch && matchesCategory;
    });

    list.replaceChildren();

    filtered.forEach(term => {
      const card = document.createElement("article");
      card.className = "term-card";

      const heading = document.createElement("h3");
      heading.textContent = term[currentLanguage];
      card.append(heading);

      [
        ["Қазақша", term.kk],
        ["Русский", term.ru],
        ["English", term.en]
      ].forEach(([label, value]) => {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = `${label}: `;

        paragraph.append(
          strong,
          document.createTextNode(value)
        );

        card.append(paragraph);
      });

      const small = document.createElement("small");
      small.textContent = t(
        categoryNames[term.category] || term.category
      );

      card.append(small);
      list.append(card);
    });

    if (!filtered.length) {
      list.textContent = t("notFound");
    }
  }

  // ФЛЕШ-КАРТОЧКИ
  function updateKnowButton() {
    const button = $("#knowFlashcard");

    if (!button) return;

    const id = String(terms[currentCardIndex].id);
    const learned = progress.knownFlashcards.includes(id);

    button.textContent = learned ? t("learned") : t("know");
    button.disabled = learned;
  }

  function showFlashcard() {
    const term = terms[currentCardIndex];

    if (!term) return;

    isCardFlipped = false;

    $("#flashcard")?.classList.remove("flipped");

    safeText($("#flashTerm"), term[currentLanguage]);
    safeText($("#flashHint"), t("flashHint"));

    if ($("#flashAnswer")) {
      $("#flashAnswer").replaceChildren();
    }

    safeText(
      $("#flashCounter"),
      `${currentCardIndex + 1} / ${terms.length}`
    );

    updateKnowButton();
  }

  function flipFlashcard() {
    const term = terms[currentCardIndex];

    if (!term) return;

    isCardFlipped = !isCardFlipped;

    $("#flashcard")?.classList.toggle("flipped", isCardFlipped);

    safeText(
      $("#flashHint"),
      isCardFlipped ? "" : t("flashHint")
    );

    const answer = $("#flashAnswer");

    if (!answer) return;

    answer.replaceChildren();

    if (isCardFlipped) {
      [
        [t("kazakh"), term.kk],
        [t("russian"), term.ru],
        [t("english"), term.en]
      ].forEach(([label, value]) => {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = `${label}: `;

        paragraph.append(
          strong,
          document.createTextNode(value)
        );

        answer.append(paragraph);
      });
    }
  }

  function moveCard(step) {
    currentCardIndex =
      (currentCardIndex + step + terms.length) % terms.length;

    showFlashcard();
  }

  // ОБЩИЕ ФУНКЦИИ ВИКТОРИН
  function renderOptions(container, correctTerm, onAnswer) {
    if (!container) return;

    container.replaceChildren();

    const wrong = shuffle(
      terms.filter(term => termId(term) !== termId(correctTerm))
    ).slice(0, 3);

    shuffle([correctTerm, ...wrong]).forEach(term => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "quiz-option";
      button.textContent = term[currentLanguage];

      button.addEventListener("click", () => {
        onAnswer(term, button);
      });

      container.append(button);
    });
  }

  // VISUAL QUIZ
  function restartVisualQuiz() {
    visualPool = shuffle(
      visualQuestions
        .map(question => ({
          question,
          term: terms.find(
            term => String(term.id) === String(question.id)
          )
        }))
        .filter(item => item.term)
    );

    visualIndex = 0;
    renderVisualQuestion();
  }

  function renderVisualQuestion() {
    const item = visualPool[visualIndex];
    const image = $("#visualImage");
    const wrapper = $(".visual-image-wrap");
    const options = $("#visualOptions");

    visualLocked = false;

    safeText($("#visualFeedback"), "");

    if (options) {
      options.replaceChildren();
    }

    if (!item) {
      if (image) image.style.display = "none";

      safeText($("#visualProgress"), t("noQuestions"));
      safeText(options, t("noQuestions"));

      return;
    }

    safeText(
      $("#visualProgress"),
      `${t("question")} ${visualIndex + 1} / ${visualPool.length}`
    );

    wrapper?.querySelectorAll(".visual-fallback").forEach(node => {
      node.remove();
    });

    if (image) {
      image.style.display = "block";
      image.alt = item.term[currentLanguage];

      image.onerror = () => {
        image.style.display = "none";

        if (
          wrapper &&
          !wrapper.querySelector(".visual-fallback")
        ) {
          const fallback = document.createElement("div");

          fallback.className = "visual-fallback";
          fallback.textContent = item.question.icon;

          wrapper.append(fallback);
        }
      };

      image.src = item.question.image;
    }

    renderOptions(options, item.term, (chosen, button) => {
      if (visualLocked) return;

      visualLocked = true;

      const correct =
        termId(chosen) === termId(item.term);

      options.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === item.term[currentLanguage]) {
          btn.classList.add("correct");
        }
      });

      if (!correct) {
        button.classList.add("wrong");
      }

      const earned =
        correct && record(10, "visualSolved", item.term.id);

      safeText(
        $("#visualFeedback"),
        correct
          ? `${t("correct")}${earned ? " +10" : ""}`
          : `${t("wrong")} ${item.term[currentLanguage]}`
      );
    });
  }

  function nextVisual() {
    if (
      !visualPool.length ||
      visualIndex >= visualPool.length - 1
    ) {
      restartVisualQuiz();
    } else {
      visualIndex++;
      renderVisualQuestion();
    }
  }

  // AUDIO QUIZ
  const speechLanguages = {
    ru:"ru-RU",
    kk:"kk-KZ",
    en:"en-US"
  };

  function restartAudioQuiz() {
    audioPool = shuffle(terms).slice(0, 10);
    audioIndex = 0;

    renderAudioQuestion();
    updateAudioLanguage();
  }

  function updateAudioLanguage() {
    const select = $("#audioLanguage");

    if (!select) return;

    if (select.tagName === "SELECT") {
      select.value = currentLanguage;
    } else {
      safeText(
        select,
        `${t("speechLang")}: ${currentLanguage.toUpperCase()}`
      );
    }
  }

  function playCurrentAudio() {
    const item = audioPool[audioIndex];

    if (!item) return;

    if (
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      safeText($("#audioFeedback"), t("noSpeech"));
      return;
    }

    const language =
      $("#audioLanguage")?.value || currentLanguage;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
      item[language]
    );

    utterance.lang = speechLanguages[language] || "en-US";
    utterance.rate = 0.85;

    window.speechSynthesis.speak(utterance);
  }

  function renderAudioQuestion() {
    const item = audioPool[audioIndex];
    const options = $("#audioOptions");

    audioLocked = false;

    safeText($("#audioFeedback"), "");

    if (!item || !options) return;

    renderOptions(options, item, (chosen, button) => {
      if (audioLocked) return;

      audioLocked = true;

      const correct =
        termId(chosen) === termId(item);

      options.querySelectorAll("button").forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === item[currentLanguage]) {
          btn.classList.add("correct");
        }
      });

      if (!correct) {
        button.classList.add("wrong");
      }

      const earned =
        correct && record(10, "audioSolved", item.id);

      safeText(
        $("#audioFeedback"),
        correct
          ? `${t("correct")}${earned ? " +10" : ""}`
          : `${t("wrong")} ${item[currentLanguage]}`
      );
    });
  }

  function nextAudio() {
    if (!audioPool.length) return;

    audioIndex = (audioIndex + 1) % audioPool.length;

    renderAudioQuestion();
  }

  // TRILINGUAL MATCH
  function startMatch() {
    matchTerms = shuffle(terms).slice(0, 4);

    matchSelections = {
      kk:null,
      ru:null,
      en:null
    };

    matchFound = new Set();

    langs.forEach(language => {
      const box = $("#match" + language.toUpperCase());

      if (!box) return;

      box.replaceChildren();

      shuffle(matchTerms).forEach(term => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "match-tile";
        button.textContent = term[language];
        button.dataset.id = termId(term);

        button.addEventListener("click", () => {
          selectMatch(language, termId(term), button);
        });

        box.append(button);
      });
    });

    updateMatchScore();
    safeText($("#matchFeedback"), "");
  }

  function selectMatch(language, id, button) {
    if (matchFound.has(id) || button.disabled) return;

    const box = $("#match" + language.toUpperCase());

    box?.querySelectorAll(".match-tile").forEach(tile => {
      tile.classList.remove("selected");
    });

    button.classList.add("selected");
    matchSelections[language] = id;

    if (!langs.every(lang => matchSelections[lang] !== null)) {
      return;
    }

    if (
      matchSelections.kk === matchSelections.ru &&
      matchSelections.ru === matchSelections.en
    ) {
      matchFound.add(id);

      langs.forEach(lang => {
        $("#match" + lang.toUpperCase())
          ?.querySelectorAll(".match-tile")
          .forEach(tile => {
            if (tile.dataset.id === id) {
              tile.classList.remove("selected");
              tile.classList.add("matched");
              tile.disabled = true;
            }
          });
      });

      const earned = record(15, "matchedTerms", id);

      safeText(
        $("#matchFeedback"),
        `${t("matchFound")}${earned ? " +15" : ""}`
      );

      if (matchFound.size === matchTerms.length) {
        safeText($("#matchFeedback"), t("allMatched"));
      }
    } else {
      safeText($("#matchFeedback"), t("mismatch"));

      $$(".match-tile.selected").forEach(tile => {
        tile.classList.remove("selected");
      });
    }

    matchSelections = {
      kk:null,
      ru:null,
      en:null
    };

    updateMatchScore();
  }

  function updateMatchScore() {
    safeText(
      $("#matchScore"),
      `${t("found")}: ${matchFound.size} / ${matchTerms.length}`
    );
  }

  // ПЕРЕВОД ИНТЕРФЕЙСА
  function translateStaticSections() {
    const map = {
      "#visualQuiz h2":"visualTitle",
      "#visualQuiz > p:not(.subtitle)":"visualDescText",
      "#audioQuiz h2":"audioTitle",
      "#audioQuiz > p:not(.subtitle)":"audioDescText",
      "#trilingualMatch h2":"matchTitle",
      "#trilingualMatch > p:not(.subtitle)":"matchDescText",
      "#visualNext":"nextQuestion",
      "#audioNext":"nextQuestion",
      "#playAudio":"listen",
      "#newMatch":"newSet"
    };

    Object.entries(map).forEach(([selector, key]) => {
      const element = $(selector);

      if (element) {
        element.textContent = t(key);
      }
    });

    const headings = $("#trilingualMatch .match-columns");

    if (headings) {
      const hs = headings.querySelectorAll("h3");

      [
        t("kazakh"),
        t("russian"),
        t("english")
      ].forEach((value, index) => {
        if (hs[index]) {
          hs[index].textContent = value;
        }
      });
    }

    const dict = $("#dictionary h2");
    const desc = $("#dictionary > p");

    if (dict) {
      dict.textContent =
        currentLanguage === "kk"
          ? "Географиялық сөздік"
          : currentLanguage === "en"
            ? "Geography Dictionary"
            : "Географический словарь";
    }

    if (desc) {
      desc.textContent =
        currentLanguage === "kk"
          ? "Кәсіби терминдерді үш тілде үйрен."
          : currentLanguage === "en"
            ? "Learn professional terms in three languages."
            : "Изучай профессиональные термины на трёх языках.";
    }
  }

  function changeLanguage(language) {
    if (!translations[language]) {
      language = "ru";
    }

    currentLanguage = language;

    $$("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;

      if (translations[language][key]) {
        element.innerHTML = translations[language][key];
      }
    });

    document.documentElement.lang = language;

    storage.set("selectedLanguage", language);

    updateDictionaryLanguage();
    showFlashcard();
    restartVisualQuiz();
    restartAudioQuiz();
    startMatch();

    translateStaticSections();
    updateProgressLanguage();
    updateProgressPanel();
  }

  // КНОПКА «ЗНАЮ ЭТОТ ТЕРМИН»
  function createKnowButton() {
    const controls = $(".flashcard-controls");

    if (!controls || $("#knowFlashcard")) return;

    const button = document.createElement("button");

    button.id = "knowFlashcard";
    button.type = "button";

    controls.append(button);

    button.addEventListener("click", () => {
      const term = terms[currentCardIndex];

      const earned = record(
        5,
        "knownFlashcards",
        term.id
      );

      if (earned) {
        button.textContent = t("learnedPlus");
        button.disabled = true;
      } else {
        updateKnowButton();
      }
    });
  }

  // ПОДКЛЮЧЕНИЕ ОБРАБОТЧИКОВ
  $("#searchInput")?.addEventListener("input", renderDictionary);

  $("#categoryFilter")?.addEventListener(
    "change",
    renderDictionary
  );

  $("#flashcard")?.addEventListener(
    "click",
    flipFlashcard
  );

  $("#flashcard")?.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flipFlashcard();
    }
  });

  $("#flipCard")?.addEventListener(
    "click",
    flipFlashcard
  );

  $("#nextCard")?.addEventListener(
    "click",
    () => moveCard(1)
  );

  $("#previousCard")?.addEventListener(
    "click",
    () => moveCard(-1)
  );

  $("#visualNext")?.addEventListener(
    "click",
    nextVisual
  );

  $("#playAudio")?.addEventListener(
    "click",
    playCurrentAudio
  );

  $("#audioNext")?.addEventListener(
    "click",
    nextAudio
  );

  $("#audioLanguage")?.addEventListener("change", () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  });

  $("#newMatch")?.addEventListener(
    "click",
    startMatch
  );

  $("#languageSwitcher")?.addEventListener(
    "change",
    event => changeLanguage(event.target.value)
  );

  // ЗАПУСК
  createProgressPanel();
  createKnowButton();

  const switcher = $("#languageSwitcher");

  if (switcher) {
    switcher.value = currentLanguage;
  }

  changeLanguage(currentLanguage);

  console.log(
    "TERMINOLOGY 360 успешно запущен. Терминов:",
    terms.length
  );
})();
