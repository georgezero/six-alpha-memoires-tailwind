import { createHash } from "node:crypto";

import { and, desc, eq, inArray, sql } from "drizzle-orm";

import { db } from "../db/index.js";
import {
  inviteRedemptions,
  memoryPosts,
  postComments,
  postReactions,
  postReports,
  userProfiles,
  type MemberRole,
} from "../db/schema.js";
import { env } from "../env.js";
import type { AuthUser } from "./auth.js";

export type Viewer = {
  authUser: AuthUser | null;
  profile: typeof userProfiles.$inferSelect | null;
  role: MemberRole | "guest";
  profileRequired: boolean;
};

export const REACTION_KINDS = ["heart", "laugh", "fire", "clap", "cry", "cap"] as const;
export type ReactionKind = (typeof REACTION_KINDS)[number];

function emptyReactionCounts(): Record<ReactionKind, number> {
  return {
    heart: 0,
    laugh: 0,
    fire: 0,
    clap: 0,
    cry: 0,
    cap: 0,
  };
}

export type FeedPost = {
  id: string;
  title: string | null;
  body: string;
  tags: string[];
  imageUrl: string | null;
  createdAt: Date;
  moderationState: "visible" | "hidden";
  author: {
    userId: string;
    displayName: string;
    profileImageUrl: string | null;
  };
  reactions: number;
  reactionCounts: Record<ReactionKind, number>;
  reactedKinds: ReactionKind[];
  reactedByViewer: boolean;
  comments: Array<{
    id: string;
    body: string;
    createdAt: Date;
    authorId: string;
    authorName: string;
  }>;
};

function normalizeTags(raw: string | null | undefined) {
  if (!raw) {
    return [];
  }
  const seen = new Set<string>();
  const tags = raw
    .split(/[\s,]+/)
    .map((token) => token.trim())
    .filter(Boolean)
    .map((token) => token.replace(/^#+/, ""))
    .map((token) => token.replace(/[^\w]/g, ""))
    .filter(Boolean)
    .map((token) => `#${token.toLowerCase()}`);
  const deduped: string[] = [];
  for (const tag of tags) {
    if (!seen.has(tag)) {
      seen.add(tag);
      deduped.push(tag);
    }
    if (deduped.length >= 8) {
      break;
    }
  }
  return deduped;
}

function extractBodyTags(rawBody: string) {
  const matches = rawBody.match(/#[A-Za-z0-9_]+/g) ?? [];
  const joined = matches.join(" ");
  return normalizeTags(joined);
}

function isAdminEmail(email: string) {
  return env.adminAllowlist.has(email.toLowerCase());
}

function ensureDisplayName(user: AuthUser) {
  return user.name?.trim() || user.email.split("@")[0] || "Student";
}

export async function ensureUserProfile(user: AuthUser) {
  if (!db) {
    return null;
  }

  const existing = await db.query.userProfiles.findFirst({
    where: eq(userProfiles.userId, user.id),
  });

  if (existing) {
    if (isAdminEmail(user.email) && existing.role !== "admin") {
      const [updated] = await db
        .update(userProfiles)
        .set({
          email: user.email,
          role: "admin",
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, user.id))
        .returning();
      return updated;
    }

    if (existing.email !== user.email) {
      const [updated] = await db
        .update(userProfiles)
        .set({
          email: user.email,
          updatedAt: new Date(),
        })
        .where(eq(userProfiles.userId, user.id))
        .returning();
      return updated;
    }

    return existing;
  }

  const [created] = await db
    .insert(userProfiles)
    .values({
      userId: user.id,
      email: user.email,
      displayName: ensureDisplayName(user),
      profileImageUrl: user.image ?? null,
      role: isAdminEmail(user.email) ? "admin" : "account_only",
    })
    .returning();

  return created;
}

export function toViewer(authUser: AuthUser | null, profile: typeof userProfiles.$inferSelect | null): Viewer {
  const role = authUser && profile ? profile.role : "guest";
  const profileRequired = Boolean(
    authUser &&
      profile &&
      (profile.role === "member" || profile.role === "admin") &&
      !profile.profileCompletedAt,
  );

  return { authUser, profile, role, profileRequired };
}

export async function listFeed(viewer: Viewer): Promise<FeedPost[]> {
  if (!db) {
    return [];
  }

  const posts = await db
    .select({
      id: memoryPosts.id,
      title: memoryPosts.title,
      body: memoryPosts.body,
      tags: memoryPosts.tags,
      imageUrl: memoryPosts.imageUrl,
      createdAt: memoryPosts.createdAt,
      moderationState: memoryPosts.moderationState,
      authorUserId: userProfiles.userId,
      authorDisplayName: userProfiles.displayName,
      authorImageUrl: userProfiles.profileImageUrl,
    })
    .from(memoryPosts)
    .innerJoin(userProfiles, eq(memoryPosts.authorId, userProfiles.userId))
    .where(eq(memoryPosts.moderationState, "visible"))
    .orderBy(desc(memoryPosts.createdAt));

  const postIds = posts.map((post) => post.id);
  const reactions =
    postIds.length === 0
      ? []
      : await db
          .select({
            postId: postReactions.postId,
            kind: postReactions.kind,
            userId: postReactions.userId,
          })
          .from(postReactions)
          .where(inArray(postReactions.postId, postIds));
  const comments =
    postIds.length === 0
      ? []
      : await db
          .select({
            id: postComments.id,
            postId: postComments.postId,
            body: postComments.body,
            createdAt: postComments.createdAt,
            authorId: postComments.authorId,
            authorName: userProfiles.displayName,
          })
          .from(postComments)
          .innerJoin(userProfiles, eq(postComments.authorId, userProfiles.userId))
          .where(
            and(
              inArray(postComments.postId, postIds),
              eq(postComments.moderationState, "visible"),
            ),
          )
          .orderBy(postComments.createdAt);

  return posts.map((post) => ({
    ...(() => {
      const reactionCounts = emptyReactionCounts();
      const reactedKinds: ReactionKind[] = [];
      for (const reaction of reactions) {
        if (reaction.postId !== post.id) {
          continue;
        }
        reactionCounts[reaction.kind] += 1;
        if (viewer.profile?.userId === reaction.userId && !reactedKinds.includes(reaction.kind)) {
          reactedKinds.push(reaction.kind);
        }
      }
      return {
        reactionCounts,
        reactedKinds,
        reactions: REACTION_KINDS.reduce((sum, kind) => sum + reactionCounts[kind], 0),
        reactedByViewer: reactedKinds.length > 0,
      };
    })(),
    id: post.id,
    title: post.title,
    body: post.body,
    tags: (() => {
      const stored = normalizeTags(post.tags);
      return stored.length > 0 ? stored : extractBodyTags(post.body);
    })(),
    imageUrl: post.imageUrl,
    createdAt: post.createdAt,
    moderationState: post.moderationState,
    author: {
      userId: post.authorUserId,
      displayName: post.authorDisplayName,
      profileImageUrl: post.authorImageUrl,
    },
    comments: comments
      .filter((comment) => comment.postId === post.id)
      .map((comment) => ({
        id: comment.id,
        body: comment.body,
        createdAt: comment.createdAt,
        authorId: comment.authorId,
        authorName: comment.authorName,
      })),
  }));
}

export async function getPostById(viewer: Viewer, postId: string): Promise<FeedPost | null> {
  if (!db) {
    return null;
  }

  const rows = await db
    .select({
      id: memoryPosts.id,
      title: memoryPosts.title,
      body: memoryPosts.body,
      tags: memoryPosts.tags,
      imageUrl: memoryPosts.imageUrl,
      createdAt: memoryPosts.createdAt,
      moderationState: memoryPosts.moderationState,
      authorUserId: userProfiles.userId,
      authorDisplayName: userProfiles.displayName,
      authorImageUrl: userProfiles.profileImageUrl,
    })
    .from(memoryPosts)
    .innerJoin(userProfiles, eq(memoryPosts.authorId, userProfiles.userId))
    .where(and(eq(memoryPosts.id, postId), eq(memoryPosts.moderationState, "visible")))
    .limit(1);

  const post = rows[0];
  if (!post) {
    return null;
  }
  const reactions = await db
    .select({
      kind: postReactions.kind,
      userId: postReactions.userId,
    })
    .from(postReactions)
    .where(eq(postReactions.postId, post.id));

  const comments = await db
    .select({
      id: postComments.id,
      body: postComments.body,
      createdAt: postComments.createdAt,
      authorId: postComments.authorId,
      authorName: userProfiles.displayName,
    })
    .from(postComments)
    .innerJoin(userProfiles, eq(postComments.authorId, userProfiles.userId))
    .where(and(eq(postComments.postId, post.id), eq(postComments.moderationState, "visible")))
    .orderBy(postComments.createdAt);

  const reactionCounts = emptyReactionCounts();
  const reactedKinds: ReactionKind[] = [];
  for (const reaction of reactions) {
    reactionCounts[reaction.kind] += 1;
    if (viewer.profile?.userId === reaction.userId && !reactedKinds.includes(reaction.kind)) {
      reactedKinds.push(reaction.kind);
    }
  }

  return {
    id: post.id,
    title: post.title,
    body: post.body,
    tags: (() => {
      const stored = normalizeTags(post.tags);
      return stored.length > 0 ? stored : extractBodyTags(post.body);
    })(),
    imageUrl: post.imageUrl,
    createdAt: post.createdAt,
    moderationState: post.moderationState,
    author: {
      userId: post.authorUserId,
      displayName: post.authorDisplayName,
      profileImageUrl: post.authorImageUrl,
    },
    reactions: REACTION_KINDS.reduce((sum, kind) => sum + reactionCounts[kind], 0),
    reactionCounts,
    reactedKinds,
    reactedByViewer: reactedKinds.length > 0,
    comments: comments.map((comment) => ({
      id: comment.id,
      body: comment.body,
      createdAt: comment.createdAt,
      authorId: comment.authorId,
      authorName: comment.authorName,
    })),
  };
}

export async function createPost(userId: string, body: string, imageUrl?: string, title?: string, tags?: string[]) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  const [created] = await db
    .insert(memoryPosts)
    .values({
      authorId: userId,
      title: title?.trim() ? title.trim() : null,
      body,
      tags: tags && tags.length > 0 ? normalizeTags(tags.join(" ")).join(" ") : null,
      imageUrl: imageUrl || null,
    })
    .returning();

  return created;
}

export async function updatePost(
  actor: { userId: string; role: MemberRole },
  postId: string,
  fields: { body: string; imageUrl?: string; title?: string; tags?: string[] },
) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  const existing = await db.query.memoryPosts.findFirst({
    where: eq(memoryPosts.id, postId),
  });
  if (!existing) {
    throw new Error("Memoire not found.");
  }
  if (actor.role !== "admin" && existing.authorId !== actor.userId) {
    throw new Error("Only the author can edit this memoire.");
  }

  const [updated] = await db
    .update(memoryPosts)
    .set({
      title: fields.title?.trim() ? fields.title.trim() : null,
      body: fields.body,
      tags: fields.tags && fields.tags.length > 0 ? normalizeTags(fields.tags.join(" ")).join(" ") : null,
      imageUrl: fields.imageUrl?.trim() ? fields.imageUrl.trim() : null,
      updatedAt: new Date(),
    })
    .where(eq(memoryPosts.id, postId))
    .returning();

  return updated;
}

export async function deletePost(actor: { userId: string; role: MemberRole }, postId: string) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  const existing = await db.query.memoryPosts.findFirst({
    where: eq(memoryPosts.id, postId),
  });
  if (!existing) {
    throw new Error("Memoire not found.");
  }
  if (actor.role !== "admin" && existing.authorId !== actor.userId) {
    throw new Error("Only the author can delete this memoire.");
  }

  await db.delete(memoryPosts).where(eq(memoryPosts.id, postId));
}

export async function updateProfile(
  userId: string,
  fields: {
    displayName: string;
    bio?: string;
    profileImageUrl?: string;
    instagramUrl?: string;
    linkedinUrl?: string;
  },
) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  const [updated] = await db
    .update(userProfiles)
    .set({
      ...fields,
      profileCompletedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(userProfiles.userId, userId))
    .returning();

  return updated;
}

export async function redeemInviteCode(userId: string, code: string) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  const normalized = code.trim();
  if (!normalized || !env.inviteCodes.includes(normalized)) {
    throw new Error("That invite code is not valid.");
  }

  const existingProfile = await db.query.userProfiles.findFirst({
    where: eq(userProfiles.userId, userId),
  });
  if (existingProfile?.role === "member" || existingProfile?.role === "admin") {
    return existingProfile;
  }

  // For now class invite codes are shared and reusable, not one-time global codes.
  // Keep the audit table optional instead of blocking later members.
  const codeHash = createHash("sha256").update(normalized).digest("hex");
  await db
    .insert(inviteRedemptions)
    .values({
      userId,
      codeHash,
    })
    .onConflictDoNothing();

  const nextRole: MemberRole = "member";

  const [profile] = await db
    .update(userProfiles)
    .set({
      role: nextRole,
      inviteRedeemedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(userProfiles.userId, userId))
    .returning();

  return profile;
}

export async function addComment(userId: string, postId: string, body: string) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  await db.insert(postComments).values({
    authorId: userId,
    postId,
    body,
  });
}

export async function toggleReaction(userId: string, postId: string, kind: ReactionKind) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  const existing = await db.query.postReactions.findFirst({
    where: and(eq(postReactions.postId, postId), eq(postReactions.userId, userId), eq(postReactions.kind, kind)),
  });

  if (existing) {
    await db.delete(postReactions).where(eq(postReactions.id, existing.id));
    return false;
  }

  await db.insert(postReactions).values({
    postId,
    userId,
    kind,
  });
  return true;
}

export async function reportContent(
  reporterId: string,
  targetType: "post" | "comment",
  targetId: string,
  reason: string,
) {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  await db.insert(postReports).values({
    reporterId,
    targetType,
    targetId,
    reason,
  });
}

export async function listOpenReports() {
  if (!db) {
    return [];
  }

  return db.query.postReports.findMany({
    where: eq(postReports.status, "open"),
    orderBy: desc(postReports.createdAt),
  });
}

export async function moderateContent(targetType: "post" | "comment", targetId: string, action: "hide" | "show" | "delete") {
  if (!db) {
    throw new Error("Database is not configured.");
  }

  if (targetType === "post") {
    if (action === "delete") {
      await db.delete(memoryPosts).where(eq(memoryPosts.id, targetId));
    } else {
      await db
        .update(memoryPosts)
        .set({
          moderationState: action === "hide" ? "hidden" : "visible",
          updatedAt: new Date(),
        })
        .where(eq(memoryPosts.id, targetId));
    }
  } else {
    if (action === "delete") {
      await db.delete(postComments).where(eq(postComments.id, targetId));
    } else {
      await db
        .update(postComments)
        .set({
          moderationState: action === "hide" ? "hidden" : "visible",
          updatedAt: new Date(),
        })
        .where(eq(postComments.id, targetId));
    }
  }

  await db
    .update(postReports)
    .set({
      status: action === "show" ? "reviewed" : action,
    })
    .where(and(eq(postReports.targetType, targetType), eq(postReports.targetId, targetId), eq(postReports.status, "open")));
}
