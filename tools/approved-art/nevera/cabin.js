  function drawCabinFrame(w, h, pal) {
    const sway = Number.isFinite(state.bodyRoll) ? state.bodyRoll * 1.4 : 0;
    ctx.fillStyle = pal.night ? "#090b0f" : "#101318";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * 0.17, 0); ctx.lineTo(w * 0.07, h * 0.60); ctx.lineTo(0, h * 0.65); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(w * 0.83, 0); ctx.lineTo(w * 0.93, h * 0.60); ctx.lineTo(w, h * 0.65); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.night ? "#07080b" : "#0c0e12"; ctx.fillRect(0, 0, w, h * 0.05);
    app.drawNeveraReview?.(ctx,w,h);
  }
    // instantaneous combined output (hp) — all four motors together
  function powerPS() {
    const p = app.engineTorque(state.rpm) * (state.rpm * Math.PI * 2 / 60) * clamp(state.throttle, 0, 1);
    return clamp(p / 735.5, 0, app.SPEC.peakPowerPS);
  }
  // the Track driver display: a clean landscape card — huge digital speed, a power/regen
  // bar that swings cyan on regen, P·R·N·D strip, battery bar. No dials anywhere.
  // the Nevera driver display: a round digital dial — an outer speed ring, huge central
  // km/h, gear and kW/regen inside; distinct from the Evija's landscape card
  // ---- Rimac Nevera: three TFTs. The driver screen's signature is the live per-wheel
  // TORQUE VECTORING map (one motor per wheel) plus a g-meter; a passenger screen sits right. ----
  function drawCluster(cx, cy, R) {
    const ACC = "#2bb3c0";
    cy -= R * 0.42;                       // sit the TFT up on the dash, clear of the console
    const kmh = Math.abs(app.kmh(state.speedMps));
    const soc = 0.9 - clamp(state.distanceM / 500000, 0, 0.5);
    const kw = Math.round(clamp(state.throttle, 0, 1) * (SPEC.peakPowerKw || 1400));
    const W = R * 3.2, H = R * 1.7, x = cx - W / 2, y = cy - H / 2;
    ctx.save();
    const pg = ctx.createLinearGradient(0, y, 0, y + H); pg.addColorStop(0, "#0b1315"); pg.addColorStop(1, "#05070a");
    ctx.fillStyle = pg; roundRect(ctx, x, y, W, H, R * 0.12); ctx.fill();
    ctx.strokeStyle = ACC; ctx.lineWidth = 1.5; roundRect(ctx, x, y, W, H, R * 0.12); ctx.stroke();
    ctx.textBaseline = "middle";
    // left: speed + power + charge
    ctx.textAlign = "left";
    ctx.fillStyle = "#f2f5f8"; ctx.font = `800 ${Math.round(R * 0.46)}px ui-sans-serif`; ctx.fillText(String(Math.round(kmh)), x + R * 0.22, cy - R * 0.3);
    ctx.fillStyle = "rgba(150,166,180,0.8)"; ctx.font = `600 ${Math.round(R * 0.09)}px ui-sans-serif`; ctx.fillText("km/h", x + R * 0.24, cy - R * 0.02);
    ctx.fillStyle = ACC; ctx.font = `700 ${Math.round(R * 0.17)}px ui-sans-serif`; ctx.fillText(kw + " kW", x + R * 0.22, cy + R * 0.3);
    ctx.fillStyle = soc > 0.2 ? "#57e07c" : "#ff8a5a"; ctx.font = `700 ${Math.round(R * 0.13)}px ui-sans-serif`; ctx.fillText(Math.round(soc * 100) + "%", x + R * 0.22, cy + R * 0.56);
    // centre: the four-wheel torque map — one bar per corner, split drive/regen
    const bx = cx + R * 0.12, by = cy - R * 0.42, gw = R * 0.86, gh = R * 0.94;
    ctx.strokeStyle = "rgba(150,166,180,0.35)"; ctx.lineWidth = 1; roundRect(ctx, bx - gw / 2, by, gw, gh, R * 0.08); ctx.stroke();
    const regen = state.throttle < 0.02 && Math.abs(state.speedMps) > 0.6;
    const base = regen ? -0.5 : clamp(state.throttle, 0, 1);
    for (let i = 0; i < 4; i++) {
      const wx = bx + (i % 2 ? gw * 0.24 : -gw * 0.24), wy = by + (i < 2 ? gh * 0.24 : gh * 0.74);
      // torque vectoring: outside wheels get more under lateral load
      const lat = clamp((state.lateralG || 0) / 2, -1, 1);
      const outer = (i % 2 ? 1 : -1) * lat;
      const tq = clamp(Math.abs(base) * (1 + outer * 0.5), 0, 1);
      ctx.fillStyle = "rgba(255,255,255,0.10)"; ctx.fillRect(wx - R * 0.075, wy - R * 0.16, R * 0.15, R * 0.32);
      ctx.fillStyle = base < 0 ? "#3ec6e8" : ACC;
      ctx.fillRect(wx - R * 0.075, wy - R * 0.16 + R * 0.32 * (1 - tq), R * 0.15, R * 0.32 * tq);
    }
    ctx.textAlign = "center"; ctx.fillStyle = "rgba(150,166,180,0.8)"; ctx.font = `600 ${Math.round(R * 0.085)}px ui-sans-serif`;
    ctx.fillText(regen ? "REGEN" : "TORQUE VECTORING", bx, by + gh + R * 0.12);
    // right: g-meter
    const gx = x + W - R * 0.62, gy = cy - R * 0.1, gr = R * 0.42;
    ctx.strokeStyle = "rgba(150,166,180,0.3)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx - gr, gy); ctx.lineTo(gx + gr, gy); ctx.moveTo(gx, gy - gr); ctx.lineTo(gx, gy + gr); ctx.stroke();
    const gxo = clamp((state.lateralG || 0) / 2, -1, 1) * gr * 0.85;
    const gyo = clamp((state.brake > 0.05 ? state.brake : -clamp(state.throttle, 0, 1)) , -1, 1) * gr * 0.85;
    ctx.fillStyle = "#ffd24a"; ctx.beginPath(); ctx.arc(gx + gxo, gy + gyo, R * 0.07, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(150,166,180,0.8)"; ctx.font = `600 ${Math.round(R * 0.085)}px ui-sans-serif`;
    ctx.fillText(Math.abs(state.lateralG || 0).toFixed(1) + " g", gx, gy + gr + R * 0.16);
    ctx.restore();
    // the passenger screen — the Nevera's third TFT
    const px = cx + R * 2.5, pw = R * 1.15, ph = R * 0.66;
    ctx.save();
    ctx.fillStyle = "rgba(8,12,14,0.94)"; roundRect(ctx, px - pw / 2, cy - ph / 2, pw, ph, R * 0.07); ctx.fill();
    ctx.strokeStyle = "rgba(43,179,192,0.5)"; ctx.lineWidth = 1.2; roundRect(ctx, px - pw / 2, cy - ph / 2, pw, ph, R * 0.07); ctx.stroke();
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "#eef2f7"; ctx.font = `700 ${Math.round(R * 0.2)}px ui-sans-serif`; ctx.fillText(String(Math.round(kmh)), px, cy - R * 0.06);
    ctx.fillStyle = "rgba(150,166,180,0.75)"; ctx.font = `600 ${Math.round(R * 0.08)}px ui-sans-serif`; ctx.fillText("PASSENGER", px, cy + R * 0.16);
    ctx.restore();
  }
  // round hub carrying the Rimac 'R'
  function drawWheel(w, h) {
    const cx = w / 2 + state.shake.x * 0.3, cy = h * 1.1; const R = Math.min(w, h) * 0.33;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(state.steer * 0.9);
    ctx.lineWidth = R * 0.12; ctx.strokeStyle = "#101216"; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(43,179,192,0.9)"; ctx.lineWidth = R * 0.05; ctx.beginPath(); ctx.arc(0, 0, R, Math.PI * 1.46, Math.PI * 1.54); ctx.stroke();
    ctx.strokeStyle = "rgba(120,130,140,0.55)"; ctx.lineWidth = R * 0.02; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#08090c"; ctx.fillRect(-R * 0.5, R * 0.86, R, R * 0.4);
    ctx.strokeStyle = "#14171d"; ctx.lineWidth = R * 0.1;
    [-1, 1].forEach(sg => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sg * R * 0.92, R * 0.02); ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, R * 0.86); ctx.stroke();
    ctx.fillStyle = "#0c0e11"; ctx.beginPath(); ctx.arc(0, 0, R * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(43,179,192,0.6)"; ctx.lineWidth = R * 0.02; ctx.stroke();
    ctx.fillStyle = "#5fe0d0"; ctx.font = "800 " + Math.round(R * 0.24) + "px ui-sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("R", 0, R * 0.02);
    ctx.restore();
  }
  