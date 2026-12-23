-- CreateEnum
CREATE TYPE "ServiceCategory" AS ENUM ('TECHNOLOGY', 'AI_AUTOMATION', 'DIGITAL', 'UNSURE');

-- CreateEnum
CREATE TYPE "EnquiryStatus" AS ENUM ('NEW', 'IN_REVIEW', 'CLOSED');

-- CreateEnum
CREATE TYPE "NotifyStatus" AS ENUM ('PENDING', 'SENT', 'FAILED');

-- CreateEnum
CREATE TYPE "CustomerConfirmStatus" AS ENUM ('SKIPPED', 'PENDING', 'SENT', 'FAILED');

-- CreateTable
CREATE TABLE "enquiries" (
    "id" UUID NOT NULL,
    "reference" VARCHAR(20) NOT NULL,
    "full_name" VARCHAR(120) NOT NULL,
    "business_email" VARCHAR(254) NOT NULL,
    "project_description" VARCHAR(4000) NOT NULL,
    "company_name" VARCHAR(160),
    "country" VARCHAR(80),
    "phone" VARCHAR(32),
    "service_category" "ServiceCategory",
    "privacy_consent" BOOLEAN NOT NULL,
    "ip_hash" VARCHAR(64) NOT NULL,
    "submission_fingerprint" VARCHAR(64) NOT NULL,
    "status" "EnquiryStatus" NOT NULL DEFAULT 'NEW',
    "notify_status" "NotifyStatus" NOT NULL DEFAULT 'PENDING',
    "notify_attempts" INTEGER NOT NULL DEFAULT 0,
    "last_notify_error" VARCHAR(200),
    "last_notify_at" TIMESTAMP(3),
    "customer_confirm_status" "CustomerConfirmStatus" NOT NULL DEFAULT 'SKIPPED',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "rate_limit_buckets" (
    "key" VARCHAR(80) NOT NULL,
    "count" INTEGER NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "rate_limit_buckets_pkey" PRIMARY KEY ("key")
);

-- CreateIndex
CREATE UNIQUE INDEX "enquiries_reference_key" ON "enquiries"("reference");

-- CreateIndex
CREATE INDEX "enquiries_business_email_idx" ON "enquiries"("business_email");

-- CreateIndex
CREATE INDEX "enquiries_created_at_idx" ON "enquiries"("created_at");

-- CreateIndex
CREATE INDEX "enquiries_notify_status_idx" ON "enquiries"("notify_status");

-- CreateIndex
CREATE INDEX "enquiries_submission_fingerprint_created_at_idx" ON "enquiries"("submission_fingerprint", "created_at");

-- CreateIndex
CREATE INDEX "rate_limit_buckets_expires_at_idx" ON "rate_limit_buckets"("expires_at");
