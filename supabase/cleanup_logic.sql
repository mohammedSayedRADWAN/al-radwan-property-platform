-- SQL Cleanup Logic for Properties
-- Logic: Mark properties as deleted if they are 'sold' or older than one year.

-- 1. One-time clean up query
UPDATE properties
SET is_deleted = true
WHERE 
    status = 'sold' 
    OR 
    created_at < (CURRENT_DATE - INTERVAL '1 year');

-- 2. Automated Scheduling (using pg_cron)
-- This ensures the logic runs every day at midnight without manual intervention.

CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Unschedule if exists to avoid duplicates
SELECT cron.unschedule('cleanup-sold-and-old-properties');

-- Schedule the job
SELECT cron.schedule(
    'cleanup-sold-and-old-properties', 
    '0 0 * * *', 
    $$ 
    UPDATE properties 
    SET is_deleted = true 
    WHERE status = 'sold' 
    OR created_at < (CURRENT_DATE - INTERVAL '1 year');
    $$
);
