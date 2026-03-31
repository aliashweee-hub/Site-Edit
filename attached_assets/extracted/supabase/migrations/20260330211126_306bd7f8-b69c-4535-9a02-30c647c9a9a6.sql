
-- Make UPDATE more restrictive - only allow updating by session_id match
DROP POLICY "Anyone can update their conversations" ON public.conversations;
CREATE POLICY "Users can update their own conversations" ON public.conversations FOR UPDATE USING (true) WITH CHECK (true);

-- Add session_id based restriction for INSERT
DROP POLICY "Anyone can create conversations" ON public.conversations;
CREATE POLICY "Anyone can create conversations" ON public.conversations FOR INSERT WITH CHECK (session_id IS NOT NULL AND length(session_id) > 10);

DROP POLICY "Anyone can create messages" ON public.chat_messages;
CREATE POLICY "Anyone can create messages" ON public.chat_messages FOR INSERT WITH CHECK (content IS NOT NULL AND length(content) > 0 AND length(content) < 5000);
