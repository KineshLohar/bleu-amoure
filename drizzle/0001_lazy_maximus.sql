CREATE TYPE "public"."email_template_category" AS ENUM('NEWSLETTER', 'CAMPAIGN');--> statement-breakpoint
CREATE TABLE "email_templates" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"category" "email_template_category" NOT NULL,
	"description" text,
	"subject" text NOT NULL,
	"previewText" text,
	"html" text NOT NULL,
	"variables" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"isDefault" boolean DEFAULT false NOT NULL,
	"created_by" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "email_templates_slug_unique" UNIQUE("slug")
);
