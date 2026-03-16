import {
  index,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const memberRoleEnum = pgEnum("member_role", ["account_only", "member", "admin"]);
export const moderationStateEnum = pgEnum("moderation_state", ["visible", "hidden"]);
export const reportTargetTypeEnum = pgEnum("report_target_type", ["post", "comment"]);
export const reactionKindEnum = pgEnum("reaction_kind", ["heart", "laugh", "fire", "clap", "cry", "cap"]);

export const userProfiles = pgTable("user_profiles", {
  userId: text("user_id").primaryKey(),
  email: text("email").notNull(),
  displayName: text("display_name").notNull(),
  bio: text("bio"),
  profileImageUrl: text("profile_image_url"),
  instagramUrl: text("instagram_url"),
  linkedinUrl: text("linkedin_url"),
  role: memberRoleEnum("role").notNull().default("account_only"),
  inviteRedeemedAt: timestamp("invite_redeemed_at", { withTimezone: true }),
  profileCompletedAt: timestamp("profile_completed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const memoryPosts = pgTable(
  "memory_posts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    authorId: text("author_id")
      .notNull()
      .references(() => userProfiles.userId, { onDelete: "cascade" }),
    title: text("title"),
    body: text("body").notNull(),
    tags: text("tags"),
    imageUrl: text("image_url"),
    moderationState: moderationStateEnum("moderation_state").notNull().default("visible"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    authorIdx: index("memory_posts_author_idx").on(table.authorId),
  }),
);

export const postComments = pgTable(
  "post_comments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    postId: uuid("post_id")
      .notNull()
      .references(() => memoryPosts.id, { onDelete: "cascade" }),
    authorId: text("author_id")
      .notNull()
      .references(() => userProfiles.userId, { onDelete: "cascade" }),
    body: text("body").notNull(),
    moderationState: moderationStateEnum("moderation_state").notNull().default("visible"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    postIdx: index("post_comments_post_idx").on(table.postId),
  }),
);

export const postReactions = pgTable(
  "post_reactions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    postId: uuid("post_id")
      .notNull()
      .references(() => memoryPosts.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => userProfiles.userId, { onDelete: "cascade" }),
    kind: reactionKindEnum("kind").notNull().default("heart"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    uniqueReaction: uniqueIndex("post_reactions_post_user_kind_unique").on(table.postId, table.userId, table.kind),
  }),
);

export const postReports = pgTable("post_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  reporterId: text("reporter_id")
    .notNull()
    .references(() => userProfiles.userId, { onDelete: "cascade" }),
  targetType: reportTargetTypeEnum("target_type").notNull(),
  targetId: text("target_id").notNull(),
  reason: text("reason").notNull(),
  status: text("status").notNull().default("open"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const inviteRedemptions = pgTable(
  "invite_redemptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => userProfiles.userId, { onDelete: "cascade" }),
    codeHash: text("code_hash").notNull(),
    redeemedAt: timestamp("redeemed_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    uniqueCodeHash: uniqueIndex("invite_redemptions_code_hash_unique").on(table.codeHash),
  }),
);

export type MemberRole = typeof userProfiles.$inferSelect.role;
