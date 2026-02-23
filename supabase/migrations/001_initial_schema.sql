-- ============================================================
-- WishWave.pk — Complete Database Schema
-- Supabase (PostgreSQL) mein yeh run karo
-- ============================================================

-- ===== 1. WISHES TABLE =====
CREATE TABLE IF NOT EXISTS wishes (
  id                UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  wish_id           VARCHAR(12) UNIQUE NOT NULL,
  creator_name      VARCHAR(100),
  recipient_name    VARCHAR(100) NOT NULL,
  relationship_type VARCHAR(50)  NOT NULL,
  security_code     VARCHAR(6)   NOT NULL,
  unlock_time       TIMESTAMPTZ,                              -- Midnight surprise
  is_paid           BOOLEAN      DEFAULT FALSE,
  payment_method    VARCHAR(20),
  payment_status    VARCHAR(20)  DEFAULT 'pending',
  ai_poem           TEXT,
  ai_provider       VARCHAR(20),                             -- claude / gemini / template
  music_track       VARCHAR(50)  DEFAULT 'soft-birthday',
  poem_tone         VARCHAR(20)  DEFAULT 'romantic',
  personal_details  TEXT,
  theme             VARCHAR(30)  DEFAULT 'default',
  view_count        INTEGER      DEFAULT 0,
  created_at        TIMESTAMPTZ  DEFAULT NOW(),
  expires_at        TIMESTAMPTZ  DEFAULT NOW() + INTERVAL '30 days'
);

-- ===== 2. WISH PHOTOS TABLE =====
CREATE TABLE IF NOT EXISTS wish_photos (
  id            UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  wish_id       VARCHAR(12) REFERENCES wishes(wish_id) ON DELETE CASCADE,
  photo_url     TEXT        NOT NULL,
  quote_text    TEXT        NOT NULL DEFAULT '',
  display_order INTEGER     NOT NULL DEFAULT 0,
  is_custom     BOOLEAN     DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ===== 3. WISH MESSAGES (Group Wish) =====
CREATE TABLE IF NOT EXISTS wish_messages (
  id           UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  wish_id      VARCHAR(12) REFERENCES wishes(wish_id) ON DELETE CASCADE,
  sender_name  VARCHAR(100) NOT NULL,
  message_text TEXT         NOT NULL,
  is_approved  BOOLEAN      DEFAULT TRUE,
  created_at   TIMESTAMPTZ  DEFAULT NOW()
);

-- ===== 4. WISH VIEWS (Analytics) =====
CREATE TABLE IF NOT EXISTS wish_views (
  id        UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  wish_id   VARCHAR(12) REFERENCES wishes(wish_id) ON DELETE CASCADE,
  viewed_at TIMESTAMPTZ DEFAULT NOW(),
  viewer_ip VARCHAR(45)
);

-- ===== 5. PAYMENTS TABLE =====
CREATE TABLE IF NOT EXISTS payments (
  id             UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  wish_id        VARCHAR(12) REFERENCES wishes(wish_id) ON DELETE CASCADE,
  amount         INTEGER     NOT NULL,                       -- PKR
  method         VARCHAR(20) NOT NULL,                      -- jazzcash / easypaisa
  transaction_id VARCHAR(100),
  status         VARCHAR(20) DEFAULT 'pending',
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ===== INDEXES (performance ke liye) =====
CREATE INDEX IF NOT EXISTS idx_wishes_wish_id ON wishes(wish_id);
CREATE INDEX IF NOT EXISTS idx_photos_wish_id ON wish_photos(wish_id);
CREATE INDEX IF NOT EXISTS idx_messages_wish_id ON wish_messages(wish_id);
CREATE INDEX IF NOT EXISTS idx_payments_wish_id ON payments(wish_id);

-- ===== RPC FUNCTION (view count increment) =====
CREATE OR REPLACE FUNCTION increment_view_count(p_wish_id VARCHAR)
RETURNS void AS $$
BEGIN
  UPDATE wishes SET view_count = view_count + 1 WHERE wish_id = p_wish_id;
END;
$$ LANGUAGE plpgsql;

-- ===== ROW LEVEL SECURITY (Supabase RLS) =====
-- Anon users sirf public data dekh sakein
ALTER TABLE wishes        ENABLE ROW LEVEL SECURITY;
ALTER TABLE wish_photos   ENABLE ROW LEVEL SECURITY;
ALTER TABLE wish_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments      ENABLE ROW LEVEL SECURITY;

-- Wishes: anon user read kar sake (wish_id se)
CREATE POLICY "Public read wishes" ON wishes
  FOR SELECT USING (true);

-- Photos: anon user read kar sake
CREATE POLICY "Public read photos" ON wish_photos
  FOR SELECT USING (true);

-- Messages: anon user read aur insert kar sake
CREATE POLICY "Public read messages" ON wish_messages
  FOR SELECT USING (is_approved = true);

CREATE POLICY "Public insert messages" ON wish_messages
  FOR INSERT WITH CHECK (true);

-- Service key (backend) ko sab kuch allow
-- Service key automatically RLS bypass karta hai
