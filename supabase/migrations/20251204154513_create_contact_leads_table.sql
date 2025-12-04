/*
  # Create contact leads table

  1. New Tables
    - `contact_leads`
      - `id` (uuid, primary key) - Unique identifier for each contact
      - `name` (text) - Contact's full name
      - `email` (text) - Contact's email address
      - `whatsapp` (text) - Contact's WhatsApp number
      - `message` (text, optional) - Additional message from contact
      - `created_at` (timestamptz) - Timestamp when lead was created
      - `status` (text) - Lead status (new, contacted, converted)

  2. Security
    - Enable RLS on `contact_leads` table
    - Add policy for inserting contact leads (public access for form submissions)
    - Add policy for authenticated users to view all leads (admin access)

  3. Important Notes
    - Public users can only insert new leads through the form
    - Only authenticated admin users can view and manage leads
*/

CREATE TABLE IF NOT EXISTS contact_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  message text DEFAULT '',
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all leads"
  ON contact_leads
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update lead status"
  ON contact_leads
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_contact_leads_created_at ON contact_leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_leads_status ON contact_leads(status);