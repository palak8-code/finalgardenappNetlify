-- Drop the activity_logs table (unused)
DROP TABLE IF EXISTS public.activity_logs;

-- Drop the activity_status enum (only used by activity_logs)
DROP TYPE IF EXISTS public.activity_status;