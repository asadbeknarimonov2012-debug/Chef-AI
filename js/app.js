(function () {
  const THEME_KEY = "chefai_theme";
  const LIKES_KEY = "chefai_likes";

  // 1. Theme (Dark / Bright Mode)
  function getSavedTheme() {
    return localStorage.getItem(THEME_KEY) || "bright";
  }

  function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === "dark") {
      html.setAttribute("data-theme", "dark");
    } else {
      html.removeAttribute("data-theme");
    }
    localStorage.setItem(THEME_KEY, theme);

    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.innerHTML =
        theme === "dark"
          ? '<span>☀️</span><span>Yorug\' rejim</span>'
          : '<span>🌙</span><span>Tungi rejim</span>';
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
  }

  function initTheme() {
    applyTheme(getSavedTheme());
    document.querySelectorAll(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = getSavedTheme() === "dark" ? "bright" : "dark";
        applyTheme(next);
        showToast(next === "dark" ? "Tungi rejim yoqildi 🌙" : "Yorug' rejim yoqildi ☀️");
      });
    });
  }

  // 2. Likes / Unlike Persistence
  function getLikes() {
    try {
      const raw = localStorage.getItem(LIKES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveLikes(likes) {
    localStorage.setItem(LIKES_KEY, JSON.stringify(likes));
    updateLikeBadges();
  }

  function isLiked(recipeId) {
    return getLikes().some((item) => item.recipe.id === recipeId);
  }

  function toggleLike(recipe) {
    const likes = getLikes();
    const index = likes.findIndex((item) => item.recipe.id === recipe.id);
    let nowLiked = false;

    if (index >= 0) {
      likes.splice(index, 1);
      nowLiked = false;
      showToast(`"${recipe.title}" yoqtirganlardan olib tashlandi`);
    } else {
      likes.unshift({
        recipe,
        likedAt: new Date().toLocaleString("uz-UZ", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit"
        })
      });
      nowLiked = true;
      showToast(`"${recipe.title}" yoqtirganlarga qo'shildi ❤️`);
    }

    saveLikes(likes);
    syncAllLikeButtons();
    return nowLiked;
  }

  function updateLikeBadges() {
    const count = getLikes().length;
    document.querySelectorAll(".like-count-badge").forEach((badge) => {
      badge.textContent = count;
      badge.style.display = count > 0 ? "inline-flex" : "none";
    });
  }

  function syncAllLikeButtons() {
    document.querySelectorAll("[data-like-id]").forEach((btn) => {
      const id = btn.getAttribute("data-like-id");
      const liked = isLiked(id);
      btn.classList.toggle("liked", liked);
      btn.setAttribute("aria-label", liked ? "Unlike" : "Like");
      btn.setAttribute("title", liked ? "Laykni qaytarib olish" : "Yoqtirish");
    });
  }

  // 3. Toast Helper
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById("chef-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "chef-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2400);
  }

  // 4. Mobile Nav
  function initMobileNav() {
    const toggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    if (toggle && navLinks) {
      toggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
      });
    }
  }

  // 5. Shared Card & Modal Builders
  function heartSvg() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
  }

  function badgeClass(difficulty) {
    if (difficulty === "oson") return "badge-easy";
    if (difficulty === "orta") return "badge-medium";
    return "badge-hard";
  }

  function createRecipeCard(recipe, options = {}) {
    const { matchedIngredients = [], likedAt = null, onUnlikeCallback = null } = options;
    const liked = isLiked(recipe.id);

    const card = document.createElement("article");
    card.className = "recipe-card";

    const matchText =
      matchedIngredients.length > 0
        ? `✅ ${matchedIngredients.length}/${recipe.ingredients.length} sabzavot mos`
        : likedAt
        ? `❤️ Yoqtirilgan: ${likedAt}`
        : `👨‍🍳 Chef AI tavsiyasi`;

    const ingHtml = recipe.ingredients
      .map((ing) => {
        const isMatch = matchedIngredients.includes(ing);
        return `<span class="ing-tag ${isMatch ? "matched" : ""}">${ing}</span>`;
      })
      .join("");

    card.innerHTML = `
      <div class="card-media">
        <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
        <div class="card-badges">
          <span class="badge ${badgeClass(recipe.difficulty)}">${recipe.difficultyLabel}</span>
          <span class="badge badge-time">⏱ ${recipe.time}</span>
        </div>
        <button type="button" class="like-btn ${liked ? "liked" : ""}" data-like-id="${recipe.id}" aria-label="${liked ? "Unlike" : "Like"}">
          ${heartSvg()}
        </button>
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          <span class="cat-pill">${recipe.categoryLabel || "🍽️ Oshxona"}</span>
          ${recipe.calories ? `<span class="cal-pill">🔥 ${recipe.calories}</span>` : ""}
        </div>
        <span class="match-tag">${matchText}</span>
        <h3 class="card-title">${recipe.title}</h3>
        <p class="card-desc">${recipe.description}</p>
        <div class="ing-tags">${ingHtml}</div>
        <div class="card-footer">
          <button type="button" class="btn btn-primary view-recipe-btn">Retseptni ko'rish</button>
        </div>
      </div>
    `;

    const likeBtn = card.querySelector(".like-btn");
    likeBtn.addEventListener("click", () => {
      const nowLiked = toggleLike(recipe);
      if (!nowLiked && typeof onUnlikeCallback === "function") {
        onUnlikeCallback(recipe.id);
      }
    });

    const viewBtn = card.querySelector(".view-recipe-btn");
    viewBtn.addEventListener("click", () => openRecipeModal(recipe));

    return card;
  }

  // Modal
  let activeModalRecipe = null;
  function ensureModal() {
    let backdrop = document.getElementById("recipe-modal");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "recipe-modal";
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true">
        <div class="modal-hero">
          <img id="modal-img" src="" alt="" />
          <button type="button" class="modal-close" aria-label="Yopish">&times;</button>
        </div>
        <div class="modal-body">
          <div class="modal-meta">
            <div id="modal-badges" style="display:flex;gap:0.5rem;flex-wrap:wrap;"></div>
            <button type="button" id="modal-like-btn" class="like-btn" style="position:static;">
              ${heartSvg()}
            </button>
          </div>
          <h2 id="modal-title"></h2>
          <p id="modal-desc" style="color:var(--text-muted);"></p>
          <h3 class="modal-section-title">Kerakli masalliqlar</h3>
          <div id="modal-ingredients" class="ing-tags"></div>
          <h3 class="modal-section-title">Tayyorlash bosqichlari</h3>
          <ol id="modal-steps" class="steps-list"></ol>
        </div>
      </div>
    `;

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeRecipeModal();
    });
    backdrop.querySelector(".modal-close").addEventListener("click", closeRecipeModal);
    backdrop.querySelector("#modal-like-btn").addEventListener("click", () => {
      if (activeModalRecipe) {
        toggleLike(activeModalRecipe);
        if (typeof window.__onModalLikeChange === "function") {
          window.__onModalLikeChange();
        }
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeRecipeModal();
      }
    });

    document.body.appendChild(backdrop);
    return backdrop;
  }

  function openRecipeModal(recipe) {
    activeModalRecipe = recipe;
    const backdrop = ensureModal();

    backdrop.querySelector("#modal-img").src = recipe.image;
    backdrop.querySelector("#modal-img").alt = recipe.title;
    backdrop.querySelector("#modal-title").textContent = recipe.title;
    backdrop.querySelector("#modal-desc").textContent = recipe.description;

    backdrop.querySelector("#modal-badges").innerHTML = `
      <span class="badge ${badgeClass(recipe.difficulty)}">${recipe.difficultyLabel}</span>
      <span class="badge badge-time">⏱ ${recipe.time}</span>
      ${recipe.categoryLabel ? `<span class="cat-pill">${recipe.categoryLabel}</span>` : ""}
      ${recipe.calories ? `<span class="cal-pill">🔥 ${recipe.calories}${recipe.servings ? ` · ${recipe.servings}` : ""}</span>` : ""}
    `;

    const likeBtn = backdrop.querySelector("#modal-like-btn");
    likeBtn.setAttribute("data-like-id", recipe.id);

    const allIngs = [...recipe.ingredients, ...(recipe.extraIngredients || [])];
    backdrop.querySelector("#modal-ingredients").innerHTML = allIngs
      .map((item) => `<span class="ing-tag">${item}</span>`)
      .join("");

    backdrop.querySelector("#modal-steps").innerHTML = recipe.steps
      .map((step) => `<li>${step}</li>`)
      .join("");

    syncAllLikeButtons();
    backdrop.classList.add("open");
  }

  function closeRecipeModal() {
    const backdrop = document.getElementById("recipe-modal");
    if (backdrop) backdrop.classList.remove("open");
  }

  // 6. AI Recipe Matching & Synthesis (Easy -> Medium -> Hard)
  function normalizeText(text) {
    return text
      .toLowerCase()
      .replace(/[’‘`ʻ]/g, "'")
      .trim();
  }

  function parseUserVegetables(rawText) {
    const normalized = normalizeText(rawText);
    if (!normalized) return [];

    // Split by comma or semicolon first; if user typed only spaces, split by spaces
    const hasDelimiter = /[,;\n]/.test(normalized);
    const parts = hasDelimiter
      ? normalized.split(/[,;\n]+/)
      : normalized.split(/\s+/);

    return [...new Set(parts.map((s) => s.trim()).filter((s) => s.length >= 2))];
  }

  function buildDynamicAIRecipes(userVegs) {
    const listStr = userVegs.slice(0, 4).join(", ");
    const mainVeg = userVegs[0];
    const capMain = mainVeg.charAt(0).toUpperCase() + mainVeg.slice(1);

    return [
      {
        id: `ai-easy-${userVegs.join("-")}`,
        title: `${capMain}li Tezkor AI Salati`,
        difficulty: "oson",
        difficultyLabel: "Oson",
        difficultyRank: 1,
        time: "12 daqiqa",
        image: "images/salad.jpg",
        description: `Sizdagi ${listStr} asosida 12 daqiqada tayyorlanadigan eng oson va foydali taom.`,
        ingredients: [...userVegs],
        extraIngredients: ["Zaytun yog'i", "Limon suvi", "Tuz va murch"],
        steps: [
          `Barcha sabzavotlarni (${listStr}) yaxshilab yuving va yupqa to'g'rang.`,
          "Chuqur idishga solib, ustiga zaytun yog'i va limon suvi quying.",
          "Tuz va murch sepib aralashtiring hamda darhol dasturxonga torting."
        ]
      },
      {
        id: `ai-medium-${userVegs.join("-")}`,
        title: `${capMain} va Sabzavotli AI Qovurmasi`,
        difficulty: "orta",
        difficultyLabel: "O'rta",
        difficultyRank: 2,
        time: "30 daqiqa",
        image: "images/stirfry.jpg",
        description: `Chef AI tavsiyasi: ${listStr}dan bir tovada xushbo'y sousli qovurma.`,
        ingredients: [...userVegs],
        extraIngredients: ["2 osh qoshiq yog'", "Sarimsoq", "Zira va kashnich"],
        steps: [
          `Sabzavotlarni (${listStr}) bir xil o'lchamda to'g'rab tayyorlang.`,
          "Qizigan tovada qattiqroq sabzavotlarni avval 6 daqiqa qovuring.",
          "Qolgan sabzavotlar va ziravorlarni qo'shib, yana 10 daqiqa dimlab pishiring."
        ]
      },
      {
        id: `ai-hard-${userVegs.join("-")}`,
        title: `Pechda Pishgan ${capMain}li Chef Grateni`,
        difficulty: "qiyin",
        difficultyLabel: "Qiyin",
        difficultyRank: 3,
        time: "55 daqiqa",
        image: "images/ratatouille.jpg",
        description: `Siz kiritgan ${listStr}lardan restoran darajasidagi murakkab va nafis taom.`,
        ingredients: [...userVegs],
        extraIngredients: ["Qaymoq yoki pomidor sousi", "Pishloq", "Ko'katlar"],
        steps: [
          `Sabzavotlarni (${listStr}) yupqa parrak qilib kesib chiqing.`,
          "Pech qolipiga sous surtib, sabzavotlarni qatlamlab chiroyli tering.",
          "Ustiga pishloq va ko'katlar sepib, 185°C pechda 35-40 daqiqa qizarguncha pishiring."
        ]
      }
    ];
  }

  function initHomePage() {
    const grid = document.getElementById("recipes-grid");
    if (!grid) return;

    const input = document.getElementById("veg-input");
    const form = document.getElementById("ai-search-form");
    const submitBtn = form.querySelector('button[type="submit"]');
    const surpriseBtn = document.getElementById("surprise-btn");
    const clearBtn = document.getElementById("clear-search-btn");
    const chipsContainer = document.getElementById("veg-chips");
    const statusBanner = document.getElementById("ai-status");
    const statusText = document.getElementById("ai-status-text");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const catBtns = document.querySelectorAll(".cat-btn");

    let activeDifficulty = "all";
    let activeCategory = "all";
    let currentUserVegs = [];
    let thinkingTimer = null;
    let isThinking = false;

    // Render quick vegetable chips
    QUICK_VEGETABLES.forEach((veg) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "veg-chip";
      btn.textContent = `+ ${veg}`;
      btn.dataset.veg = veg;
      btn.addEventListener("click", () => {
        if (isThinking) return;
        const list = parseUserVegetables(input.value);
        if (list.includes(veg)) {
          const updated = list.filter((item) => item !== veg);
          input.value = updated.join(", ");
        } else {
          list.push(veg);
          input.value = list.join(", ");
        }
        syncChipSelection();
        runAISearch(false, false);
      });
      chipsContainer.appendChild(btn);
    });

    function syncChipSelection() {
      const list = parseUserVegetables(input.value);
      chipsContainer.querySelectorAll(".veg-chip").forEach((chip) => {
        const veg = chip.dataset.veg;
        const selected = list.includes(veg);
        chip.classList.toggle("selected", selected);
        chip.textContent = selected ? `✓ ${veg}` : `+ ${veg}`;
      });
    }

    function getScoredRecipes() {
      const vegs = currentUserVegs;
      let results = [];

      if (vegs.length === 0) {
        results = RECIPES_DB.map((recipe) => ({
          recipe,
          matched: [],
          score: 0,
          relevance: 0
        }));
      } else {
        results = RECIPES_DB.map((recipe) => {
          const matched = recipe.ingredients.filter((ing) =>
            vegs.some((uv) => ing.includes(uv) || uv.includes(ing))
          );

          if (matched.length === 0) {
            return { recipe, matched: [], score: 0, relevance: 0 };
          }

          const titleLower = normalizeText(recipe.title);
          const firstIng = normalizeText(recipe.ingredients[0] || "");
          const titleHit = vegs.some((uv) => titleLower.includes(uv));
          const primaryHit = vegs.some((uv) => firstIng.includes(uv) || uv.includes(firstIng));
          const ratio = matched.length / recipe.ingredients.length;

          // Strong relevance score so recipes centered on the user's vegetables win
          const relevance =
            matched.length * 10 +
            (titleHit ? 25 : 0) +
            (primaryHit ? 15 : 0) +
            Math.round(ratio * 20);

          return {
            recipe,
            matched,
            score: matched.length,
            relevance,
            isStrong: titleHit || primaryHit || ratio >= 0.45
          };
        }).filter((item) => item.score > 0);

        // If we have strong real matches (like Sabzicha / Sabzili Kotlet for "sabzi"),
        // hide weak 1-of-7 side-ingredient matches so results stay accurate
        const strongOnes = results.filter((item) => item.isStrong);
        if (strongOnes.length >= 2) {
          results = strongOnes;
        }

        // If fewer than 3 matches, add tailored AI recipes
        if (results.length < 3) {
          const custom = buildDynamicAIRecipes(vegs).map((recipe) => ({
            recipe,
            matched: [...vegs],
            score: vegs.length,
            relevance: 20
          }));
          results = [...results, ...custom];
        }
      }

      // Sort from Oson (1) -> O'rta (2) -> Qiyin (3), then highest relevance
      results.sort((a, b) => {
        if (a.recipe.difficultyRank !== b.recipe.difficultyRank) {
          return a.recipe.difficultyRank - b.recipe.difficultyRank;
        }
        return b.relevance - a.relevance;
      });

      if (activeDifficulty !== "all") {
        results = results.filter((item) => item.recipe.difficulty === activeDifficulty);
      }

      if (activeCategory !== "all") {
        results = results.filter((item) => !item.recipe.category || item.recipe.category === activeCategory);
      }

      return results;
    }

    function renderGrid() {
      const items = getScoredRecipes();
      grid.innerHTML = "";

      if (currentUserVegs.length > 0) {
        statusBanner.classList.remove("hidden");
        statusText.innerHTML = `<strong>Chef AI natijasi:</strong> "${currentUserVegs.join(", ")}" sabzavotlari asosida <strong>${items.length} ta</strong> real taom (osondan qiyin darajagacha) topildi.`;
      } else {
        statusBanner.classList.add("hidden");
      }

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-emoji">🥗</div>
            <h3>Bu darajada taom topilmadi</h3>
            <p>Boshqa qiyinlik darajasini tanlang yoki ko'proq sabzavot kiriting.</p>
          </div>
        `;
        return;
      }

      items.forEach(({ recipe, matched }) => {
        grid.appendChild(createRecipeCard(recipe, { matchedIngredients: matched }));
      });
    }

    function runAISearch(shouldScroll = false, withThinking = false) {
      clearTimeout(thinkingTimer);
      currentUserVegs = parseUserVegetables(input.value);
      syncChipSelection();

      if (withThinking && currentUserVegs.length > 0) {
        isThinking = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "🤔 O'ylayapman...";
        }

        statusBanner.classList.remove("hidden");
        statusText.innerHTML = `<strong>🤔 O'ylayapman...</strong> "${currentUserVegs.join(", ")}" sabzavotlaridan eng mos real taomlar qidirilmoqda...`;

        grid.innerHTML = `
          <div class="ai-thinking-card">
            <div class="ai-spinner"></div>
            <h3>O'ylayapman...</h3>
            <p style="color:var(--text-muted); margin-top:0.4rem;">
              Chef AI "${currentUserVegs.join(", ")}" uchun osondan qiyin darajagacha bo'lgan real taomlarni tanlamoqda...
            </p>
          </div>
        `;

        if (shouldScroll) {
          const section = document.querySelector(".recipes-section") || statusBanner;
          if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }

        thinkingTimer = setTimeout(() => {
          isThinking = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "✨ Taom topish";
          }
          renderGrid();
          showToast(`${currentUserVegs.join(", ")} bo'yicha real taomlar topildi! 🍽️`);
        }, 3000);
        return;
      }

      renderGrid();
      if (shouldScroll && currentUserVegs.length > 0) {
        showToast(`${currentUserVegs.length} ta sabzavot bo'yicha taomlar topildi! 🍽️`);
        const target = statusBanner.classList.contains("hidden")
          ? document.querySelector(".recipes-section")
          : statusBanner;
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (isThinking) return;
      const vegs = parseUserVegetables(input.value);
      if (vegs.length === 0) {
        showToast("Iltimos, kamida bitta sabzavot yozing yoki tanlang!");
        input.focus();
        return;
      }
      runAISearch(true, true);
    });

    input.addEventListener("input", () => {
      syncChipSelection();
    });

    clearBtn.addEventListener("click", () => {
      clearTimeout(thinkingTimer);
      isThinking = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "✨ Taom topish";
      }
      input.value = "";
      currentUserVegs = [];
      activeDifficulty = "all";
      activeCategory = "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
      catBtns.forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
      syncChipSelection();
      renderGrid();
    });

    if (surpriseBtn) {
      surpriseBtn.addEventListener("click", () => {
        const pool =
          activeCategory === "all"
            ? RECIPES_DB
            : RECIPES_DB.filter((r) => r.category === activeCategory);
        const list = pool.length > 0 ? pool : RECIPES_DB;
        const picked = list[Math.floor(Math.random() * list.length)];
        showToast(`🎲 Tasodifiy tavsiya: ${picked.title}`);
        openRecipeModal(picked);
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDifficulty = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderGrid();
      });
    });

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        catBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderGrid();
      });
    });

    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q");
    if (initialQuery && initialQuery.trim().length > 0) {
      input.value = initialQuery.trim();
      runAISearch(true, true);
    } else {
      renderGrid();
    }
  }

  function initIntroPage() {
    const quickForm = document.getElementById("intro-quick-form");
    const quickInput = document.getElementById("intro-veg-input");
    if (!quickForm || !quickInput) return;

    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = quickInput.value.trim();
      const targetUrl = val
        ? `recipes.html?q=${encodeURIComponent(val)}`
        : "recipes.html";
      document.body.classList.add("page-leaving");
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 240);
    });
  }

  // 7. Likes History Page
  function initLikesPage() {
    const grid = document.getElementById("likes-grid");
    if (!grid) return;

    const clearBtn = document.getElementById("clear-likes-btn");
    const filterBtns = document.querySelectorAll(".filter-btn");
    let activeDifficulty = "all";

    function renderLikes() {
      let likes = getLikes();
      if (activeDifficulty !== "all") {
        likes = likes.filter((item) => item.recipe.difficulty === activeDifficulty);
      }

      grid.innerHTML = "";
      if (likes.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-emoji">🤍</div>
            <h3>Hozircha yoqtirgan taomlar yo'q</h3>
            <p>Asosiy sahifadan o'zingizga yoqqan taomlarga ❤️ layk bosing, ular shu yerda saqlanadi.</p>
            <a href="recipes.html" class="btn btn-primary">Taomlarni ko'rish</a>
          </div>
        `;
        return;
      }

      likes.forEach(({ recipe, likedAt }) => {
        grid.appendChild(
          createRecipeCard(recipe, {
            likedAt,
            onUnlikeCallback: () => renderLikes()
          })
        );
      });
    }

    window.__onModalLikeChange = renderLikes;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeDifficulty = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderLikes();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (getLikes().length === 0) return;
        saveLikes([]);
        renderLikes();
        showToast("Yoqtirganlar tarixi tozalandi");
      });
    }

    renderLikes();
  }

  // 8. Contact Page
  function initContactPage() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const feedback = document.getElementById("contact-success");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (feedback) {
        feedback.style.display = "block";
      }
      showToast("Xabaringiz muvaffaqiyatli yuborildi! ✉️");
      form.reset();
    });
  }

  // 9. Smooth Page Transitions & Scroll Reveal Animations
  function initPageTransitions() {
    requestAnimationFrame(() => {
      document.body.classList.add("page-ready");
    });

    window.addEventListener("pageshow", () => {
      document.body.classList.remove("page-leaving");
      document.body.classList.add("page-ready");
    });

    document.querySelectorAll('a[href$=".html"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const href = link.getAttribute("href");
        if (!href) return;
        e.preventDefault();
        document.body.classList.add("page-leaving");
        setTimeout(() => {
          window.location.href = href;
        }, 240);
      });
    });
  }

  let revealObserver = null;
  function observeReveals(root = document) {
    const targets = root.querySelectorAll(".info-card, .stats-bar, .form-card, .intro-hero-text, .intro-hero-visual, .intro-center-head, .intro-split-visual, .intro-split-text, .intro-bottom-inner");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
      );
    }

    targets.forEach((el) => {
      if (!el.classList.contains("visible")) {
        el.classList.add("reveal");
        revealObserver.observe(el);
      }
    });
  }

  function initParallax() {
    const items = document.querySelectorAll("[data-parallax-speed]");
    if (items.length === 0) return;

    let ticking = false;
    function updateParallax() {
      const scrollY = window.scrollY;
      items.forEach((el) => {
        const speed = parseFloat(el.getAttribute("data-parallax-speed")) || 0;
        const y = scrollY * speed;
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  // Bootstrap
  document.addEventListener("DOMContentLoaded", () => {
    initPageTransitions();
    initTheme();
    updateLikeBadges();
    initMobileNav();
    initHomePage();
    initIntroPage();
    initLikesPage();
    initContactPage();
    observeReveals();
    initParallax();
  });
})();
