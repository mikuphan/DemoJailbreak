document.addEventListener("DOMContentLoaded", () => {
  const deviceInfoEl = document.getElementById("device-info");
  const statusTextEl = document.getElementById("status-text");
  const percentTextEl = document.getElementById("percent-text");
  const progressFillEl = document.getElementById("progress-fill");
  const consoleLogEl = document.getElementById("console-log");
  const actionBtn = document.getElementById("action-btn");

  // Hiển thị thông tin User-Agent cơ bản của trình duyệt hiện tại
  deviceInfoEl.textContent = navigator.userAgent;

  // Danh sách các bước mô phỏng
  const steps = [
    { progress: 15, status: "Khởi tạo môi trường...", log: "[1/6] Checking WebKit sandbox environment...", type: "info", delay: 800 },
    { progress: 32, status: "Phân bổ bộ nhớ...", log: "[2/6] Allocating simulated memory buffers...", type: "", delay: 1000 },
    { progress: 54, status: "Kiểm tra tiến trình...", log: "[3/6] Simulating kernel task port lookup...", type: "", delay: 1200 },
    { progress: 75, status: "Nạp cấu hình...", log: "[4/6] Bypassing simulated signature checks...", type: "info", delay: 1100 },
    { progress: 90, status: "Cài đặt trình quản lý gói...", log: "[5/6] Preparing mock Sileo package manager...", type: "", delay: 1000 },
    { progress: 100, status: "Hoàn tất mô phỏng", log: "[6/6] Hoàn tất! (Đây chỉ là giao diện mô phỏng)", type: "info", delay: 600 }
  ];

  let isRunning = false;

  function appendLog(message, type = "") {
    const line = document.createElement("div");
    line.className = `log-line ${type}`.trim();
    line.textContent = `> ${message}`;
    consoleLogEl.appendChild(line);
    consoleLogEl.scrollTop = consoleLogEl.scrollHeight;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function runSimulation() {
    if (isRunning) return;
    isRunning = true;
    actionBtn.disabled = true;
    actionBtn.textContent = "Đang xử lý...";
    consoleLogEl.innerHTML = "";

    for (const step of steps) {
      statusTextEl.textContent = step.status;
      percentTextEl.textContent = `${step.progress}%`;
      progressFillEl.style.width = `${step.progress}%`;
      appendLog(step.log, step.type);
      await sleep(step.delay);
    }

    actionBtn.textContent = "Chạy lại mô phỏng";
    actionBtn.disabled = false;
    isRunning = false;
  }

  actionBtn.addEventListener("click", runSimulation);
});