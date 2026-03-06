const handleClick = () => {
  console.log("clicked");
};

const btnElement = document.querySelector("#btn");
const inputElement = document.querySelector("#input");

// Cách 2
btnElement.onclick = () => {
  console.log("Clicked me");
};

// Cách 3 (recommend)
btnElement.addEventListener("click", () => {
  console.log("Clicked me 1");
});

// event là tham số không bắt buộc của hàm trong sự kiện
// trả về thông tin của sự kiện đó
inputElement.addEventListener("input", (event) => {
  console.log("Changing...", event.target.value);
});
