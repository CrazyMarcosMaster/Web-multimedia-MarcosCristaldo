document.addEventListener("DOMContentLoaded", () => {
  console.log("Proyecto multimedia local cargado.");

  // Canvas animación (opcional.html)
  const canvas = document.getElementById("lienzo");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let x = 0;
    function animar() {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = "#2e8b7b";
      ctx.beginPath();
      ctx.arc(50 + x, canvas.height/2, 30, 0, Math.PI*2);
      ctx.fill();
      x += 2;
      if (50 + x > canvas.width) x = -100;
      requestAnimationFrame(animar);
    }
    animar();
  }
});
