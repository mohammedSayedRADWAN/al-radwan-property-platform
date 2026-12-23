-- Add internal management fields to properties table
ALTER TABLE properties
ADD COLUMN reference_number TEXT,
ADD COLUMN developer_name TEXT,
ADD COLUMN owner_name TEXT,
ADD COLUMN owner_phone TEXT,
ADD COLUMN is_resale BOOLEAN DEFAULT false;
