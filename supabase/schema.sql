-- =============================================
-- AV FELLOWS DASHBOARD - DATABASE SCHEMA
-- Run this in Supabase SQL Editor
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- FELLOWS TABLE
-- =============================================
CREATE TABLE fellows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Admin-set fields (read-only for fellows)
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  location TEXT,
  school TEXT,
  program_year TEXT DEFAULT '2026',
  cohort TEXT,
  start_date DATE,
  end_date DATE,
  
  -- Fellow-editable fields
  profile_picture_url TEXT,
  bio TEXT,
  interests TEXT[], -- Array of interests
  skills TEXT[], -- Array of skills
  linkedin_url TEXT,
  website_url TEXT,
  preferred_contact TEXT DEFAULT 'email',
  availability TEXT DEFAULT 'full', -- 'full', 'some', 'limited'
  timezone TEXT,
  fun_fact TEXT,
  
  -- System fields
  profile_complete INTEGER DEFAULT 0, -- Percentage 0-100
  raise_hand BOOLEAN DEFAULT FALSE,
  
  -- Performance metrics
  active_projects INTEGER DEFAULT 0,
  completed_projects INTEGER DEFAULT 0,
  avg_rating DECIMAL(3,2) DEFAULT 0.00
);

-- =============================================
-- AV TEAM MEMBERS (Submitters)
-- =============================================
CREATE TABLE av_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  team_name TEXT NOT NULL,
  role TEXT,
  projects_submitted INTEGER DEFAULT 0
);

-- =============================================
-- CAPTAINS TABLE
-- =============================================
CREATE TABLE captains (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'Fellows Captain'
);

-- =============================================
-- PROJECTS TABLE
-- =============================================
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Core fields
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  project_type TEXT NOT NULL, -- Research, Sourcing, Company Analysis, etc.
  status TEXT DEFAULT 'draft', -- draft, open, assigned, in-progress, at-risk, completed
  
  -- Dates
  submission_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  assignment_date DATE,
  due_date DATE NOT NULL,
  completed_date DATE,
  
  -- Effort
  effort_level TEXT NOT NULL, -- Light, Medium, Heavy
  estimated_hours INTEGER,
  hours_logged DECIMAL(5,2) DEFAULT 0,
  
  -- People
  sponsor_id UUID REFERENCES av_members(id),
  sponsor_name TEXT,
  sponsor_team TEXT,
  assigned_fellow_ids UUID[], -- Array of fellow IDs
  preferred_fellow_ids UUID[],
  
  -- Metadata
  skills_required TEXT[],
  good_for_new BOOLEAN DEFAULT FALSE,
  priority TEXT DEFAULT 'normal', -- normal, high, urgent
  attachments TEXT[], -- Array of URLs
  notes TEXT,
  
  -- Risk tracking
  risk_reason TEXT
);

-- =============================================
-- PROJECT FEEDBACK TABLE
-- =============================================
CREATE TABLE project_feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  fellow_id UUID REFERENCES fellows(id),
  
  quality_score INTEGER CHECK (quality_score >= 1 AND quality_score <= 5),
  timeliness_score INTEGER CHECK (timeliness_score >= 1 AND timeliness_score <= 5),
  communication_score INTEGER CHECK (communication_score >= 1 AND communication_score <= 5),
  would_request_again BOOLEAN,
  comments TEXT
);

-- =============================================
-- LEARNING MODULES TABLE
-- =============================================
CREATE TABLE learning_modules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE
);

-- =============================================
-- LEARNING RESOURCES TABLE
-- =============================================
CREATE TABLE learning_resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  module_id UUID REFERENCES learning_modules(id) ON DELETE CASCADE,
  
  title TEXT NOT NULL,
  description TEXT,
  resource_type TEXT NOT NULL, -- Reading, Guide, Video, Slide Deck, Case Study, etc.
  duration TEXT, -- e.g., "20 min"
  sort_order INTEGER DEFAULT 0,
  
  -- Content
  file_url TEXT,
  external_url TEXT,
  
  is_active BOOLEAN DEFAULT TRUE
);

-- =============================================
-- FELLOW LEARNING PROGRESS TABLE
-- =============================================
CREATE TABLE fellow_learning_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  fellow_id UUID REFERENCES fellows(id) ON DELETE CASCADE,
  resource_id UUID REFERENCES learning_resources(id) ON DELETE CASCADE,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(fellow_id, resource_id)
);

-- =============================================
-- COMMUNICATIONS TABLE
-- =============================================
CREATE TABLE communications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  from_captain_id UUID REFERENCES captains(id),
  from_name TEXT,
  
  recipient_type TEXT NOT NULL, -- 'all' or 'selected'
  recipient_fellow_ids UUID[], -- NULL if 'all'
  
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  
  send_email BOOLEAN DEFAULT TRUE,
  send_dashboard BOOLEAN DEFAULT TRUE,
  
  status TEXT DEFAULT 'sent', -- draft, sent
  sent_at TIMESTAMP WITH TIME ZONE
);

-- =============================================
-- COMMUNICATION READ RECEIPTS
-- =============================================
CREATE TABLE communication_reads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  communication_id UUID REFERENCES communications(id) ON DELETE CASCADE,
  fellow_id UUID REFERENCES fellows(id) ON DELETE CASCADE,
  read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  UNIQUE(communication_id, fellow_id)
);

-- =============================================
-- EVENTS TABLE
-- =============================================
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  title TEXT NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  event_time TEXT,
  host_name TEXT,
  host_id UUID REFERENCES captains(id),
  
  location TEXT, -- or video link
  is_virtual BOOLEAN DEFAULT TRUE,
  
  is_active BOOLEAN DEFAULT TRUE
);

-- =============================================
-- AI CHAT HISTORY (for Claude integration)
-- =============================================
CREATE TABLE ai_conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  user_id UUID, -- Could be fellow_id, av_member_id, or captain_id
  user_type TEXT, -- 'fellow', 'av', 'captain'
  
  messages JSONB DEFAULT '[]', -- Array of {role, content, timestamp}
  context TEXT, -- What the conversation was about
  
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_sponsor ON projects(sponsor_id);
CREATE INDEX idx_projects_due_date ON projects(due_date);
CREATE INDEX idx_fellows_email ON fellows(email);
CREATE INDEX idx_learning_progress_fellow ON fellow_learning_progress(fellow_id);
CREATE INDEX idx_communications_created ON communications(created_at DESC);

-- =============================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================

-- Enable RLS on all tables
ALTER TABLE fellows ENABLE ROW LEVEL SECURITY;
ALTER TABLE av_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE captains ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE fellow_learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE communication_reads ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;

-- For now, allow all authenticated access (refine later based on auth setup)
-- These policies allow read access to all authenticated users

CREATE POLICY "Allow read access to fellows" ON fellows FOR SELECT USING (true);
CREATE POLICY "Allow read access to av_members" ON av_members FOR SELECT USING (true);
CREATE POLICY "Allow read access to captains" ON captains FOR SELECT USING (true);
CREATE POLICY "Allow read access to projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow read access to feedback" ON project_feedback FOR SELECT USING (true);
CREATE POLICY "Allow read access to modules" ON learning_modules FOR SELECT USING (true);
CREATE POLICY "Allow read access to resources" ON learning_resources FOR SELECT USING (true);
CREATE POLICY "Allow read access to progress" ON fellow_learning_progress FOR SELECT USING (true);
CREATE POLICY "Allow read access to communications" ON communications FOR SELECT USING (true);
CREATE POLICY "Allow read access to events" ON events FOR SELECT USING (true);

-- Allow inserts/updates (refine with proper auth later)
CREATE POLICY "Allow insert on projects" ON projects FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update on projects" ON projects FOR UPDATE USING (true);
CREATE POLICY "Allow insert on feedback" ON project_feedback FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow insert on progress" ON fellow_learning_progress FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow insert on communications" ON communications FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update on fellows" ON fellows FOR UPDATE USING (true);
CREATE POLICY "Allow insert on ai_conversations" ON ai_conversations FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update on ai_conversations" ON ai_conversations FOR UPDATE USING (true);

-- =============================================
-- FUNCTIONS
-- =============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to tables with updated_at
CREATE TRIGGER update_fellows_updated_at
  BEFORE UPDATE ON fellows
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================
-- SEED DATA (Optional - for testing)
-- =============================================

-- Insert sample captains
INSERT INTO captains (name, email, role) VALUES
  ('Jen Parker', 'jen.parker@av.vc', 'Fellows Captain'),
  ('Sarah Mitchell', 'sarah.mitchell@av.vc', 'Fellows Captain');

-- Insert sample learning modules
INSERT INTO learning_modules (name, description, sort_order) VALUES
  ('VC Fundamentals', 'Core concepts of venture capital', 1),
  ('The AVG Model', 'How Alumni Ventures differs from traditional VC', 2),
  ('Customer Personas', 'Understanding LP motivations and Jobs to Be Done', 3),
  ('Products & Funds', 'Alumni funds, specialty funds, and Venture Access', 4),
  ('Sales & Fundraising', 'The AVG funnel and high-tech high-touch approach', 5);
