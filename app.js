(() => {
  'use strict';

  const STORAGE_KEY = 'happy-new-year-2027-dieu-vy-notes-v1';

  const DVD_CHAPTERS = [
    {
      title: 'Giao thừa 2027',
      image: 'assets/cover-newyear.jpg',
      subtitle: 'Happy New Year bé Diệu Vy nha. Mong khoảnh khắc đầu năm nay của bé thật ấm áp và nhẹ nhàng.',
      duration: 6,
    },
    {
      title: 'Những ngày nắng đẹp',
      image: 'assets/scene-blossoms.jpg',
      subtitle: 'Sang năm mới chúc bé lúc nào cũng vui vẻ, đi đâu cũng gặp chuyện dễ thương và người biết thương mình.',
      duration: 6,
    },
    {
      title: 'Nhớ giữ sức khỏe nha',
      image: 'assets/scene-tea.jpg',
      subtitle: 'Ăn ngon hơn một chút, ngủ sớm hơn một chút, đừng để bản thân phải mệt hay suy nghĩ nhiều quá nhe.',
      duration: 6,
    },
    {
      title: 'Cứ đáng yêu như vậy',
      image: 'assets/scene-kitten.jpg',
      subtitle: 'Mong bé Diệu Vy luôn giữ được nét hồn nhiên, đôi mắt sáng và nụ cười rất riêng như lúc này.',
      duration: 6,
    },
    {
      title: 'Mọi thứ cứ từ từ thôi',
      image: 'assets/scene-lanterns.jpg',
      subtitle: 'Điều gì bé đang mong cũng sẽ sớm ghé tới theo cách nhẹ nhàng nhất. Cứ thoải mái đi theo nhịp của bé nha.',
      duration: 6,
    },
    {
      title: 'Happy New Year 2027',
      image: 'assets/cover-newyear.jpg',
      subtitle: 'Cảm ơn bé Diệu Vy vì lúc nào cũng mang lại cảm giác dễ chịu đến thế. Năm 2027 thật bình an và nhiều niềm vui nha.',
      duration: 7,
    },
  ];

  const WISH_BOOKS = [
    {
      id: 'vol-1',
      volume: 'VOLUME 1',
      emblem: '✿',
      title: 'những ngày thật dịu',
      main: '#d98797',
      accent: '#9f4759',
      tint: '#f8e6ea',
      from: 'chúc năm mới 2027 thật vui nha',
      image: 'assets/scene-blossoms.jpg',
      wish: 'Sang 2027 rồi, chuyện gì làm bé buồn trong năm cũ cứ bỏ lại hết nha. Năm mới chỉ giữ lại những điều khiến bé thấy dễ chịu thôi.',
      placeholder: 'chạm để ghi một điều nhỏ khiến bé thấy vui hôm nay...',
    },
    {
      id: 'vol-2',
      volume: 'VOLUME 2',
      emblem: '✦',
      title: 'một năm bình yên',
      main: '#8f82c7',
      accent: '#594b98',
      tint: '#ebe7f9',
      from: 'dành riêng cho bé Diệu Vy · 2027',
      image: 'assets/scene-lanterns.jpg',
      wish: 'Chúc bé Diệu Vy một năm thật chill. Không cần phải gồng lên lúc nào cũng ổn đâu, mệt một xíu thì cứ nghỉ ngơi cho thoải mái nhé.',
      placeholder: 'chạm để gửi một điều ước nhỏ cho 2027...',
    },
    {
      id: 'vol-3',
      volume: 'VOLUME 3',
      emblem: '❀',
      title: 'cười nhiều hơn chút',
      main: '#e08261',
      accent: '#a64d2f',
      tint: '#fbeae3',
      from: 'chúc mỗi ngày đều có chút ngọt ngào',
      image: 'assets/scene-tea.jpg',
      wish: 'Mong mỗi ngày của bé đều có vài chuyện nhỏ xíu làm em vui. Một món đồ uống hợp vị, một bài nhạc hay, hay đơn giản là một buổi tối thật chill.',
      placeholder: 'chạm để viết món ngon hay nơi bé muốn ghé năm nay...',
    },
    {
      id: 'vol-4',
      volume: 'VOLUME 4',
      emblem: '✧',
      title: 'rực rỡ theo cách riêng',
      main: '#d8af55',
      accent: '#8f691b',
      tint: '#f9f1dc',
      from: 'cứ vui vẻ theo nhịp của riêng bé',
      image: 'assets/scene-kitten.jpg',
      wish: 'Chúc bé năm nay làm được nhiều điều bé thích, tự tin với lựa chọn của mình và lúc nào cũng thấy vui khi nhìn lại.',
      placeholder: 'chạm để viết một mục tiêu dễ thương cho 2027...',
    },
    {
      id: 'vol-5',
      volume: 'VOLUME 5',
      emblem: '♡',
      title: 'trang riêng của Diệu Vy',
      main: '#7c9f7a',
      accent: '#486c46',
      tint: '#e6f0e5',
      from: 'Happy New Year 2027 · gửi bé Diệu Vy',
      image: 'assets/cover-newyear.jpg',
      wish: 'Happy New Year 2027 bé Diệu Vy. Mong mọi điều tốt lành và dịu dàng nhất đều ưu tiên ghé qua chỗ bé trước tiên nha.',
      placeholder: 'chạm để viết lời nhắn năm mới của riêng bé...',
    },
  ];

  const FORTUNE_SLIPS = [
    {
      tag: 'QUẺ NẮNG SỚM',
      text: 'Sắp có một chuyện vui nhỏ xíu ghé qua làm bé Diệu Vy cười cả buổi đó.',
    },
    {
      tag: 'QUẺ TRÀ ẤM',
      text: 'Năm 2027 của bé sẽ trôi qua thật êm, ít chuyện đau đầu và nhiều buổi chiều thảnh thơi.',
    },
    {
      tag: 'QUẺ HOA HỒNG PHẤN',
      text: 'Chúc bé năm nay lúc nào cũng xinh xắn, rạng rỡ và tự tin theo cách rất riêng của mình.',
    },
    {
      tag: 'QUẺ NGỦ NGON',
      text: 'Tối nay ngủ thật sâu nha. Năm mới ít thức khuya, nhiều giấc mơ đẹp và sáng dậy thật tỉnh táo.',
    },
    {
      tag: 'QUẺ ĐỒ ĂN NGON',
      text: 'Năm nay đi ăn đâu cũng trúng quán ngon, gọi món nào cũng hợp khẩu vị của bé hết.',
    },
    {
      tag: 'QUẺ BÌNH AN',
      text: 'Đi đâu cũng thuận lợi, gặp ai cũng dễ thương, những điều lành cứ tự nhiên tìm tới bé.',
    },
    {
      tag: 'QUẺ ĐIỀU ƯỚC',
      text: 'Điều bé vừa nghĩ trong đầu lúc giao thừa có duyên lắm đó, cứ tin là nó sẽ sớm thành thật nha.',
    },
    {
      tag: 'QUẺ MAY MẮN',
      text: 'Một năm mới nhẹ nhàng, nhiều tiếng cười và thật nhiều khoảnh khắc đáng nhớ đang chờ bé Diệu Vy phía trước.',
    },
  ];

  const TRACKS = [
    {
      title: 'Khúc Giao Mùa 2027 · Bé Diệu Vy',
      tempoMs: 520,
      melody: [
        [523.25, 659.25], [659.25], [783.99], [1046.5, 659.25],
        [987.77], [880.0], [783.99, 523.25], [659.25],
        [698.46, 440.0], [880.0], [1046.5], [880.0],
        [783.99, 493.88], [659.25], [587.33], [523.25, 392.0],
      ],
    },
    {
      title: 'Mùa Hoa Nở Dịu Dàng · Hộp Nhạc',
      tempoMs: 470,
      melody: [
        [587.33, 440.0], [659.25], [783.99], [880.0, 587.33],
        [1046.5], [880.0], [783.99, 523.25], [659.25],
        [523.25, 392.0], [587.33], [659.25], [783.99],
        [659.25, 440.0], [587.33], [523.25], [440.0, 329.63],
      ],
    },
  ];

  const state = {
    stage: 'intro',
    activeModal: null,
    discLoaded: false,
    dvdPlaying: false,
    dvdElapsed: 0,
    dvdChapterIdx: 0,
    activeImgSlot: 'A',
    currentBookIdx: 0,
    bookView: 'cover',
    notes: loadSavedNotes(),
    fortuneIdx: -1,
    candleBright: false,
    musicPlaying: false,
    trackIdx: 0,
  };

  // DOM References
  const appEl = document.getElementById('app');
  const flowerIntro = document.getElementById('flowerIntro');
  const flowerCanvas = document.getElementById('flowerCanvas');
  const introOverlay = document.getElementById('introOverlay');
  const revealBtn = document.getElementById('revealBtn');
  const roomStage = document.getElementById('roomStage');
  const deskHint = document.getElementById('deskHint');
  const wishToast = document.getElementById('wishToast');
  const burstLayer = document.getElementById('burstLayer');

  // Music UI
  const musicPill = document.getElementById('musicPill');
  const trackTitle = document.getElementById('trackTitle');
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const prevTrackBtn = document.getElementById('prevTrackBtn');
  const nextTrackBtn = document.getElementById('nextTrackBtn');
  const dockSoundBtn = document.getElementById('dockSoundBtn');
  const dockPlayEjectBtn = document.getElementById('dockPlayEjectBtn');
  const dockPlayEjectLabel = document.getElementById('dockPlayEjectLabel');

  // Desk interactive elements
  const dvdPlayerTrigger = document.getElementById('dvdPlayerTrigger');
  const dvdCaseTrigger = document.getElementById('dvdCaseTrigger');
  const deskFrameTrigger = document.getElementById('deskFrameTrigger');
  const fortuneTrigger = document.getElementById('fortuneTrigger');
  const candleTrigger = document.getElementById('candleTrigger');
  const teaTrigger = document.getElementById('teaTrigger');
  const candleGlow = document.getElementById('candleGlow');
  const teaSteam = document.getElementById('teaSteam');
  const deskDisc = document.getElementById('deskDisc');
  const deskDvdScreen = document.getElementById('deskDvdScreen');
  const deskScreenImg = document.getElementById('deskScreenImg');
  const deskTimecode = document.getElementById('deskTimecode');
  const deskDvdLed = document.getElementById('deskDvdLed');

  // Modals
  const caseModal = document.getElementById('caseModal');
  const dvdModal = document.getElementById('dvdModal');
  const bookModal = document.getElementById('bookModal');
  const fortuneModal = document.getElementById('fortuneModal');
  const frameModal = document.getElementById('frameModal');

  // Case Zoom elements
  const zoomDiscBtn = document.getElementById('zoomDiscBtn');
  const trayEmptyNote = document.getElementById('trayEmptyNote');
  const openPlayerFromEmptyBtn = document.getElementById('openPlayerFromEmptyBtn');
  const caseCaption = document.getElementById('caseCaption');

  // DVD Zoom elements
  const filmStage = document.getElementById('filmStage');
  const filmImgA = document.getElementById('filmImgA');
  const filmImgB = document.getElementById('filmImgB');
  const filmSparkleCanvas = document.getElementById('filmSparkleCanvas');
  const filmChapterTitle = document.getElementById('filmChapterTitle');
  const filmSubtitle = document.getElementById('filmSubtitle');
  const filmProgressFill = document.getElementById('filmProgressFill');
  const zoomTimecode = document.getElementById('zoomTimecode');
  const dvdChapterPill = document.getElementById('dvdChapterPill');
  const insertDiscFromZoomBtn = document.getElementById('insertDiscFromZoomBtn');
  const hwPrevBtn = document.getElementById('hwPrevBtn');
  const hwPlayPauseBtn = document.getElementById('hwPlayPauseBtn');
  const hwNextBtn = document.getElementById('hwNextBtn');
  const hwRestartBtn = document.getElementById('hwRestartBtn');
  const hwMusicBtn = document.getElementById('hwMusicBtn');
  const hwEjectBtn = document.getElementById('hwEjectBtn');
  const zoomDvdLed = document.getElementById('zoomDvdLed');

  // Book Modal elements
  const bookStageWrap = document.getElementById('bookStageWrap');
  const bookSwitcher = document.getElementById('bookSwitcher');
  const bookCoverCard = document.getElementById('bookCoverCard');
  const coverEmblem = document.getElementById('coverEmblem');
  const coverTitle = document.getElementById('coverTitle');
  const coverImg = document.getElementById('coverImg');
  const coverVol = document.getElementById('coverVol');
  const bookplateFrom = document.getElementById('bookplateFrom');
  const leftPageFooter = document.getElementById('leftPageFooter');
  const spreadImg = document.getElementById('spreadImg');
  const spreadWishText = document.getElementById('spreadWishText');
  const openNoteEditorBtn = document.getElementById('openNoteEditorBtn');
  const spreadUserNote = document.getElementById('spreadUserNote');
  const rightPageNumber = document.getElementById('rightPageNumber');
  const noteComposer = document.getElementById('noteComposer');
  const composerPageLabel = document.getElementById('composerPageLabel');
  const noteInput = document.getElementById('noteInput');
  const closeComposerBtn = document.getElementById('closeComposerBtn');

  // Fortune elements
  const fortuneTag = document.getElementById('fortuneTag');
  const fortuneText = document.getElementById('fortuneText');
  const drawFortuneBtn = document.getElementById('drawFortuneBtn');

  function loadSavedNotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveNotes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.notes));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  // =========================================================
  // Gentle Polyphonic Web Audio Music Box Engine
  // =========================================================
  class MusicBoxEngine {
    constructor() {
      this.ctx = null;
      this.timer = null;
      this.step = 0;
      this.playing = false;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    playNote(freq, durationSec, volume = 0.055) {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const overtoneGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      overtoneGain.gain.setValueAtTime(0.0001, now);
      overtoneGain.gain.exponentialRampToValueAtTime(volume * 0.24, now + 0.02);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.55);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + durationSec + 0.04);
      overtone.stop(now + durationSec + 0.04);
    }

    playChime() {
      this.ensureContext();
      if (!this.ctx) return;
      this.playNote(783.99, 0.7, 0.045);
      window.setTimeout(() => this.playNote(1046.5, 0.9, 0.04), 90);
    }

    start() {
      this.ensureContext();
      if (!this.ctx) return;
      if (this.playing) return;
      this.playing = true;
      const tick = () => {
        if (!this.playing) return;
        const track = TRACKS[state.trackIdx];
        const chord = track.melody[this.step % track.melody.length];
        chord.forEach((freq, idx) => {
          this.playNote(freq, 1.45, idx === 0 ? 0.052 : 0.026);
        });
        this.step += 1;
        this.timer = window.setTimeout(tick, track.tempoMs);
      };
      tick();
    }

    stop() {
      this.playing = false;
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }

    restartForTrack() {
      this.step = 0;
      if (this.playing) {
        this.stop();
        this.start();
      }
    }
  }

  const musicBox = new MusicBoxEngine();

  function syncMusicUI() {
    musicPill.classList.toggle('is-playing', state.musicPlaying);
    musicToggleBtn.setAttribute('aria-pressed', String(state.musicPlaying));
    dockSoundBtn.classList.toggle('is-muted', !state.musicPlaying);
    dockSoundBtn.setAttribute('aria-pressed', String(state.musicPlaying));
    trackTitle.textContent = TRACKS[state.trackIdx].title;
  }

  function toggleMusic(forcePlay) {
    const next = typeof forcePlay === 'boolean' ? forcePlay : !state.musicPlaying;
    state.musicPlaying = next;
    if (next) {
      musicBox.start();
    } else {
      musicBox.stop();
    }
    syncMusicUI();
  }

  function switchTrack(delta) {
    state.trackIdx = (state.trackIdx + delta + TRACKS.length) % TRACKS.length;
    musicBox.restartForTrack();
    syncMusicUI();
    showToast(`Đang phát: ${TRACKS[state.trackIdx].title}`);
  }

  // =========================================================
  // Stage 1: Lush Painterly Blooming Flower Curtain Canvas
  // =========================================================
  function initFlowerCurtain() {
    const ctx = flowerCanvas.getContext('2d');
    if (!ctx) {
      introOverlay.classList.add('is-ready');
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let blooms = [];
    let rafId = null;
    const startTime = performance.now();

    const PALETTES = [
      { outer: '#b82532', mid: '#d8414e', inner: '#f28b97', center: '#f9d27a', petals: 11, layers: 4 },
      { outer: '#c92e3f', mid: '#e45c6d', inner: '#f9b3be', center: '#fde094', petals: 9, layers: 3 },
      { outer: '#e88da3', mid: '#f3afc0', inner: '#fde1e8', center: '#f7ca70', petals: 10, layers: 3 },
      { outer: '#e6d7c5', mid: '#f7efe3', inner: '#fffdf9', center: '#e9b85b', petals: 10, layers: 4 },
      { outer: '#a81e2c', mid: '#cc313f', inner: '#e86875', center: '#f6cb6f', petals: 12, layers: 4 },
      { outer: '#d65668', mid: '#ee8896', inner: '#ffd6dd', center: '#fae09b', petals: 8, layers: 3 },
    ];

    function buildBlooms() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      flowerCanvas.width = Math.round(width * dpr);
      flowerCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width / 2;
      const cy = height / 2;
      const maxR = Math.hypot(cx, cy) * 1.16;
      const baseSize = Math.min(width, height) * 0.135;
      const total = Math.max(92, Math.min(140, Math.round((width * height) / 9200)));

      blooms = [];
      const goldenAngle = 2.39996323;
      for (let i = 0; i < total; i += 1) {
        const frac = Math.sqrt((i + 0.3) / total);
        const radius = frac * maxR;
        const angle = i * goldenAngle + (i % 7) * 0.16;
        const x = cx + Math.cos(angle) * radius * (width / Math.max(width, height) * 1.08);
        const y = cy + Math.sin(angle) * radius * (height / Math.max(width, height) * 1.08);
        const palette = PALETTES[(i * 5 + (i % 3)) % PALETTES.length];
        const size = baseSize * (0.68 + ((i * 17) % 10) * 0.056);
        const delay = reducedMotion ? 0 : frac * 2100 + (i % 5) * 40;
        blooms.push({
          x,
          y,
          size,
          rotation: (i * 0.73) % (Math.PI * 2),
          swaySpeed: 0.45 + (i % 5) * 0.12,
          swayPhase: i * 0.9,
          delay,
          duration: reducedMotion ? 1 : 900 + (i % 4) * 150,
          palette,
        });
      }
    }

    function drawFlower(flower, progress, timeSec) {
      if (progress <= 0) return;
      const ease = 1 - Math.pow(1 - Math.min(progress, 1), 3);
      const r = flower.size * ease;
      if (r < 2) return;

      const sway = Math.sin(timeSec * flower.swaySpeed + flower.swayPhase) * 0.045;
      ctx.save();
      ctx.translate(flower.x, flower.y);
      ctx.rotate(flower.rotation + (1 - ease) * 0.55 + sway);

      const { outer, mid, inner, center, petals, layers } = flower.palette;

      // Soft botanical shadow behind bloom
      ctx.fillStyle = 'rgba(72, 16, 24, 0.12)';
      ctx.beginPath();
      ctx.arc(3, 5, r * 0.88, 0, Math.PI * 2);
      ctx.fill();

      for (let layer = 0; layer < layers; layer += 1) {
        const layerFrac = 1 - layer * 0.21;
        const layerRadius = r * layerFrac;
        const count = Math.max(5, petals - layer);
        const offset = layer * 0.42;

        for (let p = 0; p < count; p += 1) {
          const a = (p / count) * Math.PI * 2 + offset;
          ctx.save();
          ctx.rotate(a);

          const grad = ctx.createRadialGradient(0, -layerRadius * 0.22, layerRadius * 0.08, 0, -layerRadius * 0.54, layerRadius * 0.72);
          if (layer === 0) {
            grad.addColorStop(0, mid);
            grad.addColorStop(0.7, outer);
            grad.addColorStop(1, outer);
          } else if (layer === 1) {
            grad.addColorStop(0, inner);
            grad.addColorStop(0.65, mid);
            grad.addColorStop(1, outer);
          } else {
            grad.addColorStop(0, '#fffaf5');
            grad.addColorStop(0.55, inner);
            grad.addColorStop(1, mid);
          }

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(
            -layerRadius * 0.46, -layerRadius * 0.28,
            -layerRadius * 0.44, -layerRadius * 0.94,
            0, -layerRadius * 1.02
          );
          ctx.bezierCurveTo(
            layerRadius * 0.44, -layerRadius * 0.94,
            layerRadius * 0.46, -layerRadius * 0.28,
            0, 0
          );
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 245, 240, 0.18)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Warm golden stamen center
      const centerR = r * 0.18;
      const cGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, centerR);
      cGrad.addColorStop(0, '#fff6d1');
      cGrad.addColorStop(0.65, center);
      cGrad.addColorStop(1, 'rgba(182, 114, 34, 0.85)');
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.arc(0, 0, centerR, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    let revealedButton = false;
    function render(now) {
      if (state.stage !== 'intro') {
        cancelAnimationFrame(rafId);
        return;
      }
      const elapsed = now - startTime;
      const timeSec = elapsed / 1000;

      ctx.fillStyle = '#f8f3ec';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < blooms.length; i += 1) {
        const b = blooms[i];
        const p = (elapsed - b.delay) / b.duration;
        drawFlower(b, p, timeSec);
      }

      if (!revealedButton && (reducedMotion || elapsed > 2350)) {
        revealedButton = true;
        introOverlay.classList.add('is-ready');
      }

      rafId = requestAnimationFrame(render);
    }

    buildBlooms();
    window.addEventListener('resize', () => {
      if (state.stage === 'intro') {
        buildBlooms();
      }
    });
    rafId = requestAnimationFrame(render);
  }

  function revealRoom() {
    if (state.stage !== 'intro') return;
    state.stage = 'desk';
    appEl.dataset.stage = 'desk';
    centerMobileRoom();
    toggleMusic(true);
    spawnCelebrationBurst(window.innerWidth / 2, window.innerHeight * 0.72, ['✿', '❀', '✦', '♡']);

    flowerIntro.classList.add('is-parting');
    window.setTimeout(() => {
      flowerIntro.classList.add('is-gone');
      deskHint.classList.add('is-visible');
      window.setTimeout(() => deskHint.classList.remove('is-visible'), 6800);
    }, 1150);
  }

  // =========================================================
  // Toast & Celebration Sparkles
  // =========================================================
  let toastTimer = null;
  function showToast(message) {
    wishToast.textContent = message;
    wishToast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      wishToast.classList.remove('is-visible');
    }, 3400);
  }

  function spawnCelebrationBurst(x, y, symbols = ['♡', '✦', '✿', '✧']) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#d96b82', '#e8a958', '#8f82c7', '#e08261', '#f39db0'];
    for (let i = 0; i < 12; i += 1) {
      const node = document.createElement('span');
      node.className = 'burst-particle';
      node.textContent = symbols[i % symbols.length];
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.35;
      const dist = 42 + Math.random() * 68;
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      node.style.color = colors[i % colors.length];
      node.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      node.style.setProperty('--dy', `${Math.sin(angle) * dist - 26}px`);
      burstLayer.appendChild(node);
      window.setTimeout(() => node.remove(), 1250);
    }
  }

  // =========================================================
  // Modal Navigation
  // =========================================================
  const MODALS = {
    case: caseModal,
    dvd: dvdModal,
    book: bookModal,
    fortune: fortuneModal,
    frame: frameModal,
  };

  function closeAllModals() {
    Object.values(MODALS).forEach((m) => {
      m.hidden = true;
    });
    noteComposer.hidden = true;
    state.activeModal = null;
    appEl.dataset.modalOpen = 'false';
  }

  function openModal(name) {
    closeAllModals();
    const target = MODALS[name];
    if (!target) return;
    target.hidden = false;
    state.activeModal = name;
    appEl.dataset.modalOpen = 'true';
    deskHint.classList.remove('is-visible');
  }

  // =========================================================
  // DVD Player & Animated New Year 2027 Film Engine
  // =========================================================
  const TOTAL_FILM_SECONDS = DVD_CHAPTERS.reduce((sum, ch) => sum + ch.duration, 0);
  let dvdTickTimer = null;

  function formatTimecode(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = String(Math.floor(s / 60)).padStart(2, '0');
    const rem = String(s % 60).padStart(2, '0');
    return `00:${mins}:${rem}`;
  }

  function getChapterAtSecond(elapsed) {
    let acc = 0;
    for (let i = 0; i < DVD_CHAPTERS.length; i += 1) {
      if (elapsed < acc + DVD_CHAPTERS[i].duration || i === DVD_CHAPTERS.length - 1) {
        return { index: i, chapter: DVD_CHAPTERS[i], startSec: acc };
      }
      acc += DVD_CHAPTERS[i].duration;
    }
    return { index: 0, chapter: DVD_CHAPTERS[0], startSec: 0 };
  }

  function crossfadeFilmImage(chapter) {
    const nextSlot = state.activeImgSlot === 'A' ? 'B' : 'A';
    const nextImg = nextSlot === 'A' ? filmImgA : filmImgB;
    const prevImg = nextSlot === 'A' ? filmImgB : filmImgA;
    nextImg.src = chapter.image;
    nextImg.classList.toggle('img-portrait', Boolean(chapter.portrait));
    nextImg.classList.add('is-active');
    prevImg.classList.remove('is-active');
    state.activeImgSlot = nextSlot;
    deskScreenImg.src = chapter.image;
    deskScreenImg.classList.toggle('img-portrait', Boolean(chapter.portrait));
  }

  function syncDvdUI(forceImage = false) {
    deskDisc.classList.toggle('is-loaded', state.discLoaded);
    deskDvdScreen.classList.toggle('is-playing', state.discLoaded);
    deskDvdLed.classList.toggle('is-on', state.discLoaded);
    zoomDvdLed.classList.toggle('is-on', state.discLoaded);
    filmStage.classList.toggle('is-loaded', state.discLoaded);

    zoomDiscBtn.classList.toggle('is-gone', state.discLoaded);
    zoomDiscBtn.classList.remove('is-ejecting');
    trayEmptyNote.classList.toggle('is-visible', state.discLoaded);
    caseCaption.textContent = state.discLoaded
      ? 'Đĩa đang phát trên máy DVD, chạm để xem màn hình nhé'
      : 'Chạm vào đĩa DVD để đưa vào máy phát nhé';

    dockPlayEjectLabel.textContent = state.discLoaded ? 'Eject' : 'Play';

    const { index, chapter } = getChapterAtSecond(state.dvdElapsed);
    if (forceImage || index !== state.dvdChapterIdx) {
      state.dvdChapterIdx = index;
      crossfadeFilmImage(chapter);
    }

    filmChapterTitle.textContent = chapter.title;
    filmSubtitle.textContent = chapter.subtitle;
    dvdChapterPill.textContent = `Chương ${index + 1} / ${DVD_CHAPTERS.length}`;
    const tc = formatTimecode(state.dvdElapsed);
    zoomTimecode.textContent = tc;
    deskTimecode.textContent = tc;
    const pct = Math.min(100, (state.dvdElapsed / TOTAL_FILM_SECONDS) * 100);
    filmProgressFill.style.width = `${pct}%`;
  }

  function startDvdLoop() {
    if (dvdTickTimer) clearInterval(dvdTickTimer);
    dvdTickTimer = window.setInterval(() => {
      if (!state.discLoaded || !state.dvdPlaying) return;
      state.dvdElapsed += 0.25;
      if (state.dvdElapsed >= TOTAL_FILM_SECONDS) {
        state.dvdElapsed = 0;
      }
      syncDvdUI(false);
    }, 250);
  }

  function loadAndPlayDisc({ openPlayerAfter = true } = {}) {
    musicBox.playChime();
    if (!state.musicPlaying) {
      toggleMusic(true);
    }

    if (state.activeModal === 'case' && !state.discLoaded) {
      zoomDiscBtn.classList.add('is-ejecting');
      window.setTimeout(() => {
        state.discLoaded = true;
        state.dvdPlaying = true;
        state.dvdElapsed = 0;
        syncDvdUI(true);
        startDvdLoop();
        if (openPlayerAfter) {
          window.setTimeout(() => openModal('dvd'), 360);
        }
      }, 540);
      return;
    }

    state.discLoaded = true;
    state.dvdPlaying = true;
    state.dvdElapsed = 0;
    syncDvdUI(true);
    startDvdLoop();
    if (openPlayerAfter) {
      openModal('dvd');
    }
  }

  function ejectDisc() {
    state.discLoaded = false;
    state.dvdPlaying = false;
    state.dvdElapsed = 0;
    if (dvdTickTimer) {
      clearInterval(dvdTickTimer);
      dvdTickTimer = null;
    }
    syncDvdUI(false);
    showToast('Đã lấy đĩa DVD ra khỏi máy');
  }

  function jumpChapter(delta) {
    if (!state.discLoaded) {
      loadAndPlayDisc({ openPlayerAfter: true });
      return;
    }
    const nextIdx = (state.dvdChapterIdx + delta + DVD_CHAPTERS.length) % DVD_CHAPTERS.length;
    let targetSec = 0;
    for (let i = 0; i < nextIdx; i += 1) {
      targetSec += DVD_CHAPTERS[i].duration;
    }
    state.dvdElapsed = targetSec;
    state.dvdPlaying = true;
    syncDvdUI(true);
  }

  // Subtle floating golden motes inside the zoomed DVD film screen
  function initFilmSparkles() {
    const ctx = filmSparkleCanvas.getContext('2d');
    if (!ctx) return;
    const particles = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 47) % 100,
      y: (i * 29) % 100,
      r: 1 + (i % 3) * 0.85,
      speed: 0.12 + (i % 4) * 0.06,
      phase: i * 0.7,
    }));

    function draw(now) {
      if (state.activeModal === 'dvd' && state.discLoaded) {
        const rect = filmSparkleCanvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          if (filmSparkleCanvas.width !== Math.round(rect.width)) {
            filmSparkleCanvas.width = Math.round(rect.width);
            filmSparkleCanvas.height = Math.round(rect.height);
          }
          const w = filmSparkleCanvas.width;
          const h = filmSparkleCanvas.height;
          ctx.clearRect(0, 0, w, h);
          const t = now / 1000;
          particles.forEach((p) => {
            p.y -= p.speed;
            if (p.y < -4) p.y = 104;
            const px = ((p.x + Math.sin(t + p.phase) * 2.2) / 100) * w;
            const py = (p.y / 100) * h;
            const alpha = 0.28 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.1 + p.phase));
            ctx.fillStyle = `rgba(255, 236, 198, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(px, py, p.r, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // =========================================================
  // Interactive 5 Hardcover Wish Books & Writable Pages
  // =========================================================
  function buildBookSwitcher() {
    bookSwitcher.innerHTML = '';
    WISH_BOOKS.forEach((book, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'book-dot-btn';
      btn.style.background = book.main;
      btn.textContent = String(idx + 1);
      btn.setAttribute('aria-label', `Chuyển sang cuốn sổ ${idx + 1}: ${book.title}`);
      btn.addEventListener('click', () => {
        openBook(idx, state.bookView);
      });
      bookSwitcher.appendChild(btn);
    });
  }

  function renderBook() {
    const book = WISH_BOOKS[state.currentBookIdx];
    bookStageWrap.dataset.bookView = state.bookView;
    bookStageWrap.style.setProperty('--active-book-main', book.main);
    bookStageWrap.style.setProperty('--active-book-accent', book.accent);
    bookStageWrap.style.setProperty('--active-book-tint', book.tint);

    coverEmblem.textContent = book.emblem;
    coverTitle.textContent = book.title;
    coverImg.src = book.image;
    coverImg.classList.toggle('img-portrait', Boolean(book.portrait));
    coverVol.textContent = book.volume;

    bookplateFrom.textContent = book.from;
    leftPageFooter.textContent = `${book.volume} · 2027`;
    spreadImg.src = book.image;
    spreadImg.classList.toggle('img-portrait', Boolean(book.portrait));
    spreadWishText.textContent = book.wish;
    rightPageNumber.textContent = `TRANG ${state.currentBookIdx + 1}`;
    composerPageLabel.textContent = `TRANG ${state.currentBookIdx + 1} · LỜI NHẮN CỦA BÉ DIỆU VY`;

    const saved = (state.notes[book.id] || '').trim();
    if (saved) {
      spreadUserNote.textContent = saved;
      openNoteEditorBtn.classList.add('has-note');
    } else {
      spreadUserNote.textContent = book.placeholder;
      openNoteEditorBtn.classList.remove('has-note');
    }

    Array.from(bookSwitcher.children).forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === state.currentBookIdx);
    });
  }

  function openBook(idx, view = 'cover') {
    state.currentBookIdx = idx;
    state.bookView = view;
    noteComposer.hidden = true;
    renderBook();
    openModal('book');
  }

  function openNoteComposer() {
    const book = WISH_BOOKS[state.currentBookIdx];
    noteInput.value = state.notes[book.id] || '';
    noteComposer.hidden = false;
    noteInput.focus();
  }

  // =========================================================
  // Fortune Slip Notebook ("Quẻ nhỏ đầu năm 2027")
  // =========================================================
  function drawFortune() {
    let nextIdx = Math.floor(Math.random() * FORTUNE_SLIPS.length);
    if (nextIdx === state.fortuneIdx) {
      nextIdx = (nextIdx + 1) % FORTUNE_SLIPS.length;
    }
    state.fortuneIdx = nextIdx;
    const slip = FORTUNE_SLIPS[nextIdx];
    fortuneTag.textContent = slip.tag;
    fortuneText.textContent = slip.text;
    musicBox.playChime();
    const rect = drawFortuneBtn.getBoundingClientRect();
    spawnCelebrationBurst(rect.left + rect.width / 2, rect.top, ['✦', '✿', '♡']);
  }

  // =========================================================
  // Subtle Mouse Parallax on Cozy Desk (Desktop)
  // =========================================================
  function initParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    window.addEventListener('pointermove', (e) => {
      if (state.stage !== 'desk' || state.activeModal) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * -12;
      const ny = (e.clientY / window.innerHeight - 0.5) * -8;
      roomStage.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0) scale(1.018)`;
    });
  }

  // =========================================================
  // Event Bindings
  // =========================================================
  revealBtn.addEventListener('click', revealRoom);

  musicToggleBtn.addEventListener('click', () => toggleMusic());
  dockSoundBtn.addEventListener('click', () => toggleMusic());
  prevTrackBtn.addEventListener('click', () => switchTrack(-1));
  nextTrackBtn.addEventListener('click', () => switchTrack(1));

  dockPlayEjectBtn.addEventListener('click', () => {
    if (state.discLoaded) {
      ejectDisc();
    } else {
      openModal('case');
      window.setTimeout(() => {
        if (state.activeModal === 'case' && !state.discLoaded) {
          loadAndPlayDisc({ openPlayerAfter: true });
        }
      }, 420);
    }
  });

  dvdCaseTrigger.addEventListener('click', () => {
    syncDvdUI(false);
    openModal('case');
  });

  zoomDiscBtn.addEventListener('click', () => {
    if (!state.discLoaded) {
      loadAndPlayDisc({ openPlayerAfter: true });
    }
  });

  openPlayerFromEmptyBtn.addEventListener('click', () => openModal('dvd'));

  dvdPlayerTrigger.addEventListener('click', () => {
    syncDvdUI(false);
    openModal('dvd');
  });

  insertDiscFromZoomBtn.addEventListener('click', () => {
    loadAndPlayDisc({ openPlayerAfter: true });
  });

  hwPrevBtn.addEventListener('click', () => jumpChapter(-1));
  hwNextBtn.addEventListener('click', () => jumpChapter(1));
  hwPlayPauseBtn.addEventListener('click', () => {
    if (!state.discLoaded) {
      loadAndPlayDisc({ openPlayerAfter: true });
      return;
    }
    state.dvdPlaying = !state.dvdPlaying;
    showToast(state.dvdPlaying ? 'Đang tiếp tục phát cuộn phim 2027' : 'Đã tạm dừng cuộn phim');
  });
  hwRestartBtn.addEventListener('click', () => {
    if (!state.discLoaded) {
      loadAndPlayDisc({ openPlayerAfter: true });
      return;
    }
    state.dvdElapsed = 0;
    state.dvdPlaying = true;
    syncDvdUI(true);
    showToast('Phát lại từ khoảnh khắc đầu tiên');
  });
  hwMusicBtn.addEventListener('click', () => toggleMusic());
  hwEjectBtn.addEventListener('click', () => ejectDisc());

  // Bookshelf clicks
  document.querySelectorAll('.shelf-book').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.book || 0);
      openBook(idx, 'cover');
    });
  });

  // Mobile quick-access gift tray bindings
  document.querySelectorAll('[data-mobile-book]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mobileBook || 0);
      openBook(idx, 'cover');
    });
  });

  document.querySelectorAll('[data-mobile-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.mobileAction;
      if (action === 'case') {
        syncDvdUI(false);
        openModal('case');
      } else if (action === 'dvd') {
        if (!state.discLoaded) {
          loadAndPlayDisc({ openPlayerAfter: true });
        } else {
          syncDvdUI(false);
          openModal('dvd');
        }
      } else if (action === 'frame') {
        openModal('frame');
      } else if (action === 'fortune') {
        openModal('fortune');
        if (state.fortuneIdx === -1) drawFortune();
      }
    });
  });

  bookCoverCard.addEventListener('click', () => {
    state.bookView = 'spread';
    renderBook();
    musicBox.playChime();
  });

  openNoteEditorBtn.addEventListener('click', openNoteComposer);
  closeComposerBtn.addEventListener('click', () => {
    noteComposer.hidden = true;
  });

  noteInput.addEventListener('input', () => {
    const book = WISH_BOOKS[state.currentBookIdx];
    const val = noteInput.value;
    spreadUserNote.textContent = val.trim() ? val : book.placeholder;
    openNoteEditorBtn.classList.toggle('has-note', Boolean(val.trim()));
  });

  noteComposer.addEventListener('submit', (e) => {
    e.preventDefault();
    const book = WISH_BOOKS[state.currentBookIdx];
    const text = noteInput.value.trim();
    state.notes[book.id] = text;
    saveNotes();
    renderBook();
    noteComposer.hidden = true;
    const rect = openNoteEditorBtn.getBoundingClientRect();
    spawnCelebrationBurst(rect.left + rect.width / 2, rect.top + 16, ['♡', '✿', '✦']);
    showToast(text ? 'Đã lưu lời nhắn nhỏ của bé Diệu Vy ♡' : 'Đã cập nhật trang sổ');
  });

  // Fortune notebook, keepsake frame, candle & teacup delights
  fortuneTrigger.addEventListener('click', () => {
    openModal('fortune');
    if (state.fortuneIdx === -1) {
      drawFortune();
    }
  });
  drawFortuneBtn.addEventListener('click', drawFortune);

  deskFrameTrigger.addEventListener('click', () => openModal('frame'));

  candleTrigger.addEventListener('click', (e) => {
    state.candleBright = !state.candleBright;
    candleGlow.classList.toggle('is-bright', state.candleBright);
    musicBox.playChime();
    spawnCelebrationBurst(e.clientX, e.clientY - 12, ['✦', '✧', '♡']);
    showToast(
      state.candleBright
        ? 'Đã thắp thêm ánh nến ấm cho năm 2027 của bé Diệu Vy'
        : 'Ngọn nến nhỏ vẫn đang dịu dàng giữ điều ước cho bé'
    );
  });

  teaTrigger.addEventListener('click', (e) => {
    teaSteam.classList.add('is-boosted');
    window.setTimeout(() => teaSteam.classList.remove('is-boosted'), 2800);
    musicBox.playChime();
    spawnCelebrationBurst(e.clientX, e.clientY - 16, ['❀', '✦', '♡']);
    showToast('Nhâm nhi chút trà ấm cho năm 2027 lúc nào cũng nhẹ lòng nhé');
  });

  // Modal close handlers
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeModal) {
      if (!noteComposer.hidden) {
        noteComposer.hidden = true;
      } else {
        closeAllModals();
      }
    } else if (state.activeModal === 'dvd') {
      if (e.key === 'ArrowRight') jumpChapter(1);
      if (e.key === 'ArrowLeft') jumpChapter(-1);
    } else if (state.activeModal === 'book' && noteComposer.hidden) {
      if (e.key === 'ArrowRight') {
        openBook((state.currentBookIdx + 1) % WISH_BOOKS.length, state.bookView);
      } else if (e.key === 'ArrowLeft') {
        openBook((state.currentBookIdx - 1 + WISH_BOOKS.length) % WISH_BOOKS.length, state.bookView);
      }
    }
  });

  // Initialize
  const roomViewport = document.getElementById('roomViewport');
  function centerMobileRoom() {
    if (!roomViewport) return;
    if (roomViewport.scrollWidth > roomViewport.clientWidth) {
      roomViewport.scrollLeft = (roomViewport.scrollWidth - roomViewport.clientWidth) / 2;
    }
  }
  window.addEventListener('resize', centerMobileRoom);

  buildBookSwitcher();
  syncMusicUI();
  syncDvdUI(true);
  initFlowerCurtain();
  initFilmSparkles();
  initParallax();
  centerMobileRoom();
})();
