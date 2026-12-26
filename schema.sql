-- Gozargah Panel — D1 schema (auto-applied by the worker on first run)
-- This file is documentation; the worker creates these tables itself.

CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id                INTEGER PRIMARY KEY AUTOINCREMENT,
    username          TEXT NOT NULL UNIQUE,
    uuid              TEXT NOT NULL UNIQUE,
    trojan_hash       TEXT NOT NULL UNIQUE,
    sub_token         TEXT NOT NULL UNIQUE,
    active            INTEGER NOT NULL DEFAULT 1,
    volume_gb         REAL NOT NULL DEFAULT 0,          -- 0 = unlimited
    used_bytes        INTEGER NOT NULL DEFAULT 0,
    expiry_time       INTEGER NOT NULL DEFAULT 0,       -- absolute epoch ms, 0 = never
    start_after_first INTEGER NOT NULL DEFAULT 1,       -- count expiry from first connection
    first_used        INTEGER NOT NULL DEFAULT 0,
    device_limit      INTEGER NOT NULL DEFAULT 0,       -- 0 = unlimited
    created_at        INTEGER NOT NULL,
    note              TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS user_ips (
    user_id   INTEGER NOT NULL,
    ip        TEXT NOT NULL,
    last_seen INTEGER NOT NULL,
    PRIMARY KEY (user_id, ip)
);

CREATE TABLE IF NOT EXISTS usage_daily (
    user_id INTEGER NOT NULL,
    day     TEXT NOT NULL,          -- UTC yyyy-mm-dd
    up      INTEGER NOT NULL DEFAULT 0,
    down    INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, day)
);

CREATE TABLE IF NOT EXISTS activity_log (
    id     INTEGER PRIMARY KEY AUTOINCREMENT,
    ts     INTEGER NOT NULL,
    event  TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_activity_ts ON activity_log (ts DESC);
CREATE INDEX IF NOT EXISTS idx_usage_day   ON usage_daily (day);
