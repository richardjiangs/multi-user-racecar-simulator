function installGTRReview(app, art) {
  const state = app.state;
  state.gtrPage = 0;
  state.gtrTemp = 22;
  state.gtrFan = 2;

  function selectDrive() {
    if (!state.started || state.gearMode === 'G') return;
    if (state.speedMps < -0.7) {
      app.showToast('Stop before shifting from Reverse to Drive.', 'GT-R');
      return;
    }
    app.setGear('G', 1);
  }

  function changeMap() {
    if (!app.gps) return;
    const modes = ['off', 'line', 'dashboard', 'mirror', 'ar'];
    app.gps.setMode(modes[(modes.indexOf(app.gps.mode) + 1) % modes.length]);
  }

  const actions = {
    power: () => app.setIgnition(!state.ignition),
    drive: selectDrive,
    mode: () => app.cycleMode(),
    tc: () => app.toggleEsc(),
    up: () => app.paddleUp(),
    down: () => app.paddleDown(),
    lights: () => app.toggleLights(),
    driverDoor: () => app.toggleDoor('driver'),
    passengerDoor: () => app.toggleDoor('passenger'),
    belt: () => app.latchHarness(),
    page: () => { state.gtrPage = (state.gtrPage + 1) % 3; },
    map: changeMap,
    tempUp: () => setTemperature(1),
    tempDown: () => setTemperature(-1),
    fan: () => {
      state.gtrFan = (state.gtrFan + 1) % 5;
      app.setToggle('cool', state.gtrFan > 0);
    },
    cool: () => app.setToggle('cool'),
    heat: () => app.setToggle('heat'),
    suspension: () => app.cycleMode(),
    radio: () => app.setToggle('audioCabin'),
    cruise: () => app.toggleCruise(),
    horn: () => {
      app.hornOn();
      setTimeout(() => app.hornOff(), 160);
    },
  };

  function setTemperature(change) {
    state.gtrTemp = Math.max(16, Math.min(28, state.gtrTemp + change));
    app.setToggle('cool', true);
  }

  installReviewDrawing(app, 'gtr', art, drawGTRReview, key => actions[key]?.());

  const gears = document.querySelector('.gearbox .cluster');
  gears.classList.add('gtr-gears');
  const drive = document.createElement('button');
  drive.id = 'gtrDriveBtn';
  drive.dataset.gear = 'G';
  drive.textContent = 'D';
  drive.title = 'Drive';
  drive.setAttribute('aria-label', 'Select Drive');
  drive.addEventListener('click', selectDrive);
  document.getElementById('downPaddle').before(drive);

  const style = document.createElement('style');
  style.textContent = `
    .gearbox .cluster.gtr-gears { grid-template-columns: repeat(3, minmax(29px, 38px)); }
    .gtr-gears > button { min-width: 0; padding-inline: 4px; }
    .gtr-gears > #downPaddle { grid-column: 1; }
    .gtr-gears > #upPaddle { grid-column: 3; }
    @media (min-width: 1101px) {
      .topbar { padding-right: 92px; }
    }
    @media (max-width: 1100px) {
      .gearbox .cluster.gtr-gears { grid-template-columns: repeat(3, minmax(25px, 30px)); }
    }
  `;
  document.head.append(style);

  const start = document.getElementById('startBtn');
  start.textContent = 'Start and select Drive';
  start.addEventListener('click', () => {
    selectDrive();
    app.showToast('Twin-turbo V6 ready. W or ↑ to accelerate.', 'GT-R');
  });

  app.el.paintStatus.textContent = 'Stealth Gray · dry carbon · red-accented RAYS wheels';
  const artRoot = app.el.exteriorArt;
  const wheels = artRoot.querySelectorAll('[data-r35-wheel]');
  const body = artRoot.querySelector('#r35Body');
  const wing = artRoot.querySelector('#r35Wing');
  const door = artRoot.querySelector('#r35Door');
  const doorOpening = artRoot.querySelector('#r35DoorOpening');
  const headlight = artRoot.querySelector('#r35Headlight');
  const daylight = artRoot.querySelector('#r35Daylight');
  const tail = artRoot.querySelector('#r35Tail');
  const reverse = artRoot.querySelector('#r35Reverse');

  let exteriorState = '';
  function updateExterior() {
    const spin = -(state.wheelRotation || 0);
    const trim = Math.round((state.aeroDeploy || 0) * 80) / 10;
    const doorSide = state.doors.driver ? 1 : state.doors.passenger ? -1 : 0;
    const braking = state.brake > .05;
    const reversing = state.gearMode === 'R';
    const stamp = [spin, trim, doorSide, state.lights, braking, reversing, state.rideHeight].join('|');
    if (stamp === exteriorState) return;
    exteriorState = stamp;

    for (const wheel of wheels) wheel.setAttribute('transform', `rotate(${spin})`);
    body.setAttribute('transform', state.rideHeight === 1 ? 'rotate(.65 944 290)' : '');
    wing.setAttribute('transform', `rotate(${-trim} 1057 83)`);
    // A door opening toward the camera presents a foreshortened side surface.
    doorOpening.setAttribute('opacity', doorSide ? '1' : '0');
    door.setAttribute('transform', doorSide === 1 ? 'translate(108 -6) scale(.76 1.025)' :
      doorSide === -1 ? 'translate(46 -3) scale(.90 1.015)' : '');
    headlight.setAttribute('opacity', state.lights ? '1' : '.1');
    daylight.setAttribute('opacity', state.lights ? '1' : '.5');
    tail.setAttribute('opacity', braking ? '1' : state.lights ? '.62' : '.24');
    reverse.setAttribute('opacity', reversing ? '1' : '0');
  }

  const updateUi = app.updateUi;
  app.updateUi = function (...args) {
    updateUi.apply(this, args);
    if (document.body.classList.contains('view-exterior')) updateExterior();
  };
  app.reviewArtwork.version = 'gtr-side-and-drive-v2';
}
