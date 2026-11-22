  function drawCabinFrame(w, h, pal) {
    const sway = Number.isFinite(state.bodyRoll) ? state.bodyRoll * 1.4 : 0;
    ctx.fillStyle = pal.night ? "#0a0c0f" : "#101216";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * 0.18, 0); ctx.lineTo(w * 0.08, h * 0.62); ctx.lineTo(0, h * 0.66); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(w * 0.82, 0); ctx.lineTo(w * 0.92, h * 0.62); ctx.lineTo(w, h * 0.66); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.night ? "#08090c" : "#0d0f12"; ctx.fillRect(0, 0, w, h * 0.05);
    app.drawRevueltoReview?.(ctx,w,h);
  }
  