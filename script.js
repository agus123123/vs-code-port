// VS Code Portfolio - Interactive Functionality

// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        
        // Remove from DOM after animation completes
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 2000);
});

// File data mapping
const fileData = {
  about: {
    name: "about.md",
    icon: "📄",
    type: "Markdown",
  },
  projects: {
    name: "projects.js",
    icon: "📜",
    type: "JavaScript",
  },
  skills: {
    name: "skills.html",
    icon: "🌐",
    type: "HTML",
  },
  experience: {
    name: "experience.css",
    icon: "🎨",
    type: "CSS",
  },
  contact: {
    name: "contact.json",
    icon: "📋",
    type: "JSON",
  },
};

// Track open tabs
let openTabs = ["about"];

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  initializeFileExplorer();
  initializeTabBar();
});

// File Explorer Click Handlers
function initializeFileExplorer() {
  const fileItems = document.querySelectorAll(".file-item");

  fileItems.forEach((item) => {
    item.addEventListener("click", () => {
      const fileId = item.getAttribute("data-file");
      openFile(fileId);
    });
  });
}

// Open File Function
function openFile(fileId) {
  // Update sidebar active state
  updateSidebarActive(fileId);

  // Add tab if not already open
  if (!openTabs.includes(fileId)) {
    openTabs.push(fileId);
    addTab(fileId);
  }

  // Switch to the file
  switchToFile(fileId);
}

// Update Sidebar Active State
function updateSidebarActive(fileId) {
  const fileItems = document.querySelectorAll(".file-item");
  fileItems.forEach((item) => {
    item.classList.remove("active");
    if (item.getAttribute("data-file") === fileId) {
      item.classList.add("active");
    }
  });
}

// Add Tab to Tab Bar
function addTab(fileId) {
  const tabBar = document.querySelector(".tab-bar");
  const fileInfo = fileData[fileId];

  const tab = document.createElement("div");
  tab.className = "tab";
  tab.setAttribute("data-file", fileId);

  tab.innerHTML = `
        <span class="tab-icon">${fileInfo.icon}</span>
        <span class="tab-name">${fileInfo.name}</span>
        <span class="tab-close">×</span>
    `;

  // Tab click handler
  tab.addEventListener("click", (e) => {
    if (!e.target.classList.contains("tab-close")) {
      switchToFile(fileId);
    }
  });

  // Close button handler
  const closeBtn = tab.querySelector(".tab-close");
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeTab(fileId);
  });

  tabBar.appendChild(tab);
}

// Switch to File
function switchToFile(fileId) {
  // Update tabs
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.classList.remove("active");
    if (tab.getAttribute("data-file") === fileId) {
      tab.classList.add("active");
    }
  });

  // Update content
  const contents = document.querySelectorAll(".file-content");
  contents.forEach((content) => {
    content.classList.remove("active");
  });

  const activeContent = document.getElementById(`${fileId}-content`);
  if (activeContent) {
    activeContent.classList.add("active");
  }

  // Update status bar
  updateStatusBar(fileId);

  // Update sidebar
  updateSidebarActive(fileId);
}

// Close Tab
function closeTab(fileId) {
  // Remove from open tabs
  const index = openTabs.indexOf(fileId);
  if (index > -1) {
    openTabs.splice(index, 1);
  }

  // Remove tab element
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    if (tab.getAttribute("data-file") === fileId) {
      tab.remove();
    }
  });

  // If this was the active tab, switch to another
  const activeContent = document.getElementById(`${fileId}-content`);
  if (activeContent && activeContent.classList.contains("active")) {
    if (openTabs.length > 0) {
      // Switch to the last tab
      switchToFile(openTabs[openTabs.length - 1]);
    } else {
      // No tabs open, hide all content
      const contents = document.querySelectorAll(".file-content");
      contents.forEach((content) => {
        content.classList.remove("active");
      });
    }
  }
}

// Initialize Tab Bar
function initializeTabBar() {
  const tabs = document.querySelectorAll(".tab");

  tabs.forEach((tab) => {
    const fileId = tab.getAttribute("data-file");

    // Tab click handler
    tab.addEventListener("click", (e) => {
      if (!e.target.classList.contains("tab-close")) {
        switchToFile(fileId);
      }
    });

    // Close button handler
    const closeBtn = tab.querySelector(".tab-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeTab(fileId);
      });
    }
  });
}

// Update Status Bar
function updateStatusBar(fileId) {
  const fileTypeElement = document.getElementById("file-type");
  const fileInfo = fileData[fileId];

  if (fileTypeElement && fileInfo) {
    fileTypeElement.textContent = fileInfo.type;
  }
}

// Window Controls (Optional - for demonstration)
document.addEventListener("DOMContentLoaded", () => {
  const minimize = document.querySelector(".control.minimize");
  const maximize = document.querySelector(".control.maximize");
  const close = document.querySelector(".control.close");

  if (minimize) {
    minimize.addEventListener("click", () => {
      console.log("Minimize clicked");
    });
  }

  if (maximize) {
    maximize.addEventListener("click", () => {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        document.documentElement.requestFullscreen();
      }
    });
  }

  if (close) {
    close.addEventListener("click", () => {
      if (confirm("Close this window?")) {
        window.close();
      }
    });
  }
});

// Keyboard Shortcuts
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + W to close current tab
  if ((e.ctrlKey || e.metaKey) && e.key === "w") {
    e.preventDefault();
    const activeTab = document.querySelector(".tab.active");
    if (activeTab) {
      const fileId = activeTab.getAttribute("data-file");
      closeTab(fileId);
    }
  }

  // Ctrl/Cmd + Tab to switch tabs
  if ((e.ctrlKey || e.metaKey) && e.key === "Tab") {
    e.preventDefault();
    const currentIndex = openTabs.findIndex((id) => {
      const tab = document.querySelector(`.tab[data-file="${id}"]`);
      return tab && tab.classList.contains("active");
    });

    if (currentIndex !== -1) {
      const nextIndex = (currentIndex + 1) % openTabs.length;
      switchToFile(openTabs[nextIndex]);
    }
  }
});

// Add smooth scroll behavior
document.querySelectorAll(".content-area").forEach((area) => {
  area.style.scrollBehavior = "smooth";
});

// Console welcome message
console.log(
  "%c Welcome to VS Code Portfolio! ",
  "background: #007acc; color: white; font-size: 16px; padding: 10px;",
);
console.log(
  "%c Built with ❤️ by dev.agwebstore ",
  "color: #4ec9b0; font-size: 12px;",
);
console.log(
  "%c Licensed under AG Web Store License ",
  "color: #858585; font-size: 10px;",
);
