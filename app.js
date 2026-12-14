const toastRegion = document.querySelector("#toast-region");
const roomDialog = document.querySelector("#room-dialog");
const roomNameInput = document.querySelector("#room-name");

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastRegion.append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

document.querySelectorAll("[data-toast]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});

document.querySelector("#find-match").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const label = button.querySelector("span");

  if (button.dataset.searching === "true") {
    button.dataset.searching = "false";
    label.textContent = "TÌM TRẬN NGAY";
    showToast("Đã hủy tìm trận.");
    return;
  }

  button.dataset.searching = "true";
  label.textContent = "ĐANG TÌM TRẬN...";
  showToast("Đang tìm đối thủ phù hợp. Nhấn lần nữa để hủy.");
});

document.querySelector("#create-room").addEventListener("click", () => {
  roomDialog.showModal();
  roomNameInput.focus();
});

document.querySelector("#confirm-room").addEventListener("click", () => {
  const roomName = roomNameInput.value.trim();
  if (!roomName) {
    roomNameInput.focus();
    showToast("Vui lòng nhập tên phòng.");
    return;
  }

  roomDialog.close();
  showToast(`Đã tạo phòng "${roomName}". Bạn có thể mời bạn bè vào đấu.`);
});

document.querySelectorAll("[data-room]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(`Đang kết nối vào phòng ${button.dataset.room}...`);
  });
});

document.querySelectorAll("[data-friend]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(`Đã gửi lời mời đến ${button.dataset.friend}.`);
  });
});

roomDialog.addEventListener("click", (event) => {
  if (event.target === roomDialog) roomDialog.close();
});
