-- D1 Database Schema for Feedback Analyzer
-- Run this to set up your database: wrangler d1 execute feedback-db --file=schema.sql

CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    source TEXT NOT NULL,
    user_id TEXT,
    sentiment_score REAL,
    sentiment_label TEXT,
    themes TEXT, -- JSON array of themes
    priority TEXT CHECK(priority IN ('low', 'medium', 'high')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_feedback_created_at ON feedback(created_at);
CREATE INDEX IF NOT EXISTS idx_feedback_priority ON feedback(priority);
CREATE INDEX IF NOT EXISTS idx_feedback_sentiment ON feedback(sentiment_label);
CREATE INDEX IF NOT EXISTS idx_feedback_source ON feedback(source);