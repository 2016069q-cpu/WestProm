const ADMIN_PASSWORD = "westprom123"; // change later
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxz4ULAoJHutt5zaDgyDwIgY2jwp_dAA5fZqfmpJCV008aHWY135iDCpvDu756hN_LMkw/exec"; // replace later

function login(){
  const pass = document.getElementById("adminPass").value;
  if (pass === ADMIN_PASSWORD){
    document.getElementById("loginBlock").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    loadData();
  } else {
    document.getElementById("loginStatus").textContent = "Неверный пароль";
  }
}

async function loadData(){
  const res = await fetch(SCRIPT_URL+"?mode=read");
  const json = await res.json();

  const tbody = document.querySelector("#dataTable tbody");
  tbody.innerHTML = "";

  json.forEach(row=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.date}</td>
      <td>${row.fullname}</td>
      <td>${row.type}</td>
      <td>${row.workers}</td>
      <td>${row.days}</td>
      <td>${row.confirmed ? "✔" : "—"}</td>
    `;
    tbody.appendChild(tr);
  });
}
