const DEMO_STORAGE_KEY = "stuy-six-demo-posts";
const DEMO_PROFILE_KEY = "stuy-six-demo-profile";
const DEMO_EMOJI_OPTIONS = ["❤️", "😂", "🔥", "👏", "😭", "🎓"];
const DEMO_MIN_SEED_POSTS = 20;
const demoReactionCounts = (heart, laugh, fire, clap, cry, cap) => ({
  "❤️": heart,
  "😂": laugh,
  "🔥": fire,
  "👏": clap,
  "😭": cry,
  "🎓": cap,
});
const DEMO_DEFAULT_POSTS = [
  {
    id: "demo-seed-01",
    title: "Sunrise, Senior Year",
    body: "Senior sunrise on the roof hit different this year.",
    nickname: "Ava",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["❤️", "🎓"],
    reactionCounts: demoReactionCounts(4, 0, 1, 1, 0, 2),
    tags: ["#seniorsunrise", "#lastfirstday"],
    hearts: 8,
    reactedByViewer: true,
    comments: [
      {
        authorName: "Noah",
        authorId: "noah",
        body: "Putting this one in my graduation slideshow.",
        createdAt: "2026-03-14T12:03:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Students%20in%20a%20high%20school%20classroom%20in%20North%20Carolina%2010.jpg",
    createdAt: "2026-03-14T12:00:00.000Z",
  },
  {
    id: "demo-seed-02",
    title: "Club Fair Frenzy",
    body: "Club fair chaos was worth it. Signed up for way too many things.",
    nickname: "Maya",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["😂", "🔥"],
    reactionCounts: demoReactionCounts(2, 3, 2, 1, 0, 0),
    tags: ["#clubfairchaos", "#sayless"],
    hearts: 8,
    reactedByViewer: false,
    comments: [
      {
        authorName: "Ethan",
        authorId: "ethan",
        body: "I still have five unread group chats from this day.",
        createdAt: "2026-03-14T11:57:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Students%20in%20a%20high%20school%20classroom%20in%20North%20Carolina%2002.jpg",
    createdAt: "2026-03-14T11:54:00.000Z",
  },
  {
    id: "demo-seed-03",
    title: "Hindenburg Rush Hour",
    body: "Hindenburg hallway before first period felt like Times Square.",
    nickname: "Jordan",
    avatarUrl: "",
    isOwner: true,
    reactionEmojis: ["🔥", "🎓"],
    reactionCounts: demoReactionCounts(1, 0, 4, 0, 0, 2),
    tags: ["#hindenburgenergy", "#stuyflow"],
    hearts: 7,
    reactedByViewer: true,
    comments: [
      {
        authorName: "Riya",
        authorId: "riya",
        body: "The traffic pattern was advanced calculus.",
        createdAt: "2026-03-14T11:49:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Students%20in%20a%20high%20school%20classroom%20in%20North%20Carolina%2003.jpg",
    createdAt: "2026-03-14T11:48:00.000Z",
  },
  {
    id: "demo-seed-04",
    title: "Lunch Table Debates",
    body: "We said quick lunch and ended up debating college essays for 45 mins.",
    nickname: "Noah",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["👏"],
    reactionCounts: demoReactionCounts(2, 0, 0, 3, 0, 1),
    tags: ["#cafeteriatalks", "#friendsforever"],
    hearts: 6,
    reactedByViewer: false,
    comments: [
      {
        authorName: "Ava",
        authorId: "ava",
        body: "The fries went cold but the advice was hot.",
        createdAt: "2026-03-14T11:43:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Students%20in%20a%20high%20school%20classroom%20in%20North%20Carolina%2006.jpg",
    createdAt: "2026-03-14T11:42:00.000Z",
  },
  {
    id: "demo-seed-05",
    title: "Countdown Board Energy",
    body: "Senior countdown whiteboard got updated every period.",
    nickname: "Lena",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["🎓"],
    reactionCounts: demoReactionCounts(1, 0, 0, 1, 0, 5),
    tags: ["#graduationcountdown", "#senioryear"],
    hearts: 7,
    reactedByViewer: false,
    comments: [
      {
        authorName: "Kai",
        authorId: "kai",
        body: "Whoever erased it one day owes us all bubble tea.",
        createdAt: "2026-03-14T11:37:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Students%20in%20a%20high%20school%20classroom%20in%20North%20Carolina%2009.jpg",
    createdAt: "2026-03-14T11:36:00.000Z",
  },
  {
    id: "demo-seed-06",
    title: "Friday Practice Room",
    body: "Practice room after school was a full concert every Friday.",
    nickname: "Ethan",
    avatarUrl: "",
    isOwner: true,
    reactionEmojis: ["🔥", "👏"],
    reactionCounts: demoReactionCounts(1, 1, 3, 2, 0, 0),
    tags: ["#afterschool", "#livemusic"],
    hearts: 7,
    reactedByViewer: true,
    comments: [
      {
        authorName: "Maya",
        authorId: "maya",
        body: "Need the recording before we graduate.",
        createdAt: "2026-03-14T11:31:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Students%20and%20teacher%20in%20a%20high%20school%20classroom%20in%20North%20Carolina%2007.jpg",
    createdAt: "2026-03-14T11:30:00.000Z",
  },
  {
    id: "demo-seed-07",
    title: "AP Packet Survival",
    body: "Our AP review packet had more pages than my notebook.",
    nickname: "Riya",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["😭"],
    reactionCounts: demoReactionCounts(1, 0, 0, 1, 4, 0),
    tags: ["#latenightcrams", "#apseason"],
    hearts: 6,
    reactedByViewer: false,
    comments: [
      {
        authorName: "Pete",
        authorId: "__demo_viewer__",
        body: "Still finished it somehow.",
        createdAt: "2026-03-14T11:25:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20high%20school%20classroom%20in%20North%20Carolina%2004.jpg",
    createdAt: "2026-03-14T11:24:00.000Z",
  },
  {
    id: "demo-seed-08",
    title: "Pep Rally Rehearsal",
    body: "Dance rehearsal was equal parts chaos and cardio.",
    nickname: "Sofia",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["😂", "👏"],
    reactionCounts: demoReactionCounts(2, 2, 0, 3, 0, 1),
    tags: ["#pepassembly", "#dancecrew"],
    hearts: 8,
    reactedByViewer: false,
    comments: [
      {
        authorName: "Jordan",
        authorId: "jordan",
        body: "Zero clean run-throughs and still iconic.",
        createdAt: "2026-03-14T11:19:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Senior%20classroom%20cropped.jpg",
    createdAt: "2026-03-14T11:18:00.000Z",
  },
  {
    id: "demo-seed-09",
    title: "Spirit Week Uniform Day",
    body: "Uniform day for spirit week somehow made everyone punctual.",
    nickname: "Kai",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["🎓"],
    reactionCounts: demoReactionCounts(1, 1, 0, 1, 0, 3),
    tags: ["#spiritweek", "#classof2026"],
    hearts: 6,
    reactedByViewer: false,
    comments: [
      {
        authorName: "Lena",
        authorId: "lena",
        body: "For one day only.",
        createdAt: "2026-03-14T11:13:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/School%20uniforms%20in%20China%20-%2001.jpg",
    createdAt: "2026-03-14T11:12:00.000Z",
  },
  {
    id: "demo-seed-10",
    title: "Homeroom DJ Draft",
    body: "Homeroom playlist voting got unexpectedly competitive.",
    nickname: "Nora",
    avatarUrl: "",
    isOwner: true,
    reactionEmojis: ["❤️", "😂"],
    reactionCounts: demoReactionCounts(3, 2, 0, 0, 0, 0),
    tags: ["#homeroom", "#playlistwars"],
    hearts: 5,
    reactedByViewer: true,
    comments: [
      {
        authorName: "Ava",
        authorId: "ava",
        body: "The throwback pick won for a reason.",
        createdAt: "2026-03-14T11:07:00.000Z",
      },
    ],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/School%20uniforms%20in%20China%20-%2002.jpg",
    createdAt: "2026-03-14T11:06:00.000Z",
  },
  {
    id: "demo-seed-11",
    title: "After Robotics",
    body: "After robotics meeting we sat on the curb and debriefed life.",
    nickname: "Dylan",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["❤️"],
    reactionCounts: demoReactionCounts(4, 0, 1, 0, 0, 0),
    tags: ["#clubfairchaos", "#teamwork"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/School%20uniforms%20in%20China%20-%2003.jpg",
    createdAt: "2026-03-14T11:00:00.000Z",
  },
  {
    id: "demo-seed-12",
    title: "Study Hall Therapy",
    body: "Study hall turned into group therapy before midterms.",
    nickname: "Chris",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["😭", "😂"],
    reactionCounts: demoReactionCounts(0, 2, 0, 0, 3, 0),
    tags: ["#latenightcrams", "#wegotthis"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Student%20in%20the%20Classroom%20(5489375485).jpg",
    createdAt: "2026-03-14T10:54:00.000Z",
  },
  {
    id: "demo-seed-13",
    title: "Lab Day W",
    body: "Bio lab day where literally everything finally worked.",
    nickname: "Mina",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["👏", "🔥"],
    reactionCounts: demoReactionCounts(1, 0, 2, 2, 0, 0),
    tags: ["#labday", "#smallwins"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Science1students.jpg",
    createdAt: "2026-03-14T10:48:00.000Z",
  },
  {
    id: "demo-seed-14",
    title: "Museum Notes > Textbook",
    body: "Museum trip notes were low-key better than the textbook.",
    nickname: "Leo",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["🎓", "❤️"],
    reactionCounts: demoReactionCounts(2, 0, 0, 0, 0, 2),
    tags: ["#fieldtrip", "#historycore"],
    hearts: 4,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Students%20explore%20hominid%20evolution.jpg",
    createdAt: "2026-03-14T10:42:00.000Z",
  },
  {
    id: "demo-seed-15",
    title: "Archive Wall Moment",
    body: "Throwback archive wall made us realize we are almost done.",
    nickname: "Nia",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["🎓"],
    reactionCounts: demoReactionCounts(1, 0, 0, 0, 0, 4),
    tags: ["#legacy", "#classarchive"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Members%20of%20the%20Senior%20Class%20of%20Key%20West%20High%20School%201949.jpg",
    createdAt: "2026-03-14T10:36:00.000Z",
  },
  {
    id: "demo-seed-16",
    title: "Prom Committee Gridlock",
    body: "Prom committee meeting ended with three playlists and no final decision.",
    nickname: "Zane",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["😂", "🔥"],
    reactionCounts: demoReactionCounts(1, 3, 1, 0, 0, 0),
    tags: ["#promprep", "#democracy"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Senior%20Prom%20Main.jpg",
    createdAt: "2026-03-14T10:30:00.000Z",
  },
  {
    id: "demo-seed-17",
    title: "Lunch Table Stories",
    body: "Exchange student lunch table always had the best stories.",
    nickname: "Hana",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["❤️", "👏"],
    reactionCounts: demoReactionCounts(2, 0, 0, 2, 0, 1),
    tags: ["#friendsforever", "#globalstuy"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Maastricht,%20United%20World%20College5.jpg",
    createdAt: "2026-03-14T10:24:00.000Z",
  },
  {
    id: "demo-seed-18",
    title: "Karaoke Night",
    body: "Language club karaoke was brave and unforgettable.",
    nickname: "Iris",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["😂", "👏"],
    reactionCounts: demoReactionCounts(0, 3, 0, 2, 0, 0),
    tags: ["#clubnight", "#goodvibes"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Maastricht,%20United%20World%20College6.jpg",
    createdAt: "2026-03-14T10:18:00.000Z",
  },
  {
    id: "demo-seed-19",
    title: "Math Team Bus Lore",
    body: "Math team bus rides were just puzzle battles and snacks.",
    nickname: "Omar",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["🔥"],
    reactionCounts: demoReactionCounts(1, 0, 3, 1, 0, 0),
    tags: ["#mathteam", "#buslore"],
    hearts: 5,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Reka-153%20students.jpg",
    createdAt: "2026-03-14T10:12:00.000Z",
  },
  {
    id: "demo-seed-20",
    title: "Capstone Locked In",
    body: "Workshop day made me finally lock my senior capstone idea.",
    nickname: "Tara",
    avatarUrl: "",
    isOwner: false,
    reactionEmojis: ["🎓", "🔥"],
    reactionCounts: demoReactionCounts(1, 0, 2, 1, 0, 2),
    tags: ["#capstone", "#graduationcountdown"],
    hearts: 6,
    reactedByViewer: false,
    comments: [],
    imageUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Warsztaty-xlo-katowice-jacek-durski.jpg",
    createdAt: "2026-03-14T10:06:00.000Z",
  },
];
let demoEditIndex = null;
let demoComposerOpen = false;
let openDemoEmojiIndex = null;
let openDemoCommentIndex = null;
let openDemoActionsIndex = null;
let demoVisibleCount = 10;

function createDemoId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `demo-${crypto.randomUUID()}`;
  }
  return `demo-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function loadDemoProfile() {
  try {
    const stored = localStorage.getItem(DEMO_PROFILE_KEY);
    if (!stored) {
      const seed = { nickname: "Pete", avatarUrl: "" };
      localStorage.setItem(DEMO_PROFILE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(stored);
    const rawNickname = typeof parsed?.nickname === "string" && parsed.nickname.trim() ? parsed.nickname.trim() : "Pete";
    const nickname = rawNickname === "StuyKid" ? "Pete" : rawNickname;
    return {
      nickname,
      avatarUrl: typeof parsed?.avatarUrl === "string" ? parsed.avatarUrl : "",
    };
  } catch {
    return { nickname: "Pete", avatarUrl: "" };
  }
}

function loadDemoPosts() {
  try {
    const stored = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(DEMO_DEFAULT_POSTS));
      return normalizeDemoPosts([...DEMO_DEFAULT_POSTS]);
    }
    const parsed = JSON.parse(stored);
    const hadMissingIds = Array.isArray(parsed) && parsed.some((post) => !post?.id);
    const normalized = normalizeDemoPosts(parsed);
    const titleMigrated = applyDemoSeedTitleMigration(normalized);
    const toppedUp = topUpDemoPosts(titleMigrated, DEMO_MIN_SEED_POSTS);
    if (
      hadMissingIds ||
      toppedUp.length !== normalized.length ||
      titleMigrated.some((post, index) => (normalized[index]?.title ?? "") !== (post.title ?? ""))
    ) {
      saveDemoPosts(toppedUp);
    }
    return toppedUp;
  } catch {
    return normalizeDemoPosts([...DEMO_DEFAULT_POSTS]);
  }
}

function applyDemoSeedTitleMigration(posts) {
  if (!Array.isArray(posts)) {
    return [];
  }
  const seedById = new Map(DEMO_DEFAULT_POSTS.map((seed) => [seed.id, seed]));
  return posts.map((post) => {
    const seed = seedById.get(post.id);
    if (!seed) {
      return post;
    }
    const currentTitle = typeof post.title === "string" ? post.title.trim() : "";
    if (currentTitle || !seed.title) {
      return post;
    }
    return {
      ...post,
      title: seed.title,
    };
  });
}

function topUpDemoPosts(posts, minimum = DEMO_MIN_SEED_POSTS) {
  if (!Array.isArray(posts) || posts.length >= minimum) {
    return Array.isArray(posts) ? posts : [...DEMO_DEFAULT_POSTS];
  }
  const existingIds = new Set(posts.map((post) => post.id));
  const missingSeeds = DEMO_DEFAULT_POSTS.filter((seed) => !existingIds.has(seed.id));
  const needed = Math.max(0, minimum - posts.length);
  if (needed === 0 || missingSeeds.length === 0) {
    return posts;
  }
  return [...posts, ...missingSeeds.slice(0, needed)];
}

function saveDemoPosts(posts) {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(posts));
}

function normalizeDemoPosts(posts) {
  if (!Array.isArray(posts)) {
    return [...DEMO_DEFAULT_POSTS];
  }

  return posts.map((post) => {
    const selected =
      Array.isArray(post?.reactionEmojis)
        ? post.reactionEmojis.filter((emoji) => typeof emoji === "string")
        : typeof post?.reactionEmoji === "string" && post.reactionEmoji
          ? [post.reactionEmoji]
          : [];
    const totalCounts = Object.fromEntries(
      DEMO_EMOJI_OPTIONS.map((emoji) => {
        const value =
          post?.reactionCounts && typeof post.reactionCounts === "object" && !Array.isArray(post.reactionCounts)
            ? Number(post.reactionCounts[emoji] ?? 0)
            : selected.includes(emoji)
              ? 1
              : 0;
        return [emoji, Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0];
      }),
    );
    const baseCounts = Object.fromEntries(
      DEMO_EMOJI_OPTIONS.map((emoji) => {
        const rawBase =
          post?.reactionBaseCounts && typeof post.reactionBaseCounts === "object" && !Array.isArray(post.reactionBaseCounts)
            ? Number(post.reactionBaseCounts[emoji] ?? 0)
            : Number(totalCounts[emoji] ?? 0) - (selected.includes(emoji) ? 1 : 0);
        return [emoji, Number.isFinite(rawBase) ? Math.max(0, Math.floor(rawBase)) : 0];
      }),
    );
    const totalHearts = DEMO_EMOJI_OPTIONS.reduce(
      (sum, emoji) => sum + Number(baseCounts[emoji] ?? 0) + (selected.includes(emoji) ? 1 : 0),
      0,
    );
    return {
    id: typeof post?.id === "string" && post.id.trim() ? post.id : createDemoId(),
    title: typeof post?.title === "string" ? post.title : "",
    body: typeof post?.body === "string" ? post.body : "",
    nickname: (() => {
      const next = typeof post?.nickname === "string" && post.nickname.trim() ? post.nickname.trim() : "Pete";
      return next === "StuyKid" ? "Pete" : next;
    })(),
    avatarUrl: typeof post?.avatarUrl === "string" ? post.avatarUrl : "",
    isOwner: typeof post?.isOwner === "boolean" ? post.isOwner : true,
    reactionEmojis: selected,
    reactionBaseCounts: baseCounts,
    tags: Array.isArray(post?.tags) ? post.tags.filter((tag) => typeof tag === "string") : [],
    hearts: typeof post?.hearts === "number" && post.hearts > totalHearts ? post.hearts : totalHearts,
    reactedByViewer: Boolean(post?.reactedByViewer),
    comments: Array.isArray(post?.comments)
      ? post.comments
          .filter((comment) => comment && typeof comment.body === "string")
          .map((comment) => ({
            authorName: typeof comment.authorName === "string" && comment.authorName.trim() ? comment.authorName : "You",
            authorId: typeof comment.authorId === "string" && comment.authorId.trim() ? comment.authorId : undefined,
            body: comment.body,
            createdAt: typeof comment.createdAt === "string" ? comment.createdAt : new Date().toISOString(),
          }))
      : [],
    imageUrl: typeof post?.imageUrl === "string" ? post.imageUrl : "",
    createdAt: typeof post?.createdAt === "string" ? post.createdAt : new Date().toISOString(),
  };
  });
}

function getDisplayReactionCounts(post) {
  const selected = Array.isArray(post?.reactionEmojis) ? post.reactionEmojis : [];
  const base = post?.reactionBaseCounts && typeof post.reactionBaseCounts === "object" ? post.reactionBaseCounts : {};
  return Object.fromEntries(
    DEMO_EMOJI_OPTIONS.map((emoji) => [emoji, Number(base[emoji] ?? 0) + (selected.includes(emoji) ? 1 : 0)]),
  );
}

function getVisibleEmojiOrder(post, counts) {
  const selected = Array.isArray(post?.reactionEmojis) ? post.reactionEmojis : [];
  const inSelectedOrder = selected.filter((emoji, index) => selected.indexOf(emoji) === index && Number(counts[emoji] ?? 0) > 0);
  const others = DEMO_EMOJI_OPTIONS.filter((emoji) => !inSelectedOrder.includes(emoji) && Number(counts[emoji] ?? 0) > 0);
  return [...inSelectedOrder, ...others];
}

function demoStats(posts) {
  return {
    memoires: posts.length,
    comments: posts.reduce((total, post) => total + post.comments.length, 0),
    hearts: posts.reduce((total, post) => total + post.hearts, 0),
  };
}

function renderDemoFeed() {
  const container = document.getElementById("demo-feed");
  if (!container) return;

  const demoProfile = loadDemoProfile();
  const posts = loadDemoPosts();
  const demoLoadMoreShell = document.getElementById("demo-load-more-shell");
  const demoLoadMoreButton = document.getElementById("demo-load-more");
  const demoWindowTag = document.getElementById("demo-history-window-tag");
  const routeParam = document.body.dataset.routeParam || "";
  const bodyRoute = document.body.dataset.route;
  const entries = posts.map((post, idx) => ({ post, idx }));
  const visibleEntries =
    bodyRoute === "demo_post"
      ? entries.filter((entry) => entry.post.id === routeParam)
      : entries.slice(0, Math.max(10, demoVisibleCount));
  if (demoEditIndex !== null) {
    container.innerHTML = "";
    return;
  }

  if (demoLoadMoreButton instanceof HTMLButtonElement) {
    demoLoadMoreButton.dataset.demoVisible = String(Math.max(10, demoVisibleCount));
  }
  if (demoWindowTag instanceof HTMLElement) {
    demoWindowTag.textContent = historyWindowText(Math.min(Math.max(10, demoVisibleCount), posts.length), posts.length);
  }
  if (demoLoadMoreShell instanceof HTMLElement) {
    const hasMore = bodyRoute !== "demo_post" && posts.length > Math.max(10, demoVisibleCount);
    demoLoadMoreShell.classList.toggle("hidden-field", !hasMore);
  }

  container.innerHTML = visibleEntries
    .map(({ post, idx: postIndex }) => {
      const tags = Array.isArray(post.tags) ? post.tags : [];
      const counts = getDisplayReactionCounts(post);
      const selectedEmojis = getVisibleEmojiOrder(post, counts);
      return `
        <article class="card stack demo-card space-y-4 rounded-3xl border border-rose-200/15 bg-gradient-to-br from-rose-950/60 via-[#210912] to-[#12050c] p-4 shadow-[0_24px_65px_rgba(0,0,0,0.45)]">
          <header class="card-header demo-card-header flex flex-wrap items-start justify-between gap-3">
            <div class="demo-card-author-block space-y-1">
              <div class="demo-author flex items-center gap-2">
                ${
                  post.avatarUrl
                    ? `<img class="demo-author-avatar h-10 w-10 rounded-full object-cover" src="${escapeHtml(post.avatarUrl)}" alt="${escapeHtml(post.nickname)} avatar" />`
                    : `<span class="demo-author-avatar demo-author-fallback inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-bold uppercase tracking-wider">${escapeHtml((post.nickname || "S").slice(0, 2).toUpperCase())}</span>`
                }
                <div class="author text-sm font-semibold text-rose-50">${escapeHtml(post.nickname)}${post.isOwner ? " (You)" : ""}</div>
              </div>
              <div class="memoire-timestamp text-xs text-slate-400">${escapeHtml(formatDemoDateTime(post.createdAt))}</div>
            </div>
            <div class="memoire-header-actions flex flex-wrap items-center gap-2">
              <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/demo/view/${encodeURIComponent(post.id)}">Open</a>
              <div class="demo-card-menu-wrap">
                <button class="menu-toggle-button inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-sm text-slate-100" type="button" data-demo-actions-open="${postIndex}" aria-label="Open memoire menu">☰</button>
                <div class="demo-card-menu mt-2 grid gap-2 rounded-xl border border-white/15 bg-black/70 p-2 ${openDemoActionsIndex === postIndex ? "is-open" : ""}">
                  <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/demo/${encodeURIComponent(post.id)}/edit">Edit</a>
                  <a class="button button-ghost inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-300/45 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20" href="/demo/${encodeURIComponent(post.id)}/delete">Delete</a>
                </div>
              </div>
            </div>
          </header>
          <div class="eyebrow demo-memoire-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Demo Mode</div>
          ${
            post.title
              ? `<h3 class="memoire-title text-lg font-bold text-white"><a class="memoire-title-link text-white hover:text-rose-100" href="/demo/view/${encodeURIComponent(post.id)}">${escapeHtml(post.title)}</a></h3>`
              : ""
          }
          ${post.imageUrl ? `<img class="memory-image max-h-[32rem] w-full rounded-2xl border border-white/10 object-contain" src="${escapeHtml(post.imageUrl)}" alt="Demo memoire attachment" />` : ""}
          <p>${escapeHtml(post.body).replaceAll("\n", "<br />")}</p>
          ${tags.length ? `<div class="demo-tag-row flex flex-wrap gap-2">${tags.map((tag) => `<span class="demo-tag inline-flex rounded-full border border-amber-200/30 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-amber-100">${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
          <div class="toolbar flex flex-wrap items-center gap-2">
            <div class="emoji-row flex flex-wrap items-center gap-2">
              ${
                openDemoEmojiIndex === postIndex
                  ? `
                      ${DEMO_EMOJI_OPTIONS.map((emoji) => `
                        <button class="emoji-button ${post.reactionEmojis?.includes(emoji) ? "is-active" : ""}" type="button" data-demo-emoji="${postIndex}" data-demo-emoji-value="${emoji}" aria-label="React ${emoji}">
                          <span>${emoji}</span>
                          <span class="emoji-count text-xs font-semibold text-slate-200">${Number(counts[emoji] ?? 0)}</span>
                        </button>
                      `).join("")}
                      <button class="emoji-button emoji-picker-toggle is-active" type="button" data-demo-emoji-open="${postIndex}" aria-label="Close emoji picker">
                        <span>➕</span>
                      </button>
                    `
                  : `
                      ${
                        selectedEmojis.length
                          ? selectedEmojis
                              .map(
                                (emoji) => `
                                  <span class="emoji-pill inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2 py-1 text-sm">
                                    <span>${emoji}</span>
                                    <span class="emoji-count text-xs font-semibold text-slate-200">${Number(counts[emoji] ?? 0)}</span>
                                  </span>
                                `,
                              )
                              .join("")
                          : ""
                      }
                      <button class="emoji-button emoji-picker-toggle ${selectedEmojis.length ? "is-active" : ""}" type="button" data-demo-emoji-open="${postIndex}" aria-label="Open emoji picker">
                        <span>➕</span>
                      </button>
                    `
              }
            </div>
          </div>
          <section class="comments comments-subpanel stack space-y-3 rounded-2xl border border-white/10 bg-black/20 p-3">
            <div class="comments-header flex items-center justify-between gap-2">
              <h3>Comments</h3>
              <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10 ${openDemoCommentIndex === postIndex ? "hidden-field" : ""}" type="button" data-demo-comment-open="${postIndex}">Add</button>
            </div>
            ${
              post.comments.length === 0
                ? ``
                : post.comments
                    .map(
                      (comment) => `
                        <div class="comment comment-card rounded-xl border border-white/10 bg-white/5 p-3">
                          <div class="comment-head mb-1 flex flex-wrap items-center justify-between gap-2">
                            <strong class="comment-author text-sm font-semibold text-rose-100">${escapeHtml(
                              comment.authorId === "__demo_viewer__" || comment.authorName === "You"
                                ? `${demoProfile.nickname} (You)`
                                : comment.authorName,
                            )}</strong>
                            <span class="memoire-timestamp text-xs text-slate-400">${escapeHtml(formatDemoDateTime(comment.createdAt))}</span>
                          </div>
                          <p class="comment-body text-sm text-slate-100">${escapeHtml(comment.body)}</p>
                        </div>
                      `,
                    )
                    .join("")
            }
            <form class="stack space-y-4 demo-comment-form ${openDemoCommentIndex === postIndex ? "" : "hidden-field"}" data-demo-comment-form="${postIndex}">
              <textarea name="body" rows="2" maxlength="500" required placeholder="Add a comment"></textarea>
              <div class="comment-form-actions flex flex-wrap items-center gap-2">
                <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" type="submit">Comment</button>
                <button class="button button-quiet button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10" type="button" data-demo-comment-cancel="${postIndex}">Cancel</button>
              </div>
            </form>
          </section>
        </article>
      `;
    })
    .join("");

  const demoActionButtons = container.querySelectorAll("[data-demo-actions-open]");
  for (const button of demoActionButtons) {
    if (!(button instanceof HTMLElement)) {
      continue;
    }
    const toggleMenu = (event) => {
      event.preventDefault();
      event.stopPropagation();
      const rawIndex = button.getAttribute("data-demo-actions-open");
      if (rawIndex === null) {
        return;
      }
      const nextIndex = Number(rawIndex);
      openDemoActionsIndex = openDemoActionsIndex === nextIndex ? null : nextIndex;
      renderDemoFeed();
    };
    button.addEventListener("click", toggleMenu);
    button.addEventListener(
      "touchstart",
      (event) => {
        toggleMenu(event);
      },
      { passive: false },
    );
  }
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setText(id, text) {
  const element = document.getElementById(id);
  if (element instanceof HTMLElement) {
    element.textContent = text;
  }
}

function delay(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function eventTargetElement(event) {
  const raw = event?.target;
  if (raw instanceof HTMLElement) {
    return raw;
  }
  if (raw instanceof SVGElement) {
    return raw;
  }
  if (raw instanceof Node) {
    return raw.parentElement;
  }
  return null;
}

function escapeSelectorValue(value) {
  const raw = String(value ?? "");
  if (typeof CSS !== "undefined" && typeof CSS.escape === "function") {
    return CSS.escape(raw);
  }
  return raw.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function historyWindowText(visible, total) {
  const safeVisible = Math.max(0, Number(visible) || 0);
  const safeTotal = Math.max(0, Number(total) || 0);
  if (safeTotal === 0) {
    return "Showing 0";
  }
  if (safeVisible >= safeTotal) {
    return `Showing all ${safeTotal}`;
  }
  return `Showing ${safeVisible}`;
}

function formatDemoDateTime(value) {
  const date = new Date(value);
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${weekdays[date.getDay()]} ${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

function lockForm(form, submitText) {
  if (!(form instanceof HTMLFormElement)) {
    return false;
  }
  if (form.dataset.submitting === "true") {
    return false;
  }

  const controls = form.querySelectorAll("button, input, textarea, select");
  const submitButton = form.querySelector('button[type="submit"]');
  const originalSubmitText = submitButton instanceof HTMLButtonElement ? submitButton.textContent || "" : "";

  form.dataset.submitting = "true";
  for (const control of controls) {
    if (control instanceof HTMLButtonElement || control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement) {
      control.disabled = true;
    }
  }
  if (submitButton instanceof HTMLButtonElement) {
    submitButton.classList.add("is-submitting");
    submitButton.textContent = submitText || submitButton.dataset.submittingText || "Saving...";
  }

  form.dataset.originalSubmitText = originalSubmitText;
  return true;
}

function unlockForm(form) {
  if (!(form instanceof HTMLFormElement) || form.dataset.submitting !== "true") {
    return;
  }
  const controls = form.querySelectorAll("button, input, textarea, select");
  const submitButton = form.querySelector('button[type="submit"]');

  for (const control of controls) {
    if (control instanceof HTMLButtonElement || control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement || control instanceof HTMLSelectElement) {
      control.disabled = false;
    }
  }
  if (submitButton instanceof HTMLButtonElement) {
    submitButton.classList.remove("is-submitting");
    submitButton.textContent = form.dataset.originalSubmitText || submitButton.textContent;
  }

  form.dataset.submitting = "false";
}

function lockClassicFormSubmit(form, submitText) {
  if (!(form instanceof HTMLFormElement)) {
    return;
  }
  const submitButton = form.querySelector('button[type="submit"]');
  if (!(submitButton instanceof HTMLButtonElement)) {
    return;
  }
  if (submitButton.dataset.submitting === "true") {
    return;
  }
  submitButton.dataset.submitting = "true";
  submitButton.dataset.originalText = submitButton.textContent || "";
  submitButton.classList.add("is-submitting");
  submitButton.textContent = submitText || submitButton.dataset.submittingText || "Saving...";
  submitButton.disabled = true;
}

document.addEventListener("DOMContentLoaded", () => {
  renderDemoFeed();

  const bodyRoute = document.body.dataset.route;

  const signInOpenButton = document.getElementById("signin-open");
  const demoModeOpenButton = document.getElementById("demo-mode-open");
  const signInCloseButton = document.getElementById("signin-close");
  const authPanel = document.getElementById("auth-panel");
  const demoPanel = document.getElementById("demo-panel");
  const feedSection = document.getElementById("feed-section");
  const demoFeedSection = document.getElementById("demo-feed-section");
  const moodStrip = document.querySelector(".mood-strip");
  const heroPanel = document.getElementById("hero-panel");
  const postDetailSection = document.getElementById("post-detail-section");
  const demoPostSection = document.getElementById("demo-post-section");
  const homeAccessPanel = document.getElementById("home-access-panel");
  const memberShell = document.getElementById("member-shell");
  const heroMemoiresCount = document.getElementById("hero-memoires-count");
  const heroCommentsCount = document.getElementById("hero-comments-count");
  const heroHeartsCount = document.getElementById("hero-hearts-count");
  const heroDemoEyebrow = document.getElementById("hero-demo-eyebrow");

  function syncHeroStats(mode) {
    if (!(heroMemoiresCount instanceof HTMLElement) || !(heroCommentsCount instanceof HTMLElement) || !(heroHeartsCount instanceof HTMLElement)) {
      return;
    }

    if (mode === "demo") {
      const stats = demoStats(loadDemoPosts());
      heroMemoiresCount.textContent = String(stats.memoires);
      heroCommentsCount.textContent = String(stats.comments);
      heroHeartsCount.textContent = String(stats.hearts);
      if (bodyRoute === "demo" || bodyRoute === "demo_add") {
        heroDemoEyebrow?.classList.remove("hidden-field");
      }
      return;
    }

    heroMemoiresCount.textContent = heroMemoiresCount.dataset.defaultCount ?? heroMemoiresCount.textContent ?? "0";
    heroCommentsCount.textContent = heroCommentsCount.dataset.defaultCount ?? heroCommentsCount.textContent ?? "0";
    heroHeartsCount.textContent = heroHeartsCount.dataset.defaultCount ?? heroHeartsCount.textContent ?? "0";
    if (bodyRoute === "demo" || bodyRoute === "demo_add") {
      heroDemoEyebrow?.classList.remove("hidden-field");
    } else {
      heroDemoEyebrow?.classList.add("hidden-field");
    }
  }

  function setGuestView(mode) {
    const showAuth = mode === "auth";
    const showDemo = mode === "demo";
    const showFeed = mode === "feed";

    authPanel?.classList.toggle("hidden-guest-panel", !showAuth);
    demoPanel?.classList.toggle("hidden-guest-panel", !showDemo);
    feedSection?.classList.toggle("hidden-guest-panel", !showFeed);
    demoFeedSection?.classList.toggle("hidden-guest-panel", !showDemo);
    postDetailSection?.classList.toggle("hidden-guest-panel", showAuth);
    demoPostSection?.classList.toggle("hidden-guest-panel", showAuth);
    moodStrip?.classList.toggle("hidden-guest-panel", !(showFeed || showDemo));
    heroPanel?.classList.toggle("hidden-field", showAuth);
    signInOpenButton?.classList.toggle("is-active", showAuth);
    demoModeOpenButton?.classList.toggle("is-active", showDemo);
    syncHeroStats(mode);
  }

  function scrollPanelIntoView(panel) {
    if (!(panel instanceof HTMLElement)) {
      return;
    }
    const topbar = document.querySelector(".topbar");
    const topbarHeight = topbar instanceof HTMLElement ? topbar.getBoundingClientRect().height : 0;
    const offset = Math.ceil(topbarHeight + 18);
    const y = window.scrollY + panel.getBoundingClientRect().top - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  function openAuthPanel() {
    setGuestView("auth");
    if (authPanel instanceof HTMLElement) {
      authPanel.classList.remove("hidden-guest-panel");
      scrollPanelIntoView(authPanel);
    }
  }

  if (document.body.dataset.authMode === "guest") {
    const isDemoRoute =
      bodyRoute === "demo" || bodyRoute === "demo_add" || bodyRoute === "demo_edit" || bodyRoute === "demo_delete" || bodyRoute === "demo_post";
    setGuestView(isDemoRoute ? "demo" : "feed");
    signInOpenButton?.addEventListener("click", () => openAuthPanel());
    signInCloseButton?.addEventListener("click", () => setGuestView(isDemoRoute ? "demo" : "feed"));
    demoModeOpenButton?.addEventListener("click", () => {
      window.location.href = isDemoRoute ? "/" : "/demo";
    });
    document.addEventListener("click", (event) => {
      const target = eventTargetElement(event);
      if (!(target instanceof Element)) {
        return;
      }
      const guestAuthOpen = target.closest("[data-guest-auth-open]");
      if (!(guestAuthOpen instanceof HTMLElement)) {
        return;
      }
      event.preventDefault();
      openAuthPanel();
    });
  } else {
    heroDemoEyebrow?.classList.add("hidden-field");
  }

  document.addEventListener("click", (event) => {
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }
    const signInTrigger = target.closest("#signin-open");
    if (!(signInTrigger instanceof HTMLElement)) {
      return;
    }
    if (document.body.dataset.authMode !== "guest") {
      return;
    }
    event.preventDefault();
    setGuestView("auth");
    const auth = document.getElementById("auth-panel");
    if (auth instanceof HTMLElement) {
      auth.classList.remove("hidden-guest-panel");
      scrollPanelIntoView(auth);
    }
  });

  const authForm = document.getElementById("auth-form");
  const signInButton = document.getElementById("auth-mode-signin");
  const signUpButton = document.getElementById("auth-mode-signup");
  const authModeInput = document.getElementById("auth-mode-input");
  const authNameWrapper = document.getElementById("auth-signup-name");
  const authNameInput = document.getElementById("auth-name-input");
  const authInviteWrapper = document.getElementById("auth-signup-invite");
  const authInviteInput = document.getElementById("auth-invite-input");
  const authSubmitButton = document.getElementById("auth-submit-button");
  const authHeading = document.querySelector("#auth-panel h2");

  function setAuthMode(mode) {
    if (!authForm || !signInButton || !signUpButton || !authModeInput || !authNameWrapper || !authSubmitButton || !authHeading) {
      return;
    }

    const isSignup = mode === "signup";
    authModeInput.value = mode;
    authForm.action = isSignup ? "/auth/sign-up" : "/auth/sign-in";
    signInButton.classList.toggle("is-active", !isSignup);
    signUpButton.classList.toggle("is-active", isSignup);
    authNameWrapper.classList.toggle("hidden-field", !isSignup);
    authInviteWrapper?.classList.toggle("hidden-field", !isSignup);
    authSubmitButton.textContent = isSignup ? "Create account" : "Sign in";
    authHeading.textContent = isSignup ? "Create your account" : "Sign in";
    if (authNameInput) {
      authNameInput.required = isSignup;
    }
    if (authInviteInput) {
      authInviteInput.required = isSignup;
    }
  }

  signInButton?.addEventListener("click", () => setAuthMode("signin"));
  signUpButton?.addEventListener("click", () => setAuthMode("signup"));
  setAuthMode("signin");

  const demoForm = document.getElementById("demo-form");
  const demoLauncher = document.getElementById("demo-launcher");
  const demoOpenButton = document.getElementById("demo-open-button");
  const demoSubmitButton = document.getElementById("demo-submit-button");
  const demoCancelButton = document.getElementById("demo-cancel-button");
  const demoPreviewImage = document.getElementById("demo-preview-image");
  const demoPreviewEmpty = document.getElementById("demo-preview-empty");
  const composerForm = document.getElementById("composer-form");
  const composerOpenButton = document.getElementById("composer-open-button");
  const composerCancelButton = document.getElementById("composer-cancel-button");
  const composerPreviewImage = document.getElementById("composer-preview-image");
  const composerPreviewEmpty = document.getElementById("composer-preview-empty");
  let profileImageInput = document.getElementById("profile-image-url");
  let profileAvatarImage = document.getElementById("profile-avatar-image");
  let profileAvatarFallback = document.getElementById("profile-avatar-fallback");
  let profileDisplayName = document.getElementById("profile-display-name");

  function initialsFromName(name, fallback = "S6") {
    const trimmed = String(name || "").trim();
    if (!trimmed) {
      return fallback;
    }
    const parts = trimmed.split(/\s+/).filter(Boolean);
    const value = parts.length >= 2 ? `${parts[0][0] ?? ""}${parts[1][0] ?? ""}` : trimmed.slice(0, 2);
    return value.toUpperCase();
  }

  function syncImagePreview(input, image, empty, classes = []) {
    if (!(input instanceof HTMLInputElement) || !(image instanceof HTMLImageElement) || !(empty instanceof HTMLElement)) {
      return;
    }

    const url = input.value.trim();
    image.classList.remove(...classes);
    if (!url) {
      image.classList.add("hidden-field");
      image.removeAttribute("src");
      empty.classList.remove("hidden-field");
      return;
    }

    image.src = url;
    image.classList.remove("hidden-field");
    empty.classList.add("hidden-field");
  }

  function bindAspectClass(image) {
    image?.addEventListener("load", () => {
      if (!(image instanceof HTMLImageElement)) {
        return;
      }

      const ratio = image.naturalWidth / Math.max(image.naturalHeight, 1);
      image.classList.remove("is-landscape", "is-portrait", "is-square");
      if (ratio > 1.15) {
        image.classList.add("is-landscape");
      } else if (ratio < 0.85) {
        image.classList.add("is-portrait");
      } else {
        image.classList.add("is-square");
      }
    });
  }

  function bindPreviewFallback(image, empty) {
    image?.addEventListener("error", () => {
      if (!(image instanceof HTMLImageElement) || !(empty instanceof HTMLElement)) {
        return;
      }
      image.classList.add("hidden-field");
      image.removeAttribute("src");
      image.classList.remove("is-landscape", "is-portrait", "is-square");
      empty.classList.remove("hidden-field");
    });
  }

  function syncProfileAvatar() {
    if (!(profileAvatarImage instanceof HTMLImageElement) || !(profileAvatarFallback instanceof HTMLElement)) {
      return;
    }

    profileAvatarFallback.textContent = initialsFromName(profileDisplayName instanceof HTMLInputElement ? profileDisplayName.value : "", "P");
    const url = profileImageInput instanceof HTMLInputElement ? profileImageInput.value.trim() : "";
    if (!url) {
      profileAvatarImage.classList.add("hidden-field");
      profileAvatarImage.removeAttribute("src");
      profileAvatarFallback.classList.remove("hidden-field");
      return;
    }

    profileAvatarImage.src = url;
    profileAvatarImage.classList.remove("hidden-field");
    profileAvatarFallback.classList.add("hidden-field");
  }

  function initProfilePreviewBindings() {
    profileImageInput = document.getElementById("profile-image-url");
    profileAvatarImage = document.getElementById("profile-avatar-image");
    profileAvatarFallback = document.getElementById("profile-avatar-fallback");
    profileDisplayName = document.getElementById("profile-display-name");

    if (bodyRoute !== "profile") {
      return;
    }

    profileImageInput?.addEventListener?.("input", syncProfileAvatar);
    profileDisplayName?.addEventListener?.("input", syncProfileAvatar);
    profileAvatarImage?.addEventListener?.("error", () => {
      if (!(profileAvatarImage instanceof HTMLImageElement) || !(profileAvatarFallback instanceof HTMLElement)) {
        return;
      }
      profileAvatarImage.classList.add("hidden-field");
      profileAvatarFallback.classList.remove("hidden-field");
    });
    syncProfileAvatar();
  }

  function showTransientStatus(message) {
    const layout = document.querySelector(".layout");
    if (!(layout instanceof HTMLElement)) {
      return;
    }

    const existing = document.getElementById("transient-status");
    existing?.remove();
    const panel = document.createElement("section");
    panel.id = "transient-status";
    panel.className = "flash flash-transient";
    panel.textContent = message;
    layout.prepend(panel);
  }

  bindAspectClass(demoPreviewImage);
  bindAspectClass(composerPreviewImage);
  bindPreviewFallback(demoPreviewImage, demoPreviewEmpty);
  bindPreviewFallback(composerPreviewImage, composerPreviewEmpty);
  if (demoForm) {
    const isDemoAddRoute = bodyRoute === "demo_add";
    const isDemoEditRoute = bodyRoute === "demo_edit";
    const defaultDemoComposerOpen = isDemoAddRoute || isDemoEditRoute;
    demoComposerOpen = defaultDemoComposerOpen;
    const demoImageField = demoForm.elements.namedItem("imageUrl");

    function syncDemoComposer() {
      demoForm.classList.toggle("hidden-field", !demoComposerOpen);
      demoForm.toggleAttribute("hidden", !demoComposerOpen);
      demoOpenButton?.classList.toggle("hidden-field", demoComposerOpen);
      demoLauncher?.classList.toggle("hidden-field", demoComposerOpen);
      if (demoFeedSection) {
        const hideWhileComposing = bodyRoute === "demo" ? demoEditIndex !== null : demoComposerOpen || demoEditIndex !== null;
        demoFeedSection.classList.toggle(
          "hidden-guest-panel",
          !demoModeOpenButton?.classList.contains("is-active") || hideWhileComposing,
        );
      }
    }

    function syncDemoPreview() {
      if (!(demoPreviewImage instanceof HTMLImageElement) || !(demoPreviewEmpty instanceof HTMLElement) || !(demoImageField instanceof HTMLInputElement)) {
        return;
      }

      const url = demoImageField.value.trim();
      demoPreviewImage.classList.remove("is-landscape", "is-portrait", "is-square");
      if (!url) {
        demoPreviewImage.classList.add("hidden-field");
        demoPreviewImage.removeAttribute("src");
        demoPreviewEmpty.classList.remove("hidden-field");
        return;
      }

      demoPreviewImage.src = url;
      demoPreviewImage.classList.remove("hidden-field");
      demoPreviewEmpty.classList.add("hidden-field");
    }

    demoImageField?.addEventListener?.("input", syncDemoPreview);
    syncDemoPreview();

    function resetDemoEditor() {
      if (isDemoAddRoute || isDemoEditRoute) {
        window.location.assign("/demo");
        return;
      }
      demoEditIndex = null;
      openDemoEmojiIndex = null;
      openDemoCommentIndex = null;
      openDemoActionsIndex = null;
      demoComposerOpen = defaultDemoComposerOpen;
      demoForm.reset();
      if (demoSubmitButton) {
        demoSubmitButton.textContent = "Add";
        demoSubmitButton.dataset.submittingText = "Adding...";
      }
      setText("demo-form-status", "");
      if (!defaultDemoComposerOpen) {
        demoCancelButton?.classList.add("hidden-field");
      }
      syncDemoPreview();
      syncDemoComposer();
      renderDemoFeed();
    }

    demoOpenButton?.addEventListener("click", () => {
      demoComposerOpen = true;
      demoCancelButton?.classList.remove("hidden-field");
      setText("demo-form-status", "");
      syncDemoComposer();
    });

    demoForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(demoForm);
      if (!lockForm(demoForm)) {
        return;
      }

      try {
        const demoProfile = loadDemoProfile();
        const title = String(formData.get("title") || "").trim();
        const body = String(formData.get("body") || "").trim();
        const tags = String(formData.get("tags") || "")
          .split(/\s+/)
          .map((tag) => tag.trim())
          .filter(Boolean)
          .map((tag) => (tag.startsWith("#") ? tag : `#${tag}`));
        const imageUrl = String(formData.get("imageUrl") || "").trim();
        if (!body) {
          setText("demo-form-status", "Memoire is required.");
          return;
        }

        const posts = loadDemoPosts();
        const isEditing = demoEditIndex !== null;
        const nextPost = {
          id: createDemoId(),
          title,
          body,
          nickname: demoProfile.nickname,
          avatarUrl: demoProfile.avatarUrl,
          isOwner: true,
          reactionEmojis: [],
          reactionBaseCounts: Object.fromEntries(DEMO_EMOJI_OPTIONS.map((emoji) => [emoji, 0])),
          tags,
          hearts: 0,
          reactedByViewer: false,
          comments: [],
          imageUrl,
          createdAt: new Date().toISOString(),
        };
        if (isEditing) {
          posts[demoEditIndex] = {
            ...posts[demoEditIndex],
            title,
            body,
            tags,
            imageUrl,
          };
        } else {
          posts.unshift(nextPost);
        }
        saveDemoPosts(posts);
        setText("demo-form-status", isEditing ? "Memoire saved." : "Memoire added.");
        await delay(420);
        resetDemoEditor();
        syncHeroStats("demo");
      } finally {
        unlockForm(demoForm);
      }
    });

    demoCancelButton?.addEventListener("click", () => {
      setText("demo-form-status", "");
      resetDemoEditor();
    });

    if (isDemoEditRoute) {
      const raw = document.body.dataset.routeParam || "";
      const posts = loadDemoPosts();
      const index = posts.findIndex((x) => x.id === raw);
      const post = index >= 0 ? posts[index] : null;
      if (!post) {
        window.location.assign("/demo");
      } else {
        demoEditIndex = index;
        const bodyField = demoForm.elements.namedItem("body");
        const titleField = demoForm.elements.namedItem("title");
        const tagsField = demoForm.elements.namedItem("tags");
        const imageField = demoForm.elements.namedItem("imageUrl");
        if (titleField instanceof HTMLInputElement) {
          titleField.value = post.title ?? "";
        }
        if (bodyField instanceof HTMLTextAreaElement) {
          bodyField.value = post.body ?? "";
        }
        if (tagsField instanceof HTMLInputElement) {
          tagsField.value = Array.isArray(post.tags) ? post.tags.join(" ") : "";
        }
        if (imageField instanceof HTMLInputElement) {
          imageField.value = post.imageUrl ?? "";
        }
        if (demoSubmitButton) {
          demoSubmitButton.textContent = "Save";
          demoSubmitButton.dataset.submittingText = "Saving...";
        }
        demoCancelButton?.classList.remove("hidden-field");
        demoComposerOpen = true;
        openDemoEmojiIndex = null;
        openDemoCommentIndex = null;
        openDemoActionsIndex = null;
        syncDemoPreview();
        syncDemoComposer();
      }
    }

  const demoActionSelector =
    "[data-demo-emoji-open], [data-demo-emoji], [data-demo-comment-open], [data-demo-comment-cancel], [data-demo-actions-open]";

  function handleDemoInteraction(target) {
    const demoLoadMore = target.closest("#demo-load-more");
    if (demoLoadMore instanceof HTMLButtonElement) {
      const step = Number(demoLoadMore.dataset.demoStep || "10");
      demoVisibleCount = Math.max(10, demoVisibleCount) + step;
      renderDemoFeed();
      return true;
    }

    const actionEl = target.closest(demoActionSelector);
    if (!(actionEl instanceof HTMLElement)) {
      return false;
    }

    const emojiOpenIndex = actionEl.getAttribute("data-demo-emoji-open");
    if (emojiOpenIndex !== null) {
      const nextIndex = Number(emojiOpenIndex);
      openDemoEmojiIndex = openDemoEmojiIndex === nextIndex ? null : nextIndex;
      renderDemoFeed();
      return true;
    }

    const actionsOpenIndex = actionEl.getAttribute("data-demo-actions-open");
    if (actionsOpenIndex !== null) {
      const nextIndex = Number(actionsOpenIndex);
      openDemoActionsIndex = openDemoActionsIndex === nextIndex ? null : nextIndex;
      renderDemoFeed();
      return true;
    }

    const emojiIndex = actionEl.getAttribute("data-demo-emoji");
    const emojiValue = actionEl.getAttribute("data-demo-emoji-value");
    if (emojiIndex !== null && emojiValue) {
      const posts = loadDemoPosts();
      const nextIndex = Number(emojiIndex);
      const post = posts[nextIndex];
      if (!post) return true;
      const selected = Array.isArray(post.reactionEmojis) ? [...post.reactionEmojis] : [];
      const existingIdx = selected.indexOf(emojiValue);
      if (existingIdx >= 0) {
        selected.splice(existingIdx, 1);
      } else {
        selected.push(emojiValue);
      }
      post.reactionEmojis = selected;
      const nextCounts = getDisplayReactionCounts(post);
      post.hearts = DEMO_EMOJI_OPTIONS.reduce((sum, emoji) => sum + Number(nextCounts[emoji] ?? 0), 0);
      post.reactedByViewer = selected.length > 0;
      openDemoEmojiIndex = null;
      saveDemoPosts(posts);
      renderDemoFeed();
      syncHeroStats("demo");
      return true;
    }

    const commentOpenIndex = actionEl.getAttribute("data-demo-comment-open");
    if (commentOpenIndex !== null) {
      const nextIndex = Number(commentOpenIndex);
      openDemoCommentIndex = openDemoCommentIndex === nextIndex ? null : nextIndex;
      openDemoActionsIndex = null;
      renderDemoFeed();
      return true;
    }

    const commentCancelIndex = actionEl.getAttribute("data-demo-comment-cancel");
    if (commentCancelIndex !== null) {
      openDemoCommentIndex = null;
      renderDemoFeed();
      return true;
    }

    return false;
  }

  function menuForRealActionOpener(opener) {
    const wrap = opener.closest(".demo-card-menu-wrap");
    if (!(wrap instanceof HTMLElement)) {
      return null;
    }
    const menu = wrap.querySelector(".demo-card-menu");
    return menu instanceof HTMLElement ? menu : null;
  }

  function closeAllRealActionMenus(exceptMenu = null) {
    const menus = document.querySelectorAll("[data-real-actions-menu]");
    for (const menu of menus) {
      if (!(menu instanceof HTMLElement)) {
        continue;
      }
      menu.classList.toggle("is-open", menu === exceptMenu);
    }
  }

  function bindRealActionMenuButtons(scope = document) {
    const buttons = scope.querySelectorAll("[data-real-actions-open]");
    for (const button of buttons) {
      if (!(button instanceof HTMLElement) || button.dataset.realActionsBound === "true") {
        continue;
      }
      const toggleMenu = (event) => {
        event.preventDefault();
        event.stopPropagation();
        const menu = menuForRealActionOpener(button);
        const isOpen = menu instanceof HTMLElement ? menu.classList.contains("is-open") : false;
        closeAllRealActionMenus(isOpen ? null : menu);
      };
      button.addEventListener("click", toggleMenu);
      button.addEventListener(
        "touchstart",
        (event) => {
          toggleMenu(event);
          lastTouchHandledAt = Date.now();
        },
        { passive: false },
      );
      button.dataset.realActionsBound = "true";
    }
  }

  let lastTouchHandledAt = 0;
  bindRealActionMenuButtons();

  document.addEventListener("touchend", (event) => {
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }
    const handledDemo = handleDemoInteraction(target);
    if (handledDemo) {
      lastTouchHandledAt = Date.now();
      event.preventDefault();
    }
  }, { passive: false });

  document.addEventListener("click", (event) => {
    if (Date.now() - lastTouchHandledAt < 700) {
      return;
    }
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }
    handleDemoInteraction(target);
  });

    document.addEventListener("submit", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLFormElement)) {
        return;
      }

      const commentIndex = target.getAttribute("data-demo-comment-form");
      if (commentIndex === null) {
        return;
      }

      event.preventDefault();
      const bodyField = target.elements.namedItem("body");
      if (!(bodyField instanceof HTMLTextAreaElement)) {
        return;
      }

      const body = bodyField.value.trim();
      if (!body) {
        return;
      }

      const posts = loadDemoPosts();
      const post = posts[Number(commentIndex)];
      if (!post) {
        return;
      }
      const demoProfile = loadDemoProfile();

      post.comments.push({
        authorName: demoProfile.nickname,
        authorId: "__demo_viewer__",
        body,
        createdAt: new Date().toISOString(),
      });
      openDemoCommentIndex = null;
      openDemoActionsIndex = null;
      saveDemoPosts(posts);
      renderDemoFeed();
      syncHeroStats("demo");
    });

    syncDemoComposer();
    syncHeroStats(
      document.body.dataset.authMode === "guest" &&
        (bodyRoute === "demo" || bodyRoute === "demo_add" || bodyRoute === "demo_edit" || bodyRoute === "demo_delete")
        ? "demo"
        : "feed",
    );
  }

  function menuForRealActionOpenerGlobal(opener) {
    const wrap = opener.closest(".demo-card-menu-wrap");
    if (!(wrap instanceof HTMLElement)) {
      return null;
    }
    const menu = wrap.querySelector(".demo-card-menu");
    return menu instanceof HTMLElement ? menu : null;
  }

  function closeAllRealActionMenusGlobal(exceptMenu = null) {
    const menus = document.querySelectorAll("[data-real-actions-menu]");
    for (const menu of menus) {
      if (menu instanceof HTMLElement) {
        menu.classList.toggle("is-open", menu === exceptMenu);
      }
    }
  }

  let lastRealMenuTouchAt = 0;

  document.addEventListener(
    "touchend",
    (event) => {
      const target = eventTargetElement(event);
      if (!(target instanceof Element)) {
        return;
      }
      const opener = target.closest("[data-real-actions-open]");
      if (opener instanceof HTMLElement) {
        const menu = menuForRealActionOpenerGlobal(opener);
        const isOpen = menu instanceof HTMLElement ? menu.classList.contains("is-open") : false;
        closeAllRealActionMenusGlobal(isOpen ? null : menu);
        lastRealMenuTouchAt = Date.now();
        event.preventDefault();
        return;
      }
      if (!target.closest("[data-real-actions-menu]")) {
        closeAllRealActionMenusGlobal(null);
      }
    },
    { passive: false },
  );

  document.addEventListener("click", (event) => {
    if (Date.now() - lastRealMenuTouchAt < 700) {
      return;
    }
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }
    const opener = target.closest("[data-real-actions-open]");
    if (opener instanceof HTMLElement) {
      event.preventDefault();
      const menu = menuForRealActionOpenerGlobal(opener);
      const isOpen = menu instanceof HTMLElement ? menu.classList.contains("is-open") : false;
      closeAllRealActionMenusGlobal(isOpen ? null : menu);
      return;
    }
    if (!target.closest("[data-real-actions-menu]")) {
      closeAllRealActionMenusGlobal(null);
    }
  });

  if (composerForm instanceof HTMLFormElement) {
    const composerImageField = composerForm.elements.namedItem("imageUrl");
    const isMemoiresNewRoute = bodyRoute === "memoires_new";
    let composerOpen = isMemoiresNewRoute;

    function syncComposer() {
      composerForm.classList.toggle("hidden-field", !composerOpen);
      composerForm.toggleAttribute("hidden", !composerOpen);
      composerCancelButton?.classList.toggle("hidden-field", !composerOpen);
      composerOpenButton?.classList.toggle("hidden-field", composerOpen);
      if (document.body.dataset.authMode !== "guest") {
        document.body.classList.toggle("is-composing", composerOpen);
      }
    }

    function syncComposerPreview() {
      if (!(composerImageField instanceof HTMLInputElement)) {
        return;
      }
      syncImagePreview(composerImageField, composerPreviewImage, composerPreviewEmpty, ["is-landscape", "is-portrait", "is-square"]);
    }

    composerOpenButton?.addEventListener("click", () => {
      composerOpen = true;
      setText("composer-status", "");
      syncComposer();
    });

    composerCancelButton?.addEventListener("click", () => {
      if (isMemoiresNewRoute) {
        window.location.assign("/memoires");
        return;
      }
      composerOpen = false;
      composerForm.reset();
      setText("composer-status", "");
      syncComposerPreview();
      syncComposer();
    });

    composerImageField?.addEventListener?.("input", syncComposerPreview);
    syncComposerPreview();
    syncComposer();

    composerForm.addEventListener("htmx:afterRequest", (event) => {
      if (!event.detail?.successful) {
        setText("composer-status", "Could not publish memoire.");
        return;
      }
      if (isMemoiresNewRoute) {
        window.location.assign("/memoires");
        return;
      }
      setText("composer-status", "Memoire added.");
      composerOpen = false;
      composerForm.reset();
      syncComposerPreview();
      syncComposer();
    });
  }

  if (bodyRoute === "demo_delete") {
    const deleteButton = document.getElementById("demo-delete-confirm");
    deleteButton?.addEventListener("click", async () => {
      if (!(deleteButton instanceof HTMLButtonElement)) {
        return;
      }
      const confirmed = window.confirm("Delete this memoire from demo local storage?");
      if (!confirmed) {
        return;
      }
      if (deleteButton.dataset.submitting === "true") {
        return;
      }
      deleteButton.dataset.submitting = "true";
      const original = deleteButton.textContent || "Delete";
      deleteButton.disabled = true;
      deleteButton.classList.add("is-submitting");
      deleteButton.textContent = deleteButton.dataset.submittingText || "Deleting...";
      setText("demo-delete-status", "Deleting memoire...");
      const raw = document.body.dataset.routeParam || "";
      const posts = loadDemoPosts();
      const index = posts.findIndex((x) => x.id === raw);
      if (index < 0) {
        window.location.assign("/demo");
        return;
      }
      posts.splice(index, 1);
      saveDemoPosts(posts);
      await delay(180);
      deleteButton.classList.remove("is-submitting");
      deleteButton.textContent = original;
      window.location.assign("/demo");
    });
  }

  initProfilePreviewBindings();

  document.body.addEventListener("htmx:beforeRequest", (event) => {
    const target = event.detail?.elt;
    if (target instanceof HTMLFormElement) {
      lockForm(target);
    }
  });

  document.body.addEventListener("htmx:afterRequest", (event) => {
    const target = event.detail?.elt;
    if (!(target instanceof HTMLFormElement)) {
      return;
    }
    unlockForm(target);

    if (!event.detail?.successful) {
      if (target.id === "profile-route-form") {
        setText("profile-status", "Could not save profile.");
      }
      return;
    }

    if (target.id === "profile-route-form") {
      setText("profile-status", "Profile saved.");
      if (bodyRoute === "profile") {
        const referrer = document.referrer;
        const fallback = "/";
        const isSameOriginReferrer = referrer && referrer.startsWith(window.location.origin);
        window.setTimeout(() => {
          window.location.assign(isSameOriginReferrer ? referrer : fallback);
        }, 520);
      }
    }
  });

  document.body.addEventListener("htmx:afterSwap", () => {
    initProfilePreviewBindings();
    bindRealActionMenuButtons();
  });

  document.addEventListener("click", (event) => {
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }
    if (!target.closest("[data-real-actions-open]") && !target.closest("[data-real-actions-menu]")) {
      closeAllRealActionMenus(null);
    }
  });

  function closeAllRealEmojiPickers(exceptPostId = null) {
    const rows = document.querySelectorAll("[data-real-emoji-all]");
    for (const row of rows) {
      if (!(row instanceof HTMLElement)) {
        continue;
      }
      const postId = row.getAttribute("data-real-emoji-all");
      const compact = document.querySelector(`[data-real-emoji-compact="${escapeSelectorValue(postId || "")}"]`);
      const openButton = document.querySelector(`[data-real-emoji-open="${escapeSelectorValue(postId || "")}"]`);
      const shouldStayOpen = exceptPostId && postId === exceptPostId;
      row.classList.toggle("hidden-field", !shouldStayOpen);
      if (compact instanceof HTMLElement) {
        compact.classList.toggle("hidden-field", Boolean(shouldStayOpen));
      }
      if (openButton instanceof HTMLElement) {
        openButton.classList.toggle("hidden-field", Boolean(shouldStayOpen));
      }
    }
  }

  document.addEventListener("click", (event) => {
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }

    const open = target.closest("[data-real-emoji-open]");
    if (open instanceof HTMLElement) {
      const postId = open.getAttribute("data-real-emoji-open");
      if (!postId) {
        return;
      }
      closeAllRealEmojiPickers(postId);
      return;
    }

    const close = target.closest("[data-real-emoji-close]");
    if (close instanceof HTMLElement) {
      closeAllRealEmojiPickers(null);
      return;
    }

    if (!target.closest("[data-real-emoji-all]")) {
      closeAllRealEmojiPickers(null);
    }
  });

  document.addEventListener("click", (event) => {
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }

    const loadMoreButton = target.closest("#feed-load-more");
    if (loadMoreButton instanceof HTMLButtonElement) {
      const visible = Number(loadMoreButton.dataset.feedVisible || "10");
      const step = Number(loadMoreButton.dataset.feedStep || "10");
      const total = Number(loadMoreButton.dataset.feedTotal || "0");
      const nextVisible = visible + step;
      const items = Array.from(document.querySelectorAll("#feed .feed-item"));
      for (const item of items) {
        if (!(item instanceof HTMLElement)) {
          continue;
        }
        const index = Number(item.dataset.feedIndex || "-1");
        if (index >= 0 && index < nextVisible) {
          item.classList.remove("hidden-field");
        }
      }
      loadMoreButton.dataset.feedVisible = String(nextVisible);
      const windowTag = document.getElementById("feed-history-window-tag");
      if (windowTag instanceof HTMLElement) {
        windowTag.textContent = historyWindowText(Math.min(nextVisible, items.length), total || items.length);
      }
      if (nextVisible >= items.length) {
        const shell = document.getElementById("feed-load-more-shell");
        shell?.classList.add("hidden-field");
      }
      return;
    }

    const opener = target.closest("[data-real-comment-open]");
    if (!(opener instanceof HTMLElement)) {
      return;
    }

    const postId = opener.getAttribute("data-real-comment-open");
    if (!postId) {
      return;
    }

    const form = document.querySelector(`[data-real-comment-form="${escapeSelectorValue(postId)}"]`);
    if (!(form instanceof HTMLElement)) {
      return;
    }
    const actionButton = document.querySelector(`[data-real-comment-open="${escapeSelectorValue(postId)}"]`);

    const hidden = form.classList.contains("hidden-field");
    form.classList.toggle("hidden-field", !hidden);
    if (actionButton instanceof HTMLElement) {
      if (hidden) {
        actionButton.classList.add("hidden-field");
      } else {
        actionButton.classList.remove("hidden-field");
      }
    }
    if (hidden) {
      const textarea = form.querySelector("textarea");
      if (textarea instanceof HTMLTextAreaElement) {
        textarea.focus();
      }
    }
  });

  document.addEventListener("click", (event) => {
    const target = eventTargetElement(event);
    if (!(target instanceof Element)) {
      return;
    }

    const cancel = target.closest("[data-real-comment-cancel]");
    if (!(cancel instanceof HTMLElement)) {
      return;
    }

    const postId = cancel.getAttribute("data-real-comment-cancel");
    if (!postId) {
      return;
    }

    const form = document.querySelector(`[data-real-comment-form="${escapeSelectorValue(postId)}"]`);
    const actionButton = document.querySelector(`[data-real-comment-open="${escapeSelectorValue(postId)}"]`);
    if (form instanceof HTMLElement) {
      form.classList.add("hidden-field");
    }
    if (actionButton instanceof HTMLElement) {
      actionButton.classList.remove("hidden-field");
    }
  });

  document.addEventListener("submit", async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLFormElement)) {
      return;
    }

    const action = target.getAttribute("action") || "";
    if (!action.endsWith("/auth/sign-out")) {
      return;
    }

    event.preventDefault();
    try {
      await fetch("/auth/sign-out", {
        method: "POST",
        credentials: "include",
      });
      showTransientStatus("Signed out.");
      window.setTimeout(() => {
        window.location.assign("/");
      }, 650);
    } catch {
      target.submit();
    }
  });

  document.addEventListener("submit", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLFormElement)) {
      return;
    }

    if (target.id === "memoire-edit-form") {
      setText("memoire-edit-status", "Saving memoire...");
      lockClassicFormSubmit(target, "Saving...");
      return;
    }

    if (target.id === "memoire-delete-form") {
      const confirmed = window.confirm("Permanently delete this memoire?");
      if (!confirmed) {
        event.preventDefault();
        return;
      }
      setText("memoire-delete-status", "Deleting memoire...");
      lockClassicFormSubmit(target, "Deleting...");
    }
  });
});
