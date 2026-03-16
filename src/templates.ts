import type { Viewer, FeedPost } from "./lib/app.js";
import { escapeHtml, formatDate, formatDateTime } from "./lib/html.js";

const ASSET_VERSION = "20260316-tailwind-migration-035";
const REACTION_OPTIONS: Array<{ kind: keyof FeedPost["reactionCounts"]; emoji: string }> = [
  { kind: "heart", emoji: "❤️" },
  { kind: "laugh", emoji: "😂" },
  { kind: "fire", emoji: "🔥" },
  { kind: "clap", emoji: "👏" },
  { kind: "cry", emoji: "😭" },
  { kind: "cap", emoji: "🎓" },
];

type ReportItem = {
  id: string;
  targetType: "post" | "comment";
  targetId: string;
  reason: string;
  status: string;
  createdAt: Date;
};

function profileStateText(viewer: Viewer) {
  if (viewer.role === "guest") {
    return "Public archive with local-only demo mode";
  }
  if (viewer.role === "account_only") {
    return "Signed in, but posting stays locked until you redeem a class invite code";
  }
  if (viewer.profileRequired) {
    return "Member access unlocked. Finish your profile to publish memoires.";
  }
  if (viewer.role === "admin") {
    return "Admin mode active";
  }
  return "";
}

function avatarInitials(viewer: Viewer) {
  const label = viewer.profile?.displayName?.trim() || viewer.authUser?.name?.trim() || viewer.authUser?.email?.trim() || "Six Alpha";
  const parts = label.split(/\s+/).filter(Boolean);
  const letters =
    parts.length >= 2
      ? `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`
      : label.slice(0, 2);
  return escapeHtml(letters.toUpperCase() || "S6");
}

function extractHashtags(input: string) {
  const matches = input.match(/#[A-Za-z0-9_]+/g) ?? [];
  const deduped: string[] = [];
  for (const tag of matches) {
    const normalized = tag.toLowerCase();
    if (!deduped.includes(normalized)) {
      deduped.push(normalized);
    }
    if (deduped.length >= 8) {
      break;
    }
  }
  return deduped;
}

function splitTrailingTagLine(input: string) {
  const normalized = input.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");
  let end = lines.length - 1;
  while (end >= 0 && lines[end].trim() === "") {
    end -= 1;
  }
  if (end < 0) {
    return { body: "", trailingTags: [] as string[] };
  }
  const candidate = lines[end].trim();
  const isTagLine = /^(#[A-Za-z0-9_]+(?:\s+#[A-Za-z0-9_]+)*)$/.test(candidate);
  if (!isTagLine) {
    return { body: normalized.trim(), trailingTags: [] as string[] };
  }

  const trailingTags = candidate
    .split(/\s+/)
    .map((tag) => tag.toLowerCase())
    .filter((tag, idx, arr) => arr.indexOf(tag) === idx)
    .slice(0, 8);

  const kept = lines.slice(0, end);
  while (kept.length > 0 && kept[kept.length - 1].trim() === "") {
    kept.pop();
  }
  return {
    body: kept.join("\n"),
    trailingTags,
  };
}

function headerActions(viewer: Viewer) {
  if (viewer.role === "guest") {
    return `
      <div class="header-actions flex flex-wrap items-center gap-2">
        <button id="demo-mode-open" class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" type="button">Demo mode</button>
        <button id="signin-open" class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="button">Sign in</button>
      </div>
    `;
  }

  return `
    <a class="header-avatar-link inline-flex" href="/profile" aria-label="Open profile">
      <span class="header-avatar-frame relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-amber-200/30 bg-white/5 shadow-[0_0_24px_rgba(255,111,145,0.2)]">
        ${
          viewer.profile?.profileImageUrl
            ? `<img src="${escapeHtml(viewer.profile.profileImageUrl)}" alt="Profile avatar" class="header-avatar-image h-full w-full object-cover" />`
            : ""
        }
        <span class="header-avatar-fallback text-sm font-bold tracking-widest text-rose-100 ${viewer.profile?.profileImageUrl ? "hidden-field" : ""}">${avatarInitials(viewer)}</span>
      </span>
    </a>
  `;
}

function authPanel(
  viewer: Viewer,
  options?: {
    hidden?: boolean;
  },
) {
  const hiddenClass = options?.hidden ? " hidden-guest-panel" : "";
  if (viewer.role !== "guest") {
    const displayName = escapeHtml(viewer.profile?.displayName ?? viewer.authUser?.email ?? "Student");
    const stateText = profileStateText(viewer);
    return `
      <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 access-panel access-panel-signed-in stack${hiddenClass}" id="auth-panel">
        <div class="panel-heading flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Access panel</div>
            <h2>${displayName}</h2>
          </div>
          <div class="access-copy text-sm text-rose-100/80">
            ${stateText ? `<p>${escapeHtml(stateText)}</p>` : ""}
            <form method="post" action="/auth/sign-out">
              <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" type="submit" id="signout-button">Sign out</button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 access-panel stack${hiddenClass}" id="auth-panel">
      <div class="panel-heading flex flex-wrap items-start justify-between gap-3">
        <div>
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Access panel</div>
          <h2>Sign in</h2>
        </div>
        <div class="access-copy access-copy-actions flex items-center gap-2 text-sm text-rose-100/80">
          <button id="signin-close" class="button button-quiet inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10" type="button">Close</button>
        </div>
      </div>
      <div class="auth-toggle inline-flex rounded-xl border border-white/15 bg-black/20 p-1" role="tablist" aria-label="Authentication mode">
        <button id="auth-mode-signin" class="auth-toggle-button is-active rounded-lg bg-rose-400/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-rose-50" type="button">Sign in</button>
        <button id="auth-mode-signup" class="auth-toggle-button rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-rose-200/80 transition hover:bg-white/10" type="button">Create account</button>
      </div>
      <form id="auth-form" class="stack space-y-4" method="post" action="/auth/sign-in">
        <input id="auth-mode-input" type="hidden" name="authMode" value="signin" />
        <div id="auth-signup-name" class="hidden-field">
          <label>Name<input id="auth-name-input" type="text" name="name" /></label>
        </div>
        <div id="auth-signup-invite" class="hidden-field">
          <label>Invite code<input id="auth-invite-input" type="text" name="inviteCode" autocomplete="off" /></label>
        </div>
        <div class="auth-grid auth-grid-single grid gap-3">
          <label>Email<input type="email" name="email" required /></label>
          <label>Password<input type="password" name="password" minlength="8" required /></label>
        </div>
        <button id="auth-submit-button" class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit">Sign in</button>
      </form>
    </section>
  `;
}

function invitePanel(viewer: Viewer, targetId = "member-shell") {
  if (!viewer.authUser || viewer.role !== "account_only") {
    return "";
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 stack" id="invite-panel">
      <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Unlock posting</div>
      <h2>Redeem your class invite code</h2>
      <form
        class="stack space-y-4"
        hx-post="/api/invite/redeem"
        hx-target="#${targetId}"
        hx-swap="outerHTML"
      >
        <label>Invite code<input type="text" name="code" required /></label>
        <button class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit">Redeem code</button>
      </form>
    </section>
  `;
}

function profilePanel(viewer: Viewer) {
  if (!viewer.authUser || (!viewer.profileRequired && viewer.role !== "admin" && viewer.role !== "member")) {
    return "";
  }

  const profile = viewer.profile;
  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 stack" id="profile-panel">
      <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Profile</div>
      <h2>${viewer.profileRequired ? "Complete your member profile" : "Edit your profile"}</h2>
      <form
        class="stack space-y-4"
        hx-post="/api/profile"
        hx-target="#member-shell"
        hx-swap="outerHTML"
      >
        <label>Name<input type="text" name="name" value="${escapeHtml(viewer.authUser?.name ?? profile?.displayName ?? "")}" required /></label>
        <label>Nickname<input type="text" name="nickname" value="${escapeHtml(profile?.displayName ?? "")}" required /></label>
        <label>Bio<textarea name="bio" rows="3">${escapeHtml(profile?.bio ?? "")}</textarea></label>
        <label>Profile image URL<input type="url" name="profileImageUrl" value="${escapeHtml(profile?.profileImageUrl ?? "")}" /></label>
        <label>Instagram URL<input type="url" name="instagramUrl" value="${escapeHtml(profile?.instagramUrl ?? "")}" /></label>
        <label>LinkedIn URL<input type="url" name="linkedinUrl" value="${escapeHtml(profile?.linkedinUrl ?? "")}" /></label>
        <button class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit">${viewer.profileRequired ? "Finish profile" : "Save profile"}</button>
      </form>
    </section>
  `;
}

function composerPanel(viewer: Viewer) {
  return composerPanelWithOptions(viewer);
}

function composerPanelWithOptions(
  viewer: Viewer,
  options?: {
    expanded?: boolean;
    addHref?: string;
    htmxTarget?: string;
    htmxSwap?: string;
  },
) {
  const expanded = options?.expanded ?? false;
  const addHref = options?.addHref ?? "";
  const htmxTarget = options?.htmxTarget ?? "#feed";
  const htmxSwap = options?.htmxSwap ?? "outerHTML";
  if (!viewer.authUser) {
    return "";
  }

  if (viewer.role === "account_only") {
    return `
      <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="composer-panel">
        <div class="panel-heading flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Add memoire</div>
            <h2>Posting stays locked</h2>
          </div>
          <p class="access-copy text-sm text-rose-100/80">Redeem your class invite code to unlock the wall.</p>
        </div>
        <div class="demo-launcher flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
          <div>
            <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Next step</div>
            <h3>Finish member access on your profile</h3>
          </div>
          <div class="demo-panel-actions flex flex-wrap items-center gap-2">
            <a class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" href="/profile">Open profile</a>
          </div>
        </div>
      </section>
    `;
  }

  if (viewer.profileRequired || (viewer.role !== "member" && viewer.role !== "admin")) {
    return `
      <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="composer-panel">
        <div class="panel-heading flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Add memoire</div>
            <h2>Complete your profile first</h2>
          </div>
          <p class="access-copy text-sm text-rose-100/80">Posting opens once your display profile is filled out.</p>
        </div>
        <div class="demo-launcher flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
          <div>
            <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Next step</div>
            <h3>Go to your profile page</h3>
          </div>
          <div class="demo-panel-actions flex flex-wrap items-center gap-2">
            <a class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" href="/profile">Complete profile</a>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="composer-panel">
      <div class="panel-heading demo-panel-heading">
        <div class="demo-panel-title">
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Memoire</div>
          <h2>New Memoire</h2>
        </div>
        ${
          expanded
            ? ""
            : `
              <div class="demo-panel-actions demo-panel-actions-inline flex flex-wrap items-center gap-2">
                ${
                  addHref
                    ? `<a id="composer-open-button" class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" href="${addHref}">Add</a>`
                    : `<button id="composer-open-button" class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="button">Add</button>`
                }
              </div>
            `
        }
      </div>
      <form
        class="demo-form-grid grid gap-4 ${expanded ? "" : "hidden-field"}"
        id="composer-form"
        ${expanded ? "" : "hidden"}
        hx-post="/api/posts"
        hx-target="${htmxTarget}"
        hx-swap="${htmxSwap}"
      >
        <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
          <div class="profile-section-heading mb-3 space-y-1">
            <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Memoire</p>
          </div>
          <label>Title (optional)<input type="text" name="title" maxlength="120" placeholder="One line headline" /></label>
          <label>Memoire<textarea name="body" rows="4" maxlength="1600" required></textarea></label>
          <label>Tags<input type="text" name="tags" placeholder="#foodfight #principalyu" /></label>
        </section>
        <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
          <div class="profile-section-heading mb-3 space-y-1">
            <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Image</p>
          </div>
          <div class="demo-image-grid grid gap-3">
            <div class="demo-preview-frame relative flex min-h-40 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/30">
              <img id="composer-preview-image" alt="Memoire preview" class="hidden-field" />
              <div id="composer-preview-empty" class="demo-preview-empty text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Preview</div>
            </div>
            <label>Image URL<input type="url" name="imageUrl" placeholder="https://..." /></label>
          </div>
        </section>
        <div class="demo-form-actions flex flex-wrap items-center gap-3">
          <button class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit" data-submitting-text="Adding...">Add</button>
          <button id="composer-cancel-button" class="button button-quiet inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 ${expanded ? "" : "hidden-field"}" type="button">Cancel</button>
          <p id="composer-status" class="form-status min-h-5 text-sm font-medium text-emerald-300"></p>
        </div>
      </form>
    </section>
  `;
}

function homeAccessPanel(viewer: Viewer) {
  if (!viewer.authUser || !viewer.profile) {
    return "";
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="home-access-panel">
      <div class="panel-heading demo-panel-heading">
        <div class="demo-panel-title">
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Access</div>
          <h2>${escapeHtml(viewer.profile.displayName)}</h2>
          <p class="access-copy text-sm text-rose-100/80">Joined ${formatDate(viewer.profile.createdAt)}</p>
        </div>
        <div class="demo-panel-actions demo-panel-actions-inline flex flex-wrap items-center gap-2">
          <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/profile">Profile</a>
          <form method="post" action="/auth/sign-out">
            <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" type="submit">Sign out</button>
          </form>
        </div>
      </div>
    </section>
  `;
}

function profilePagePanel(viewer: Viewer) {
  if (!viewer.authUser || !viewer.profile) {
    return `
      <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 profile-route-panel stack">
        <div class="panel-heading flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Profile</div>
            <h2>Sign in to view your profile</h2>
          </div>
          <p class="access-copy text-sm text-rose-100/80">Profiles are only available for signed-in members.</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 profile-route-panel stack" id="profile-route-shell">
      <div class="panel-heading flex flex-wrap items-start justify-between gap-3">
        <div>
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">${viewer.profileRequired ? "Profile required" : "Profile"}</div>
          <h2>${viewer.profileRequired ? "Complete your profile" : "Edit your profile"}</h2>
        </div>
        <p class="access-copy text-sm text-rose-100/80">${escapeHtml(profileStateText(viewer))}</p>
      </div>
      <section class="profile-form-shell grid gap-4 lg:grid-cols-[220px,1fr]">
        <div class="profile-avatar-column space-y-3">
          <div class="profile-avatar-frame relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border border-amber-300/35 bg-black/25">
            ${
              viewer.profile.profileImageUrl
                ? `<img id="profile-avatar-image" src="${escapeHtml(viewer.profile.profileImageUrl)}" alt="Profile avatar" class="profile-avatar-image h-full w-full object-cover" />`
                : `<img id="profile-avatar-image" alt="Profile avatar" class="profile-avatar-image hidden-field" />`
            }
            <span id="profile-avatar-fallback" class="profile-avatar-fallback ${viewer.profile.profileImageUrl ? "hidden-field" : ""}">${avatarInitials(viewer)}</span>
          </div>
          <p class="profile-avatar-copy text-sm text-slate-300">Use an image URL for now. If it fails, the avatar falls back to your initials.</p>
        </div>
        <form
          class="profile-form-grid grid gap-4"
          id="profile-route-form"
          hx-post="/api/profile"
          hx-target="#profile-route-shell"
          hx-swap="outerHTML"
        >
          <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
            <div class="profile-section-heading mb-3 space-y-1">
              <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">About you</p>
              <p class="profile-section-copy text-sm text-slate-300">This is what classmates will see on memoires and comments.</p>
            </div>
            <label>Name<input id="profile-name" type="text" name="name" value="${escapeHtml(viewer.authUser?.name ?? viewer.profile.displayName ?? "")}" required /></label>
            <label>Nickname<input id="profile-display-name" type="text" name="nickname" value="${escapeHtml(viewer.profile.displayName ?? "")}" required /></label>
            <label>Bio<textarea name="bio" rows="3">${escapeHtml(viewer.profile.bio ?? "")}</textarea></label>
          </section>
          <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
            <div class="profile-section-heading mb-3 space-y-1">
              <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Avatar</p>
              <p class="profile-section-copy text-sm text-slate-300">Paste an image URL to preview your avatar live.</p>
            </div>
            <label>Profile image URL<input id="profile-image-url" type="url" name="profileImageUrl" value="${escapeHtml(viewer.profile.profileImageUrl ?? "")}" /></label>
          </section>
          <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
            <div class="profile-section-heading mb-3 space-y-1">
              <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Social</p>
              <p class="profile-section-copy text-sm text-slate-300">Optional links for classmates.</p>
            </div>
            <label>Instagram URL<input type="url" name="instagramUrl" value="${escapeHtml(viewer.profile.instagramUrl ?? "")}" /></label>
            <label>LinkedIn URL<input type="url" name="linkedinUrl" value="${escapeHtml(viewer.profile.linkedinUrl ?? "")}" /></label>
          </section>
          <div class="profile-form-actions flex flex-wrap items-center gap-3">
            <button class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit" data-submitting-text="Saving...">${viewer.profileRequired ? "Finish profile" : "Save profile"}</button>
            <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/">Back to wall</a>
            <p id="profile-status" class="form-status min-h-5 text-sm font-medium text-emerald-300"></p>
          </div>
        </form>
      </section>
      ${
        viewer.role === "account_only"
          ? `
            <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
              <div class="profile-section-heading mb-3 space-y-1">
                <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Invite</p>
                <p class="profile-section-copy text-sm text-slate-300">Your account is still locked for posting. Redeem once here if needed.</p>
              </div>
              <form class="stack space-y-4" hx-post="/api/invite/redeem" hx-target="#profile-route-shell" hx-swap="outerHTML">
                <label>Invite code<input type="text" name="code" required /></label>
                <button class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit">Redeem code</button>
              </form>
            </section>
          `
          : ""
      }
    </section>
  `;
}

function profileAccessPanel(viewer: Viewer) {
  if (!viewer.authUser || !viewer.profile) {
    return "";
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 profile-access-panel">
      <div class="profile-access-meta space-y-1">
        <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Access</p>
        <p class="meta text-xs text-slate-400">Joined ${formatDate(viewer.profile.createdAt)}</p>
      </div>
      <div class="profile-access-actions flex flex-wrap items-center gap-2">
        <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/">Home</a>
        <form method="post" action="/auth/sign-out">
          <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" type="submit">Sign out</button>
        </form>
      </div>
    </section>
  `;
}

function demoPanel(
  viewer: Viewer,
  options?: {
    expanded?: boolean;
    addHref?: string;
  },
) {
  if (viewer.role !== "guest") {
    return "";
  }
  const expanded = options?.expanded ?? false;
  const addHref = options?.addHref ?? "";

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="demo-panel">
      <div class="panel-heading demo-panel-heading ${expanded ? "is-expanded" : ""}">
        <div class="demo-panel-title">
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Demo mode</div>
          <h2>New Memoire</h2>
        </div>
        ${
          expanded
            ? ""
            : `
              <div class="demo-panel-actions demo-panel-actions-inline flex flex-wrap items-center gap-2">
                ${
                  addHref
                    ? `<a id="demo-open-button" class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" href="${addHref}">Add</a>`
                    : `<button id="demo-open-button" class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="button">Add</button>`
                }
              </div>
            `
        }
      </div>
      <form class="demo-form-grid grid gap-4 ${expanded ? "" : "hidden-field"}" id="demo-form" ${expanded ? "" : "hidden"}>
        <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
          <div class="profile-section-heading mb-3 space-y-1">
            <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Memoire</p>
          </div>
          <label>Title (optional)<input type="text" name="title" maxlength="120" placeholder="One line headline" /></label>
          <label>Memoire<textarea name="body" rows="4" maxlength="400" required></textarea></label>
          <label>Tags<input type="text" name="tags" placeholder="#foodfight #principalyu" /></label>
        </section>
        <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
          <div class="profile-section-heading mb-3 space-y-1">
            <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Image</p>
          </div>
          <div class="demo-image-grid grid gap-3">
            <div class="demo-preview-frame relative flex min-h-40 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/30">
              <img id="demo-preview-image" alt="Demo memoire preview" class="hidden-field" />
              <div id="demo-preview-empty" class="demo-preview-empty text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Preview</div>
            </div>
            <label>Image URL<input type="url" name="imageUrl" placeholder="https://..." /></label>
          </div>
        </section>
        <div class="demo-form-actions flex flex-wrap items-center gap-3">
          <button id="demo-submit-button" class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit" data-submitting-text="Adding...">Add</button>
          <button id="demo-cancel-button" class="button button-quiet inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 ${expanded ? "" : "hidden-field"}" type="button">Cancel</button>
          <p id="demo-form-status" class="form-status min-h-5 text-sm font-medium text-emerald-300"></p>
        </div>
      </form>
    </section>
  `;
}

function feedCard(
  post: FeedPost,
  viewer: Viewer,
  options?: {
    htmxTarget?: string;
    showPermalink?: boolean;
  },
) {
  const canInteract = viewer.role !== "guest";
  const viewerOwns = viewer.profile?.userId === post.author.userId;
  const canManage = viewer.role === "admin" || viewerOwns;
  const htmxTarget = options?.htmxTarget ?? "#feed";
  const showPermalink = options?.showPermalink ?? true;
  const splitBody = splitTrailingTagLine(post.body);
  const displayBody = splitBody.body;
  const tags = splitBody.trailingTags.length ? splitBody.trailingTags : extractHashtags(post.body);
  const titleMarkup = post.title
    ? showPermalink
      ? `<h3 class="memoire-title"><a class="memoire-title-link" href="/memoires/view/${post.id}">${escapeHtml(post.title)}</a></h3>`
      : `<h3 class="memoire-title">${escapeHtml(post.title)}</h3>`
    : "";
  const selectedKinds = Array.isArray(post.reactedKinds) ? post.reactedKinds : [];
  const selectedVisible = selectedKinds
    .map((kind) => {
      const option = REACTION_OPTIONS.find((item) => item.kind === kind);
      if (!option) {
        return "";
      }
      const count = Number(post.reactionCounts?.[kind] ?? 0);
      if (count <= 0) {
        return "";
      }
      return `
        <span class="emoji-pill inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2 py-1 text-sm">
          <span>${option.emoji}</span>
          <span class="emoji-count text-xs font-semibold text-slate-200">${count}</span>
        </span>
      `;
    })
    .join("");
  const extraVisible = REACTION_OPTIONS.filter(
    (option) => !selectedKinds.includes(option.kind) && Number(post.reactionCounts?.[option.kind] ?? 0) > 0,
  )
    .map(
      (option) => `
        <span class="emoji-pill inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2 py-1 text-sm">
          <span>${option.emoji}</span>
          <span class="emoji-count text-xs font-semibold text-slate-200">${Number(post.reactionCounts?.[option.kind] ?? 0)}</span>
        </span>
      `,
    )
    .join("");
  const pickerActiveClass = selectedVisible || extraVisible ? "is-active" : "";
  const renderedComments = post.comments
    .map(
      (comment) => `
        <div class="comment comment-card rounded-xl border border-white/10 bg-white/5 p-3">
          <div class="comment-head mb-1 flex flex-wrap items-center justify-between gap-2">
            <strong class="comment-author text-sm font-semibold text-rose-100">${escapeHtml(comment.authorName)}${viewer.profile?.userId === comment.authorId ? " (You)" : ""}</strong>
            <span class="memoire-timestamp text-xs text-slate-400">${formatDateTime(comment.createdAt)}</span>
          </div>
          <p class="comment-body text-sm text-slate-100">${escapeHtml(comment.body)}</p>
        </div>
      `,
    )
    .join("");
  return `
    <article class="card stack demo-card memoire-card space-y-4 rounded-3xl border border-rose-200/15 bg-gradient-to-br from-rose-950/60 via-[#210912] to-[#12050c] p-4 shadow-[0_24px_65px_rgba(0,0,0,0.45)]">
      <header class="card-header demo-card-header flex flex-wrap items-start justify-between gap-3">
        <div class="demo-card-author-block space-y-1">
          <div class="demo-author flex items-center gap-2">
            ${
              post.author.profileImageUrl
                ? `<img class="demo-author-avatar h-10 w-10 rounded-full object-cover" src="${escapeHtml(post.author.profileImageUrl)}" alt="${escapeHtml(post.author.displayName)} avatar" />`
                : `<span class="demo-author-avatar demo-author-fallback inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-bold uppercase tracking-wider">${escapeHtml((post.author.displayName || "S").slice(0, 2).toUpperCase())}</span>`
            }
            <div class="author text-sm font-semibold text-rose-50">${escapeHtml(post.author.displayName)}${viewerOwns ? " (You)" : ""}</div>
          </div>
          <div class="memoire-timestamp text-xs text-slate-400">${formatDateTime(post.createdAt)}</div>
        </div>
        <div class="memoire-header-actions flex flex-wrap items-center gap-2">
          ${showPermalink ? `<a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/memoires/view/${post.id}">Open</a>` : ""}
          ${
            canManage
              ? `
                <div class="demo-card-menu-wrap memoire-card-menu-wrap">
                  <button class="menu-toggle-button inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-sm text-slate-100" type="button" data-real-actions-open="${post.id}" aria-label="Open memoire menu">☰</button>
                  <div class="demo-card-menu memoire-card-menu mt-2 grid gap-2 rounded-xl border border-white/15 bg-black/70 p-2" data-real-actions-menu="${post.id}">
                    <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/memoires/${post.id}/edit">Edit</a>
                    <a class="button button-ghost inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-300/45 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20" href="/memoires/${post.id}/delete">Delete</a>
                  </div>
                </div>
              `
              : ""
          }
        </div>
      </header>
      ${titleMarkup}
      ${post.imageUrl ? `<img class="memory-image max-h-[32rem] w-full rounded-2xl border border-white/10 object-contain" src="${escapeHtml(post.imageUrl)}" alt="Memoire attachment" />` : ""}
      <p>${escapeHtml(displayBody).replaceAll("\n", "<br />")}</p>
      ${tags.length ? `<div class="demo-tag-row flex flex-wrap gap-2">${tags.map((tag) => `<span class="demo-tag inline-flex rounded-full border border-amber-200/30 bg-amber-500/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-amber-100">${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
      <div class="toolbar flex flex-wrap items-center gap-2">
        <div class="emoji-row flex flex-wrap items-center gap-2">
          <div class="emoji-compact flex flex-wrap items-center gap-2" data-real-emoji-compact="${post.id}">
            ${selectedVisible}${extraVisible}
          </div>
          ${
            canInteract
              ? `<button class="emoji-button emoji-picker-toggle ${pickerActiveClass}" type="button" data-real-emoji-open="${post.id}" aria-label="Open emoji picker"><span>➕</span></button>`
              : `<button class="emoji-button emoji-picker-toggle ${pickerActiveClass}" type="button" data-guest-auth-open="true" aria-label="Sign in to react"><span>➕</span></button>`
          }
          ${
            canInteract
              ? `
                <div class="emoji-picker-all hidden-field mt-2 flex flex-wrap items-center gap-2" data-real-emoji-all="${post.id}">
                  ${REACTION_OPTIONS.map(
                    (option) => `
                      <form class="inline-form inline-flex" hx-post="/api/posts/${post.id}/reactions" hx-target="${htmxTarget}" hx-swap="outerHTML">
                        <button class="emoji-button ${selectedKinds.includes(option.kind) ? "is-active" : ""}" type="submit" name="kind" value="${option.kind}" aria-label="React ${option.emoji}">
                          <span>${option.emoji}</span>
                          <span class="emoji-count text-xs font-semibold text-slate-200">${Number(post.reactionCounts?.[option.kind] ?? 0)}</span>
                        </button>
                      </form>
                    `,
                  ).join("")}
                  <button class="emoji-button emoji-picker-toggle is-active" type="button" data-real-emoji-close="${post.id}" aria-label="Close emoji picker">
                    <span>➕</span>
                  </button>
                </div>
              `
              : ""
          }
        </div>
      </div>
      ${
        canInteract || renderedComments
          ? `
            <section class="comments comments-subpanel stack space-y-3 rounded-2xl border border-white/10 bg-black/20 p-3">
              <div class="comments-header flex items-center justify-between gap-2">
                <h3>Comments</h3>
                ${
                  canInteract
                    ? `<button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" type="button" data-real-comment-open="${post.id}">Add</button>`
                    : ""
                }
              </div>
              ${renderedComments}
              ${
                canInteract
                  ? `
                    <form
                      class="stack space-y-4 demo-comment-form hidden-field"
                      data-real-comment-form="${post.id}"
                      hx-post="/api/posts/${post.id}/comments"
                      hx-target="${htmxTarget}"
                      hx-swap="outerHTML"
                    >
                      <textarea name="body" rows="2" maxlength="500" required placeholder="Add a comment"></textarea>
                      <div class="comment-form-actions flex flex-wrap items-center gap-2">
                        <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" type="submit">Comment</button>
                        <button class="button button-quiet button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10" type="button" data-real-comment-cancel="${post.id}">Cancel</button>
                      </div>
                    </form>
                  `
                  : ""
              }
            </section>
          `
          : ""
      }
    </article>
  `;
}

function memoireEditPanel(post: FeedPost) {
  const tags = extractHashtags(post.body).join(" ");
  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="memoires-edit-panel">
      <div class="panel-heading demo-panel-heading">
        <div class="demo-panel-title">
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Memoire</div>
          <h2>Edit Memoire</h2>
        </div>
      </div>
      <form id="memoire-edit-form" class="demo-form-grid grid gap-4" method="post" action="/memoires/${post.id}/edit">
        <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
          <div class="profile-section-heading mb-3 space-y-1">
            <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Memoire</p>
          </div>
          <label>Title (optional)<input type="text" name="title" maxlength="120" value="${escapeHtml(post.title ?? "")}" /></label>
          <label>Memoire<textarea name="body" rows="4" maxlength="1600" required>${escapeHtml(post.body)}</textarea></label>
          <label>Tags<input type="text" name="tags" value="${escapeHtml(tags)}" placeholder="#foodfight #principalyu" /></label>
        </section>
        <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
          <div class="profile-section-heading mb-3 space-y-1">
            <p class="profile-section-eyebrow text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-200/80">Image</p>
          </div>
          <label>Image URL<input type="url" name="imageUrl" value="${escapeHtml(post.imageUrl ?? "")}" placeholder="https://..." /></label>
        </section>
        <div class="demo-form-actions flex flex-wrap items-center gap-3">
          <button class="button inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-200/35 bg-rose-500/20 px-4 py-2 text-sm font-semibold text-rose-50 transition hover:bg-rose-500/30" type="submit" data-submitting-text="Saving...">Save</button>
          <a class="button button-quiet inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10" href="/memoires">Cancel</a>
          <p id="memoire-edit-status" class="form-status min-h-5 text-sm font-medium text-emerald-300"></p>
        </div>
      </form>
    </section>
  `;
}

function memoireDeletePanel(post: FeedPost) {
  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="memoires-delete-panel">
      <div class="panel-heading demo-panel-heading">
        <div class="demo-panel-title">
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Memoire</div>
          <h2>Delete Memoire</h2>
        </div>
      </div>
      <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
        ${post.title ? `<p><strong>${escapeHtml(post.title)}</strong></p>` : ""}
        <p>This will permanently remove this memoire from the archive.</p>
        <p class="meta text-xs text-slate-400">${escapeHtml(post.body).slice(0, 220)}</p>
      </section>
      <form id="memoire-delete-form" class="demo-form-actions flex flex-wrap items-center gap-3" method="post" action="/memoires/${post.id}/delete">
        <button class="button button-ghost inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-300/45 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20" type="submit" data-submitting-text="Deleting...">Delete</button>
        <a class="button button-quiet inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10" href="/memoires">Cancel</a>
        <p id="memoire-delete-status" class="form-status min-h-5 text-sm font-medium text-emerald-300"></p>
      </form>
    </section>
  `;
}

function demoPostSection(targetId: string) {
  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 history-panel" id="demo-post-section">
      <div class="section-heading mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Demo Mode</div>
          <h2>Memoire</h2>
        </div>
        <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/demo">Back to Latest Memoires</a>
      </div>
      <section id="demo-feed" class="history-list stack space-y-4" data-demo-focus-id="${escapeHtml(targetId)}"></section>
    </section>
  `;
}

function demoDeletePanel(targetId: string) {
  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 demo-panel stack" id="demo-delete-panel" data-demo-delete-id="${escapeHtml(targetId)}">
      <div class="panel-heading demo-panel-heading">
        <div class="demo-panel-title">
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Demo mode</div>
          <h2>Delete Memoire</h2>
        </div>
      </div>
      <section class="profile-section rounded-2xl border border-white/10 bg-black/20 p-4">
        <p>This will delete the selected demo memoire from local browser storage.</p>
      </section>
      <div class="demo-form-actions flex flex-wrap items-center gap-3">
        <button id="demo-delete-confirm" class="button button-ghost inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-300/45 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20" type="button" data-submitting-text="Deleting...">Delete</button>
        <a class="button button-quiet inline-flex min-h-10 items-center justify-center rounded-xl border border-white/20 bg-transparent px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10" href="/demo">Cancel</a>
        <p id="demo-delete-status" class="form-status min-h-5 text-sm font-medium text-emerald-300"></p>
      </div>
    </section>
  `;
}

export function feedSection(posts: FeedPost[], viewer: Viewer) {
  const initiallyVisible = 10;
  const hasMore = posts.length > initiallyVisible;
  const initialVisibleCount = Math.min(posts.length, initiallyVisible);
  const initialWindowText = posts.length === 0 ? "Showing 0" : hasMore ? `Showing ${initialVisibleCount}` : `Showing all ${posts.length}`;
  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 history-panel" id="feed-section">
      <div class="section-heading mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2>Latest Memoires</h2>
        </div>
        <span id="feed-history-window-tag" class="history-window-tag rounded-full border border-rose-300/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-100">${initialWindowText}</span>
      </div>
      <section class="history-list stack space-y-4" id="feed">
        ${
          posts.length === 0
            ? `<div class="history-empty rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300"><p>No memoires yet</p></div>`
            : posts
                .map(
                  (post, index) => `
                    <div class="feed-item ${index >= initiallyVisible ? "hidden-field" : ""}" data-feed-index="${index}">
                      ${feedCard(post, viewer, { htmxTarget: "#feed" })}
                    </div>
                  `,
                )
                .join("")
        }
      </section>
      <div id="feed-load-more-shell" class="${hasMore ? "" : "hidden-field"}">
        <button
          id="feed-load-more"
          class="feed-load-more-tag mt-4 inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
          type="button"
          data-feed-total="${posts.length}"
          data-feed-visible="${Math.min(posts.length, initiallyVisible)}"
          data-feed-step="10"
        >
          Load More
        </button>
      </div>
    </section>
  `;
}

export function postDetailSection(post: FeedPost, viewer: Viewer) {
  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 history-panel" id="post-detail-section">
      <div class="section-heading mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2>Memoire</h2>
        </div>
        <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/">Back to Latest Memoires</a>
      </div>
      ${singlePostFeed(post, viewer)}
    </section>
  `;
}

export function singlePostFeed(post: FeedPost, viewer: Viewer) {
  return `
    <section class="history-list stack space-y-4" id="feed">
      ${feedCard(post, viewer, { htmxTarget: "#feed", showPermalink: false })}
    </section>
  `;
}

function demoFeedSection(viewer: Viewer, hiddenByDefault = true) {
  if (viewer.role !== "guest") {
    return "";
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 history-panel ${hiddenByDefault ? "hidden-guest-panel" : ""}" id="demo-feed-section">
      <div class="section-heading mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Demo Mode</div>
          <h2>Latest Memoires</h2>
        </div>
        <span id="demo-history-window-tag" class="history-window-tag rounded-full border border-rose-300/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-100">Showing 0</span>
      </div>
      <section id="demo-feed" class="history-list stack space-y-4"></section>
      <div id="demo-load-more-shell" class="hidden-field">
        <button
          id="demo-load-more"
          class="feed-load-more-tag mt-4 inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
          type="button"
          data-demo-visible="10"
          data-demo-step="10"
        >
          Load More
        </button>
      </div>
    </section>
  `;
}

function adminPanel(reports: ReportItem[]) {
  if (reports.length === 0) {
    return `
      <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 stack">
        <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Moderation</div>
        <h2>Open reports</h2>
        <p>No open reports.</p>
      </section>
    `;
  }

  return `
    <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 stack">
      <div class="eyebrow text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-200/80">Moderation</div>
      <h2>Open reports</h2>
      ${reports
        .map(
          (report) => `
            <article class="report space-y-2 rounded-2xl border border-white/10 bg-black/25 p-4">
              <div><strong>${escapeHtml(report.targetType)}</strong> ${escapeHtml(report.targetId)}</div>
              <div class="meta text-xs text-slate-400">${formatDate(report.createdAt)}</div>
              <p>${escapeHtml(report.reason)}</p>
              <div class="toolbar flex flex-wrap items-center gap-2">
                <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" hx-post="/api/admin/moderation/${report.targetType}/${report.targetId}" hx-vals='{"action":"hide"}' hx-target="#admin-panel" hx-swap="outerHTML">Hide</button>
                <button class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" hx-post="/api/admin/moderation/${report.targetType}/${report.targetId}" hx-vals='{"action":"show"}' hx-target="#admin-panel" hx-swap="outerHTML">Show</button>
                <button class="button button-ghost inline-flex min-h-10 items-center justify-center rounded-xl border border-rose-300/45 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20" hx-post="/api/admin/moderation/${report.targetType}/${report.targetId}" hx-vals='{"action":"delete"}' hx-target="#admin-panel" hx-swap="outerHTML">Delete</button>
              </div>
            </article>
          `,
        )
        .join("")}
    </section>
  `;
}

export function memberShell(viewer: Viewer, reports: ReportItem[]) {
  return `
    <section class="stack space-y-4" id="member-shell">
      ${invitePanel(viewer)}
      ${viewer.role === "admin" ? `<div id="admin-panel">${adminPanel(reports)}</div>` : ""}
    </section>
  `;
}

export function profileRouteShell(viewer: Viewer, reports: ReportItem[]) {
  return `
    <section class="stack space-y-4">
      ${profilePagePanel(viewer)}
      ${viewer.role === "admin" ? `<div id="admin-panel">${adminPanel(reports)}</div>` : ""}
    </section>
  `;
}

export function page(params: {
  viewer: Viewer;
  posts: FeedPost[];
  reports: ReportItem[];
  flash?: string;
  route?: "home" | "demo" | "demo_add" | "demo_edit" | "demo_delete" | "demo_post" | "memoires_new" | "memoires_edit" | "memoires_delete" | "profile" | "post";
  focusedPost?: FeedPost | null;
  routeParam?: string;
}) {
  const { viewer, posts, reports, flash, route = "home", focusedPost = null, routeParam = "" } = params;
  const totalComments = posts.reduce((count, post) => count + post.comments.length, 0);
  const totalReactions = posts.reduce((count, post) => count + post.reactions, 0);
  const isProfileRoute = route === "profile";
  const isPostRoute = route === "post";
  const isDemoRoute = route === "demo";
  const isDemoAddRoute = route === "demo_add";
  const isDemoEditRoute = route === "demo_edit";
  const isDemoDeleteRoute = route === "demo_delete";
  const isDemoPostRoute = route === "demo_post";
  const isMemoiresNewRoute = route === "memoires_new";
  const isMemoiresEditRoute = route === "memoires_edit";
  const isMemoiresDeleteRoute = route === "memoires_delete";
  return `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Six Alpha</title>
      <meta name="description" content="Six Alpha — Stuyvesant Class of 2026 Memoires" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23b71f45'/%3E%3Cstop offset='100%25' stop-color='%23ff6f91'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='64' height='64' rx='16' fill='%2312070b'/%3E%3Crect x='4.5' y='4.5' width='55' height='55' rx='13' fill='%231b0810' stroke='url(%23g)' stroke-width='1.5'/%3E%3Cpath d='M15 22h34' stroke='%23ffd5df' stroke-opacity='.18' stroke-width='1.5'/%3E%3Ctext x='50%25' y='54%25' text-anchor='middle' dominant-baseline='middle' font-family='Space Grotesk, Arial, sans-serif' font-size='26' font-weight='700' letter-spacing='1' fill='%23fff7fa'%3E6A%3C/text%3E%3C/svg%3E" />
      <script src="https://cdn.tailwindcss.com"></script>
      <script>
        tailwind.config = {
          theme: {
            extend: {
              colors: {
                sixalpha: {
                  bg: "#090308",
                  surface: "#1c0c13",
                  accent: "#8e1732",
                  warm: "#ffb38a",
                  bright: "#ff6f91",
                },
              },
              boxShadow: {
                "sixalpha-soft": "0 20px 50px rgba(0,0,0,0.35)",
              },
            },
          },
        };
      </script>
      <link rel="stylesheet" href="/app.css?v=${ASSET_VERSION}" />
      <script src="https://unpkg.com/htmx.org@2.0.4"></script>
      <script src="/app.js?v=${ASSET_VERSION}" defer></script>
    </head>
    <body data-auth-mode="${viewer.role === "guest" ? "guest" : "signed-in"}" data-route="${route}" data-route-param="${escapeHtml(routeParam)}" class="min-h-screen overflow-x-hidden bg-[#090308] text-slate-100 antialiased">
      <div class="backdrop">
        <div class="backdrop-blur backdrop-blur-a"></div>
        <div class="backdrop-blur backdrop-blur-b"></div>
        <div class="grid-glow"></div>
      </div>
      <div class="shell mx-auto w-full max-w-[1380px] px-4 pb-20 pt-6 sm:px-6">
        <header class="topbar sticky top-0 z-20 mb-4 flex items-center justify-between gap-3 py-2 backdrop-blur-xl">
          <a class="brand-lockup brand-home" href="/">
            <div class="brand-mark">6A</div>
            <div>
              <div class="brand-name">Six Alpha</div>
              <div class="brand-tag">Memoires</div>
            </div>
          </a>
          ${headerActions(viewer)}
        </header>
        ${
          isProfileRoute || isPostRoute || isDemoAddRoute || isDemoEditRoute || isDemoDeleteRoute || isDemoPostRoute || isMemoiresNewRoute || isMemoiresEditRoute || isMemoiresDeleteRoute
            ? ""
            : `
              <header class="hero rounded-3xl border border-white/10 bg-black/25 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:p-7" id="hero-panel">
                <div class="hero-copy space-y-3">
                  <div id="hero-demo-eyebrow" class="eyebrow ${isDemoRoute || isDemoAddRoute ? "" : "hidden-field"}">Demo Mode</div>
                  <h1 class="font-['Space_Grotesk'] text-4xl font-bold tracking-tight text-white sm:text-5xl">Memoires</h1>
                  <p class="text-base text-rose-100/80">Share yours</p>
                  <section class="mood-strip flex flex-wrap gap-2">
                    <span class="rounded-full border border-rose-200/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-100">late night crams</span>
                    <span class="rounded-full border border-rose-200/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-100">senior sunrise</span>
                    <span class="rounded-full border border-rose-200/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-100">club fair chaos</span>
                    <span class="rounded-full border border-rose-200/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-100">hindenburg energy</span>
                    <span class="rounded-full border border-rose-200/25 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-100">graduation countdown</span>
                  </section>
                  <div class="hero-stats">
                    <div class="stat">
                      <span id="hero-memoires-count" class="stat-value" data-default-count="${posts.length}">${posts.length}</span>
                      <span class="stat-label stat-chip stat-chip-memoires">Memoires</span>
                    </div>
                    <div class="stat">
                      <span id="hero-comments-count" class="stat-value" data-default-count="${totalComments}">${totalComments}</span>
                      <span class="stat-label stat-chip stat-chip-comments">Comments</span>
                    </div>
                    <div class="stat">
                      <span id="hero-hearts-count" class="stat-value" data-default-count="${totalReactions}">${totalReactions}</span>
                      <span class="stat-label stat-chip stat-chip-hearts">Hearts dropped</span>
                    </div>
                  </div>
                </div>
              </header>
            `
        }
        ${!isProfileRoute && flash ? `<section class="flash mt-4 rounded-2xl border border-amber-200/30 bg-amber-400/10 p-3 text-sm text-amber-100">${escapeHtml(flash)}</section>` : ""}
        <main class="layout mx-auto mt-4 w-full max-w-5xl space-y-4">
          ${
            isProfileRoute
              ? `
                <section class="top-stack stack space-y-4">
                  ${profilePagePanel(viewer)}
                  ${profileAccessPanel(viewer)}
                  ${viewer.role === "admin" ? `<div id="admin-panel">${adminPanel(reports)}</div>` : ""}
                </section>
              `
              : isPostRoute
                ? ""
              : isDemoRoute
                ? `
                  <section class="top-stack stack demo-route-top-stack space-y-4">
                    ${authPanel(viewer, { hidden: true })}
                    ${demoPanel(viewer, { addHref: "/demo/add" })}
                  </section>
                `
              : isDemoAddRoute
                ? `
                  <section class="top-stack stack demo-route-top-stack space-y-4">
                    ${authPanel(viewer, { hidden: true })}
                    ${demoPanel(viewer, { expanded: true })}
                  </section>
                `
              : isDemoEditRoute
                ? `
                  <section class="top-stack stack demo-route-top-stack space-y-4">
                    ${authPanel(viewer, { hidden: true })}
                    ${demoPanel(viewer, { expanded: true })}
                  </section>
                `
              : isDemoDeleteRoute
                ? ``
              : isDemoPostRoute
                ? ``
              : isMemoiresNewRoute
                ? ``
              : isMemoiresEditRoute || isMemoiresDeleteRoute
                ? ``
              : `
                <section class="top-stack stack space-y-4 ${viewer.role === "guest" ? "guest-top-stack" : ""}">
                  ${viewer.role === "guest" ? authPanel(viewer) : ""}
                  ${viewer.role === "guest" ? demoPanel(viewer) : ""}
                  ${memberShell(viewer, reports)}
                </section>
              `
          }
          <section class="content-stage stack space-y-4">
            ${
              isProfileRoute
                ? ""
                : isPostRoute
                  ? focusedPost
                    ? `${postDetailSection(focusedPost, viewer)}`
                    : `
                      <section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 history-panel">
                        <div class="history-empty rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
                          <p>This memoire was not found.</p>
                          <a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/">Back to Latest Memoires</a>
                        </div>
                      </section>
                    `
                : isDemoRoute
                  ? `${demoFeedSection(viewer, false)}`
                : isDemoAddRoute
                  ? ""
                : isDemoEditRoute
                  ? ""
                : isDemoDeleteRoute
                  ? `${demoDeletePanel(routeParam)}`
                : isDemoPostRoute
                  ? `${demoPostSection(routeParam)}`
                : isMemoiresNewRoute
                  ? `${composerPanelWithOptions(viewer, { expanded: true, htmxTarget: "#composer-panel", htmxSwap: "none" })}`
                : isMemoiresEditRoute
                  ? focusedPost
                    ? `${memoireEditPanel(focusedPost)}`
                    : `<section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 history-panel"><div class="history-empty rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300"><p>That memoire was not found.</p><a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/memoires">Back to Latest Memoires</a></div></section>`
                : isMemoiresDeleteRoute
                  ? focusedPost
                    ? `${memoireDeletePanel(focusedPost)}`
                    : `<section class="panel rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 history-panel"><div class="history-empty rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300"><p>That memoire was not found.</p><a class="button button-secondary inline-flex min-h-10 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10" href="/memoires">Back to Latest Memoires</a></div></section>`
                : `
                  ${feedSection(posts, viewer)}
                  ${demoFeedSection(viewer)}
                  ${composerPanelWithOptions(viewer, { addHref: "/memoires/new" })}
                  ${homeAccessPanel(viewer)}
                `
            }
          </section>
        </main>
      </div>
    </body>
  </html>`;
}
