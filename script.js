// Get buttons
const yesBtn = document.querySelector(".btn-group button:nth-child(1)");
const noBtn = document.querySelector(".btn-group button:nth-child(2)");

// YES button action
yesBtn.addEventListener("click", () => {
  alert("Yay! 💖 See you on our date! 🥰");
  // You can also redirect instead of alert:
  // window.location.href = "https://example.com";
});

// NO button action (it runs away!)
noBtn.addEventListener("mouseover", () => {
  const x = Math.floor(Math.random() * (window.innerWidth - noBtn.clientWidth));
  const y = Math.floor(Math.random() * (window.innerHeight - noBtn.clientHeight));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
