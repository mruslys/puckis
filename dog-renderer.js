/* =========================================================
   Expressive Animated German Shepherd Renderer (HTML5 Canvas)
   Supports 3 growth stages, authentic black-and-tan markings,
   all poses/tricks, mud/foam states, and wearable accessories.
   ========================================================= */

if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
    const rad = Math.min(r || 0, w / 2, h / 2);
    this.moveTo(x + rad, y);
    this.arcTo(x + w, y, x + w, y + h, rad);
    this.arcTo(x + w, y + h, x, y + h, rad);
    this.arcTo(x, y + h, x, y, rad);
    this.arcTo(x, y, x + w, y, rad);
    this.closePath();
    return this;
  };
}

class GermanShepherdRenderer {
  constructor() {
    this.blinkTimer = 0;
    this.isBlinking = false;
  }

  /**
   * Draws the German Shepherd centered at (x, y) where y is the ground line under paws.
   */
  draw(ctx, opts) {
    const {
      x,
      y,
      scale = 1,
      facing = 1, // 1 = right, -1 = left
      stage = 1, // 1 = Šuniukas, 2 = Jaunuolis, 3 = Didysis aviganis
      pose = 'idle', // idle, happy, eat, drink, sit, paw, lie, bark, spin, guard, sleep, run
      time = 0,
      happiness = 80,
      hygiene = 100,
      foamLevel = 0, // 0..1 soap foam while bathing
      accessories = [],
      holdingBall = false,
      ballColor = '#c8ff2e',
      spinProgress = 0,
      jumpHeight = 0,
      petting = false,
    } = opts;

    // Blinking rhythm
    const blinkCycle = time % 4.2;
    this.isBlinking = blinkCycle > 4.02 || pose === 'sleep' || petting;

    // Stage proportions: puppy is smaller & chubbier with larger head; adult is majestic & tall
    const stageScale = stage === 1 ? 0.84 : stage === 2 ? 0.98 : 1.12;
    const totalScale = scale * stageScale;

    // Spin visual flip effect
    let spinScaleX = 1;
    if (pose === 'spin') {
      spinScaleX = Math.cos(spinProgress * Math.PI * 2);
      if (Math.abs(spinScaleX) < 0.18) spinScaleX = spinScaleX < 0 ? -0.18 : 0.18;
    }

    ctx.save();
    ctx.translate(x, y);

    // Ground shadow
    const shadowScale = Math.max(0.45, 1 - jumpHeight / 180);
    ctx.save();
    ctx.fillStyle = 'rgba(42, 30, 18, 0.22)';
    ctx.beginPath();
    const shadowW = (pose === 'sleep' || pose === 'lie' ? 88 : 74) * totalScale * shadowScale;
    const shadowH = 16 * totalScale * shadowScale;
    ctx.ellipse(0, 2, shadowW, shadowH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Apply jump offset, scale, and horizontal facing
    ctx.translate(0, -jumpHeight);
    ctx.scale(totalScale * facing * spinScaleX, totalScale);

    // Breathing & bounce
    const breathSpeed = pose === 'sleep' ? 1.8 : pose === 'run' ? 12 : 3.2;
    const breath = Math.sin(time * breathSpeed) * (pose === 'sleep' ? 2.5 : 2);
    const runBounce = pose === 'run' ? Math.abs(Math.sin(time * 13)) * -8 : 0;
    const happyBounce = pose === 'happy' ? Math.abs(Math.sin(time * 9)) * -12 : 0;

    ctx.translate(0, runBounce + happyBounce);

    // Colors: Classic Black & Tan German Shepherd
    const C = {
      tan: '#df9b4f',
      tanLight: '#f3be78',
      tanDark: '#b87230',
      black: '#26211e',
      blackSoft: '#3a322d',
      earInner: '#e7a48a',
      nose: '#171413',
      tongue: '#ff7a93',
      eye: '#2c180b',
    };

    if (pose === 'sleep') {
      this._drawSleepingDog(ctx, C, time, breath, stage, hygiene, foamLevel, accessories);
      ctx.restore();
      return;
    }

    // Pose transforms
    const isSitting = pose === 'sit' || pose === 'paw';
    const isLying = pose === 'lie';
    const isEating = pose === 'eat' || pose === 'drink';
    const isGuard = pose === 'guard';

    // Tail animation speed scales with happiness
    const wagSpeed = happiness > 65 ? 11 : happiness > 35 ? 6 : 2.5;
    const wagAmp = happiness > 65 ? 0.34 : happiness > 35 ? 0.18 : 0.06;
    const wagAngle = Math.sin(time * wagSpeed) * wagAmp;

    // 1. TAIL (bushy German Shepherd tail: black top, tan underside)
    ctx.save();
    const tailBaseX = isSitting ? -48 : isLying ? -64 : -56;
    const tailBaseY = isSitting ? -28 : isLying ? -22 : -62 + breath * 0.5;
    ctx.translate(tailBaseX, tailBaseY);
    const baseTailRot = isSitting ? -0.35 : isGuard ? -0.55 : -0.15;
    ctx.rotate(baseTailRot + wagAngle);
    this._drawTail(ctx, C);
    ctx.restore();

    // 2. SUPERHERO CAPE (behind body if equipped)
    if (accessories.includes('cape')) {
      this._drawCape(ctx, time, isSitting, isLying, breath);
    }

    // 3. BACK LEGS (far side)
    const runPhase = pose === 'run' ? Math.sin(time * 13) : 0;
    if (!isSitting && !isLying) {
      this._drawLeg(ctx, -36, -42, 16, 44, -runPhase * 0.55, C.tanDark, C.tan);
      this._drawLeg(ctx, 26, -44, 15, 46, runPhase * 0.55, C.tanDark, C.tan);
    }

    // 4. TORSO & BLACK SADDLE
    ctx.save();
    if (isSitting) {
      ctx.translate(-8, -48 + breath * 0.4);
      ctx.rotate(-0.42);
    } else if (isLying) {
      ctx.translate(-4, -28 + breath * 0.5);
    } else {
      ctx.translate(0, -64 + breath * 0.6);
      if (isGuard) ctx.rotate(-0.08);
    }

    // Main tan body
    ctx.fillStyle = C.tan;
    ctx.beginPath();
    ctx.ellipse(0, 0, 58, stage === 1 ? 34 : 31, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lighter belly/chest fur
    ctx.fillStyle = C.tanLight;
    ctx.beginPath();
    ctx.ellipse(16, 12, 36, 17, -0.12, 0, Math.PI * 2);
    ctx.fill();

    // Iconic German Shepherd black saddle across back
    ctx.fillStyle = C.black;
    ctx.beginPath();
    ctx.moveTo(-46, -10);
    ctx.quadraticCurveTo(-8, -37, 36, -18);
    ctx.quadraticCurveTo(22, 6, -4, 8);
    ctx.quadraticCurveTo(-34, 8, -46, -10);
    ctx.closePath();
    ctx.fill();

    // Soft saddle highlight
    ctx.fillStyle = C.blackSoft;
    ctx.beginPath();
    ctx.ellipse(-6, -18, 22, 7, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy chest ruff (bigger in stage 2 & 3)
    if (stage >= 2) {
      ctx.fillStyle = C.tanLight;
      ctx.beginPath();
      ctx.moveTo(38, -12);
      ctx.quadraticCurveTo(60, 0, 48, 22);
      ctx.quadraticCurveTo(32, 24, 28, 8);
      ctx.closePath();
      ctx.fill();
    }

    // Police K-9 Vest accessory (on torso)
    if (accessories.includes('police_badge')) {
      this._drawPoliceVest(ctx);
    }

    // Mud spots on body if dirty
    if (hygiene < 65) {
      this._drawMudSpots(ctx, (65 - hygiene) / 65);
    }

    // Soap foam on body while bathing
    if (foamLevel > 0.05) {
      this._drawFoamBubbles(ctx, foamLevel, time, 0, 0, 52, 28);
    }
    ctx.restore();

    // 5. FRONT & NEAR LEGS
    if (isSitting) {
      // Folded hind haunch
      ctx.fillStyle = C.tan;
      ctx.beginPath();
      ctx.ellipse(-28, -24, 26, 20, 0.2, 0, Math.PI * 2);
      ctx.fill();
      // Tucked hind paw
      this._drawPaw(ctx, -10, -8, C.tanLight);

      // Straight supporting front leg
      this._drawLeg(ctx, 18, -48, 16, 48, 0.05, C.tan, C.tanLight);

      // Second front leg: raised waving if pose === 'paw'
      if (pose === 'paw') {
        const wave = Math.sin(time * 10) * 0.16;
        this._drawLeg(ctx, 32, -52, 15, 44, -1.25 + wave, C.tan, C.tanLight);
      } else {
        this._drawLeg(ctx, 30, -48, 16, 48, -0.05, C.tan, C.tanLight);
      }
    } else if (isLying) {
      // Hind tucked
      ctx.fillStyle = C.tan;
      ctx.beginPath();
      ctx.ellipse(-36, -16, 24, 15, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Front paws stretched forward
      ctx.save();
      ctx.translate(36, -14);
      ctx.fillStyle = C.tan;
      ctx.beginPath();
      ctx.roundRect(0, -6, 44, 15, 8);
      ctx.fill();
      this._drawPaw(ctx, 42, 4, C.tanLight);
      ctx.restore();
    } else {
      // Standing or running legs
      this._drawLeg(ctx, -44, -44, 17, 46, runPhase * 0.6, C.tan, C.tanLight);
      this._drawLeg(ctx, 34, -46, 16, 48, -runPhase * 0.6, C.tan, C.tanLight);
    }

    // 6. NECK & COLLAR / BANDANA
    const headX = isSitting ? 30 : isLying ? 44 : isEating ? 54 : 44;
    const headY = isSitting ? -98 : isLying ? -48 : isEating ? -48 : -100 + breath;

    // Neck bridge
    ctx.fillStyle = C.tan;
    ctx.beginPath();
    ctx.moveTo(isSitting ? 10 : 24, isSitting ? -62 : isLying ? -36 : -78);
    ctx.lineTo(headX + 4, headY + 14);
    ctx.lineTo(headX - 18, headY + 18);
    ctx.lineTo(isSitting ? -4 : 16, isSitting ? -48 : isLying ? -24 : -56);
    ctx.closePath();
    ctx.fill();

    // Collar or Bandana around neck
    if (accessories.includes('collar_star')) {
      this._drawStarCollar(ctx, headX - 12, headY + 26);
    }
    if (accessories.includes('bandana')) {
      this._drawBandana(ctx, headX - 10, headY + 28);
    }

    // 7. HEAD (larger proportion for cute puppy!)
    ctx.save();
    ctx.translate(headX, headY);
    const headScale = stage === 1 ? 1.12 : stage === 2 ? 1.0 : 0.96;
    ctx.scale(headScale, headScale);

    // Expressive head tilt
    let headRot = Math.sin(time * 1.9) * 0.04;
    if (isEating) headRot = 0.58 + Math.sin(time * 12) * 0.08;
    else if (pose === 'bark') headRot = -0.22;
    else if (pose === 'happy' || petting) headRot = -0.08 + Math.sin(time * 6) * 0.06;
    else if (isGuard) headRot = -0.06;
    else if (happiness < 35) headRot = 0.16;
    ctx.rotate(headRot);

    this._drawHead(ctx, C, {
      stage,
      pose,
      time,
      happiness,
      isEating,
      holdingBall,
      ballColor,
      accessories,
      foamLevel,
      petting,
    });

    ctx.restore();

    // 8. CLEANLINESS SPARKLES (when super clean!)
    if (hygiene >= 92 && foamLevel < 0.05) {
      this._drawSparkles(ctx, time);
    }

    // 9. BARK SOUND WAVES
    if (pose === 'bark') {
      ctx.save();
      ctx.strokeStyle = '#ff8c42';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const r = 14 + i * 11 + ((time * 28) % 10);
        ctx.globalAlpha = Math.max(0.1, 1 - i * 0.3);
        ctx.beginPath();
        ctx.arc(headX + 46, headY + 4, r, -0.55, 0.55);
        ctx.stroke();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  _drawTail(ctx, C) {
    // Bushy curved German Shepherd tail
    ctx.fillStyle = C.black;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.quadraticCurveTo(-30, -18, -50, 8);
    ctx.quadraticCurveTo(-32, 18, 0, 8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = C.tan;
    ctx.beginPath();
    ctx.moveTo(-4, 2);
    ctx.quadraticCurveTo(-26, 12, -44, 10);
    ctx.quadraticCurveTo(-24, 18, -2, 8);
    ctx.closePath();
    ctx.fill();
  }

  _drawLeg(ctx, x, y, w, h, angle, legColor, pawColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = legColor;
    ctx.beginPath();
    ctx.roundRect(-w / 2, 0, w, h - 4, 8);
    ctx.fill();
    this._drawPaw(ctx, 2, h - 4, pawColor);
    ctx.restore();
  }

  _drawPaw(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, 12, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Little toe lines
    ctx.strokeStyle = 'rgba(70, 42, 20, 0.32)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 4, y - 2);
    ctx.lineTo(x + 6, y + 5);
    ctx.moveTo(x + 8, y - 1);
    ctx.lineTo(x + 10, y + 4);
    ctx.stroke();
  }

  _drawHead(ctx, C, opts) {
    const {
      stage,
      pose,
      time,
      happiness,
      isEating,
      holdingBall,
      ballColor,
      accessories,
      foamLevel,
      petting,
    } = opts;

    const earDroop = happiness < 35 ? 0.35 : 0;

    // Far Ear (big German Shepherd triangle!)
    ctx.save();
    ctx.translate(-12, -26);
    ctx.rotate(-0.22 - earDroop);
    this._drawEar(ctx, C, false, false);
    ctx.restore();

    // Head base cranium
    ctx.fillStyle = C.tan;
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 29, 0, 0, Math.PI * 2);
    ctx.fill();

    // Iconic dark German Shepherd forehead / crown marking
    ctx.fillStyle = C.black;
    ctx.beginPath();
    ctx.moveTo(-26, -12);
    ctx.quadraticCurveTo(0, -35, 24, -12);
    ctx.quadraticCurveTo(10, -6, 0, -14);
    ctx.quadraticCurveTo(-12, -6, -26, -12);
    ctx.closePath();
    ctx.fill();

    // Fluffy cheeks
    ctx.fillStyle = C.tanLight;
    ctx.beginPath();
    ctx.ellipse(-10, 12, 16, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Snout / Muzzle (classic dark mask!)
    ctx.fillStyle = C.blackSoft;
    ctx.beginPath();
    ctx.ellipse(26, 8, 20, 13.5, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Tan lower jaw / chin
    ctx.fillStyle = C.tanLight;
    ctx.beginPath();
    ctx.ellipse(23, 16, 14, 7, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Mouth & Happy Panting Tongue
    const openMouth =
      pose === 'happy' ||
      pose === 'bark' ||
      pose === 'run' ||
      pose === 'drink' ||
      petting ||
      (pose === 'eat' && Math.sin(time * 16) > 0) ||
      happiness > 72;

    if (holdingBall) {
      // Holding tennis ball proudly in mouth!
      ctx.fillStyle = ballColor;
      ctx.beginPath();
      ctx.arc(36, 15, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(36, 15, 7, -0.7, 0.9);
      ctx.stroke();
    } else if (openMouth) {
      // Smiling open mouth
      ctx.fillStyle = '#5c1a24';
      ctx.beginPath();
      ctx.ellipse(25, 15, 10, pose === 'bark' ? 9 : 6.5, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Cute pink tongue
      const tongueWag = Math.sin(time * 10) * 1.8;
      ctx.fillStyle = C.tongue;
      ctx.beginPath();
      ctx.ellipse(26, 20 + tongueWag * 0.4, 6.5, pose === 'drink' ? 11 : 8.5, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e05874';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(26, 15);
      ctx.lineTo(26, 25);
      ctx.stroke();
    } else {
      // Gentle smile or sad mouth
      ctx.strokeStyle = C.nose;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (happiness < 35) {
        ctx.moveTo(16, 17);
        ctx.quadraticCurveTo(25, 12, 34, 17);
      } else {
        ctx.moveTo(16, 14);
        ctx.quadraticCurveTo(25, 20, 35, 14);
      }
      ctx.stroke();
    }

    // Shiny wet black nose
    ctx.fillStyle = C.nose;
    ctx.beginPath();
    ctx.ellipse(43, 4, 8, 6, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Nose highlight
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.ellipse(41, 2, 2.8, 1.5, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Cute tan German Shepherd eyebrow dot!
    ctx.fillStyle = C.tanLight;
    ctx.beginPath();
    ctx.ellipse(12, -13, 5.5, 3.2, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Expressive Eye
    if (this.isBlinking || petting) {
      // Happy curved closed eye (^ ^)
      ctx.strokeStyle = C.eye;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(13, -3, 5.5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    } else {
      // Big warm soulful brown-black eye
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(13, -3, 6.8, 7.2, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = C.eye;
      ctx.beginPath();
      ctx.ellipse(14.5, -3, 5.3, 5.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Catchlight sparkles
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(16.2, -5.2, 2.1, 0, Math.PI * 2);
      ctx.arc(12.2, -0.8, 1.0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rosy cheeks when happy or petted
    if (petting || pose === 'happy') {
      ctx.fillStyle = 'rgba(255, 118, 145, 0.38)';
      ctx.beginPath();
      ctx.ellipse(6, 7, 7, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Near Ear (stage 1 puppy has an adorable half-floppy ear tip!)
    ctx.save();
    ctx.translate(-2, -24);
    const earTwitch = Math.sin(time * 2.7) > 0.96 ? 0.14 : 0;
    ctx.rotate(0.14 + earDroop + earTwitch);
    this._drawEar(ctx, C, true, stage === 1);
    ctx.restore();

    // Wearable Sunglasses
    if (accessories.includes('sunglasses')) {
      this._drawSunglasses(ctx);
    }

    // Wearable Party Hat
    if (accessories.includes('party_hat')) {
      this._drawPartyHat(ctx);
    }

    // Soap foam on head when bathing
    if (foamLevel > 0.15) {
      this._drawFoamBubbles(ctx, foamLevel, time, -2, -20, 22, 12);
    }
  }

  _drawEar(ctx, C, isNear, isFloppyTip) {
    // Outer black German Shepherd ear
    ctx.fillStyle = C.black;
    ctx.beginPath();
    ctx.moveTo(-11, 6);
    if (isFloppyTip) {
      // Puppy cute folded ear tip!
      ctx.quadraticCurveTo(-8, -28, 4, -30);
      ctx.quadraticCurveTo(18, -26, 20, -10);
      ctx.quadraticCurveTo(12, -16, 10, 6);
    } else {
      ctx.quadraticCurveTo(-8, -34, 4, -38);
      ctx.quadraticCurveTo(15, -30, 12, 6);
    }
    ctx.closePath();
    ctx.fill();

    // Inner warm pink-tan ear
    ctx.fillStyle = isNear ? C.earInner : C.tanDark;
    ctx.beginPath();
    ctx.moveTo(-5, 3);
    if (isFloppyTip) {
      ctx.quadraticCurveTo(-3, -18, 4, -20);
      ctx.quadraticCurveTo(9, -14, 6, 3);
    } else {
      ctx.quadraticCurveTo(-2, -24, 4, -28);
      ctx.quadraticCurveTo(9, -20, 7, 3);
    }
    ctx.closePath();
    ctx.fill();
  }

  _drawSleepingDog(ctx, C, time, breath, stage, hygiene, foamLevel, accessories) {
    // Cozy curled up ball
    ctx.save();
    ctx.translate(0, -24 + breath * 0.4);

    // Body curled
    ctx.fillStyle = C.tan;
    ctx.beginPath();
    ctx.ellipse(0, 0, 64, 32 + breath * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Black saddle blanket
    ctx.fillStyle = C.black;
    ctx.beginPath();
    ctx.ellipse(-10, -10, 44, 18, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Tail tucked around nose
    ctx.fillStyle = C.black;
    ctx.beginPath();
    ctx.ellipse(-46, 12, 24, 10, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Resting front paws
    this._drawPaw(ctx, 42, 18, C.tanLight);
    this._drawPaw(ctx, 26, 22, C.tanLight);

    // Resting head
    ctx.save();
    ctx.translate(38, -2);
    ctx.rotate(0.18);
    ctx.fillStyle = C.tan;
    ctx.beginPath();
    ctx.ellipse(0, 0, 27, 23, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = C.blackSoft;
    ctx.beginPath();
    ctx.ellipse(22, 6, 16, 10, 0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = C.nose;
    ctx.beginPath();
    ctx.ellipse(36, 4, 6.5, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Relaxed folded ears
    ctx.save();
    ctx.translate(-8, -16);
    ctx.rotate(-0.7);
    this._drawEar(ctx, C, true, false);
    ctx.restore();

    // Peaceful closed eye
    ctx.strokeStyle = C.eye;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(10, -1, 5.5, 0.2, Math.PI - 0.2);
    ctx.stroke();

    if (accessories.includes('party_hat')) {
      this._drawPartyHat(ctx);
    }
    ctx.restore();

    // Floating Zzz
    ctx.fillStyle = '#6c9bff';
    ctx.font = 'bold 20px Nunito, sans-serif';
    for (let i = 0; i < 3; i++) {
      const p = (time * 0.6 + i * 0.33) % 1;
      ctx.globalAlpha = Math.sin(p * Math.PI);
      const zx = 62 + p * 26 + Math.sin(p * 6) * 5;
      const zy = -20 - p * 48;
      ctx.fillText(i === 0 ? 'Z' : 'z', zx, zy);
    }
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  /* ==================== ACCESSORIES ==================== */

  _drawBandana(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#e63946';
    ctx.beginPath();
    ctx.moveTo(-16, -6);
    ctx.lineTo(24, -2);
    ctx.lineTo(8, 22);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(16, 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawStarCollar(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#2b7de9';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -6);
    ctx.quadraticCurveTo(4, 4, 24, -4);
    ctx.stroke();

    // Golden star tag
    ctx.fillStyle = '#ffd147';
    ctx.strokeStyle = '#c88b00';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(10, 8, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawPoliceVest(ctx) {
    // Blue K-9 hero harness vest on torso
    ctx.save();
    ctx.fillStyle = '#1d4e89';
    ctx.beginPath();
    ctx.roundRect(-24, -24, 44, 34, 10);
    ctx.fill();
    // Yellow reflective stripe
    ctx.fillStyle = '#ffd147';
    ctx.fillRect(-22, -6, 40, 5);
    // Golden shield badge
    ctx.fillStyle = '#ffbe0b';
    ctx.strokeStyle = '#7a4b00';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(4, -20);
    ctx.lineTo(14, -20);
    ctx.lineTo(14, -12);
    ctx.lineTo(9, -7);
    ctx.lineTo(4, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawCape(ctx, time, isSitting, isLying, breath) {
    ctx.save();
    const cx = isSitting ? 4 : isLying ? 12 : 20;
    const cy = isSitting ? -74 : isLying ? -42 : -84 + breath * 0.6;
    const flutter = Math.sin(time * 7) * 8;
    ctx.fillStyle = '#d62828';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(cx - 46, cy - 8 + flutter * 0.4, cx - 86, cy + 16 + flutter);
    ctx.lineTo(cx - 72, cy + 44 + flutter * 0.6);
    ctx.quadraticCurveTo(cx - 32, cy + 22, cx + 6, cy + 12);
    ctx.closePath();
    ctx.fill();
    // Gold trim
    ctx.strokeStyle = '#ffd147';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  _drawSunglasses(ctx) {
    ctx.save();
    ctx.fillStyle = '#18181b';
    ctx.strokeStyle = '#ffbe0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(4, -10, 19, 12, 4);
    ctx.fill();
    ctx.stroke();
    // Glint
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(8, -8);
    ctx.lineTo(12, -2);
    ctx.stroke();
    // Temple arm
    ctx.strokeStyle = '#18181b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(4, -6);
    ctx.lineTo(-14, -8);
    ctx.stroke();
    ctx.restore();
  }

  _drawPartyHat(ctx) {
    ctx.save();
    ctx.translate(2, -27);
    ctx.rotate(0.15);
    ctx.fillStyle = '#ff5ca8';
    ctx.beginPath();
    ctx.moveTo(-14, 2);
    ctx.lineTo(0, -30);
    ctx.lineTo(14, 2);
    ctx.closePath();
    ctx.fill();
    // Dots
    ctx.fillStyle = '#ffd147';
    ctx.beginPath();
    ctx.arc(-3, -8, 2.8, 0, Math.PI * 2);
    ctx.arc(5, -5, 2.4, 0, Math.PI * 2);
    ctx.arc(1, -17, 2.5, 0, Math.PI * 2);
    ctx.fill();
    // Pom-pom
    ctx.fillStyle = '#4cc9f0';
    ctx.beginPath();
    ctx.arc(0, -32, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ==================== CARE VISUAL OVERLAYS ==================== */

  _drawMudSpots(ctx, intensity) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.85, intensity * 0.9);
    ctx.fillStyle = '#6b472a';
    const spots = [
      [-18, 6, 10, 7],
      [14, 12, 9, 6],
      [-32, -2, 8, 6],
      [2, 16, 7, 5],
      [-4, -8, 8, 5],
    ];
    for (const [sx, sy, rx, ry] of spots) {
      ctx.beginPath();
      ctx.ellipse(sx, sy, rx, ry, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  _drawFoamBubbles(ctx, level, time, cx, cy, rx, ry) {
    ctx.save();
    const count = Math.floor(level * 14) + 3;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + 0.5;
      const dist = 0.35 + ((i * 37) % 60) / 100;
      const bx = cx + Math.cos(a) * rx * dist;
      const by = cy + Math.sin(a) * ry * dist + Math.sin(time * 3 + i) * 1.5;
      const r = 6 + (i % 4) * 2.5;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(158, 224, 255, 0.8)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSparkles(ctx, time) {
    const pts = [
      [-55, -95],
      [68, -115],
      [48, -32],
      [-42, -35],
    ];
    ctx.save();
    pts.forEach(([sx, sy], i) => {
      const pulse = (Math.sin(time * 4 + i * 1.7) + 1) / 2;
      if (pulse < 0.25) return;
      const size = 5 + pulse * 6;
      ctx.fillStyle = i % 2 === 0 ? '#fff6a8' : '#ffffff';
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.moveTo(sx, sy - size);
      ctx.quadraticCurveTo(sx, sy, sx + size, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy + size);
      ctx.quadraticCurveTo(sx, sy, sx - size, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy - size);
      ctx.fill();
    });
    ctx.restore();
  }
}

window.dogRenderer = new GermanShepherdRenderer();
