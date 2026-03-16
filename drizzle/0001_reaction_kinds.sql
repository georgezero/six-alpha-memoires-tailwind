ALTER TYPE "public"."reaction_kind" ADD VALUE IF NOT EXISTS 'laugh';
ALTER TYPE "public"."reaction_kind" ADD VALUE IF NOT EXISTS 'fire';
ALTER TYPE "public"."reaction_kind" ADD VALUE IF NOT EXISTS 'clap';
ALTER TYPE "public"."reaction_kind" ADD VALUE IF NOT EXISTS 'cry';
ALTER TYPE "public"."reaction_kind" ADD VALUE IF NOT EXISTS 'cap';

DROP INDEX IF EXISTS "post_reactions_post_user_unique";
CREATE UNIQUE INDEX IF NOT EXISTS "post_reactions_post_user_kind_unique" ON "post_reactions" USING btree ("post_id","user_id","kind");
