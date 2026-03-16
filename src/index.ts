import { fileURLToPath } from "node:url";

import { serve, type ServerType } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono, type Context } from "hono";
import { deleteCookie, getCookie, setCookie } from "hono/cookie";

import {
  addComment,
  createPost,
  deletePost,
  ensureUserProfile,
  getPostById,
  listFeed,
  listOpenReports,
  moderateContent,
  redeemInviteCode,
  reportContent,
  REACTION_KINDS,
  toViewer,
  toggleReaction,
  updatePost,
  updateProfile,
  type Viewer,
} from "./lib/app.js";
import { authConfigured, env } from "./env.js";
import { authJson, getAuthSession, proxyAuthRequest, setAuthCookies } from "./lib/auth.js";
import { page, memberShell, feedSection, singlePostFeed, profileRouteShell } from "./templates.js";

type AppVariables = {
  viewer: Viewer;
};

type AppContext = Context<{ Variables: AppVariables }>;
type MemberViewer = Viewer & {
  profile: NonNullable<Viewer["profile"]>;
  role: "member" | "admin";
};

const app = new Hono<{ Variables: AppVariables }>();

app.use("/app.css", serveStatic({ path: "./public/app.css" }));
app.use("/app.js", serveStatic({ path: "./public/app.js" }));

app.use("*", async (c, next) => {
  if (!authConfigured) {
    c.set("viewer", toViewer(null, null));
    await next();
    return;
  }

  const session = await getAuthSession(c.req.raw.headers);
  const profile = session?.user ? await ensureUserProfile(session.user) : null;

  c.set("viewer", toViewer(session?.user ?? null, profile));
  await next();
});

function normalizeTags(raw: string) {
  const seen = new Set<string>();
  const tokens = raw
    .split(/[\s,]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .map((token) => token.replace(/^#+/, ""))
    .map((token) => token.replace(/[^\w]/g, ""))
    .filter(Boolean)
    .map((token) => `#${token.toLowerCase()}`);
  const deduped: string[] = [];
  for (const token of tokens) {
    if (!seen.has(token)) {
      seen.add(token);
      deduped.push(token);
    }
    if (deduped.length >= 8) {
      break;
    }
  }
  return deduped;
}

function mergeBodyWithTags(body: string, rawTags: string) {
  const normalizedBody = body.trim().replace(/\s*(#[A-Za-z0-9_]+\s*)+$/g, "").trim();
  const tags = normalizeTags(rawTags);
  if (tags.length === 0) {
    return normalizedBody;
  }
  if (!normalizedBody) {
    return tags.join(" ");
  }
  return `${normalizedBody}\n\n${tags.join(" ")}`;
}

async function renderHomePage(c: AppContext) {
  const viewer = c.get("viewer");
  const [posts, reports] = await Promise.all([
    listFeed(viewer),
    viewer.role === "admin" ? listOpenReports() : Promise.resolve([]),
  ]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
    }),
  );
}

app.get("/", renderHomePage);
app.get("/memoires", renderHomePage);
app.get("/memoires/", renderHomePage);

app.get("/memoires/new", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "member" && viewer.role !== "admin") {
    setFlash(c, "Sign in with member access to add a memoire.");
    return c.redirect("/");
  }

  const [posts, reports] = await Promise.all([
    listFeed(viewer),
    viewer.role === "admin" ? listOpenReports() : Promise.resolve([]),
  ]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "memoires_new",
    }),
  );
});

app.get("/demo", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "guest") {
    return c.redirect("/");
  }
  const [posts, reports] = await Promise.all([listFeed(viewer), Promise.resolve([])]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "demo",
    }),
  );
});

app.get("/demo/add", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "guest") {
    return c.redirect("/");
  }
  const [posts, reports] = await Promise.all([listFeed(viewer), Promise.resolve([])]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "demo_add",
    }),
  );
});

app.get("/demo/view/:id", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "guest") {
    return c.redirect("/");
  }
  const [posts, reports] = await Promise.all([listFeed(viewer), Promise.resolve([])]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "demo_post",
      routeParam: c.req.param("id"),
    }),
  );
});

app.get("/demo/:id", async (c) => {
  return c.redirect(`/demo/view/${encodeURIComponent(c.req.param("id"))}`);
});

app.get("/demo/:id/edit", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "guest") {
    return c.redirect("/");
  }
  const [posts, reports] = await Promise.all([listFeed(viewer), Promise.resolve([])]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "demo_edit",
      routeParam: c.req.param("id"),
    }),
  );
});

app.get("/demo/:id/delete", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "guest") {
    return c.redirect("/");
  }
  const [posts, reports] = await Promise.all([listFeed(viewer), Promise.resolve([])]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "demo_delete",
      routeParam: c.req.param("id"),
    }),
  );
});

app.get("/profile", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role === "guest") {
    setFlash(c, "Sign in first.");
    return c.redirect("/");
  }
  const [posts, reports] = await Promise.all([
    listFeed(viewer),
    viewer.role === "admin" ? listOpenReports() : Promise.resolve([]),
  ]);
  c.header("Cache-Control", "no-store");

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "profile",
    }),
  );
});

app.get("/memoires/view/:id", async (c) => {
  const viewer = c.get("viewer");
  const postId = c.req.param("id");
  const [posts, reports, focusedPost] = await Promise.all([
    listFeed(viewer),
    viewer.role === "admin" ? listOpenReports() : Promise.resolve([]),
    getPostById(viewer, postId),
  ]);
  c.header("Cache-Control", "no-store");

  if (!focusedPost) {
    setFlash(c, "That memoire could not be found.");
    return c.redirect("/");
  }

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "post",
      focusedPost,
    }),
  );
});

app.get("/memoires/:id", async (c) => {
  return c.redirect(`/memoires/view/${encodeURIComponent(c.req.param("id"))}`);
});

app.get("/posts/:id", async (c) => {
  return c.redirect(`/memoires/view/${encodeURIComponent(c.req.param("id"))}`);
});

app.get("/memoires/:id/edit", async (c) => {
  const viewer = requireMember(c.get("viewer"));
  const postId = c.req.param("id");
  const [posts, reports, focusedPost] = await Promise.all([
    listFeed(viewer),
    viewer.role === "admin" ? listOpenReports() : Promise.resolve([]),
    getPostById(viewer, postId),
  ]);
  if (!focusedPost) {
    setFlash(c, "That memoire could not be found.");
    return c.redirect("/memoires");
  }
  if (viewer.role !== "admin" && focusedPost.author.userId !== viewer.profile.userId) {
    setFlash(c, "You can only edit your own memoires.");
    return c.redirect("/memoires");
  }

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "memoires_edit",
      focusedPost,
    }),
  );
});

app.post("/memoires/:id/edit", async (c) => {
  const viewer = requireMember(c.get("viewer"));
  const postId = c.req.param("id");
  const body = await c.req.parseBody();
  const mergedBody = mergeBodyWithTags(String(body.body ?? ""), String(body.tags ?? ""));
  await updatePost(
    { userId: viewer.profile.userId, role: viewer.role },
    postId,
    {
      title: String(body.title ?? "").trim(),
      body: mergedBody,
      imageUrl: String(body.imageUrl ?? "").trim(),
    },
  );
  setFlash(c, "Memoire updated.");
  return c.redirect(`/memoires/view/${encodeURIComponent(postId)}`);
});

app.get("/memoires/:id/delete", async (c) => {
  const viewer = requireMember(c.get("viewer"));
  const postId = c.req.param("id");
  const [posts, reports, focusedPost] = await Promise.all([
    listFeed(viewer),
    viewer.role === "admin" ? listOpenReports() : Promise.resolve([]),
    getPostById(viewer, postId),
  ]);
  if (!focusedPost) {
    setFlash(c, "That memoire could not be found.");
    return c.redirect("/memoires");
  }
  if (viewer.role !== "admin" && focusedPost.author.userId !== viewer.profile.userId) {
    setFlash(c, "You can only delete your own memoires.");
    return c.redirect("/memoires");
  }

  return c.html(
    page({
      viewer,
      posts,
      reports,
      flash: getFlash(c),
      route: "memoires_delete",
      focusedPost,
    }),
  );
});

app.post("/memoires/:id/delete", async (c) => {
  const viewer = requireMember(c.get("viewer"));
  const postId = c.req.param("id");
  await deletePost({ userId: viewer.profile.userId, role: viewer.role }, postId);
  setFlash(c, "Memoire deleted.");
  return c.redirect("/memoires");
});

app.get("/api/me", async (c) => {
  const viewer = c.get("viewer");
  return c.json({
    authMode: viewer.role === "guest" ? "guest" : "signed_in",
    role: viewer.role,
    profileRequired: viewer.profileRequired,
    profile: viewer.profile,
    user: viewer.authUser,
  });
});

app.on(["GET", "POST", "OPTIONS"], "/api/auth/*", async (c) => {
  if (!authConfigured) {
    return c.json({ error: "Neon Auth is not configured." }, 503);
  }

  const path = c.req.path.replace(/^\/api\/auth\//, "");
  return proxyAuthRequest(c.req.raw, path);
});

app.post("/auth/sign-up", async (c) => {
  if (!authConfigured) {
    setFlash(c, "Set NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET first.");
    return c.redirect("/");
  }

  const body = await c.req.parseBody();
  const inviteCode = String(body.inviteCode ?? "").trim();
  if (!inviteCode || !env.inviteCodes.includes(inviteCode)) {
    setFlash(c, "Invalid invite code.");
    return c.redirect("/");
  }
  const response = await authJson(c.req.raw, "/sign-up/email", {
    method: "POST",
    body: JSON.stringify({
      name: String(body.name ?? ""),
      email: String(body.email ?? ""),
      password: String(body.password ?? ""),
      callbackURL: `${env.APP_URL}/auth/callback?redirectTo=/`,
    }),
  });

  const headers = new Headers({ location: "/" });
  setAuthCookies(response, headers);
  const responseText = await response.text();
  const responseMessage = extractAuthMessage(responseText);

  if (!response.ok) {
    setFlashHeader(headers, responseMessage || "Sign-up failed. Check your Neon Auth email/password settings.");
  } else {
    setFlashHeader(headers, "Account created.");
  }

  return new Response(null, { status: 303, headers });
});

app.post("/auth/sign-in", async (c) => {
  if (!authConfigured) {
    setFlash(c, "Set NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET first.");
    return c.redirect("/");
  }

  const body = await c.req.parseBody();
  const response = await authJson(c.req.raw, "/sign-in/email", {
    method: "POST",
    body: JSON.stringify({
      email: String(body.email ?? ""),
      password: String(body.password ?? ""),
    }),
  });

  const headers = new Headers({ location: "/" });
  setAuthCookies(response, headers);
  const responseText = await response.text();
  const responseMessage = extractAuthMessage(responseText);

  if (!response.ok) {
    setFlashHeader(headers, responseMessage || "Sign-in failed. Check your credentials and Neon Auth origin settings.");
  }

  return new Response(null, { status: 303, headers });
});

app.post("/auth/sign-out", async (c) => {
  if (authConfigured) {
    const response = await authJson(c.req.raw, "/sign-out", {
      method: "POST",
      body: JSON.stringify({}),
    });
    const headers = new Headers({ location: "/" });
    setAuthCookies(response, headers);
    clearAuthCookies(headers);
    return new Response(null, { status: 303, headers });
  }

  return c.redirect("/");
});

app.get("/auth/callback", async (c) => {
  return c.redirect(String(c.req.query("redirectTo") ?? "/"));
});

app.post("/api/invite/redeem", async (c) => {
  const viewer = c.get("viewer");
  if (!viewer.profile) {
    return c.html(`<section id="member-shell"><div class="flash">Sign in first.</div></section>`, 401);
  }

  const body = await c.req.parseBody();
  try {
    const profile = await redeemInviteCode(viewer.profile.userId, String(body.code ?? ""));
    const nextViewer = toViewer(viewer.authUser, profile);
    const reports = nextViewer.role === "admin" ? await listOpenReports() : [];
    return c.html(renderShellForRequest(c, nextViewer, reports));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not redeem that invite code.";
    return c.html(`<section class="flash">${message}</section>`, 400);
  }
});

app.post("/api/profile", async (c) => {
  const viewer = c.get("viewer");
  if (!viewer.profile) {
    return c.html(`<section id="member-shell"><div class="flash">Sign in first.</div></section>`, 401);
  }

  const body = await c.req.parseBody();
  const nickname = String(body.nickname ?? body.displayName ?? "").trim();
  const fullName = String(body.name ?? "").trim();
  const nextDisplayName = nickname || fullName;
  if (!nextDisplayName) {
    return c.html(`<section class="flash">Name or nickname is required.</section>`, 400);
  }
  const profile = await updateProfile(viewer.profile.userId, {
    displayName: nextDisplayName,
    bio: String(body.bio ?? "").trim(),
    profileImageUrl: String(body.profileImageUrl ?? "").trim(),
    instagramUrl: String(body.instagramUrl ?? "").trim(),
    linkedinUrl: String(body.linkedinUrl ?? "").trim(),
  });
  const nextViewer = toViewer(viewer.authUser, profile);
  const reports = nextViewer.role === "admin" ? await listOpenReports() : [];

  return c.html(renderShellForRequest(c, nextViewer, reports));
});

app.post("/api/posts", async (c) => {
  const viewer = requireMember(c.get("viewer"));
  const body = await c.req.parseBody();
  const mergedBody = mergeBodyWithTags(String(body.body ?? ""), String(body.tags ?? ""));
  await createPost(
    viewer.profile.userId,
    mergedBody,
    String(body.imageUrl ?? "").trim(),
    String(body.title ?? "").trim(),
  );
  return c.html(await renderFeedForRequest(c, viewer));
});

app.patch("/api/posts/:id", async (c) => {
  return c.json({ error: "Patch post UI is not implemented yet." }, 501);
});

app.delete("/api/posts/:id", async (c) => {
  return c.json({ error: "Delete post UI is not implemented yet." }, 501);
});

app.post("/api/posts/:id/comments", async (c) => {
  const viewer = requireSignedIn(c.get("viewer"));
  const body = await c.req.parseBody();
  const postId = c.req.param("id");
  await addComment(viewer.profile.userId, postId, String(body.body ?? "").trim());
  return c.html(await renderFeedForRequest(c, viewer, postId));
});

app.patch("/api/comments/:id", async (c) => {
  return c.json({ error: "Patch comment UI is not implemented yet." }, 501);
});

app.delete("/api/comments/:id", async (c) => {
  return c.json({ error: "Delete comment UI is not implemented yet." }, 501);
});

app.post("/api/posts/:id/reactions", async (c) => {
  const viewer = requireSignedIn(c.get("viewer"));
  const postId = c.req.param("id");
  const body = await c.req.parseBody();
  const kind = String(body.kind ?? "heart");
  if (!REACTION_KINDS.includes(kind as (typeof REACTION_KINDS)[number])) {
    return c.html(`<section class="flash">Unsupported emoji reaction.</section>`, 400);
  }
  await toggleReaction(viewer.profile.userId, postId, kind as (typeof REACTION_KINDS)[number]);
  return c.html(await renderFeedForRequest(c, viewer, postId));
});

app.delete("/api/posts/:id/reactions", async (c) => {
  return c.json({ error: "Delete reaction is handled by toggle POST in v1." }, 501);
});

app.post("/api/reports", async (c) => {
  const viewer = requireMember(c.get("viewer"));
  const body = await c.req.parseBody();
  await reportContent(
    viewer.profile.userId,
    String(body.targetType ?? "") as "post" | "comment",
    String(body.targetId ?? ""),
    String(body.reason ?? "Flagged from site"),
  );
  return c.html(`<p class="meta">Report received. Thanks for helping keep the archive safe.</p>`);
});

app.get("/api/admin/reports", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "admin") {
    return c.json({ error: "Admin access required." }, 403);
  }

  return c.json(await listOpenReports());
});

app.post("/api/admin/moderation/:targetType/:targetId", async (c) => {
  const viewer = c.get("viewer");
  if (viewer.role !== "admin") {
    return c.html(`<section id="admin-panel"><div class="flash">Admin access required.</div></section>`, 403);
  }

  const body = await c.req.parseBody();
  await moderateContent(
    c.req.param("targetType") as "post" | "comment",
    c.req.param("targetId"),
    String(body.action ?? "hide") as "hide" | "show" | "delete",
  );

  const reports = await listOpenReports();
  return c.html(`<div id="admin-panel">${memberShell(viewer, reports).match(/<div id="admin-panel">[\s\S]*<\/div>/)?.[0] ?? ""}</div>`);
});

function requireMember(viewer: Viewer) {
  if (!viewer.profile || (viewer.role !== "member" && viewer.role !== "admin") || viewer.profileRequired) {
    throw new Error("Member access required.");
  }
  return viewer as MemberViewer;
}

function requireSignedIn(viewer: Viewer) {
  if (!viewer.profile || viewer.role === "guest") {
    throw new Error("Sign in required.");
  }
  return viewer as Viewer & { profile: NonNullable<Viewer["profile"]> };
}

function setFlash(c: AppContext, message: string) {
  setCookie(c, "flash", message, { path: "/", httpOnly: true, sameSite: "Lax" });
}

function setFlashHeader(headers: Headers, message: string) {
  headers.append("set-cookie", `flash=${encodeURIComponent(message)}; Path=/; HttpOnly; SameSite=Lax`);
}

function extractAuthMessage(responseText: string) {
  try {
    const parsed = JSON.parse(responseText) as { message?: string; code?: string };
    if (parsed?.message) {
      return parsed.code ? `${parsed.message} (${parsed.code})` : parsed.message;
    }
  } catch {
    // ignore non-JSON upstream bodies
  }
  return "";
}

function clearAuthCookies(headers: Headers) {
  const expired = "Max-Age=0; Path=/; HttpOnly; Secure; SameSite=None; Partitioned";
  headers.append("set-cookie", `__Secure-neon-auth.session_token=; ${expired}`);
  headers.append("set-cookie", `__Secure-neon-auth.session_challenge=; ${expired}`);
}

function renderShellForRequest(c: AppContext, viewer: Viewer, reports: Awaited<ReturnType<typeof listOpenReports>>) {
  const currentUrl = c.req.header("hx-current-url") ?? c.req.header("referer") ?? "";
  if (currentUrl.includes("/profile")) {
    return profileRouteShell(viewer, reports);
  }
  return memberShell(viewer, reports);
}

async function renderFeedForRequest(c: AppContext, viewer: Viewer, postId?: string) {
  const currentUrl = c.req.header("hx-current-url") ?? c.req.header("referer") ?? "";
  if (currentUrl.includes("/memoires/view/") || currentUrl.includes("/posts/")) {
    const id =
      postId ??
      currentUrl.split("/memoires/view/")[1]?.split(/[?#]/)[0] ??
      currentUrl.split("/posts/")[1]?.split(/[?#]/)[0];
    if (!id) {
      return `<section id="feed" class="history-empty"><p>Could not resolve this memoire URL.</p></section>`;
    }

    const post = await getPostById(viewer, id);
    if (!post) {
      return `
        <section id="feed" class="history-empty">
          <p>This memoire was removed or is no longer available.</p>
          <a class="button button-secondary" href="/">Back to Latest Memoires</a>
        </section>
      `;
    }

    return singlePostFeed(post, viewer);
  }

  const posts = await listFeed(viewer);
  return feedSection(posts, viewer);
}

function getFlash(c: AppContext) {
  const flash = getCookie(c, "flash");
  if (flash) {
    deleteCookie(c, "flash", { path: "/" });
  }
  return flash;
}

app.onError((error, c) => {
  const message = error instanceof Error ? error.message : "Unexpected server error";
  if (c.req.header("hx-request")) {
    return c.html(`<div class="flash">${message}</div>`, 500);
  }
  setFlash(c, message);
  return c.redirect("/");
});

export default app;

const isDirectRun =
  process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

let server: ServerType | undefined;

if (isDirectRun && !process.env.VERCEL) {
  server = serve({
    fetch: app.fetch,
    port: env.PORT,
  });

  console.log(`Stuy Six running on http://localhost:${env.PORT}`);
}

export { server };
