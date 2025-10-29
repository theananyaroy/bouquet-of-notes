-- Create advice_notes table
CREATE TABLE public.advice_notes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL CHECK (length(content) <= 200),
  likes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  position_x FLOAT NOT NULL DEFAULT random() * 100,
  position_y FLOAT NOT NULL DEFAULT random() * 100,
  rotation FLOAT NOT NULL DEFAULT (random() * 10 - 5),
  color TEXT NOT NULL DEFAULT 'pastel-pink'
);

-- Enable Row Level Security
ALTER TABLE public.advice_notes ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no authentication required)
CREATE POLICY "Anyone can view advice notes"
ON public.advice_notes
FOR SELECT
USING (true);

CREATE POLICY "Anyone can create advice notes"
ON public.advice_notes
FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can update likes"
ON public.advice_notes
FOR UPDATE
USING (true);

CREATE POLICY "Anyone can delete advice notes"
ON public.advice_notes
FOR DELETE
USING (true);


-- Create index for faster queries
CREATE INDEX idx_advice_notes_created_at ON public.advice_notes(created_at DESC);

-- Enable realtime for live updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.advice_notes;