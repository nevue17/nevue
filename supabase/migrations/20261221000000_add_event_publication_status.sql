-- Nevue V1 publication control
-- Prepare this migration for review; do not run it automatically.

ALTER TABLE public.events
  ADD COLUMN publication_status TEXT NOT NULL DEFAULT 'draft';

ALTER TABLE public.events
  ADD CONSTRAINT events_publication_status_check
  CHECK (publication_status IN ('draft', 'published', 'archived'));

DROP POLICY IF EXISTS "Public can read events" ON public.events;

CREATE POLICY "Public can read published events"
  ON public.events
  FOR SELECT
  TO anon
  USING (publication_status = 'published');
