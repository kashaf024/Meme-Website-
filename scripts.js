// scripts/main.js

// find the button by id
const haruBtn = document.getElementById("haruButton");

// add a click listener
haruBtn.addEventListener("click", function() {
  // redirect to another page in your website
  window.location.href = "haru.html"; 
});

const bittensBtn = document.getElementById("bittensButton");

bittensBtn.addEventListener("click", function() {
    window.location.href = "bittens.html";
});

