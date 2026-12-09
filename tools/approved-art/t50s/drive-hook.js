  function drawCabinFrame(w, h, pal) {
    const sway = Number.isFinite(state.bodyRoll) ? state.bodyRoll * 1.4 : 0;
    ctx.fillStyle = pal.night ? "#090b0e" : "#0f1114";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * 0.2, 0); ctx.lineTo(w * 0.085, h * 0.62); ctx.lineTo(0, h * 0.66); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(w * 0.8, 0); ctx.lineTo(w * 0.915, h * 0.62); ctx.lineTo(w, h * 0.66); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.night ? "#07080b" : "#0c0e11"; ctx.fillRect(0, 0, w, h * 0.05);
    app.drawt50sReview?.(ctx,w,h);
  }
  