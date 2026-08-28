ALTER TABLE governance.configuration_baseline_records
    ADD COLUMN IF NOT EXISTS removed BOOLEAN
        NOT NULL
        DEFAULT FALSE;

ALTER TABLE governance.configuration_baseline_records
    ADD COLUMN IF NOT EXISTS removed_at TIMESTAMPTZ;