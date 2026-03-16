CREATE TYPE "public"."member_role" AS ENUM('account_only', 'member', 'admin');
CREATE TYPE "public"."moderation_state" AS ENUM('visible', 'hidden');
CREATE TYPE "public"."report_target_type" AS ENUM('post', 'comment');
CREATE TYPE "public"."reaction_kind" AS ENUM('heart');

CREATE TABLE "user_profiles" (
  "user_id" text PRIMARY KEY NOT NULL,
  "email" text NOT NULL,
  "display_name" text NOT NULL,
  "bio" text,
  "profile_image_url" text,
  "instagram_url" text,
  "linkedin_url" text,
  "role" "member_role" DEFAULT 'account_only' NOT NULL,
  "invite_redeemed_at" timestamp with time zone,
  "profile_completed_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "memory_posts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "author_id" text NOT NULL,
  "body" text NOT NULL,
  "image_url" text,
  "moderation_state" "moderation_state" DEFAULT 'visible' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "post_comments" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "post_id" uuid NOT NULL,
  "author_id" text NOT NULL,
  "body" text NOT NULL,
  "moderation_state" "moderation_state" DEFAULT 'visible' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "post_reactions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "post_id" uuid NOT NULL,
  "user_id" text NOT NULL,
  "kind" "reaction_kind" DEFAULT 'heart' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "post_reports" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "reporter_id" text NOT NULL,
  "target_type" "report_target_type" NOT NULL,
  "target_id" text NOT NULL,
  "reason" text NOT NULL,
  "status" text DEFAULT 'open' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "invite_redemptions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" text NOT NULL,
  "code_hash" text NOT NULL,
  "redeemed_at" timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "memory_posts" ADD CONSTRAINT "memory_posts_author_id_user_profiles_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."user_profiles"("user_id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "post_comments" ADD CONSTRAINT "post_comments_post_id_memory_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."memory_posts"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "post_comments" ADD CONSTRAINT "post_comments_author_id_user_profiles_user_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."user_profiles"("user_id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "post_reactions" ADD CONSTRAINT "post_reactions_post_id_memory_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."memory_posts"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "post_reactions" ADD CONSTRAINT "post_reactions_user_id_user_profiles_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user_profiles"("user_id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "post_reports" ADD CONSTRAINT "post_reports_reporter_id_user_profiles_user_id_fk" FOREIGN KEY ("reporter_id") REFERENCES "public"."user_profiles"("user_id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "invite_redemptions" ADD CONSTRAINT "invite_redemptions_user_id_user_profiles_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user_profiles"("user_id") ON DELETE cascade ON UPDATE no action;

CREATE UNIQUE INDEX "post_reactions_post_user_unique" ON "post_reactions" USING btree ("post_id","user_id");
CREATE UNIQUE INDEX "invite_redemptions_code_hash_unique" ON "invite_redemptions" USING btree ("code_hash");
