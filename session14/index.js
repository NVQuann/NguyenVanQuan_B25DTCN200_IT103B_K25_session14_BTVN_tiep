// Các cách để lấy ra phần tử trong DOM
const heading1Element = document.getElementById("heading-1");

// Lấy ra danh sách các phần tử theo tên thẻ
const paragraphElement = document.getElementsByTagName("p");
console.log("paragraphElement: ", paragraphElement);

// Lấy ra danh sách các phần tử theo class
const heading2Element = document.getElementsByClassName("heaading-2");
console.log("heading2Element: ", heading2Element);

// Lấy ra phần tử theo selector
const heading3Element = document.querySelector(".heading-3");
console.log("heading3Element: ", heading3Element);

// Lấy ra tất cả các phần tử theo selector
const allHeading3Element = document.querySelectorAll(".heading-3");
console.log("allHeading3Element: ", allHeading3Element);

// Lấy ra các input type radio có name = gender
const allCheckboxGender = document.querySelectorAll("input[name='gender']");
allCheckboxGender.forEach((gender) => {
  console.log("gender: ", gender);
});
