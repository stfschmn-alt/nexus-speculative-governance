const ICONS = {
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M8 3v4M16 3v4M3 10h18"></path></svg>',
  palette: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.4a2.1 2.1 0 0 0 0-4.2H12a2 2 0 0 1 0-4h.5a4.5 4.5 0 0 0 0-9Z"></path><circle cx="7.5" cy="11" r="1"></circle><circle cx="10" cy="7.5" r="1"></circle><circle cx="14.5" cy="7.5" r="1"></circle></svg>',
  chat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18l-3 3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6Z"></path><path d="M8 10h8M8 14h5"></path></svg>',
  export: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11"></path><path d="m8 7 4-4 4 4"></path><path d="M5 14v4a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-4"></path></svg>',
  stack: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 8 4-8 4-8-4 8-4Z"></path><path d="m4 12 8 4 8-4"></path><path d="m4 16 8 4 8-4"></path></svg>',
  spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z"></path><path d="M19 4v3M20.5 5.5h-3M5 16v3M6.5 17.5h-3"></path></svg>',
  pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4.5-1 9-9-3.5-3.5-9 9L4 20Z"></path><path d="m12.5 5.5 3.5 3.5"></path></svg>',
  "check-circle": '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="m8.5 12 2.3 2.3 4.7-4.8"></path></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>',
  media: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="m8 14 2.5-2.5 2.5 2.5 3.5-4 3.5 4"></path><circle cx="8.5" cy="9" r="1"></circle></svg>',
  pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"></path><path d="M14 3v6h6"></path><path d="M8.5 15h2.5M8.5 18h5"></path></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 13.5 13.5 10.5"></path><path d="M7 17a4 4 0 0 1 0-5.7l2.3-2.3a4 4 0 0 1 5.7 0"></path><path d="M17 7a4 4 0 0 1 0 5.7l-2.3 2.3a4 4 0 0 1-5.7 0"></path></svg>',
  file: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"></path><path d="M14 3v6h6"></path></svg>',
  other: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a5 5 0 0 1 5 5c0 1.9-1 3.1-2.4 4.2-1.1.8-1.6 1.5-1.6 2.8"></path><circle cx="12" cy="18.5" r="1"></circle></svg>',
};

const STORAGE_KEYS = {
  dashboard: "briefflow-dashboard",
  canvas: "briefflow-canvas",
  peers: "briefflow-peers",
  session: "briefflow-session",
};

const DEMO_AUTH = {
  email: "email@test",
  password: "passwordstest",
};

const DEFAULT_DASHBOARD_STATE = {
  workType: "project",
  items: [
    { title: "Project Alpha", dueDate: "2026-10-15", progress: 60, type: "project" },
    { title: "Project Beta", dueDate: "2026-10-29", progress: 25, type: "project" },
  ],
};

const DEFAULT_CANVAS_STATE = {
  itemType: "media",
  groups: [
    { id: "group-research", name: "Research", color: "#4facfe" },
    { id: "group-visuals", name: "Visuals", color: "#f97316" },
    { id: "group-concepts", name: "Concepts", color: "#8b5cf6" },
  ],
  items: [
    { id: "item-music", title: "Music", source: "Playlist texture", type: "media", groupId: "group-research", x: 40, y: 40 },
    { id: "item-photo", title: "Photo", source: "Poster reference", type: "media", groupId: "group-visuals", x: 170, y: 140 },
    { id: "item-idea", title: "Idea", source: "Concept note", type: "other", groupId: "group-concepts", x: 250, y: 70 },
  ],
};

const DEFAULT_PEER_STATE = {
  selectedPeerId: "peer-maya",
  peers: [
    {
      id: "peer-maya",
      name: "Maya",
      messages: [
        { sender: "peer", text: "The concept feels strong. Tighten the typography before your next crit." },
        { sender: "self", text: "Can you look at the hierarchy on the hero poster version too?" },
      ],
    },
    {
      id: "peer-theo",
      name: "Theo",
      messages: [{ sender: "peer", text: "Your research board is rich. Group references by emotion before presenting." }],
    },
  ],
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : deepClone(fallback);
  } catch {
    return deepClone(fallback);
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage failures in prototype mode.
  }
}

function getIconSvg(name) {
  return ICONS[name] || ICONS.other;
}

function hydrateIcons() {
  document.querySelectorAll(".icon-line[data-icon]").forEach((icon) => {
    icon.innerHTML = getIconSvg(icon.dataset.icon);
  });
}

function createId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function getOctoberDay(dateString) {
  if (!dateString) {
    return null;
  }

  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime()) || parsed.getMonth() !== 9) {
    return null;
  }

  return parsed.getDate();
}

function formatDueLabel(dateString) {
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return "No due date";
  }

  return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function initAuthPage() {
  const authForm = document.getElementById("auth-form");
  if (!authForm) {
    return;
  }

  const authStatus = document.getElementById("auth-status");
  const passwordInput = document.getElementById("auth-password");
  const confirmInput = document.getElementById("auth-confirm");
  const submitButton = authForm.querySelector('[data-action="enter-app"]');
  const redirectTarget = authForm.dataset.authRedirect || "calendar-brief-tracking.html";
  const state = { mode: "signin" };

  function setAuthStatus(message, isError = false) {
    authStatus.textContent = message;
    authStatus.classList.toggle("error", isError);
  }

  function setAuthMode(mode) {
    state.mode = mode;
    document.querySelectorAll("[data-auth-mode]").forEach((button) => {
      const isActive = button.dataset.authMode === mode;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    document.querySelectorAll(".signup-only").forEach((field) => {
      field.classList.toggle("hidden", mode !== "signup");
    });

    passwordInput.autocomplete = mode === "signup" ? "new-password" : "current-password";
    confirmInput.required = mode === "signup";
    submitButton.textContent = mode === "signup" ? "Create Account" : "Sign In";
    setAuthStatus(
      mode === "signup"
        ? "Create a student workspace to track briefs, research, and reflections."
        : "Demo sign-in is prefilled with email@test and passwordstest."
    );
  }

  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.addEventListener("click", () => setAuthMode(button.dataset.authMode));
  });

  authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(authForm);
    const email = formData.get("email").trim();
    const password = formData.get("password").trim();
    const name = formData.get("name").trim();
    const confirmPassword = formData.get("confirmPassword").trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (state.mode === "signup") {
      if (!name) {
        setAuthStatus("Add your name to create an account.", true);
        return;
      }
      if (password.length < 6) {
        setAuthStatus("Password must be at least 6 characters.", true);
        return;
      }
      if (password !== confirmPassword) {
        setAuthStatus("Passwords do not match.", true);
        return;
      }
    } else if (!(email === DEMO_AUTH.email && password === DEMO_AUTH.password) && !emailPattern.test(email)) {
      setAuthStatus("Enter a valid email address.", true);
      return;
    }

    if (password.length < 6) {
      setAuthStatus("Password must be at least 6 characters.", true);
      return;
    }

    saveState(STORAGE_KEYS.session, {
      email,
      mode: state.mode,
      remember: document.getElementById("remember-session").checked,
      signedInAt: new Date().toISOString(),
    });

    window.location.href = redirectTarget;
  });

  setAuthMode("signin");
}

function initDashboardPage() {
  const calendarGrid = document.getElementById("calendar-grid");
  const briefForm = document.getElementById("brief-form");
  if (!calendarGrid || !briefForm) {
    return;
  }

  const briefList = document.getElementById("brief-list");
  const briefCount = document.getElementById("brief-count");
  const briefStatus = document.getElementById("brief-status");
  const state = loadState(STORAGE_KEYS.dashboard, DEFAULT_DASHBOARD_STATE);

  function saveDashboard() {
    saveState(STORAGE_KEYS.dashboard, state);
  }

  function setBriefStatus(message, isError = false) {
    briefStatus.textContent = message;
    briefStatus.classList.toggle("error", isError);
  }

  function renderCalendar() {
    calendarGrid.innerHTML = "";
    const highlightedDays = new Set(state.items.map((item) => getOctoberDay(item.dueDate)).filter(Number.isInteger));

    for (let i = 0; i < 2; i += 1) {
      const spacer = document.createElement("div");
      spacer.className = "calendar-day";
      spacer.style.visibility = "hidden";
      calendarGrid.appendChild(spacer);
    }

    for (let day = 1; day <= 31; day += 1) {
      const cell = document.createElement("div");
      cell.className = `calendar-day${highlightedDays.has(day) ? " project-day" : ""}`;
      cell.textContent = String(day);
      calendarGrid.appendChild(cell);
    }
  }

  function renderBriefs() {
    briefList.innerHTML = "";
    const sorted = [...state.items].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    briefCount.textContent = `${sorted.length} ${sorted.length === 1 ? "item" : "items"}`;

    sorted.forEach((item) => {
      const article = document.createElement("article");
      article.className = "brief-row";

      const meta = document.createElement("div");
      meta.className = "brief-copy";

      const title = document.createElement("h4");
      title.textContent = item.title;

      const detail = document.createElement("p");
      detail.innerHTML = `<strong>${item.type === "brief" ? "Brief" : "Project"}</strong> / Due ${formatDueLabel(item.dueDate)}`;

      meta.appendChild(title);
      meta.appendChild(detail);

      const progressMeta = document.createElement("div");
      progressMeta.className = "progress-meta";

      const progressText = document.createElement("span");
      progressText.textContent = `${item.progress}%`;

      const track = document.createElement("div");
      track.className = "progress-track";

      const bar = document.createElement("span");
      bar.style.width = `${item.progress}%`;

      track.appendChild(bar);
      progressMeta.appendChild(progressText);
      progressMeta.appendChild(track);

      article.appendChild(meta);
      article.appendChild(progressMeta);
      briefList.appendChild(article);
    });
  }

  document.querySelectorAll("[data-work-type]").forEach((button) => {
    button.classList.toggle("active", button.dataset.workType === state.workType);
    button.setAttribute("aria-selected", String(button.dataset.workType === state.workType));
    button.addEventListener("click", () => {
      state.workType = button.dataset.workType;
      document.querySelectorAll("[data-work-type]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
    });
  });

  briefForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(briefForm);
    const title = formData.get("title").trim();
    const dueDate = formData.get("dueDate");
    const progressRaw = formData.get("progress").trim();
    const progress = progressRaw === "" ? 0 : Number(progressRaw);

    if (!title) {
      setBriefStatus("Add a title for the brief or project.", true);
      return;
    }
    if (!dueDate) {
      setBriefStatus("Choose a due date.", true);
      return;
    }
    if (Number.isNaN(progress) || progress < 0 || progress > 100) {
      setBriefStatus("Progress must be between 0 and 100.", true);
      return;
    }

    state.items.push({ title, dueDate, progress, type: state.workType });
    saveDashboard();
    renderCalendar();
    renderBriefs();
    setBriefStatus(`${state.workType === "brief" ? "Brief" : "Project"} added to your dashboard.`);
    briefForm.reset();
  });

  renderCalendar();
  renderBriefs();
}

function initCanvasPage() {
  const canvasSurface = document.getElementById("canvas-surface");
  const canvasStage = document.getElementById("canvas-stage");
  if (!canvasSurface || !canvasStage) {
    return;
  }

  const groupForm = document.getElementById("group-form");
  const canvasItemForm = document.getElementById("canvas-item-form");
  const groupList = document.getElementById("canvas-group-list");
  const canvasStatus = document.getElementById("canvas-status");
  const canvasItemCount = document.getElementById("canvas-item-count");
  const canvasItemGroup = document.getElementById("canvas-item-group");
  const canvasItemFile = document.getElementById("canvas-item-file");
  const resetZoomButton = document.querySelector('[data-action="reset-zoom"]');
  const state = loadState(STORAGE_KEYS.canvas, DEFAULT_CANVAS_STATE);
  const viewState = { scale: 1 };

  function saveCanvas() {
    saveState(STORAGE_KEYS.canvas, state);
  }

  function setCanvasStatus(message, isError = false) {
    canvasStatus.textContent = message;
    canvasStatus.classList.toggle("error", isError);
  }

  function setCanvasType(type) {
    state.itemType = type;
    document.querySelectorAll("[data-canvas-type]").forEach((button) => {
      const active = button.dataset.canvasType === type;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
  }

  function getCanvasGroup(groupId) {
    return state.groups.find((group) => group.id === groupId) || state.groups[0];
  }

  function getCanvasTypeMeta(type) {
    const types = {
      media: { icon: "media", label: "Media" },
      pdf: { icon: "pdf", label: "PDF" },
      link: { icon: "link", label: "Link" },
      file: { icon: "file", label: "File" },
      other: { icon: "other", label: "Other" },
    };

    return types[type] || types.other;
  }

  function renderCanvasGroups() {
    groupList.innerHTML = "";
    canvasItemGroup.innerHTML = "";

    state.groups.forEach((group) => {
      const chip = document.createElement("div");
      chip.className = "group-chip";
      chip.innerHTML = `<span class="group-dot" style="background:${group.color}"></span><span>${group.name}</span>`;
      groupList.appendChild(chip);

      const option = document.createElement("option");
      option.value = group.id;
      option.textContent = group.name;
      canvasItemGroup.appendChild(option);
    });
  }

  function getNextCanvasPosition() {
    const index = state.items.length;
    return {
      x: 28 + (index % 3) * 102,
      y: 28 + Math.floor(index / 3) * 106,
    };
  }

  function updateCanvasScale(nextScale) {
    viewState.scale = Math.min(2.2, Math.max(0.75, nextScale));
    canvasSurface.style.transform = `scale(${viewState.scale})`;
  }

  function attachCanvasDrag(itemEl) {
    let dragState = null;

    itemEl.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      itemEl.setPointerCapture(event.pointerId);
      const bounds = canvasStage.getBoundingClientRect();
      const rect = itemEl.getBoundingClientRect();
      dragState = {
        pointerId: event.pointerId,
        offsetX: (event.clientX - rect.left) / viewState.scale,
        offsetY: (event.clientY - rect.top) / viewState.scale,
        stageLeft: bounds.left,
        stageTop: bounds.top,
      };
    });

    itemEl.addEventListener("pointermove", (event) => {
      if (!dragState || dragState.pointerId !== event.pointerId) {
        return;
      }

      const rawLeft = (event.clientX - dragState.stageLeft) / viewState.scale - dragState.offsetX;
      const rawTop = (event.clientY - dragState.stageTop) / viewState.scale - dragState.offsetY;
      const maxLeft = canvasStage.clientWidth / viewState.scale - itemEl.offsetWidth;
      const maxTop = canvasStage.clientHeight / viewState.scale - itemEl.offsetHeight;
      const left = Math.max(0, Math.min(rawLeft, maxLeft));
      const top = Math.max(0, Math.min(rawTop, maxTop));

      itemEl.style.left = `${left}px`;
      itemEl.style.top = `${top}px`;

      const item = state.items.find((entry) => entry.id === itemEl.dataset.itemId);
      if (item) {
        item.x = left;
        item.y = top;
      }
    });

    const stopDrag = (event) => {
      if (!dragState || dragState.pointerId !== event.pointerId) {
        return;
      }
      dragState = null;
      saveCanvas();
    };

    itemEl.addEventListener("pointerup", stopDrag);
    itemEl.addEventListener("pointercancel", stopDrag);
  }

  function renderCanvasItems() {
    canvasSurface.innerHTML = "";
    canvasItemCount.textContent = `${state.items.length} ${state.items.length === 1 ? "item" : "items"}`;

    state.items.forEach((item) => {
      const group = getCanvasGroup(item.groupId);
      const meta = getCanvasTypeMeta(item.type);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "canvas-item";
      button.dataset.itemId = item.id;
      button.style.left = `${item.x}px`;
      button.style.top = `${item.y}px`;
      button.style.setProperty("--group-color", group.color);
      button.title = item.source ? `${item.title} - ${item.source}` : item.title;
      button.innerHTML = `
        <span class="canvas-icon">${getIconSvg(meta.icon)}</span>
        <span class="canvas-label">${item.title}</span>
        <span class="canvas-group-tag">${group.name}</span>
      `;
      canvasSurface.appendChild(button);
      attachCanvasDrag(button);
    });
  }

  document.querySelectorAll("[data-canvas-type]").forEach((button) => {
    button.addEventListener("click", () => setCanvasType(button.dataset.canvasType));
  });

  groupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(groupForm);
    const groupName = formData.get("groupName").trim();
    const groupColor = formData.get("groupColor");

    if (!groupName) {
      setCanvasStatus("Add a group name before creating it.", true);
      return;
    }
    if (state.groups.some((group) => group.name.toLowerCase() === groupName.toLowerCase())) {
      setCanvasStatus("That group already exists.", true);
      return;
    }

    const group = { id: createId("group"), name: groupName, color: groupColor };
    state.groups.push(group);
    saveCanvas();
    renderCanvasGroups();
    canvasItemGroup.value = group.id;
    setCanvasStatus(`Group "${group.name}" added to your canvas.`);
    groupForm.reset();
    document.getElementById("group-color").value = "#4facfe";
  });

  canvasItemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(canvasItemForm);
    const title = formData.get("itemTitle").trim();
    const sourceText = formData.get("itemSource").trim();
    const file = canvasItemFile.files[0];
    const groupId = formData.get("itemGroup");

    if (!title) {
      setCanvasStatus("Add a title for the resource.", true);
      return;
    }
    if (!groupId) {
      setCanvasStatus("Choose a group for this resource.", true);
      return;
    }
    if (!sourceText && !file) {
      setCanvasStatus("Add a link, note, filename, or attach a file.", true);
      return;
    }

    const position = getNextCanvasPosition();
    state.items.push({
      id: createId("item"),
      title,
      source: file ? file.name : sourceText,
      type: state.itemType,
      groupId,
      x: position.x,
      y: position.y,
    });

    saveCanvas();
    renderCanvasItems();
    setCanvasStatus(`${getCanvasTypeMeta(state.itemType).label} added to ${getCanvasGroup(groupId).name}.`);
    canvasItemForm.reset();
    canvasItemGroup.value = groupId;
    setCanvasType("media");
  });

  const pointers = new Map();
  let pinchStartDistance = null;
  let scaleStart = viewState.scale;

  canvasStage.addEventListener("pointerdown", (event) => {
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  });

  canvasStage.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId)) {
      return;
    }

    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size !== 2) {
      return;
    }

    const [first, second] = [...pointers.values()];
    const distance = Math.hypot(second.x - first.x, second.y - first.y);
    if (!pinchStartDistance) {
      pinchStartDistance = distance;
      scaleStart = viewState.scale;
      return;
    }

    updateCanvasScale(scaleStart * (distance / pinchStartDistance));
  });

  const clearPointer = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) {
      pinchStartDistance = null;
    }
  };

  canvasStage.addEventListener("pointerup", clearPointer);
  canvasStage.addEventListener("pointercancel", clearPointer);
  canvasStage.addEventListener(
    "wheel",
    (event) => {
      if (!event.ctrlKey && Math.abs(event.deltaY) < 1) {
        return;
      }
      event.preventDefault();
      updateCanvasScale(viewState.scale - event.deltaY * 0.001);
    },
    { passive: false }
  );

  resetZoomButton?.addEventListener("click", () => updateCanvasScale(1));

  renderCanvasGroups();
  renderCanvasItems();
  setCanvasType(state.itemType);
  updateCanvasScale(1);
}

function initReflectionPage() {
  const peerList = document.getElementById("peer-list");
  const peerThread = document.getElementById("peer-thread");
  if (!peerList || !peerThread) {
    return;
  }

  const peerCount = document.getElementById("peer-count");
  const peerStatus = document.getElementById("peer-status");
  const peerAddForm = document.getElementById("peer-add-form");
  const peerMessageForm = document.getElementById("peer-message-form");
  const peerMessageInput = document.getElementById("peer-message");
  const aiForm = document.getElementById("ai-form");
  const aiStatus = document.getElementById("ai-status");
  const state = loadState(STORAGE_KEYS.peers, DEFAULT_PEER_STATE);

  function savePeers() {
    saveState(STORAGE_KEYS.peers, state);
  }

  function setPeerStatus(message, isError = false) {
    peerStatus.textContent = message;
    peerStatus.classList.toggle("error", isError);
  }

  function setAiStatus(message, isError = false) {
    aiStatus.textContent = message;
    aiStatus.classList.toggle("error", isError);
  }

  function getSelectedPeer() {
    return state.peers.find((peer) => peer.id === state.selectedPeerId) || state.peers[0];
  }

  function renderPeerList() {
    peerList.innerHTML = "";
    peerCount.textContent = `${state.peers.length} ${state.peers.length === 1 ? "peer" : "peers"}`;

    state.peers.forEach((peer) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `peer-chip${peer.id === state.selectedPeerId ? " active" : ""}`;
      button.textContent = peer.name;
      button.addEventListener("click", () => {
        state.selectedPeerId = peer.id;
        renderPeerList();
        renderPeerThread();
      });
      peerList.appendChild(button);
    });
  }

  function renderPeerThread() {
    peerThread.innerHTML = "";
    const selectedPeer = getSelectedPeer();
    if (!selectedPeer) {
      setPeerStatus("Add a peer to start collecting feedback.", true);
      return;
    }

    selectedPeer.messages.forEach((message) => {
      const bubble = document.createElement("article");
      bubble.className = `peer-message ${message.sender}`;
      bubble.innerHTML = `<span class="peer-meta">${message.sender === "self" ? "You" : selectedPeer.name}</span><p>${message.text}</p>`;
      peerThread.appendChild(bubble);
    });
  }

  peerAddForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(peerAddForm);
    const peerName = formData.get("peerName").trim();

    if (!peerName) {
      setPeerStatus("Add a peer name first.", true);
      return;
    }
    if (state.peers.some((peer) => peer.name.toLowerCase() === peerName.toLowerCase())) {
      setPeerStatus("That peer is already in your feedback circle.", true);
      return;
    }

    const peer = {
      id: createId("peer"),
      name: peerName,
      messages: [{ sender: "peer", text: "Ready to review. Send me what you want feedback on first." }],
    };

    state.peers.push(peer);
    state.selectedPeerId = peer.id;
    savePeers();
    renderPeerList();
    renderPeerThread();
    setPeerStatus(`${peer.name} joined your feedback circle.`);
    peerAddForm.reset();
  });

  peerMessageForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const selectedPeer = getSelectedPeer();
    const message = peerMessageInput.value.trim();

    if (!selectedPeer) {
      setPeerStatus("Add a peer before sending feedback messages.", true);
      return;
    }
    if (!message) {
      setPeerStatus("Write a message before sending it.", true);
      return;
    }

    selectedPeer.messages.push({ sender: "self", text: message });
    selectedPeer.messages.push({
      sender: "peer",
      text: `Quick take: focus your next revision on one clearer decision in "${message.slice(0, 32)}${message.length > 32 ? "..." : ""}".`,
    });
    savePeers();
    renderPeerThread();
    setPeerStatus(`Message sent to ${selectedPeer.name}.`);
    peerMessageForm.reset();
  });

  aiForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const prompt = document.getElementById("ai-input").value.trim();
    if (!prompt) {
      setAiStatus("Write a thought before sending it.", true);
      return;
    }
    setAiStatus(`AI prompt captured: "${prompt.slice(0, 40)}${prompt.length > 40 ? "..." : ""}"`);
    aiForm.reset();
  });

  renderPeerList();
  renderPeerThread();
}

function initProcessPage() {
  const processStatus = document.getElementById("process-status");
  if (!processStatus) {
    return;
  }

  document.getElementById("generate-output")?.addEventListener("click", () => {
    processStatus.textContent = "Process PDF bundle queued for export.";
  });

  document.querySelectorAll(".timer-card").forEach((card) => {
    card.addEventListener("click", () => {
      processStatus.textContent = `Timer focus opened for ${card.dataset.phase}.`;
    });
  });

  let draggedCard = null;
  document.querySelectorAll(".kanban-card").forEach((card) => {
    card.addEventListener("dragstart", () => {
      draggedCard = card;
    });
    card.addEventListener("dragend", () => {
      draggedCard = null;
      document.querySelectorAll(".kanban-column").forEach((column) => column.classList.remove("drag-over"));
    });
  });

  document.querySelectorAll(".kanban-column").forEach((column) => {
    column.addEventListener("dragover", (event) => {
      event.preventDefault();
      column.classList.add("drag-over");
    });
    column.addEventListener("dragleave", () => {
      column.classList.remove("drag-over");
    });
    column.addEventListener("drop", (event) => {
      event.preventDefault();
      column.classList.remove("drag-over");
      if (draggedCard) {
        column.appendChild(draggedCard);
        processStatus.textContent = "Workflow snapshot updated for your output pack.";
      }
    });
  });
}

hydrateIcons();
initAuthPage();
initDashboardPage();
initCanvasPage();
initReflectionPage();
initProcessPage();
