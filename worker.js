const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxz4ULAoJHutt5zaDgyDwIgY2jwp_dAA5fZqfmpJCV008aHWY135iDCpvDu756hN_LMkw/exec"; // replace later

document.getElementById("attendanceForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = new FormData(e.target);

  let data = {
    fullname: form.get("fullname"),
    type: form.get("type"),
    workers: form.get("workers")
  };

  document.getElementById("status").textContent = "Отправка...";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(data)
    });

    document.getElementById("status").textContent = "Отмечено!";
    e.target.reset();
  } catch {
    document.getElementById("status").textContent = "Ошибка отправки";
  }
});
