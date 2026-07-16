document.getElementById("nextBtn").onclick = () =>
  track.scrollBy({ left: 300, behavior: "smooth" });
document.getElementById("prevBtn").onclick = () =>
  track.scrollBy({ left: -300, behavior: "smooth" });
