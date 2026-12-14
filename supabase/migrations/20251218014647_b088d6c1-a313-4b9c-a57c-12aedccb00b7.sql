-- 1. Payment/Checkout tables (no Stripe, just tracking)
CREATE TABLE IF NOT EXISTS public.checkout_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  retreat_id UUID REFERENCES public.retreats(id),
  session_id UUID REFERENCES public.retreat_sessions(id),
  room_id UUID REFERENCES public.retreat_rooms(id),
  guest_name TEXT NOT NULL,
  guest_email TEXT NOT NULL,
  guest_phone TEXT,
  num_guests INTEGER DEFAULT 1,
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  discount_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  payment_method TEXT, -- 'bank_transfer', 'paypal', 'cash', etc.
  payment_status TEXT DEFAULT 'pending', -- 'pending', 'paid', 'partial', 'refunded'
  deposit_amount DECIMAL(10,2),
  deposit_paid BOOLEAN DEFAULT false,
  special_requests TEXT,
  addons JSONB DEFAULT '[]',
  status TEXT DEFAULT 'pending', -- 'pending', 'confirmed', 'cancelled', 'completed'
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Partner dashboard analytics
CREATE TABLE IF NOT EXISTS public.partner_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES public.organizations(id),
  date DATE NOT NULL,
  views INTEGER DEFAULT 0,
  inquiries INTEGER DEFAULT 0,
  bookings INTEGER DEFAULT 0,
  revenue DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(organization_id, date)
);

-- 3. Partner messages/inquiries
CREATE TABLE IF NOT EXISTS public.partner_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID REFERENCES public.organizations(id),
  retreat_id UUID REFERENCES public.retreats(id),
  sender_id UUID REFERENCES auth.users(id),
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread', -- 'unread', 'read', 'replied', 'archived'
  replied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Email notifications log
CREATE TABLE IF NOT EXISTS public.email_notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_email TEXT NOT NULL,
  recipient_name TEXT,
  template_type TEXT NOT NULL, -- 'booking_confirmation', 'inquiry_received', 'welcome', etc.
  subject TEXT NOT NULL,
  body TEXT,
  metadata JSONB DEFAULT '{}',
  status TEXT DEFAULT 'pending', -- 'pending', 'sent', 'failed'
  sent_at TIMESTAMPTZ,
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Search history for analytics
CREATE TABLE IF NOT EXISTS public.search_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  session_id TEXT,
  query TEXT,
  filters JSONB DEFAULT '{}',
  results_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.checkout_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.search_history ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own orders" ON public.checkout_orders FOR SELECT USING (user_id = auth.uid() OR has_role(auth.uid(), 'admin'));
CREATE POLICY "Users can create orders" ON public.checkout_orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own orders" ON public.checkout_orders FOR UPDATE USING (user_id = auth.uid() OR has_role(auth.uid(), 'admin'));

CREATE POLICY "Org owners view analytics" ON public.partner_analytics FOR SELECT USING (
  EXISTS (SELECT 1 FROM organizations o WHERE o.id = organization_id AND o.owner_id = auth.uid()) OR has_role(auth.uid(), 'admin')
);
CREATE POLICY "System inserts analytics" ON public.partner_analytics FOR INSERT WITH CHECK (true);

CREATE POLICY "Org owners view messages" ON public.partner_messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM organizations o WHERE o.id = organization_id AND o.owner_id = auth.uid()) OR has_role(auth.uid(), 'admin')
);
CREATE POLICY "Anyone can send messages" ON public.partner_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Org owners update messages" ON public.partner_messages FOR UPDATE USING (
  EXISTS (SELECT 1 FROM organizations o WHERE o.id = organization_id AND o.owner_id = auth.uid())
);

CREATE POLICY "Admins manage emails" ON public.email_notifications FOR ALL USING (has_role(auth.uid(), 'admin'));
CREATE POLICY "System inserts emails" ON public.email_notifications FOR INSERT WITH CHECK (true);

CREATE POLICY "Users view own search history" ON public.search_history FOR SELECT USING (user_id = auth.uid() OR session_id IS NOT NULL);
CREATE POLICY "Anyone can log searches" ON public.search_history FOR INSERT WITH CHECK (true);

-- Indexes
CREATE INDEX idx_checkout_orders_user ON public.checkout_orders(user_id);
CREATE INDEX idx_checkout_orders_retreat ON public.checkout_orders(retreat_id);
CREATE INDEX idx_partner_analytics_org_date ON public.partner_analytics(organization_id, date);
CREATE INDEX idx_partner_messages_org ON public.partner_messages(organization_id);
CREATE INDEX idx_search_history_created ON public.search_history(created_at DESC);