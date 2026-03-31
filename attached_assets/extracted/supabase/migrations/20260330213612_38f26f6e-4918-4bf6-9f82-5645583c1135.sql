
-- Services table
CREATE TABLE public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  image_url text,
  items jsonb DEFAULT '[]'::jsonb,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view active services" ON public.services FOR SELECT USING (is_active = true);
CREATE POLICY "Authenticated users can manage services" ON public.services FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Design requests table
CREATE TABLE public.design_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  description text NOT NULL DEFAULT '',
  material_type text NOT NULL DEFAULT 'خشب',
  dimensions text,
  image_url text,
  status text NOT NULL DEFAULT 'جديد',
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.design_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can create design requests" ON public.design_requests FOR INSERT WITH CHECK (
  name IS NOT NULL AND length(name) > 0 AND length(name) < 200
  AND phone IS NOT NULL AND length(phone) > 5
);
CREATE POLICY "Authenticated users can view all requests" ON public.design_requests FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can update requests" ON public.design_requests FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- Contact messages table
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can create contact messages" ON public.contact_messages FOR INSERT WITH CHECK (
  name IS NOT NULL AND length(name) > 0
  AND message IS NOT NULL AND length(message) > 0 AND length(message) < 5000
);
CREATE POLICY "Authenticated users can view messages" ON public.contact_messages FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can update messages" ON public.contact_messages FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- Reviews table
CREATE TABLE public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rating integer NOT NULL DEFAULT 5,
  comment text NOT NULL,
  is_approved boolean DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view approved reviews" ON public.reviews FOR SELECT USING (is_approved = true);
CREATE POLICY "Anyone can submit reviews" ON public.reviews FOR INSERT WITH CHECK (
  name IS NOT NULL AND length(name) > 0
  AND comment IS NOT NULL AND length(comment) > 0 AND length(comment) < 2000
  AND rating >= 1 AND rating <= 5
);
CREATE POLICY "Authenticated users can view all reviews" ON public.reviews FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can update reviews" ON public.reviews FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Authenticated users can delete reviews" ON public.reviews FOR DELETE TO authenticated USING (true);

-- Gallery items table
CREATE TABLE public.gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL DEFAULT 'نجارة',
  image_url text NOT NULL,
  description text,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.gallery_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view active gallery items" ON public.gallery_items FOR SELECT USING (is_active = true);
CREATE POLICY "Authenticated users can manage gallery" ON public.gallery_items FOR ALL TO authenticated USING (true) WITH CHECK (true);
