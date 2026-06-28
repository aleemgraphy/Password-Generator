const btn = document.querySelector(".btn");
const input = document.getElementById("input");
const copyEl = document.querySelector(".fa-solid");
const alert = document.querySelector(".alert-element");

const strings =
  "0123456789abcdefghijklmnopqrstuvwxtz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const passLength = 12;

btn.addEventListener("click", () => {
  let password = "";
  for (let index = 0; index < passLength; index++) {
    const randomNum = Math.floor(Math.random() * strings.length);
    password += strings.substring(randomNum, randomNum + 1);
  }
  input.value = password;
  alert.innerHTML = `${password} - Coppied`;
});

copyEl.addEventListener("click", () => {
  input.select();
  input.setSelectionRange(0, 999);
  navigator.clipboard.writeText(input.value);

  if (input.value) {
    alert.classList.remove("active");
    setTimeout(() => {
      alert.classList.add("active");
    }, 3000);
  }
});
