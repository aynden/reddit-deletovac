var pd = {
  version: "1.5.1",
  bookmarkver: "1.4",
  editStrings: [
    "I love ice cream.",
    "I hate beer.",
    "My favorite color is blue.",
    "I enjoy reading books.",
    "I like to go hiking.",
    "My favorite movie is Inception.",
    "I enjoy playing video games.",
    "I like to travel.",
    "I'm learning to play the guitar.",
    "I enjoy cooking.",
    "I love listening to music.",
    "I enjoy watching the sunset.",
    "I like to explore new places.",
    "I find joy in reading a good book.",
    "I appreciate a good cup of coffee.",
    "I enjoy spending time with my friends.",
    "I like learning new things.",
    "I find peace in long walks.",
    "I enjoy the sound of rain.",
    "I love the smell of fresh bread.",
    "I like watching movies.",
    "I enjoy learning new languages.",
    "I love painting.",
    "I find joy in gardening.",
    "I like baking cookies.",
    "I enjoy swimming in the ocean.",
    "My favorite hobby is photography.",
    "I like playing chess.",
    "I enjoy going to the gym.",
    "I love spending time with family.",
    "I like riding my bike.",
    "I enjoy writing stories.",
    "My favorite sport is basketball.",
    "I like solving puzzles.",
    "I enjoy camping in the mountains.",
    "I love taking nature walks.",
    "I like listening to podcasts.",
    "I enjoy doing yoga.",
    "My favorite season is autumn.",
    "I like playing board games.",
    "I enjoy star gazing.",
"I love watching documentaries.",
"I like making crafts.",
"I enjoy attending concerts.",
"My favorite food is sushi.",
"I like trying new restaurants.",
"I enjoy going to the beach.",
"I love practicing mindfulness.",
"I like learning about history.",
"I enjoy playing the piano.",
"My favorite drink is tea.",
"I like volunteering in my community.",
"I enjoy visiting museums.",
"I love taking road trips.",
"I like working on DIY projects.",
"I enjoy playing with my pets.",
"My favorite dessert is cheesecake.",
"I like listening to audiobooks.",
"I enjoy doing crossword puzzles.",
"I love spending time in nature.",
"I like visiting art galleries.",
"I enjoy attending theater plays.",
"My favorite flower is the sunflower.",
"I like practicing meditation.",
"I enjoy cooking new recipes.",
"I love exploring national parks.",
"I like collecting stamps.",
"I enjoy attending festivals.",
"My favorite tree is the oak.",
"I like gardening in my backyard.",
"I enjoy learning new skills.",
"I love making pottery.",
"I like watching wildlife.",
"I enjoy going to farmers markets.",
"My favorite animal is the dolphin.",
"I like playing tennis.",
"I enjoy going on picnics.",
"I love watching the stars.",
"I like bird watching.",
"I enjoy making jewelry.",
"My favorite place is the mountains.",
"I like trying new hobbies.",
"I enjoy going on adventures.",
    "I love sailing on the lake.",
"I like attending sports events.",
"I enjoy taking dance classes.",
"My favorite book is Pride and Prejudice.",
"I like doing photography walks.",
"I enjoy visiting historical sites.",
"I love learning about astronomy.",
"I like playing with children.",
"I enjoy taking bubble baths.",
"My favorite band is The Beatles.",
"I like creating digital art.",
"I enjoy practicing archery.",
"I love watching animated movies.",
"I like doing science experiments.",
"I enjoy learning about marine life.",
"My favorite snack is popcorn.",
"I like building model airplanes.",
"I enjoy doing tai chi.",
"I love attending wine tastings.",
"I like knitting scarves.",
"I enjoy going to amusement parks.",
"My favorite TV show is Friends.",
"I like making homemade gifts.",
"I enjoy exploring caves.",
"I love listening to classical music.",
"I like making soap.",
"I enjoy trying new cuisines.",
"My favorite superhero is Spider-Man.",
"I like going to book clubs.",
"I enjoy doing escape rooms.",
"I love learning about different cultures.",
"I like practicing calligraphy.",
"I enjoy attending art workshops.",
"My favorite fruit is mango.",
"I like making candles.",
"I enjoy playing frisbee.",
"I love visiting botanical gardens.",
"I like going to the zoo.",
"I enjoy watching ballet.",
"My favorite author is J.K. Rowling.",
"I like practicing magic tricks.",
"I enjoy rock climbing.",
"I love learning about physics.",
"I like doing community service.",
"I enjoy making flower arrangements.",
"My favorite comedian is Robin Williams.",
"I like doing woodwork.",
"I enjoy going on nature hikes.",
"I love listening to jazz.",
"I like playing with Legos.",
"I enjoy attending live shows.",
"My favorite instrument is the violin.",
"I like learning new software.",
"I enjoy doing pottery classes.",
"I love participating in trivia nights.",
"I like going to the planetarium.",
"I enjoy learning about geology.",
"My favorite holiday is Christmas.",
"I like watching foreign films.",
"I enjoy writing poetry.",
"I love exploring abandoned places.",
    "I like practicing martial arts.",
"I enjoy doing mindfulness exercises.",
"I love learning about space exploration.",
"I like going to flea markets.",
"I enjoy collecting vintage items.",
"My favorite painter is Van Gogh.",
"I like making origami.",
"I enjoy going to car shows.",
"I love learning about ancient civilizations.",
"I like watching magic shows.",
"I enjoy doing jigsaw puzzles.",
"My favorite vegetable is broccoli.",
"I like attending science fairs.",
"I enjoy playing card games.",
"I love visiting aquariums.",
"I like practicing playing drums.",
"I enjoy making scrapbooks.",
"My favorite poet is Robert Frost.",
"I like visiting bookstores.",
"I enjoy doing improv comedy.",
"I love learning about psychology.",
"I like attending lectures.",
"I enjoy going on scenic drives.",
"My favorite cuisine is Italian.",
"I like creating comic strips.",
"I enjoy going to the opera.",
"I love watching musicals.",
"I like practicing parkour.",
"I enjoy learning about architecture.",
"My favorite drink is hot chocolate.",
"I like attending workshops.",
"I enjoy playing darts.",
"I love exploring forests.",
"I like learning about meteorology.",
"I enjoy going to the circus.",
"My favorite gemstone is sapphire.",
"I like practicing public speaking.",
"I enjoy doing charity work.",
"I love watching wildlife documentaries.",
"I like learning about mythology.",
"I enjoy doing metalworking.",
"My favorite planet is Saturn.",
"I like creating graphic designs.",
"I enjoy going to comedy clubs.",
"I love learning about economics.",
"I like making quilts.",
"I enjoy going to music festivals.",
"My favorite sculpture is The Thinker.",
"I like practicing yoga.",
"I enjoy attending cultural festivals.",
"I love learning about world history.",
"I like visiting libraries.",
"I enjoy doing voice acting.",
"My favorite dance is the tango.",
"I like making paper crafts.",
"I enjoy going to food tastings.",
"I love learning about anthropology.",
"I like attending art exhibitions.",
"I enjoy going to street fairs.",
"My favorite insect is the butterfly.",
"I like creating video content.",
"I enjoy participating in hackathons."
  ],
  repoBaseUrl:
    "https://raw.githubusercontent.com/aynden/reddit-deletovac/main",
  repoUrl: "https://github.com/aynden/reddit-deletovac",
  speedPresets: {
    burst: {
      label:
        "Burst & Wait (Recommended) — Uses ~98 req/10min quickly, then waits for reset",
      burstMode: true,
      readMinMs: 550,
      deleteMinMs: 850,
      editMinMs: 2200,
      editInitialFloorMs: 2200,
      editDeleteGapMs: 750,
      headerReserve: 4,
      smallWindowReserve: 2,
      budgetUtilization: 0.96,
      smallWindowUtilization: 0.98,
      jitterMin: 0.82,
      jitterMax: 1.22,
      microPauseEveryMin: 55,
      microPauseEveryMax: 85,
      microPauseMinMs: 2500,
      microPauseMaxMs: 5000,
      maxBackoffMs: 60000,
    },
    balanced: {
      label:
        "Balanced Steady — Spreads ~94% of Reddit's window smoothly without pauses",
      burstMode: false,
      readMinMs: 700,
      deleteMinMs: 950,
      editMinMs: 2500,
      editInitialFloorMs: 2500,
      editDeleteGapMs: 900,
      headerReserve: 8,
      smallWindowReserve: 2,
      budgetUtilization: 0.85,
      smallWindowUtilization: 0.96,
      jitterMin: 0.8,
      jitterMax: 1.25,
      microPauseEveryMin: 35,
      microPauseEveryMax: 65,
      microPauseMinMs: 4000,
      microPauseMaxMs: 9000,
      maxBackoffMs: 60000,
    },
    fast: {
      label:
        "Fast Steady — Spreads ~97% of Reddit's window tightly without pauses",
      burstMode: false,
      readMinMs: 500,
      deleteMinMs: 650,
      editMinMs: 1800,
      editInitialFloorMs: 1800,
      editDeleteGapMs: 650,
      headerReserve: 5,
      smallWindowReserve: 1,
      budgetUtilization: 0.92,
      smallWindowUtilization: 0.98,
      jitterMin: 0.82,
      jitterMax: 1.18,
      microPauseEveryMin: 60,
      microPauseEveryMax: 95,
      microPauseMinMs: 2500,
      microPauseMaxMs: 5500,
      maxBackoffMs: 60000,
    },
    conservative: {
      label:
        "Conservative Steady — Safest (~88% of Reddit's window, extra safety margin)",
      burstMode: false,
      readMinMs: 1000,
      deleteMinMs: 1500,
      editMinMs: 4200,
      editInitialFloorMs: 4200,
      editDeleteGapMs: 1200,
      headerReserve: 12,
      smallWindowReserve: 4,
      budgetUtilization: 0.72,
      smallWindowUtilization: 0.9,
      jitterMin: 0.85,
      jitterMax: 1.35,
      microPauseEveryMin: 25,
      microPauseEveryMax: 45,
      microPauseMinMs: 6000,
      microPauseMaxMs: 12000,
      maxBackoffMs: 90000,
    },
  },
  rateLimiter: {
    state: null,
    worker: null,
    workerUrl: null,
    workerFailed: false,
    workerTimerId: 0,
    workerCallbacks: {},
    randomInt: function (min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    triangularJitter: function (min, max) {
      var u = (Math.random() + Math.random()) / 2;
      return min + u * (max - min);
    },
    initWorker: function () {
      if (this.worker || this.workerFailed) {
        return;
      }
      if (
        typeof Worker === "undefined" ||
        typeof Blob === "undefined" ||
        typeof URL === "undefined" ||
        typeof URL.createObjectURL !== "function"
      ) {
        this.workerFailed = true;
        return;
      }
      try {
        var code =
          "var timers={};self.onmessage=function(e){var d=e.data;" +
          "if(d.cmd==='set'){timers[d.id]=setTimeout(function(){delete timers[d.id];self.postMessage({id:d.id});},d.ms);}" +
          "else if(d.cmd==='clear'){if(timers[d.id]){clearTimeout(timers[d.id]);delete timers[d.id];}}};";
        var blob = new Blob([code], { type: "application/javascript" });
        this.workerUrl = URL.createObjectURL(blob);
        this.worker = new Worker(this.workerUrl);
        var self = this;
        this.worker.onmessage = function (e) {
          var id = e.data && e.data.id;
          var cb = self.workerCallbacks[id];
          if (cb) {
            delete self.workerCallbacks[id];
            cb();
          }
        };
        this.worker.onerror = function () {
          self.teardownWorker();
          self.workerFailed = true;
        };
      } catch (e) {
        this.workerFailed = true;
        this.teardownWorker();
      }
    },
    teardownWorker: function () {
      var cbs = this.workerCallbacks;
      this.workerCallbacks = {};
      if (this.worker) {
        try {
          this.worker.terminate();
        } catch (e) {
          // ignore
        }
        this.worker = null;
      }
      if (this.workerUrl && typeof URL !== "undefined" && URL.revokeObjectURL) {
        try {
          URL.revokeObjectURL(this.workerUrl);
        } catch (e) {
          // ignore
        }
        this.workerUrl = null;
      }
      return cbs;
    },
    rawDelay: function (ms, fn) {
      var self = this;
      if (ms <= 0) {
        var zeroId = setTimeout(fn, 0);
        return function () {
          clearTimeout(zeroId);
        };
      }
      this.initWorker();
      if (this.worker && !this.workerFailed) {
        var id = ++this.workerTimerId;
        this.workerCallbacks[id] = fn;
        this.worker.postMessage({ cmd: "set", id: id, ms: ms });
        return function () {
          if (self.workerCallbacks[id]) {
            delete self.workerCallbacks[id];
            if (self.worker) {
              self.worker.postMessage({ cmd: "clear", id: id });
            }
          }
        };
      }
      var timerId = setTimeout(fn, ms);
      return function () {
        clearTimeout(timerId);
      };
    },
    reset: function (presetKey) {
      this.cancelActiveSleep();
      var key = pd.speedPresets[presetKey] ? presetKey : "burst";
      var preset = pd.speedPresets[key];
      this.state = {
        presetKey: key,
        preset: preset,
        lastRequestAt: 0,
        lastWriteAt: 0,
        lastEditAt: 0,
        lastSuccessEditAt: 0,
        channelDelays: {
          read: preset.readMinMs,
          delete: preset.deleteMinMs,
          edit: preset.editMinMs,
        },
        learnedEditFloorMs: preset.editInitialFloorMs,
        cleanStreak: {
          read: 0,
          delete: 0,
          edit: 0,
        },
        writesSincePause: 0,
        nextMicroPauseAt: this.randomInt(
          preset.microPauseEveryMin,
          preset.microPauseEveryMax
        ),
        headers: {
          remaining: null,
          reset: null,
          used: null,
          observedAt: 0,
        },
        paused: false,
        stopped: false,
        pauseResolvers: [],
        activeCancel: null,
        countdownTimer: null,
        statusText: "Running (" + key + " mode)",
        startedAt: Date.now(),
        completedWrites: 0,
        totalRateLimits: 0,
        modhashRefreshed: false,
      };
    },
    isStopped: function () {
      return !!(this.state && this.state.stopped);
    },
    isPaused: function () {
      return !!(this.state && this.state.paused);
    },
    cancelActiveSleep: function () {
      if (!this.state) {
        return;
      }
      if (this.state.activeCancel) {
        this.state.activeCancel();
        this.state.activeCancel = null;
      }
      if (this.state.countdownTimer) {
        clearInterval(this.state.countdownTimer);
        this.state.countdownTimer = null;
      }
    },
    setStatus: function (text) {
      if (!this.state) {
        return;
      }
      this.state.statusText = text;
      pd.ui.updateStatusBar();
    },
    togglePause: function () {
      if (!this.state || this.state.stopped) {
        return;
      }
      this.state.paused = !this.state.paused;
      if (this.state.paused) {
        $("#pd__pause-btn").text("Resume");
        this.setStatus("Paused by user — click Resume to continue");
      } else {
        $("#pd__pause-btn").text("Pause");
        this.setStatus("Resuming...");
        var resolvers = this.state.pauseResolvers.splice(0);
        for (var i = 0; i < resolvers.length; i++) {
          resolvers[i]();
        }
      }
      pd.ui.updateStatusBar();
    },
    stop: function () {
      if (!this.state) {
        return;
      }
      this.state.stopped = true;
      this.state.paused = false;
      this.cancelActiveSleep();
      this.state.pauseResolvers = [];
      this.teardownWorker();
      this.setStatus("Stopped");
    },
    updateFromResponse: function (jqXHR) {
      if (!this.state || !jqXHR || typeof jqXHR.getResponseHeader !== "function") {
        return;
      }
      var remRaw = jqXHR.getResponseHeader("x-ratelimit-remaining");
      var resetRaw = jqXHR.getResponseHeader("x-ratelimit-reset");
      var usedRaw = jqXHR.getResponseHeader("x-ratelimit-used");
      var rem = remRaw !== null && remRaw !== "" ? parseFloat(remRaw) : NaN;
      var reset =
        resetRaw !== null && resetRaw !== "" ? parseFloat(resetRaw) : NaN;
      var used = usedRaw !== null && usedRaw !== "" ? parseFloat(usedRaw) : NaN;
      if (!isNaN(rem) || !isNaN(reset)) {
        this.state.headers = {
          remaining: !isNaN(rem) ? rem : this.state.headers.remaining,
          reset: !isNaN(reset) ? reset : this.state.headers.reset,
          used: !isNaN(used) ? used : this.state.headers.used,
          observedAt: Date.now(),
        };
        pd.ui.updateStatusBar();
      }
    },
    getLiveHeaders: function () {
      if (!this.state || this.state.headers.remaining === null) {
        return null;
      }
      var h = this.state.headers;
      var elapsedSec = (Date.now() - h.observedAt) / 1000;
      var resetRemainingSec =
        h.reset !== null ? Math.max(0, h.reset - elapsedSec) : null;
      if (resetRemainingSec !== null && resetRemainingSec <= 0) {
        return null;
      }
      var windowSize =
        h.used !== null && !isNaN(h.used)
          ? Math.round(h.used + h.remaining)
          : null;
      return {
        remaining: h.remaining,
        resetRemainingSec: resetRemainingSec,
        used: h.used,
        windowSize: windowSize,
      };
    },
    computeDelay: function (channel) {
      var st = this.state;
      var preset = st.preset;
      var now = Date.now();
      var base = st.channelDelays[channel] || preset.readMinMs;
      var headerThrottled = false;

      // 1. Header-driven proactive pacing when Reddit exposes X-Ratelimit-*
      var live = this.getLiveHeaders();
      if (live && live.resetRemainingSec !== null) {
        var isSmallWindow =
          (live.windowSize !== null && live.windowSize <= 150) ||
          (live.windowSize === null &&
            live.remaining <= 100 &&
            live.resetRemainingSec > 180);
        var effectiveReserve = isSmallWindow
          ? Math.min(preset.headerReserve, preset.smallWindowReserve || 2)
          : preset.headerReserve;

        if (live.remaining <= effectiveReserve) {
          var waitForReset =
            Math.ceil(live.resetRemainingSec * 1000) +
            this.randomInt(1500, 3500);
          return {
            waitMs: Math.min(waitForReset, 650000),
            reason:
              "Reddit API budget used (" +
              Math.floor(live.remaining) +
              (live.windowSize ? "/" + live.windowSize : "") +
              " left) — waiting for window reset",
          };
        }

        if (!preset.burstMode) {
          var utilization = isSmallWindow
            ? preset.smallWindowUtilization || 0.96
            : preset.budgetUtilization;
          var usable = Math.max(
            1,
            (live.remaining - effectiveReserve) * utilization
          );
          var headerPaceMs = (live.resetRemainingSec * 1000) / usable;
          if (headerPaceMs > base) {
            headerThrottled = true;
            base = Math.min(headerPaceMs, 15000);
          }
        }
      }

      // 2. Apply human-like triangular jitter (zero-mean when already header-throttled so we don't waste budget)
      var jitter = headerThrottled
        ? this.triangularJitter(0.85, 1.15)
        : this.triangularJitter(preset.jitterMin, preset.jitterMax);
      var targetGapMs = Math.round(base * jitter);
      var needMs = 0;

      // 3. Decoupled channel timing (delete overlaps with edit cooldown!)
      if (channel === "read") {
        needMs = Math.max(0, st.lastRequestAt + targetGapMs - now);
      } else if (channel === "delete") {
        var needWrite = Math.max(0, st.lastWriteAt + targetGapMs - now);
        var needReq = Math.max(
          0,
          st.lastRequestAt + Math.round(preset.readMinMs * 0.5) - now
        );
        var editGap = Math.round(preset.editDeleteGapMs * jitter);
        var needAfterEdit =
          st.lastEditAt > 0 ? Math.max(0, st.lastEditAt + editGap - now) : 0;
        needMs = Math.max(needWrite, needReq, needAfterEdit);
      } else if (channel === "edit") {
        var editFloor = Math.max(st.channelDelays.edit, st.learnedEditFloorMs);
        var editGapMs = Math.max(
          st.learnedEditFloorMs,
          Math.round(editFloor * jitter)
        );
        var refEditAt = st.lastSuccessEditAt || st.lastEditAt;
        var needEdit =
          refEditAt > 0 ? Math.max(0, refEditAt + editGapMs - now) : 0;
        var needWriteForEdit = Math.max(0, st.lastWriteAt + targetGapMs - now);
        needMs = Math.max(needEdit, needWriteForEdit);
      }

      // 4. Periodic short human-like micro-pause during sustained fast writes
      // Skip redundant micro-pauses when already spaced >= 3.5s apart by header pacing
      if (
        base < 3500 &&
        (channel === "delete" || channel === "edit") &&
        st.writesSincePause >= st.nextMicroPauseAt
      ) {
        st.writesSincePause = 0;
        st.nextMicroPauseAt = this.randomInt(
          preset.microPauseEveryMin,
          preset.microPauseEveryMax
        );
        var pauseMs = this.randomInt(
          preset.microPauseMinMs,
          preset.microPauseMaxMs
        );
        return {
          waitMs: Math.max(needMs, pauseMs),
          reason: "Short natural pause to keep activity human-like",
        };
      }

      return { waitMs: needMs, reason: null };
    },
    sleep: function (ms, statusLabel, cb) {
      var self = this;
      var st = this.state;
      if (!st || st.stopped) {
        return;
      }
      var duration = Math.max(0, Math.round(ms));
      var endAt = Date.now() + duration;

      if (statusLabel && duration >= 2000) {
        var updateCountdown = function () {
          if (!self.state || self.state.stopped || self.state.paused) {
            return;
          }
          var remSec = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
          self.setStatus(statusLabel + " (" + remSec + "s)");
        };
        updateCountdown();
        st.countdownTimer = setInterval(updateCountdown, 1000);
      } else if (statusLabel) {
        this.setStatus(statusLabel);
      }

      st.activeCancel = this.rawDelay(duration, function () {
        if (st.countdownTimer) {
          clearInterval(st.countdownTimer);
          st.countdownTimer = null;
        }
        st.activeCancel = null;
        if (st.stopped) {
          return;
        }
        if (st.paused) {
          st.pauseResolvers.push(cb);
          return;
        }
        cb();
      });
    },
    waitUntilReady: function (channel, cb) {
      var self = this;
      var st = this.state;
      if (!st || st.stopped) {
        pd.ui.done();
        return;
      }
      if (st.paused) {
        st.pauseResolvers.push(function () {
          self.waitUntilReady(channel, cb);
        });
        return;
      }
      var plan = this.computeDelay(channel);
      var proceed = function () {
        if (!self.state || self.state.stopped) {
          pd.ui.done();
          return;
        }
        if (self.state.paused) {
          self.state.pauseResolvers.push(proceed);
          return;
        }
        var actionLabel =
          channel === "edit"
            ? "Editing item..."
            : channel === "delete"
            ? "Deleting item..."
            : "Fetching " +
              (pd.task && pd.task.paths.sections[0]
                ? pd.task.paths.sections[0]
                : "page") +
              " listing...";
        self.setStatus(actionLabel);
        self.markRequestStart(channel);
        cb();
      };
      if (plan.waitMs > 0) {
        this.sleep(plan.waitMs, plan.reason, proceed);
      } else {
        proceed();
      }
    },
    markRequestStart: function (channel) {
      if (!this.state) {
        return;
      }
      var now = Date.now();
      this.state.lastRequestAt = now;
      if (channel === "delete" || channel === "edit") {
        this.state.lastWriteAt = now;
        this.state.writesSincePause++;
      }
      if (channel === "edit") {
        this.state.lastEditAt = now;
      }
    },
    onSuccess: function (channel) {
      if (!this.state) {
        return;
      }
      var st = this.state;
      var preset = st.preset;
      if (channel === "delete" || channel === "edit") {
        st.completedWrites++;
      }
      if (channel === "edit") {
        st.lastSuccessEditAt = Date.now();
      }
      st.cleanStreak[channel] = (st.cleanStreak[channel] || 0) + 1;
      // Gentle AIMD recovery after 15 consecutive clean requests
      if (st.cleanStreak[channel] >= 15) {
        st.cleanStreak[channel] = 0;
        var floor =
          channel === "edit"
            ? st.learnedEditFloorMs
            : channel === "delete"
            ? preset.deleteMinMs
            : preset.readMinMs;
        st.channelDelays[channel] = Math.max(
          floor,
          Math.round(st.channelDelays[channel] * 0.92)
        );
      }
      pd.ui.updateStatusBar();
    },
    onRateLimited: function (channel, serverWaitMs, attempt) {
      var st = this.state;
      var preset = st.preset;
      st.totalRateLimits++;
      st.cleanStreak[channel] = 0;

      // Learn Reddit's true per-edit cooldown so we stop tripping edit RATELIMIT
      if (channel === "edit" && serverWaitMs && serverWaitMs <= 15000) {
        var elapsedSinceEdit = st.lastSuccessEditAt
          ? Math.max(0, Date.now() - st.lastSuccessEditAt)
          : 0;
        var inferredCooldown = Math.min(
          10000,
          Math.max(2500, elapsedSinceEdit + serverWaitMs + 250)
        );
        if (inferredCooldown > st.learnedEditFloorMs) {
          st.learnedEditFloorMs = inferredCooldown;
        }
      }

      // Multiplicative slowdown on this channel
      st.channelDelays[channel] = Math.min(
        preset.maxBackoffMs,
        Math.round(st.channelDelays[channel] * 1.5)
      );

      var expBackoff = Math.min(
        preset.maxBackoffMs,
        4000 * Math.pow(1.8, Math.min(attempt || 0, 5))
      );
      var jitterMs = this.randomInt(1500, 3500);
      var waitMs = Math.max(serverWaitMs || 0, expBackoff) + jitterMs;
      pd.ui.updateStatusBar();
      return waitMs;
    },
  },
  init: function () {
    pd.rateLimiter.teardownWorker();
    if (
      pd.exportBlobUrl &&
      typeof URL !== "undefined" &&
      URL.revokeObjectURL
    ) {
      try {
        URL.revokeObjectURL(pd.exportBlobUrl);
      } catch (e) {
        // ignore
      }
      pd.exportBlobUrl = null;
    }
    pd.checks.versions();
    if (window.pd_processing !== true) {
      if (pd.checks.location()) {
        $("#pd__central").find(".complete,.processing").hide();
        $("#pd__form").show();
        pd.setup.basicSettings();
        pd.setup.applyDom();
      } else {
        if (
          confirm(
            "This script can only be run from your own user profile on reddit. Would you like to go there now?"
          )
        ) {
          document.location = "https://old.reddit.com/u/me/overview";
        }
      }
    }
  },
  checks: {
    versions: function () {
      function checkBookmarkletVersion() {
        if (
          typeof window.bookmarkver === "undefined" ||
          window.bookmarkver !== pd.bookmarkver
        ) {
          if (
            confirm(
              "There's been an update to the bookmarklet. Would you like to go to the Github repo in order to get the latest version?"
            )
          ) {
            alert(
              'Sadly, there\'s no way to automatically update the bookmark. :/\nScroll down to the Installation section on the github page. Replace your CURRENT bookmark with the one found there to install the latest bookmark.'
            );
            document.location.href = pd.repoUrl;
            return false;
          }
        }
        return true;
      }
      function checkAppVersion() {
        pd.prevRunVersion = localStorage.getItem("pd_ver")
          ? localStorage.getItem("pd_ver")
          : "0";
        localStorage.setItem("pd_ver", pd.version);
        return true;
      }
      return pd.debugging || (checkBookmarkletVersion() && checkAppVersion());
    },
    location: function () {
      return (
        document.location.hostname.split(".").slice(-2).join(".") ==
          "reddit.com" &&
        document.location.href.match("/user/") &&
        document.location.href.match("/overview") &&
        $(".titlebox h1").first().text() ===
          $("#header-bottom-right .user a").first().text()
      );
    },
  },
  setup: {
    basicSettings: function () {
      pd.config = {
        uh: pd.helpers.modhash(),
        user: $("#header-bottom-right .user a").first().text(),
      };
      pd.endpoints = {
        comments: "/user/" + pd.config.user + "/comments/.json",
        submissions: "/user/" + pd.config.user + "/submitted/.json",
        search: "/search.json",
      };
    },
    applyDom: function () {
      if (pd.debugging) {
        $("#pd__central,#pd__style").remove("");
      }
      document.title = pd.config.user + " | Power Delete Suite";
      $(window).off("error", pd.error).on("error", pd.error);

      $(".sitetable,.neverEndingReddit").remove();
      if ($("#pd__central").length === 0) {
        $("body>.content[role='main']").append("<div id='pd__central' />");
      }
      if ($("#pd__style").length === 0) {
        $("head").first().append("<style id='pd__style' />");
      }
      pd.setup.applyStyles();
      pd.setup.applyCentral();
    },
    applyStyles: function () {
      $.ajax({
        url: pd.repoBaseUrl + "/stylesheet.json?" + Date.now(),
        context: $("#pd__style"),
      }).then(
        function (data) {
          var parsed = typeof data === "string" ? JSON.parse(data) : data;
          $(this)[0].innerHTML = parsed.data.stylesheet;
          $("#pd__central").show();
        },
        function () {
          alert("Error retrieving CSS from " + pd.repoUrl);
        }
      );
    },
    applyCentral: function () {
      $.ajax({
        url: "/r/PowerDeleteSuite/wiki/centralform.json",
        context: $("#pd__central"),
      }).then(
        function (data) {
          $(this).html($("<textarea/>").html(data.data.content_md).text());
          if ($("#pd__style").html() === "") {
            $(this).hide();
          }
          if (pd.debugging) {
            $(this).find(".debugging").removeClass("debugging");
          }
          $(this)
            .find("h2")
            .first()
            .text("Power Delete Suite v" + pd.version);
          pd.setup.applySubList();
          pd.setup.applySpeedUI();
          pd.setup.bindUI();
          pd.helpers.restoreSettings();
        },
        function () {
          alert("Error retrieving markup from /r/PowerDeleteSuite");
        }
      );
    },
    applySpeedUI: function () {
      $("#pd__speed-section, #pd__status-bar").remove();
      var speedHtml =
        '<div id="pd__speed-section" class="pd__speed-section">' +
        '<label for="pd__speed-preset"><strong>Speed &amp; Safety Mode:</strong></label>' +
        '<select id="pd__speed-preset" name="pd__speed-preset">' +
        '<option value="burst" selected>' +
        pd.speedPresets.burst.label +
        "</option>" +
        '<option value="balanced">' +
        pd.speedPresets.balanced.label +
        "</option>" +
        '<option value="fast">' +
        pd.speedPresets.fast.label +
        "</option>" +
        '<option value="conservative">' +
        pd.speedPresets.conservative.label +
        "</option>" +
        "</select>" +
        '<span class="pd__speed-hint">' +
        "old.reddit.com caps sessions at ~100 requests / 10 min (Edit + Delete uses 2 req/item; Delete-only is 2&times; faster). Burst &amp; Wait uses ~98 req quickly then waits cleanly for Reddit's reset with zero 429s." +
        "</span>" +
        "</div>";

      var $submit = $(
        "#pd__form input[type='submit'], #pd__form button[type='submit']"
      ).first();
      if ($submit.length > 0) {
        $submit.before(speedHtml);
      } else {
        $("#pd__form").append(speedHtml);
      }

      var statusHtml =
        '<div id="pd__status-bar" class="pd__status-bar">' +
        '<div class="pd__status-row"><span id="pd__status-text">Initializing...</span></div>' +
        '<div class="pd__status-metrics">' +
        '<span id="pd__metric-rate">Pace: --/min</span>' +
        '<span id="pd__metric-budget">API Budget: --</span>' +
        '<span id="pd__metric-elapsed">Elapsed: 0:00</span>' +
        '<span id="pd__metric-429" class="hidden">Rate limits handled: 0</span>' +
        "</div>" +
        '<div class="pd__status-controls">' +
        '<button type="button" id="pd__pause-btn" class="pd__ctrl-btn">Pause</button>' +
        '<button type="button" id="pd__stop-btn" class="pd__ctrl-btn pd__ctrl-stop">Stop &amp; Finish</button>' +
        "</div>" +
        "</div>";

      var $itemProg = $("#pd__central .processing #progress_item");
      if ($itemProg.length > 0) {
        $itemProg.after(statusHtml);
      } else {
        $("#pd__central .processing").prepend(statusHtml);
      }
    },
    applySubList: function () {
      var sub_arr = [],
        i,
        sid;
      $("#per-sr-karma tbody th").each(function () {
        sub_arr.push($(this).text());
      });
      sub_arr = sub_arr.sort(function (a, b) {
        return a.toLowerCase().localeCompare(b.toLowerCase());
      });
      $("#pd__sub-list").append(
        '<div><a class="ind mass_sel sel_all">Select All</a><a class="ind mass_sel sel_none">Select None</a></div>'
      );
      for (i = 0; i < sub_arr.length; i++) {
        sid = "sub--" + sub_arr[i];
        $("#pd__sub-list").append(
          "<div><input class='ind' data-sub='" +
            sub_arr[i] +
            "' type='checkbox' name='" +
            sid +
            "' id='" +
            sid +
            "''/><label class='" +
            sid +
            "' for='" +
            sid +
            "'>" +
            sub_arr[i] +
            "</label></div>"
        );
      }
      $("#side-mod-list li").each(function () {
        $(
          ".sub--" +
            $(this)
              .text()
              .replace(/\/?[ru]\//, "")
        ).prepend("<b class='m'>[M]</b>");
      });
    },
    getTimeframes: function () {
      // Broadest to narrowest enables strict subset pruning when a broader sweep finishes below Reddit's ~1000 cap
      var all = ["all", "year", "month", "week", "day", "hour"];
      if (pd.filters && pd.filters.date && pd.filters.date.enabled && !pd.filters.date.gt) {
        var nowSec = Math.floor(Date.now() / 1000);
        var ageSec = nowSec - pd.filters.date.num;
        var spans = {
          hour: 3600,
          day: 86400,
          week: 604800,
          month: 2678400,
          year: 31622400,
        };
        return all.filter(function (tf) {
          return tf === "all" || !spans[tf] || ageSec <= spans[tf];
        });
      }
      return all;
    },
    getSections: function (cfg) {
      var needsComments =
        cfg.isRemovingComments || cfg.isEditing || cfg.isExporting;
      var needsSubmissions =
        cfg.isRemovingPosts || cfg.isEditing || cfg.isExporting;

      if (needsComments && !needsSubmissions) {
        return ["comments"];
      }
      if (!needsComments && needsSubmissions) {
        return ["submissions", "search"];
      }
      if (!cfg.isRemovingPosts && !cfg.isExporting) {
        /* Search is more efficient than submissions if we're only editing self-posts (`self:1`) */
        return ["comments", "search", "submissions"];
      }
      return ["comments", "submissions", "search"];
    },
    createProcessStream: function () {
      window.pd_processing = true;
      pd.exportItems = [];
      pd.exportIds = [];
      pd.exportIdSet = new Set();

      var taskConfig = {
        isExporting: $("#pd__export").is(":checked"),
        isRemovingPosts: $("#pd__submissions").is(":checked"),
        isRemovingComments: $("#pd__comments").is(":checked"),
        isEditing: $("#pd__comments-edit").is(":checked"),
        editText: $("#pd__comments-edit-text").val(),
        speedPreset: $("#pd__speed-preset").val() || "burst",
      };

      pd.filters = {
        subs: {
          enabled: $("#pd__subreddits").is(":checked"),
          list: $(
            "#pd__sub-list input" +
              ($("#pd__subreddits").is(":checked") ? ":checked" : "")
          )
            .map(function () {
              return $(this).attr("data-sub");
            })
            .get(),
        },
        score: {
          enabled: $("#pd__score").is(":checked"),
          gt: $("#pd__score-dirtoggle").is(":checked"),
          num: parseFloat($("#pd__score-num").val()),
        },
        date: {
          enabled: $("#pd__date").is(":checked"),
          gt: $("#pd__date-dirtoggle").is(":checked"),
          num:
            Math.floor(new Date().getTime() / 1000) -
            parseFloat($("#pd__date-num").val()) * 60,
        },
        gilded: $("#pd__gilded").is(":checked"),
        saved: $("#pd__saved").is(":checked"),
        mod: $("#pd__mod").is(":checked"),
      };

      var sections = pd.setup.getSections(taskConfig);
      pd.rateLimiter.reset(taskConfig.speedPreset);

      pd.task = {
        after: "",
        info: {
          numPages: sections.length * 4,
          numItems: 0,
          donePages: 0,
          doneItems: 0,

          pageCalls: 0,
          edited: 0,
          deleted: 0,
          errors: 0,
          ignored: 0,
          exported: 0,
          ignoreReasons: {
            subs: 0,
            gold: 0,
            saved: 0,
            mod: 0,
            score: 0,
            date: 0,
          },
        },
        config: taskConfig,
        paths: {
          sections: sections,
          sorts: ["new", "hot", "top", "controversial"],
          timeframes: pd.setup.getTimeframes(),
        },
        seen: {
          edited: new Set(),
          deleted: new Set(),
          ignored: new Set(),
        },
        sweep: {
          pagesFetched: 0,
          itemsSeen: 0,
          deletedInSweep: 0,
          pageAfter: null,
          pageDeletedCount: 0,
          pageChildrenLen: 0,
        },
      };
    },
    resetSorts: function () {
      pd.task.paths.sorts = ["new", "hot", "top", "controversial"];
    },
    resetTimes: function () {
      pd.task.paths.timeframes = pd.setup.getTimeframes();
    },
    bindUI: function () {
      $("#pd__form").submit(function (e) {
        e.preventDefault();
        pd.setup.createProcessStream();
        var validation = pd.helpers.validate();
        window.pd_processing = validation.valid;
        if (validation.valid) {
          $("#pd__pause-btn").text("Pause");
          $("#pd__central .complete, #pd__form").hide();
          $("#pd__central .processing").show();
          pd.actions.page.next();
        } else {
          alert(validation.reason);
        }
      });
      $(".pd__q").click(function (e) {
        e.preventDefault();
        alert($(this).closest("[data-help]").attr("data-help"));
      });
      $("#pd__form input, #pd__form select").change(function () {
        pd.helpers.saveSettings();
      });
      $(".mass_sel").click(function () {
        $(this)
          .closest(".xtr-section")
          .find("input")
          .prop("checked", $(this).hasClass("sel_all"));
        pd.helpers.saveSettings();
      });
      $(".gt-toggle").change(function () {
        var greaterThan = $(this).hasClass("greater");
        $(this).attr(
          "class",
          "gt-toggle hidden " + (greaterThan ? "less" : "greater")
        );
      });
      $(".num-only").blur(function () {
        $(this).val(
          $(this)
            .val()
            .replace(/[^\d-]/g, "")
        );
        $(this).change();
      });
      $(".pd__insert").click(function () {
        $($(this).attr("data-target")).val($(this).attr("data-value")).change();
      });
      $("#pd__pause-btn").click(function () {
        pd.rateLimiter.togglePause();
      });
      $("#pd__stop-btn").click(function () {
        if (
          confirm(
            "Stop processing now and show the summary (including any exported items so far)?"
          )
        ) {
          pd.rateLimiter.stop();
          pd.ui.done();
        }
      });
    },
  },
  helpers: {
    modhash: function () {
      if (window.r && window.r.config && window.r.config.modhash) {
        return window.r.config.modhash;
      }

      var configEl = $("#config")[0],
        configText = configEl ? configEl.innerHTML : "";

      if (!configText) {
        return "";
      }

      var match = configText.match(/"modhash"\s*:\s*"([^"]*)"/);
      if (!match) {
        match = configText.match(/modhash[^a-z0-9]+([a-z0-9]+)/i);
      }

      return match ? match[1] : "";
    },
    apiHeaders: function () {
      return pd.config.uh ? { "X-Modhash": pd.config.uh } : {};
    },
    refreshModhash: function () {
      return $.ajax({
        url: "/api/me.json",
        method: "get",
      }).then(
        function (resp) {
          var newUh = resp && resp.data && resp.data.modhash;
          if (newUh) {
            pd.config.uh = newUh;
            return true;
          }
          return false;
        },
        function () {
          return false;
        }
      );
    },
    extractJsonError: function (resp) {
      var parsed = resp;
      if (typeof resp === "string") {
        try {
          parsed = JSON.parse(resp);
        } catch (e) {
          return null;
        }
      }
      if (
        parsed &&
        parsed.json &&
        Array.isArray(parsed.json.errors) &&
        parsed.json.errors.length > 0
      ) {
        var first = parsed.json.errors[0];
        if (Array.isArray(first)) {
          return {
            code: String(first[0] || ""),
            message: String(first[1] || ""),
            field: String(first[2] || ""),
          };
        }
      }
      return null;
    },
    parseWaitMsFromMessage: function (msg) {
      if (!msg) {
        return null;
      }
      var match = String(msg).match(
        /(\d+(?:\.\d+)?)\s*(millisecond|ms|second|sec|minute|min|hour|hr)s?/i
      );
      if (!match) {
        return null;
      }
      var val = parseFloat(match[1]);
      if (isNaN(val)) {
        return null;
      }
      var unit = match[2].toLowerCase();
      if (unit === "ms" || unit === "millisecond") {
        return Math.ceil(val);
      }
      if (unit === "sec" || unit === "second") {
        return Math.ceil(val * 1000);
      }
      if (unit === "min" || unit === "minute") {
        return Math.ceil(val * 60000);
      }
      if (unit === "hr" || unit === "hour") {
        return Math.ceil(val * 3600000);
      }
      return null;
    },
    parseRetryAfterMs: function (jqXHR) {
      if (!jqXHR || typeof jqXHR.getResponseHeader !== "function") {
        return null;
      }
      var retryAfter = jqXHR.getResponseHeader("Retry-After");
      if (retryAfter) {
        var secs = parseFloat(retryAfter);
        if (!isNaN(secs)) {
          return Math.max(0, Math.ceil(secs * 1000));
        }
        var dateMs = Date.parse(retryAfter);
        if (!isNaN(dateMs)) {
          return Math.max(0, dateMs - Date.now());
        }
      }
      var resetRaw = jqXHR.getResponseHeader("x-ratelimit-reset");
      var remRaw = jqXHR.getResponseHeader("x-ratelimit-remaining");
      var reset =
        resetRaw !== null && resetRaw !== "" ? parseFloat(resetRaw) : NaN;
      var rem = remRaw !== null && remRaw !== "" ? parseFloat(remRaw) : NaN;
      if (!isNaN(reset) && (isNaN(rem) || rem <= 1)) {
        return Math.max(0, Math.ceil(reset * 1000));
      }
      if (jqXHR.responseText) {
        return pd.helpers.parseWaitMsFromMessage(jqXHR.responseText);
      }
      return null;
    },
    classifyError: function (jqXHR, textStatus, errorThrown, jsonErr) {
      if (jsonErr) {
        var code = jsonErr.code.toUpperCase();
        if (code === "RATELIMIT") {
          return {
            type: "ratelimit",
            waitMs: pd.helpers.parseWaitMsFromMessage(jsonErr.message),
            detail: jsonErr.code + ": " + jsonErr.message,
          };
        }
        if (
          code === "USER_REQUIRED" ||
          code === "INVALID_MODHASH" ||
          code === "BAD_MODHASH"
        ) {
          return {
            type: "auth",
            detail: jsonErr.code + ": " + jsonErr.message,
          };
        }
        if (
          code === "DELETED_COMMENT" ||
          code === "DELETED_LINK" ||
          code === "THREAD_LOCKED" ||
          code === "ARCHIVED" ||
          code === "SUBREDDIT_NOEXIST" ||
          code === "SUBREDDIT_NOTALLOWED" ||
          code === "NO_TEXT" ||
          code === "TOO_LONG" ||
          code === "BAD_THING"
        ) {
          return {
            type: "permanent",
            detail: jsonErr.code + ": " + jsonErr.message,
          };
        }
        return {
          type: "transient",
          detail: jsonErr.code + ": " + jsonErr.message,
        };
      }

      var status = jqXHR && jqXHR.status ? jqXHR.status : 0;
      if (status === 429) {
        return {
          type: "ratelimit",
          waitMs: pd.helpers.parseRetryAfterMs(jqXHR),
          detail: "HTTP 429 Too Many Requests",
        };
      }
      if (status === 401 || status === 403) {
        return {
          type: "auth",
          detail: "HTTP " + status,
        };
      }
      if (status === 400 || status === 404 || status === 410 || status === 422) {
        return {
          type: "permanent",
          detail: "HTTP " + status,
        };
      }
      return {
        type: "transient",
        detail: pd.helpers.ajaxErrorMessage(jqXHR, textStatus, errorThrown),
      };
    },
    formatDuration: function (ms) {
      var totalSec = Math.max(0, Math.floor(ms / 1000));
      var hrs = Math.floor(totalSec / 3600);
      var mins = Math.floor((totalSec % 3600) / 60);
      var secs = totalSec % 60;
      var pad = function (n) {
        return n < 10 ? "0" + n : String(n);
      };
      if (hrs > 0) {
        return hrs + ":" + pad(mins) + ":" + pad(secs);
      }
      return mins + ":" + pad(secs);
    },
    ajaxErrorMessage: function (jqXHR, textStatus, errorThrown) {
      var parts = [],
        responseText =
          jqXHR && jqXHR.responseText
            ? $("<div>").html(jqXHR.responseText).text()
            : "";

      if (jqXHR && jqXHR.status) {
        parts.push("HTTP " + jqXHR.status);
      }
      if (textStatus) {
        parts.push(textStatus);
      }
      if (errorThrown) {
        parts.push(errorThrown);
      }
      if (responseText) {
        parts.push(responseText.replace(/\s+/g, " ").slice(0, 300));
      }

      return parts.length ? " (" + parts.join(" - ") + ")" : "";
    },
    validate: function () {
      if (pd.task.config.isEditing && pd.task.config.editText === "") {
        var confirmEmptyEdit = window.confirm(
          "You have not entered any text to edit your posts to; junk text will be used instead."
        );
        return {
          valid: !!confirmEmptyEdit,
          reason: confirmEmptyEdit
            ? "valid"
            : "Please enter something to edit your comments / self posts to.",
        };
      } else if (pd.filters.score.enabled && $("#pd__score-num").val() === "") {
        return { valid: false, reason: "Please enter a score to filter with." };
      } else if (
        !(
          pd.task.config.isRemovingPosts ||
          pd.task.config.isEditing ||
          pd.task.config.isRemovingComments ||
          pd.task.config.isExporting
        )
      ) {
        return {
          valid: false,
          reason:
            "There are no actions chosen, so we've got nothing to do. Please select an action.",
        };
      } else if (
        !pd.config.uh &&
        (pd.task.config.isRemovingPosts ||
          pd.task.config.isEditing ||
          pd.task.config.isRemovingComments)
      ) {
        return {
          valid: false,
          reason:
            "Reddit did not expose a modhash for this page. Make sure you are logged in on old.reddit.com, reload your overview page, and run Power Delete Suite again.",
        };
      }
      return { valid: true, reason: "valid" };
    },
    shouldBeActedOn: function (item) {
      var check = {
        subs:
          !pd.filters.subs.enabled ||
          (pd.filters.subs.enabled &&
            $.inArray(item.data.subreddit, pd.filters.subs.list) >= 0),
        gold: !(pd.filters.gilded && item.data.gilded == 1),
        saved: !(pd.filters.saved && item.data.saved == true),
        mod: !(pd.filters.mod && item.data.distinguished != null),
        score:
          !pd.filters.score.enabled ||
          (pd.filters.score.enabled &&
            ((pd.filters.score.gt === true &&
              parseFloat(item.data.score) > pd.filters.score.num) ||
              (pd.filters.score.gt === false &&
                parseFloat(item.data.score) < pd.filters.score.num))),
        date:
          !pd.filters.date.enabled ||
          (pd.filters.date.enabled &&
            ((pd.filters.date.gt === true &&
              parseFloat(item.data.created_utc) > pd.filters.date.num) ||
              (pd.filters.date.gt === false &&
                parseFloat(item.data.created_utc) < pd.filters.date.num))),
      };
      for (var key in check) {
        if (!check[key]) {
          pd.task.info.ignoreReasons[key]++;
          item.pdIgnoreReasons = check;
        }
      }
      return (
        check.subs &&
        check.gold &&
        check.saved &&
        check.mod &&
        check.score &&
        check.date
      );
    },
    csvEscape: function (str) {
      return String(str).replace(/'/g, "`").replace(/"/g, '""');
    },
    csvCell: function (str) {
      return '"' + str + '",';
    },
    getSettings: function () {
      return localStorage.getItem("pd_storage")
        ? JSON.parse(localStorage.getItem("pd_storage"))
        : false;
    },
    restoreSettings: function () {
      var settings = pd.helpers.getSettings(),
        rememberSettings = $("#pd__remember").is(":checked");
      if (settings !== false && rememberSettings) {
        $("#pd__form input").prop("checked", false).val(""); //Reset all
        for (var i = 0; i < settings.length; i++) {
          var setting = settings[i],
            selector = "*[name='" + setting.name + "']";
          if (setting.value == "on" || setting.value === "") {
            $(selector).prop("checked", true);
          } else {
            $(selector).val(setting.value);
          }
        }
        $(".gt-toggle").not(":checked").change();
      }
    },
    saveSettings: function () {
      if ($("#pd__remember").is(":checked")) {
        if (!$("#pd__subreddits").is(":checked")) {
          $("#pd__sub-list input").prop("checked", false);
        }
        localStorage.setItem(
          "pd_storage",
          JSON.stringify($("#pd__form").serializeArray())
        );
      } else {
        localStorage.removeItem("pd_storage");
      }
    },
  },
  actions: {
    page: {
      resetSweep: function () {
        pd.task.sweep = {
          pagesFetched: 0,
          itemsSeen: 0,
          deletedInSweep: 0,
          pageAfter: null,
          pageDeletedCount: 0,
          pageChildrenLen: 0,
        };
      },
      next: function () {
        if (pd.rateLimiter.isStopped()) {
          pd.ui.done();
          return;
        }
        if (pd.debugging && pd.task.info.donePages % 5 == 3) {
          pd.actions.page.shift();
        }
        if (pd.task.paths.sections.length > 0) {
          pd.ui.updateDisplay();
          pd.actions.page.handle(0);
        } else {
          pd.ui.done();
        }
      },
      shiftSection: function () {
        pd.setup.resetTimes();
        pd.setup.resetSorts();
        pd.task.paths.sections.splice(0, 1);
        pd.actions.page.resetSweep();
      },
      shiftSort: function () {
        pd.setup.resetTimes();
        pd.task.paths.sorts.splice(0, 1);
        if (pd.task.paths.sorts.length === 0) {
          pd.setup.resetSorts();
          pd.task.paths.sections.splice(0, 1);
        }
        pd.actions.page.resetSweep();
      },
      shift: function () {
        if (
          pd.task.paths.sorts[0] === "top" ||
          pd.task.paths.sorts[0] === "controversial"
        ) {
          pd.task.paths.timeframes.splice(0, 1);
          if (pd.task.paths.timeframes.length === 0) {
            pd.setup.resetTimes();
            pd.task.paths.sorts.splice(0, 1);
            if (pd.task.paths.sorts.length === 0) {
              pd.setup.resetSorts();
              pd.task.paths.sections.splice(0, 1);
            }
          }
          pd.actions.page.resetSweep();
          return false;
        }

        pd.task.paths.sorts.splice(0, 1);
        if (pd.task.paths.sorts.length === 0) {
          pd.setup.resetSorts();
          pd.task.paths.sections.splice(0, 1);
        }
        pd.actions.page.resetSweep();
        return true;
      },
      finishSweep: function (endedNaturally) {
        var section = pd.task.paths.sections[0],
          sort = pd.task.paths.sorts[0],
          sweep = pd.task.sweep,
          after = pd.task.after;

        pd.task.after = "";

        // Rule B: If `new` is completely empty (or drained every single item with 0 left), skip rest of this section
        if (
          sort === "new" &&
          endedNaturally &&
          ((sweep.pagesFetched <= 1 && sweep.itemsSeen === 0) ||
            (sweep.deletedInSweep > 0 && after === ""))
        ) {
          pd.actions.page.shiftSection();
          pd.actions.page.next();
          return;
        }

        // Rule D: On non-search listings, if `new` returned < 900 items naturally (never hit Reddit's ~1000 cap),
        // we already saw the entire section — skip redundant hot/top/controversial sweeps
        if (
          section !== "search" &&
          sort === "new" &&
          endedNaturally &&
          sweep.deletedInSweep === 0 &&
          sweep.itemsSeen < 900
        ) {
          pd.actions.page.shiftSection();
          pd.actions.page.next();
          return;
        }

        // Rule C: On `top`/`controversial`, if a broader timeframe (e.g. `all`) ended naturally below ~1000 cap,
        // narrower timeframes (`year`, `month`, `week`, `day`, `hour`) are strict subsets — skip them
        if (
          (sort === "top" || sort === "controversial") &&
          endedNaturally &&
          sweep.itemsSeen < 900
        ) {
          pd.actions.page.shiftSort();
          pd.actions.page.next();
          return;
        }

        pd.actions.page.shift();
        pd.actions.page.next();
      },
      handle: function (attempt) {
        attempt = attempt || 0;
        if (pd.rateLimiter.isStopped()) {
          pd.ui.done();
          return;
        }
        var section = pd.task.paths.sections[0],
          sort = pd.task.paths.sorts[0],
          timeframe = pd.task.paths.timeframes[0];

        var reqData = {
          limit: 100,
          raw_json: 1,
          sort: sort,
        };
        if (pd.task.after) {
          reqData.after = pd.task.after;
        }
        if (section === "search") {
          reqData.q =
            "author:" +
            pd.config.user +
            (!pd.task.config.isRemovingPosts && !pd.task.config.isExporting
              ? " self:1"
              : "");
        }
        if (sort === "top" || sort === "controversial") {
          reqData.t = timeframe;
        }

        pd.rateLimiter.waitUntilReady("read", function () {
          pd.task.info.pageCalls++;
          $.ajax({
            url: pd.endpoints[section],
            data: reqData,
          }).then(
            function (resp, textStatus, jqXHR) {
              pd.rateLimiter.updateFromResponse(jqXHR);
              if (pd.rateLimiter.isStopped()) {
                pd.ui.done();
                return;
              }
              if (resp && resp.data) {
                pd.rateLimiter.onSuccess("read");
                var children = resp.data.children || [];
                pd.task.info.donePages++;
                pd.task.sweep.pagesFetched++;
                pd.task.sweep.pageAfter = resp.data.after || null;
                pd.task.sweep.pageDeletedCount = 0;
                pd.task.sweep.pageChildrenLen = children.length;
                pd.task.sweep.itemsSeen += children.length;

                if (children.length > 0) {
                  pd.task.info.doneItems = 0;
                  pd.task.info.numItems = children.length;
                  pd.task.items = children;
                  pd.actions.children.handleGroup();
                } else {
                  pd.actions.page.finishSweep(true);
                }
              } else {
                pd.actions.page.handleError(
                  attempt,
                  jqXHR,
                  textStatus,
                  "Empty data from Reddit"
                );
              }
            },
            function (jqXHR, textStatus, errorThrown) {
              pd.rateLimiter.updateFromResponse(jqXHR);
              if (pd.rateLimiter.isStopped()) {
                pd.ui.done();
                return;
              }
              pd.actions.page.handleError(
                attempt,
                jqXHR,
                textStatus,
                errorThrown
              );
            }
          );
        });
      },
      handleError: function (attempt, jqXHR, textStatus, errorThrown) {
        var classified = pd.helpers.classifyError(
          jqXHR,
          textStatus,
          errorThrown,
          null
        );

        if (classified.type === "ratelimit") {
          var waitMs = pd.rateLimiter.onRateLimited(
            "read",
            classified.waitMs,
            attempt
          );
          if (attempt < 8) {
            pd.rateLimiter.sleep(
              waitMs,
              "Rate limited fetching listing — retrying",
              function () {
                pd.actions.page.handle(attempt + 1);
              }
            );
            return;
          }
          pd.task.info.errors++;
          if (
            confirm(
              "Repeatedly rate limited getting " +
                pd.task.paths.sections[0] +
                " page" +
                pd.helpers.ajaxErrorMessage(jqXHR, textStatus, errorThrown) +
                ". Retry?"
            )
          ) {
            pd.actions.page.handle(0);
          } else {
            pd.task.after = "";
            pd.actions.page.shift();
            pd.actions.page.next();
          }
          return;
        }

        if (classified.type === "auth") {
          if (!pd.rateLimiter.state.modhashRefreshed) {
            pd.rateLimiter.state.modhashRefreshed = true;
            pd.helpers.refreshModhash().then(function (ok) {
              if (ok) {
                pd.actions.page.handle(attempt + 1);
              } else {
                pd.task.info.errors++;
                pd.rateLimiter.stop();
                alert(
                  "Reddit returned an authentication error (" +
                    classified.detail +
                    "). Stopping safely so your account is not repeatedly queried. Please check your Reddit login and try again."
                );
                pd.ui.done();
              }
            });
            return;
          }
          pd.task.info.errors++;
          pd.rateLimiter.stop();
          alert(
            "Reddit rejected access (" +
              classified.detail +
              "). Stopping safely. Please verify you are still logged in on old.reddit.com."
          );
          pd.ui.done();
          return;
        }

        if (classified.type === "transient" && attempt < 4) {
          var backoffMs =
            3000 * Math.pow(2, attempt) + pd.rateLimiter.randomInt(500, 1500);
          pd.rateLimiter.sleep(
            backoffMs,
            "Temporary error fetching listing — retrying",
            function () {
              pd.actions.page.handle(attempt + 1);
            }
          );
          return;
        }

        // Permanent or exhausted retries: auto-skip this sweep instead of stalling unattended runs
        pd.task.info.errors++;
        if (typeof console !== "undefined" && console.warn) {
          console.warn(
            "[PDS] Skipping listing page after error:",
            pd.task.paths.sections[0],
            classified.detail
          );
        }
        pd.task.after = "";
        pd.actions.page.shift();
        pd.actions.page.next();
      },
    },
    children: {
      handleGroup: function () {
        if (pd.rateLimiter.isStopped()) {
          pd.ui.done();
          return;
        }
        pd.ui.updateDisplay();
        while (pd.task.items.length > 0) {
          var asyncStarted = pd.actions.children.handleSingle();
          if (asyncStarted) {
            return;
          }
          pd.ui.updateDisplay();
        }
        // Finished all items on this page — Rule A: avoid wasted trailing empty GET when Reddit already said after === null
        var sweep = pd.task.sweep;
        if (
          (sweep.pageAfter === null && sweep.pageDeletedCount === 0) ||
          (sweep.pagesFetched === 1 &&
            sweep.pageChildrenLen < 100 &&
            sweep.pageAfter === null)
        ) {
          pd.actions.page.finishSweep(true);
        } else {
          pd.actions.page.next();
        }
      },
      // Returns true if an async action or sweep exit was triggered; false if item finished synchronously
      handleSingle: function () {
        var item = pd.task.items[0],
          name = item && item.data ? item.data.name : null;

        // Per-run deduplication: skip items already deleted or ignored earlier in this run
        if (name && pd.task.seen.deleted.has(name) && !item.pdDeleted) {
          item.pdAlreadyHandled = true;
          item.pdDeleted = true;
          pd.actions.children.finishItem();
          return false;
        }
        if (name && pd.task.seen.ignored.has(name)) {
          item.pdAlreadyHandled = true;
          item.pdIgnored = true;
          pd.actions.children.finishItem();
          return false;
        }
        if (name && pd.task.seen.edited.has(name) && !item.pdEdited) {
          item.pdEdited = true;
          item.pdPreEdited = true;
        }

        // Only evaluate filters once per item (when returning from edit -> delete, item is already approved)
        var shouldBeActedOn;
        if (typeof item.pdFilterPassed === "boolean") {
          shouldBeActedOn = item.pdFilterPassed;
        } else {
          shouldBeActedOn = pd.helpers.shouldBeActedOn(item);
          item.pdFilterPassed = shouldBeActedOn;
        }

        var earlyExitNewItems =
          pd.task.paths.sorts[0] == "new" &&
          pd.filters.date.gt === true &&
          item.pdIgnoreReasons &&
          !item.pdIgnoreReasons.date;

        if (earlyExitNewItems) {
          if (typeof console !== "undefined" && console.log) {
            console.log("Skipping the rest of the things sorted by new");
          }
          item.pdIgnored = true;
          if (name) {
            pd.task.seen.ignored.add(name);
          }
          pd.actions.children.finishItem();
          pd.task.after = "";
          pd.actions.page.shift();
          pd.actions.page.next();
          return true;
        } else if (shouldBeActedOn) {
          if (
            !item.pdEdited &&
            (item.data.is_self || item.kind == "t1") &&
            pd.task.config.isEditing
          ) {
            pd.actions.edit(item, 0);
            return true;
          } else if (
            !item.pdDeleted &&
            ((item.kind == "t3" && pd.task.config.isRemovingPosts) ||
              (item.kind == "t1" && pd.task.config.isRemovingComments))
          ) {
            pd.actions.delete(item, 0);
            return true;
          } else {
            pd.actions.children.finishItem();
            return false;
          }
        } else {
          item.pdIgnored = true;
          if (name) {
            pd.task.seen.ignored.add(name);
          }
          pd.actions.children.finishItem();
          return false;
        }
      },
      finishItem: function () {
        var item = pd.task.items[0];
        // Advance `after` unless this item was freshly deleted (in which case remaining items shift up).
        // If it was a stale already-deleted cache entry (`pdAlreadyHandled`), advance `after` to avoid looping!
        pd.task.after =
          item.pdDeleted && !item.pdAlreadyHandled
            ? pd.task.after
            : item.data.name;
        pd.task.info.doneItems++;
        if (!item.pdAlreadyHandled) {
          pd.task.info.deleted += item.pdDeleted ? 1 : 0;
          pd.task.info.edited += item.pdEdited && !item.pdPreEdited ? 1 : 0;
          pd.task.info.ignored += item.pdIgnored ? 1 : 0;
          if (pd.task.config.isExporting && !item.pdIgnored) {
            pd.actions.children.exportItem(item);
          }
        }
        pd.task.items.splice(0, 1);
      },
      exportItem: function (item) {
        var str = "";
        if (pd.exportItems.length == 0) {
          str += pd.helpers.csvCell("Title");
          str += pd.helpers.csvCell("Body");
          str += pd.helpers.csvCell("Permalink");
          str += pd.helpers.csvCell("Score");
          str += pd.helpers.csvCell("Timestamp UTC");
          str += pd.helpers.csvCell("Actions");
          pd.exportItems.push(str);
        }

        if (!pd.exportIdSet.has(item.data.id)) {
          str = "";
          str += pd.helpers.csvCell(
            pd.helpers.csvEscape(item.data.title ? item.data.title : "")
          );
          str += pd.helpers.csvCell(
            pd.helpers.csvEscape(
              item.data.body
                ? item.data.body
                : item.data.selftext
                ? item.data.selftext
                : ""
            )
          );
          str += pd.helpers.csvCell(
            item.data.permalink
              ? "https://reddit.com" + item.data.permalink
              : "https://reddit.com/r/" +
                  item.data.subreddit +
                  "/comments/" +
                  item.data.link_id.replace(/^t\d_/, "") +
                  "/x/" +
                  item.data.id +
                  "?context=3"
          );
          str += pd.helpers.csvCell(item.data.score);
          str += pd.helpers.csvCell(item.data.created_utc);
          str += pd.helpers.csvCell(
            (item.pdEdited ? "edited " : "") +
              (item.pdDeleted ? "deleted " : "")
          );
          pd.exportItems.push(str);
          pd.exportIds.push(item.data.id);
          pd.exportIdSet.add(item.data.id);
          pd.task.info.exported++;
        }
      },
    },
    handleActionError: function (
      channel,
      item,
      attempt,
      jqXHR,
      textStatus,
      errorThrown,
      jsonErr
    ) {
      var classified = pd.helpers.classifyError(
        jqXHR,
        textStatus,
        errorThrown,
        jsonErr
      );
      var itemLabel = item.kind == "t3" ? "post" : "comment";

      if (classified.type === "ratelimit") {
        var waitMs = pd.rateLimiter.onRateLimited(
          channel,
          classified.waitMs,
          attempt
        );
        if (attempt < 8) {
          pd.rateLimiter.sleep(
            waitMs,
            "Reddit rate limit on " + channel + " — pausing safely",
            function () {
              pd.actions[channel](item, attempt + 1);
            }
          );
          return;
        }
        pd.task.info.errors++;
        if (
          confirm(
            "Repeatedly rate limited while " +
              (channel === "edit" ? "editing " : "deleting ") +
              itemLabel +
              " (" +
              classified.detail +
              ")\n\nWould you like to retry?"
          )
        ) {
          pd.actions[channel](item, 0);
        } else {
          pd.actions.skipFailedAction(channel, item);
        }
        return;
      }

      if (classified.type === "auth") {
        if (!pd.rateLimiter.state.modhashRefreshed) {
          pd.rateLimiter.state.modhashRefreshed = true;
          pd.rateLimiter.setStatus("Refreshing Reddit session token...");
          pd.helpers.refreshModhash().then(function (ok) {
            if (ok) {
              pd.actions[channel](item, attempt + 1);
            } else {
              pd.task.info.errors++;
              pd.rateLimiter.stop();
              alert(
                "Reddit rejected authentication while " +
                  (channel === "edit" ? "editing " : "deleting ") +
                  itemLabel +
                  " (" +
                  classified.detail +
                  "). Stopping immediately to keep your account safe. Please check your Reddit login and reload old.reddit.com."
              );
              pd.ui.done();
            }
          });
          return;
        }
        pd.task.info.errors++;
        pd.rateLimiter.stop();
        alert(
          "Reddit authentication failed (" +
            classified.detail +
            "). Stopping immediately to avoid triggering account security flags."
        );
        pd.ui.done();
        return;
      }

      if (classified.type === "transient" && attempt < 4) {
        var backoffMs =
          3000 * Math.pow(2, attempt) + pd.rateLimiter.randomInt(500, 1500);
        pd.rateLimiter.sleep(
          backoffMs,
          "Temporary error on " + channel + " — retrying",
          function () {
            pd.actions[channel](item, attempt + 1);
          }
        );
        return;
      }

      // Permanent error (e.g. locked/archived/deleted) or retries exhausted: log & auto-skip
      pd.task.info.errors++;
      if (typeof console !== "undefined" && console.warn) {
        console.warn(
          "[PDS] Auto-skipping " + channel + " for " + item.data.name + ":",
          classified.detail
        );
      }
      pd.actions.skipFailedAction(channel, item);
    },
    skipFailedAction: function (channel, item) {
      if (channel === "edit") {
        item.pdEdited = true;
        item.pdPreEdited = true; // Do not count failed edit as edited
        pd.actions.children.handleGroup();
      } else {
        pd.actions.children.finishItem();
        pd.actions.children.handleGroup();
      }
    },
    delete: function (item, attempt) {
      attempt = attempt || 0;
      if (pd.rateLimiter.isStopped()) {
        pd.ui.done();
        return;
      }
      if (!pd.performActions) {
        setTimeout(function () {
          item.pdDeleted = true;
          item.pdAlreadyHandled = false;
          pd.task.seen.deleted.add(item.data.name);
          pd.task.sweep.pageDeletedCount++;
          pd.task.sweep.deletedInSweep++;
          pd.task.after = item.data.name;
          pd.actions.children.handleGroup();
        }, 0);
        return;
      }

      pd.rateLimiter.waitUntilReady("delete", function () {
        $.ajax({
          url: "/api/del",
          method: "post",
          headers: pd.helpers.apiHeaders(),
          data: {
            id: item.data.name,
            executed: "deleted",
            uh: pd.config.uh,
            renderstyle: "html",
          },
        }).then(
          function (resp, textStatus, jqXHR) {
            pd.rateLimiter.updateFromResponse(jqXHR);
            if (pd.rateLimiter.isStopped()) {
              pd.ui.done();
              return;
            }
            var jsonErr = pd.helpers.extractJsonError(resp);
            if (jsonErr) {
              pd.actions.handleActionError(
                "delete",
                item,
                attempt,
                jqXHR,
                textStatus,
                null,
                jsonErr
              );
              return;
            }
            pd.rateLimiter.onSuccess("delete");
            item.pdDeleted = true;
            pd.task.seen.deleted.add(item.data.name);
            pd.task.sweep.pageDeletedCount++;
            pd.task.sweep.deletedInSweep++;
            pd.actions.children.handleGroup();
          },
          function (jqXHR, textStatus, errorThrown) {
            pd.rateLimiter.updateFromResponse(jqXHR);
            if (pd.rateLimiter.isStopped()) {
              pd.ui.done();
              return;
            }
            pd.actions.handleActionError(
              "delete",
              item,
              attempt,
              jqXHR,
              textStatus,
              errorThrown,
              null
            );
          }
        );
      });
    },
    edit: function (item, attempt) {
      attempt = attempt || 0;
      if (pd.rateLimiter.isStopped()) {
        pd.ui.done();
        return;
      }
      if (!pd.performActions) {
        setTimeout(function () {
          item.pdEdited = true;
          pd.task.seen.edited.add(item.data.name);
          pd.actions.children.handleGroup();
        }, 0);
        return;
      }

      pd.rateLimiter.waitUntilReady("edit", function () {
        var editString =
          pd.task.config.editText ||
          pd.editStrings[Math.floor(Math.random() * pd.editStrings.length)];
        $.ajax({
          url: "/api/editusertext",
          method: "post",
          headers: pd.helpers.apiHeaders(),
          data: {
            api_type: "json",
            thing_id: item.data.name,
            text: editString,
            id: "#form-" + item.data.name,
            r: item.data.subreddit,
            uh: pd.config.uh,
            renderstyle: "html",
          },
        }).then(
          function (resp, textStatus, jqXHR) {
            pd.rateLimiter.updateFromResponse(jqXHR);
            if (pd.rateLimiter.isStopped()) {
              pd.ui.done();
              return;
            }
            var jsonErr = pd.helpers.extractJsonError(resp);
            if (jsonErr) {
              pd.actions.handleActionError(
                "edit",
                item,
                attempt,
                jqXHR,
                textStatus,
                null,
                jsonErr
              );
              return;
            }
            pd.rateLimiter.onSuccess("edit");
            item.pdEdited = true;
            pd.task.seen.edited.add(item.data.name);
            pd.actions.children.handleGroup();
          },
          function (jqXHR, textStatus, errorThrown) {
            pd.rateLimiter.updateFromResponse(jqXHR);
            if (pd.rateLimiter.isStopped()) {
              pd.ui.done();
              return;
            }
            pd.actions.handleActionError(
              "edit",
              item,
              attempt,
              jqXHR,
              textStatus,
              errorThrown,
              null
            );
          }
        );
      });
    },
  },
  ui: {
    updateStatusBar: function () {
      var st = pd.rateLimiter.state;
      if (!st) {
        return;
      }
      $("#pd__status-text").text(st.statusText || "Running...");
      var elapsedMs = Math.max(1, Date.now() - st.startedAt);
      var elapsedMin = elapsedMs / 60000;
      var ratePerMin =
        st.completedWrites > 0 && elapsedMin > 0.05
          ? Math.round(st.completedWrites / elapsedMin)
          : "--";
      $("#pd__metric-rate").text("Pace: " + ratePerMin + " actions/min");
      $("#pd__metric-elapsed").text(
        "Elapsed: " + pd.helpers.formatDuration(elapsedMs)
      );

      var live = pd.rateLimiter.getLiveHeaders();
      if (live) {
        $("#pd__metric-budget").text(
          "API Budget: " +
            Math.floor(live.remaining) +
            (live.windowSize ? "/" + live.windowSize : "") +
            " left (resets in " +
            Math.ceil(live.resetRemainingSec || 0) +
            "s)"
        );
      } else {
        $("#pd__metric-budget").text("API Budget: Adaptive");
      }

      if (st.totalRateLimits > 0) {
        $("#pd__metric-429")
          .removeClass("hidden")
          .text("Rate limits handled: " + st.totalRateLimits);
      }
    },
    updateDisplay: function () {
      var section = pd.task.paths.sections[0] || "done",
        sort = pd.task.paths.sorts[0] || "",
        timeframe =
          sort === "top" || sort === "controversial"
            ? "/" + (pd.task.paths.timeframes[0] || "")
            : "";

      $("#pd__central h2")
        .first()
        .html(
          "Power Delete Suite v" +
            pd.version +
            " <br/>" +
            "<small>" +
            section +
            (sort ? "/" + sort + timeframe : "") +
            "</small>"
        );
      pd.task.info.numPages = Math.max(
        1,
        pd.task.info.donePages +
          Math.max(0, pd.task.paths.sections.length - 1) * 4 +
          pd.task.paths.sorts.length
      );
      $("#progress_page .bar").css(
        "width",
        Math.round((1000 * pd.task.info.donePages) / pd.task.info.numPages) /
          10 +
          "%"
      );
      $("#progress_page .text")
        .attr("data-top", pd.task.info.donePages)
        .attr("data-bottom", pd.task.info.numPages);
      if (pd.task.info.numItems > 0) {
        $("#progress_item .bar").css(
          "width",
          Math.round((1000 * pd.task.info.doneItems) / pd.task.info.numItems) /
            10 +
            "%"
        );
        $("#progress_item .text")
          .attr("data-top", pd.task.info.doneItems)
          .attr("data-bottom", pd.task.info.numItems);
      }

      $(".progress__byline .edited")
        .addClass(pd.task.info.edited > 0 ? "visible" : "")
        .find(".num")
        .attr("data-num", pd.task.info.edited);
      $(".progress__byline .deleted")
        .addClass(pd.task.info.deleted > 0 ? "visible" : "")
        .find(".num")
        .attr("data-num", pd.task.info.deleted);
      $(".progress__byline .errors")
        .addClass(pd.task.info.errors > 0 ? "visible" : "")
        .find(".num")
        .attr("data-num", pd.task.info.errors);
      $(".progress__byline .exported")
        .addClass(pd.task.info.exported > 0 ? "visible" : "")
        .find(".num")
        .attr("data-num", pd.task.info.exported);
      $(".progress__byline .ignored")
        .addClass(pd.task.info.ignored > 0 ? "visible" : "")
        .find(".num")
        .attr("data-num", pd.task.info.ignored);
      for (var key in pd.task.info.ignoreReasons) {
        if (!!pd.task.info.ignoreReasons[key]) {
          if ($(".progress__byline .ignored .reasons ." + key).length == 0) {
            $(".progress__byline .ignored .reasons").prepend(
              '<div class="' + key + '">' + key + ": </div>"
            );
          }
          $(".progress__byline .ignored .reasons ." + key).attr(
            "data-num",
            pd.task.info.ignoreReasons[key]
          );
        }
      }

      $("#progress__item-output").attr(
        "class",
        pd.task.info.ignored > 0 &&
          (pd.task.info.deleted > 0 || pd.task.info.edited > 0)
          ? "twocol"
          : "onecol"
      );

      pd.task.info.ajaxCalls =
        pd.task.info.errors +
        pd.task.info.edited +
        pd.task.info.deleted +
        pd.task.info.donePages;
      var prefix = pd.rateLimiter.isPaused() ? "[PAUSED] " : "";
      document.title = prefix + pd.config.user + " | " + pd.task.info.ajaxCalls;
      pd.ui.updateStatusBar();
    },
    done: function () {
      if (window.pd_processing === false && $("#pd__central .complete").is(":visible")) {
        return;
      }
      pd.rateLimiter.cancelActiveSleep();
      pd.rateLimiter.teardownWorker();
      pd.ui.updateDisplay();
      window.pd_processing = false;
      document.title =
        $("#header-bottom-right .user a").first().text() +
        " | Power Delete Suite";
      $("#pd__central h2")
        .first()
        .text("Power Delete Suite v" + pd.version);

      var elapsedStr =
        pd.rateLimiter.state && pd.rateLimiter.state.startedAt
          ? " in " +
            pd.helpers.formatDuration(
              Date.now() - pd.rateLimiter.state.startedAt
            )
          : "";
      var rlNote =
        pd.rateLimiter.state && pd.rateLimiter.state.totalRateLimits > 0
          ? " (auto-handled " +
            pd.rateLimiter.state.totalRateLimits +
            " rate-limit pause" +
            (pd.rateLimiter.state.totalRateLimits === 1 ? "" : "s") +
            ")"
          : "";

      if (
        pd.task.info.edited + pd.task.info.deleted > 0 ||
        pd.task.config.isExporting
      ) {
        $("#pd__central .complete .summary").html(
          "<p>Completed" +
            elapsedStr +
            " after making " +
            pd.task.info.ajaxCalls +
            " calls to the reddit servers" +
            rlNote +
            '.</p> <p>If you need to re run the script, <a class="restart">click here to go back to the beginning!</a></p>'
        );
      } else {
        $("#pd__central .complete .summary").html(
          "<p>All Done" +
            elapsedStr +
            "! It seems like all " +
            pd.task.info.ignored +
            ' items we came across were ignored.</p> <p>If you need to re run the script, <a class="restart">click here to go back to the beginning!</a></p>'
        );
      }
      $("#pd__central .complete .summary .restart").click(function () {
        pd.init();
      });

      $("#pd__sub-list input").prop("checked", false);

      $("#pd__central .complete .goodbye").html(
        '<hr/><h3 class="submit-bug">' +
          "<div>Having trouble?</div>" +
          '<div><a href="' +
          pd.repoUrl +
          '/issues" target="_blank">Open an issue on GitHub (aynden/reddit-deletovac).</a></div>' +
          "<div><small>(for privacy, subreddit list is not included)</small></div>" +
          "</h3>"
      );

      if (pd.task.config.isExporting && pd.exportItems.length > 0) {
        var csvContent = pd.exportItems.join("\n");
        var downloadHref;
        if (
          typeof Blob !== "undefined" &&
          typeof URL !== "undefined" &&
          typeof URL.createObjectURL === "function"
        ) {
          var blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;",
          });
          pd.exportBlobUrl = URL.createObjectURL(blob);
          downloadHref = pd.exportBlobUrl;
        } else {
          downloadHref =
            "data:text/csv;charset=utf-8," + encodeURIComponent(csvContent);
        }
        $("#pd__central .complete .goodbye").prepend(
          '<hr/><a class="export-button" href="' +
            downloadHref +
            '" download="PowerDeleteSuiteExport.csv">Download Exported Items</a>'
        );
      }

      $("#pd__central .processing, #pd__form").hide();
      $("#pd__central .complete").show();
    },
  },
  error: function () {
    var reset = confirm(
      "We ran into an error.\r\n\r\nWould you like to restart the script?"
    );
    pd.rateLimiter.stop();
    window.pd_processing = false;
    if (reset) {
      pd.init();
    }
    return true;
  },
  performActions: true,
  debugging: false,
  exportBlobUrl: null,
};
if (typeof window !== "undefined" && !window.__PD_NO_AUTOINIT__) {
  pd.init();
}

