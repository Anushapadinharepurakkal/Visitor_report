CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE shop (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  address_line1 TEXT,
  address_line2 TEXT,
  city TEXT,
  zip TEXT,
  country TEXT,
  region TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE contact (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id UUID REFERENCES shop(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT,
  phone TEXT,
  title TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_shop_name ON shop(name);
CREATE INDEX idx_shop_region ON shop(region);
CREATE INDEX idx_contact_shop_id ON contact(shop_id);
