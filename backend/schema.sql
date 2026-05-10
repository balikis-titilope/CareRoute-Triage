CREATE TYPE user_role AS ENUM ('patient', 'admin', 'provider', 'supervisor');
CREATE TYPE triage_status AS ENUM ('RED', 'YELLOW', 'GREEN', 'BLACK');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed');

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role user_role NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE providers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(255) NOT NULL,
  specialties TEXT[] NOT NULL,
  states_licensed TEXT[] NOT NULL,
  insurance_supported TEXT[] NOT NULL,
  service_types TEXT[] NOT NULL,
  availability JSONB NOT NULL,
  calendly_url VARCHAR(255),
  active BOOLEAN DEFAULT true
);

CREATE TABLE intakes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  raw_response_json JSONB NOT NULL,
  structured_output_json JSONB,
  triage_category triage_status,
  triage_reason TEXT,
  assigned_provider_id UUID REFERENCES providers(id),
  booking_status booking_status DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  intake_id UUID REFERENCES intakes(id),
  provider_id UUID REFERENCES providers(id),
  booking_platform VARCHAR(50) DEFAULT 'calendly',
  external_booking_id VARCHAR(255),
  scheduled_time TIMESTAMP WITH TIME ZONE,
  status booking_status DEFAULT 'pending'
);

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  action VARCHAR(255) NOT NULL,
  entity_type VARCHAR(255) NOT NULL,
  entity_id UUID NOT NULL,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
