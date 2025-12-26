-- Grosser Database Schema
-- PostgreSQL / Supabase compatible
-- Production-ready schema for MVP

-- =====================================================
-- EXTENSIONS
-- =====================================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- ENUMS
-- =====================================================

CREATE TYPE user_role AS ENUM ('admin', 'member', 'viewer');
CREATE TYPE item_category AS ENUM ('grocery', 'household', 'cosmetics', 'other');
CREATE TYPE notification_type AS ENUM (
  'pre_shopping',
  'shopping_day',
  'item_prediction',
  'missed_shopping',
  'family_invite',
  'system'
);
CREATE TYPE notification_frequency AS ENUM ('always', 'daily', 'weekly', 'never');

-- =====================================================
-- USERS TABLE
-- =====================================================

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone_number VARCHAR(20), -- Optional, for family invites
  password_hash VARCHAR(255), -- NULL if using OAuth only

  -- Profile
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  profile_picture_url TEXT,

  -- Settings
  default_shopping_day INT CHECK (default_shopping_day BETWEEN 0 AND 6), -- 0=Sunday, 6=Saturday
  timezone VARCHAR(50) DEFAULT 'UTC',

  -- OAuth
  google_id VARCHAR(255) UNIQUE,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE,

  -- Soft delete
  deleted_at TIMESTAMP WITH TIME ZONE,

  CONSTRAINT valid_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Indexes for users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_google_id ON users(google_id);
CREATE INDEX idx_users_phone_number ON users(phone_number);
CREATE INDEX idx_users_created_at ON users(created_at);

-- =====================================================
-- FAMILY GROUPS TABLE
-- =====================================================

CREATE TABLE family_groups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,

  -- Creator
  created_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  deleted_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_family_groups_created_by ON family_groups(created_by);

-- =====================================================
-- FAMILY MEMBERS TABLE (Join table)
-- =====================================================

CREATE TABLE family_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_group_id UUID NOT NULL REFERENCES family_groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  role user_role NOT NULL DEFAULT 'member',

  -- Metadata
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  invited_by UUID REFERENCES users(id) ON DELETE SET NULL,

  -- Ensure unique membership
  UNIQUE(family_group_id, user_id)
);

CREATE INDEX idx_family_members_family_group ON family_members(family_group_id);
CREATE INDEX idx_family_members_user ON family_members(user_id);

-- =====================================================
-- SHOPPING ITEMS TABLE
-- =====================================================

CREATE TABLE shopping_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Ownership
  user_id UUID REFERENCES users(id) ON DELETE CASCADE, -- NULL if family item
  family_group_id UUID REFERENCES family_groups(id) ON DELETE CASCADE, -- NULL if personal item

  -- Item details
  name VARCHAR(255) NOT NULL,
  category item_category NOT NULL DEFAULT 'other',
  quantity VARCHAR(50), -- e.g., "2 bottles", "500g" (flexible string)

  -- Status
  is_purchased BOOLEAN DEFAULT FALSE,
  is_pending BOOLEAN DEFAULT TRUE, -- True if on active list

  -- Attribution
  added_by UUID REFERENCES users(id) ON DELETE SET NULL,
  purchased_by UUID REFERENCES users(id) ON DELETE SET NULL,
  purchased_at TIMESTAMP WITH TIME ZONE,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Ensure either user_id OR family_group_id is set
  CONSTRAINT item_ownership_check CHECK (
    (user_id IS NOT NULL AND family_group_id IS NULL) OR
    (user_id IS NULL AND family_group_id IS NOT NULL)
  )
);

CREATE INDEX idx_shopping_items_user ON shopping_items(user_id);
CREATE INDEX idx_shopping_items_family_group ON shopping_items(family_group_id);
CREATE INDEX idx_shopping_items_category ON shopping_items(category);
CREATE INDEX idx_shopping_items_is_pending ON shopping_items(is_pending);
CREATE INDEX idx_shopping_items_created_at ON shopping_items(created_at);

-- =====================================================
-- PURCHASE HISTORY TABLE
-- =====================================================

CREATE TABLE purchase_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Ownership
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  family_group_id UUID REFERENCES family_groups(id) ON DELETE CASCADE,

  -- Item details (denormalized for history)
  item_name VARCHAR(255) NOT NULL,
  category item_category NOT NULL,
  quantity VARCHAR(50),

  -- Purchase details
  purchased_by UUID REFERENCES users(id) ON DELETE SET NULL,
  purchased_at TIMESTAMP WITH TIME ZONE NOT NULL,

  -- AI prediction tracking
  last_purchase_interval_days INT, -- Days since last purchase

  -- Original item reference (may be NULL if item deleted)
  original_item_id UUID REFERENCES shopping_items(id) ON DELETE SET NULL,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Ensure either user_id OR family_group_id is set
  CONSTRAINT history_ownership_check CHECK (
    (user_id IS NOT NULL AND family_group_id IS NULL) OR
    (user_id IS NULL AND family_group_id IS NOT NULL)
  )
);

CREATE INDEX idx_purchase_history_user ON purchase_history(user_id);
CREATE INDEX idx_purchase_history_family_group ON purchase_history(family_group_id);
CREATE INDEX idx_purchase_history_item_name ON purchase_history(item_name);
CREATE INDEX idx_purchase_history_category ON purchase_history(category);
CREATE INDEX idx_purchase_history_purchased_at ON purchase_history(purchased_at);

-- =====================================================
-- NOTIFICATIONS TABLE
-- =====================================================

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Notification details
  type notification_type NOT NULL,
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,

  -- Data payload (JSON for flexibility)
  data JSONB,

  -- Status
  is_read BOOLEAN DEFAULT FALSE,
  is_sent BOOLEAN DEFAULT FALSE,
  sent_at TIMESTAMP WITH TIME ZONE,

  -- Scheduling
  scheduled_for TIMESTAMP WITH TIME ZONE,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);
CREATE INDEX idx_notifications_scheduled_for ON notifications(scheduled_for);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);

-- =====================================================
-- NOTIFICATION PREFERENCES TABLE
-- =====================================================

CREATE TABLE notification_preferences (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Global settings
  notifications_enabled BOOLEAN DEFAULT TRUE,

  -- Per-type settings
  pre_shopping_enabled BOOLEAN DEFAULT TRUE,
  shopping_day_enabled BOOLEAN DEFAULT TRUE,
  item_prediction_enabled BOOLEAN DEFAULT TRUE,
  missed_shopping_enabled BOOLEAN DEFAULT TRUE,
  family_invite_enabled BOOLEAN DEFAULT TRUE,
  system_enabled BOOLEAN DEFAULT TRUE,

  -- Frequency settings
  frequency notification_frequency DEFAULT 'always',

  -- Quiet hours
  quiet_hours_enabled BOOLEAN DEFAULT FALSE,
  quiet_hours_start TIME, -- e.g., '22:00:00'
  quiet_hours_end TIME,   -- e.g., '08:00:00'

  -- Device tokens (for push notifications)
  device_tokens JSONB DEFAULT '[]'::jsonb, -- Array of device tokens

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_notification_preferences_user ON notification_preferences(user_id);

-- =====================================================
-- FAMILY INVITES TABLE
-- =====================================================

CREATE TABLE family_invites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_group_id UUID NOT NULL REFERENCES family_groups(id) ON DELETE CASCADE,

  -- Invite details
  invited_phone_number VARCHAR(20) NOT NULL,
  invited_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'member',

  -- Invite token (for SMS link)
  invite_token VARCHAR(64) UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(32), 'hex'),

  -- Status
  is_accepted BOOLEAN DEFAULT FALSE,
  accepted_by UUID REFERENCES users(id) ON DELETE SET NULL,
  accepted_at TIMESTAMP WITH TIME ZONE,

  -- Expiration
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '7 days'),

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_family_invites_family_group ON family_invites(family_group_id);
CREATE INDEX idx_family_invites_phone_number ON family_invites(invited_phone_number);
CREATE INDEX idx_family_invites_token ON family_invites(invite_token);
CREATE INDEX idx_family_invites_expires_at ON family_invites(expires_at);

-- =====================================================
-- AI PREDICTIONS TABLE
-- =====================================================

CREATE TABLE ai_predictions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- Ownership
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  family_group_id UUID REFERENCES family_groups(id) ON DELETE CASCADE,

  -- Prediction details
  item_name VARCHAR(255) NOT NULL,
  category item_category NOT NULL,

  -- Prediction data
  average_interval_days NUMERIC(10, 2) NOT NULL, -- Average days between purchases
  last_purchase_date DATE NOT NULL,
  predicted_run_out_date DATE NOT NULL,
  confidence_score NUMERIC(3, 2) CHECK (confidence_score BETWEEN 0 AND 1), -- 0.0 to 1.0

  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  was_shown BOOLEAN DEFAULT FALSE,
  was_actioned BOOLEAN DEFAULT FALSE, -- User added item based on prediction

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Ensure either user_id OR family_group_id is set
  CONSTRAINT prediction_ownership_check CHECK (
    (user_id IS NOT NULL AND family_group_id IS NULL) OR
    (user_id IS NULL AND family_group_id IS NOT NULL)
  )
);

CREATE INDEX idx_ai_predictions_user ON ai_predictions(user_id);
CREATE INDEX idx_ai_predictions_family_group ON ai_predictions(family_group_id);
CREATE INDEX idx_ai_predictions_item_name ON ai_predictions(item_name);
CREATE INDEX idx_ai_predictions_predicted_date ON ai_predictions(predicted_run_out_date);
CREATE INDEX idx_ai_predictions_is_active ON ai_predictions(is_active);

-- =====================================================
-- SESSIONS TABLE (for authentication)
-- =====================================================

CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Session details
  token VARCHAR(255) UNIQUE NOT NULL,
  device_info JSONB, -- Device type, OS, app version

  -- Expiration
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_sessions_user ON sessions(user_id);
CREATE INDEX idx_sessions_token ON sessions(token);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);

-- =====================================================
-- AUDIT LOG (optional, for compliance)
-- =====================================================

CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,

  -- Action details
  action VARCHAR(100) NOT NULL, -- e.g., 'user.login', 'item.created'
  entity_type VARCHAR(50), -- e.g., 'shopping_item', 'family_group'
  entity_id UUID,

  -- Request metadata
  ip_address INET,
  user_agent TEXT,

  -- Additional data
  metadata JSONB,

  -- Timestamp
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_audit_log_user ON audit_log(user_id);
CREATE INDEX idx_audit_log_action ON audit_log(action);
CREATE INDEX idx_audit_log_created_at ON audit_log(created_at);

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_family_groups_updated_at BEFORE UPDATE ON family_groups
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_shopping_items_updated_at BEFORE UPDATE ON shopping_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notification_preferences_updated_at BEFORE UPDATE ON notification_preferences
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ai_predictions_updated_at BEFORE UPDATE ON ai_predictions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- VIEWS
-- =====================================================

-- Active shopping items with user attribution
CREATE VIEW active_shopping_items AS
SELECT
  si.*,
  u_added.email as added_by_email,
  u_added.first_name || ' ' || u_added.last_name as added_by_name,
  u_purchased.email as purchased_by_email,
  u_purchased.first_name || ' ' || u_purchased.last_name as purchased_by_name
FROM shopping_items si
LEFT JOIN users u_added ON si.added_by = u_added.id
LEFT JOIN users u_purchased ON si.purchased_by = u_purchased.id
WHERE si.is_pending = TRUE AND si.is_purchased = FALSE;

-- Family group members with details
CREATE VIEW family_group_members_view AS
SELECT
  fm.*,
  u.email,
  u.first_name,
  u.last_name,
  u.profile_picture_url,
  fg.name as family_group_name
FROM family_members fm
JOIN users u ON fm.user_id = u.id
JOIN family_groups fg ON fm.family_group_id = fg.id
WHERE u.deleted_at IS NULL;

-- =====================================================
-- SAMPLE DATA (for development)
-- =====================================================

-- Insert sample user
INSERT INTO users (email, first_name, last_name, default_shopping_day)
VALUES ('demo@grosser.app', 'Demo', 'User', 6); -- Shopping day: Saturday

-- Insert notification preferences for sample user
INSERT INTO notification_preferences (user_id)
SELECT id FROM users WHERE email = 'demo@grosser.app';

-- =====================================================
-- COMMENTS
-- =====================================================

COMMENT ON TABLE users IS 'User accounts with authentication and profile information';
COMMENT ON TABLE family_groups IS 'Family shopping groups for shared lists';
COMMENT ON TABLE family_members IS 'Join table linking users to family groups with roles';
COMMENT ON TABLE shopping_items IS 'Shopping items (personal or family-shared)';
COMMENT ON TABLE purchase_history IS 'Historical record of all purchases for AI predictions';
COMMENT ON TABLE notifications IS 'User notifications (push and in-app)';
COMMENT ON TABLE notification_preferences IS 'Per-user notification settings';
COMMENT ON TABLE family_invites IS 'Pending family group invitations via SMS';
COMMENT ON TABLE ai_predictions IS 'AI-generated predictions for items running low';
COMMENT ON TABLE sessions IS 'User session management for authentication';
COMMENT ON TABLE audit_log IS 'Audit trail for compliance and security';
