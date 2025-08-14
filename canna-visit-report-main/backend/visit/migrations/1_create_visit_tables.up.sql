CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE visit_report (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id UUID NOT NULL,
  rep_user_id TEXT NOT NULL,
  status TEXT CHECK (status IN ('Draft','Submitted')) DEFAULT 'Draft',
  visit_date DATE NOT NULL,
  notes TEXT,
  follow_up_required BOOLEAN DEFAULT FALSE,
  follow_up_text TEXT,
  follow_up_due DATE,
  score NUMERIC(5,2),
  duration_minutes INTEGER,
  visit_purpose TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE visit_media (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  visit_id UUID REFERENCES visit_report(id) ON DELETE CASCADE,
  kind TEXT CHECK (kind IN ('shelf','promo','store','signature','other')),
  file_key TEXT NOT NULL,
  caption TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE visit_visibility (
  visit_id UUID PRIMARY KEY REFERENCES visit_report(id) ON DELETE CASCADE,
  liquids_pct_organic NUMERIC(5,2),
  liquids_pct_mineral NUMERIC(5,2),
  purchase_est_k NUMERIC(10,2),
  canna_liquids_pct NUMERIC(5,2),
  canna_substrates_pct NUMERIC(5,2),
  trend_overall TEXT,
  trend_overall_pct NUMERIC(6,2),
  trend_liquids TEXT,
  trend_liquids_pct NUMERIC(6,2),
  trend_substrates TEXT,
  trend_substrates_pct NUMERIC(6,2),
  german_liquid_pct NUMERIC(5,2),
  european_liquid_pct NUMERIC(5,2),
  employees_total INTEGER,
  employees_s INTEGER,
  employees_m INTEGER,
  employees_l INTEGER,
  employees_xl INTEGER,
  employees_xxl INTEGER,
  employees_other INTEGER
);

CREATE TABLE visit_brand_share (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  visit_id UUID REFERENCES visit_report(id) ON DELETE CASCADE,
  category TEXT CHECK (category IN ('liquid','substrate')),
  brand TEXT NOT NULL,
  pct NUMERIC(5,2) NOT NULL
);

CREATE TABLE visit_distributor (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  visit_id UUID REFERENCES visit_report(id) ON DELETE CASCADE,
  region TEXT CHECK (region IN ('german')),
  distributor_name TEXT,
  pct NUMERIC(5,2) NOT NULL
);

CREATE TABLE visit_training (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  visit_id UUID REFERENCES visit_report(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  custom_topic TEXT,
  materials_provided BOOLEAN DEFAULT FALSE,
  materials TEXT[]
);

CREATE TABLE visit_commercial (
  visit_id UUID PRIMARY KEY REFERENCES visit_report(id) ON DELETE CASCADE,
  follow_up_required BOOLEAN DEFAULT FALSE,
  follow_up_description TEXT,
  purchase_commitments TEXT,
  special_agreements TEXT,
  competitors_present BOOLEAN DEFAULT FALSE,
  competitor_details TEXT
);

CREATE TABLE visit_photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  visit_id UUID REFERENCES visit_report(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  file_type TEXT,
  file_data BYTEA,
  uploaded_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE visit_signature (
  visit_id UUID PRIMARY KEY REFERENCES visit_report(id) ON DELETE CASCADE,
  signature_data TEXT NOT NULL,
  signed_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE audit_log (
  id BIGSERIAL PRIMARY KEY,
  actor TEXT,
  action TEXT,
  entity TEXT,
  entity_id TEXT,
  details JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_visit_report_shop_id ON visit_report(shop_id);
CREATE INDEX idx_visit_report_rep_user_id ON visit_report(rep_user_id);
CREATE INDEX idx_visit_report_status ON visit_report(status);
CREATE INDEX idx_visit_report_visit_date ON visit_report(visit_date);
CREATE INDEX idx_visit_media_visit_id ON visit_media(visit_id);
CREATE INDEX idx_visit_brand_share_visit_id ON visit_brand_share(visit_id);
CREATE INDEX idx_visit_distributor_visit_id ON visit_distributor(visit_id);
CREATE INDEX idx_visit_training_visit_id ON visit_training(visit_id);
CREATE INDEX idx_visit_photos_visit_id ON visit_photos(visit_id);
CREATE INDEX idx_audit_log_entity ON audit_log(entity, entity_id);
