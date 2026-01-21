-- Enhanced Schema for SignalFlow - Feedback Intelligence Platform
-- Supports comprehensive PM analytics with Workers AI integration

-- Drop existing table if it exists (for fresh setup)
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS daily_aggregates;
DROP TABLE IF EXISTS theme_definitions;

-- Main feedback table with enhanced fields
CREATE TABLE feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    
    -- Core content
    text TEXT NOT NULL,
    source TEXT NOT NULL,
    user_id TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- AI-derived sentiment analysis
    sentiment_score REAL DEFAULT 0.5,
    sentiment_label TEXT DEFAULT 'NEUTRAL',
    sentiment_confidence REAL DEFAULT 0.8,
    
    -- AI-derived theme analysis
    themes TEXT DEFAULT '["general"]', -- JSON array of themes
    primary_theme TEXT,
    theme_confidence REAL DEFAULT 0.8,
    
    -- Enhanced priority and urgency
    priority TEXT DEFAULT 'medium', -- low, medium, high, critical
    urgency_level TEXT DEFAULT 'medium', -- low, medium, high, critical
    urgency_signals TEXT, -- JSON array of detected signals
    
    -- Value scoring (power users, enterprise feedback)
    value_score TEXT DEFAULT 'medium', -- low, medium, high, critical
    value_signals TEXT, -- JSON array of value indicators
    
    -- Processing metadata
    processed_at TIMESTAMP,
    ai_model_version TEXT DEFAULT 'v1.0',
    
    -- Indexes for fast querying
    INDEX idx_created_at (created_at),
    INDEX idx_source (source),
    INDEX idx_priority (priority),
    INDEX idx_sentiment (sentiment_label),
    INDEX idx_themes (themes),
    INDEX idx_urgency (urgency_level),
    INDEX idx_value (value_score),
    INDEX idx_date_priority (DATE(created_at), priority),
    INDEX idx_date_theme (DATE(created_at), primary_theme)
);

-- Daily aggregates table for fast dashboard queries
CREATE TABLE daily_aggregates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    
    -- Date and scope
    aggregate_date DATE NOT NULL,
    theme_id TEXT, -- NULL for overall aggregates
    source TEXT, -- NULL for all sources
    
    -- Volume metrics
    total_feedback INTEGER DEFAULT 0,
    feedback_delta INTEGER DEFAULT 0, -- Change from previous day
    
    -- Sentiment metrics
    positive_count INTEGER DEFAULT 0,
    negative_count INTEGER DEFAULT 0,
    neutral_count INTEGER DEFAULT 0,
    avg_sentiment REAL DEFAULT 0.5,
    sentiment_delta REAL DEFAULT 0, -- Change from previous day
    
    -- Priority distribution
    critical_count INTEGER DEFAULT 0,
    high_count INTEGER DEFAULT 0,
    medium_count INTEGER DEFAULT 0,
    low_count INTEGER DEFAULT 0,
    
    -- Value distribution
    high_value_count INTEGER DEFAULT 0,
    medium_value_count INTEGER DEFAULT 0,
    low_value_count INTEGER DEFAULT 0,
    
    -- Urgency distribution
    urgent_count INTEGER DEFAULT 0,
    normal_count INTEGER DEFAULT 0,
    
    -- AI-generated insights
    theme_summary TEXT, -- LLM-generated daily summary
    key_insights TEXT, -- JSON array of insights
    
    -- Processing metadata
    computed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Indexes
    INDEX idx_date (aggregate_date),
    INDEX idx_theme (theme_id),
    INDEX idx_source (source),
    UNIQUE (aggregate_date, theme_id, source)
);

-- Theme definitions and metadata
CREATE TABLE theme_definitions (
    id TEXT PRIMARY KEY, -- slug like 'performance'
    
    -- Display information
    display_name TEXT NOT NULL, -- 'Performance Issues'
    description TEXT,
    category TEXT, -- 'technical', 'product', 'business'
    
    -- Hierarchy
    parent_theme_id TEXT,
    level INTEGER DEFAULT 1, -- 1, 2, or 3
    path TEXT, -- 'technical/performance/latency'
    
    -- Keywords and patterns
    keywords TEXT, -- JSON array of associated keywords
    patterns TEXT, -- JSON array of regex patterns
    
    -- Metadata
    is_active BOOLEAN DEFAULT TRUE,
    first_seen DATE,
    last_seen DATE,
    total_mentions INTEGER DEFAULT 0,
    
    -- AI embeddings (for future semantic similarity)
    embedding_vector TEXT, -- JSON array of embedding values
    
    INDEX idx_parent (parent_theme_id),
    INDEX idx_active (is_active),
    INDEX idx_category (category)
);

-- Insert default theme definitions
INSERT INTO theme_definitions (id, display_name, description, category, keywords) VALUES
('performance', 'Performance Issues', 'Speed, latency, and performance concerns', 'technical', '["slow", "fast", "latency", "speed", "performance", "timeout"]'),
('bugs', 'Bug Reports', 'Software defects and errors', 'technical', '["bug", "error", "crash", "broken", "issue", "problem"]'),
('feature-request', 'Feature Requests', 'New feature suggestions and enhancements', 'product', '["feature", "request", "enhancement", "suggestion", "add"]'),
('ui-ux', 'UI/UX Issues', 'User interface and experience feedback', 'product', '["ui", "ux", "interface", "design", "usability"]'),
('documentation', 'Documentation', 'Documentation quality and completeness', 'product', '["docs", "documentation", "guide", "tutorial", "help"]'),
('security', 'Security Concerns', 'Security vulnerabilities and concerns', 'technical', '["security", "vulnerability", "auth", "login", "password"]'),
('api', 'API Issues', 'API functionality and integration problems', 'technical', '["api", "endpoint", "integration", "webhook", "rest"]'),
('mobile', 'Mobile Experience', 'Mobile app and responsive design issues', 'product', '["mobile", "ios", "android", "app", "responsive"]'),
('ai', 'AI Features', 'Artificial intelligence and ML functionality', 'product', '["ai", "ml", "machine learning", "model", "intelligence"]'),
('infrastructure', 'Infrastructure', 'Deployment, scaling, and infrastructure concerns', 'technical', '["infrastructure", "deployment", "scaling", "server", "cloud"]'),
('pricing', 'Pricing Feedback', 'Pricing model and cost concerns', 'business', '["price", "cost", "billing", "expensive", "cheap"]'),
('support', 'Customer Support', 'Support experience and response quality', 'business', '["support", "help", "response", "service", "assistance"]'),
('reliability', 'Reliability Issues', 'System uptime and reliability concerns', 'technical', '["reliability", "uptime", "downtime", "stable", "unstable"]'),
('developer-experience', 'Developer Experience', 'Developer tools and workflow feedback', 'product', '["dx", "developer", "tools", "workflow", "productivity"]'),
('analytics', 'Analytics Features', 'Data analysis and reporting functionality', 'product', '["analytics", "reporting", "data", "metrics", "insights"]'),
('integration', 'Third-party Integrations', 'External service integrations', 'technical', '["integration", "connector", "plugin", "third-party"]'),
('compliance', 'Compliance Requirements', 'Regulatory and compliance needs', 'business', '["compliance", "regulation", "gdpr", "hipaa", "audit"]'),
('scalability', 'Scalability Concerns', 'System scaling and capacity issues', 'technical', '["scale", "capacity", "growth", "limits", "throughput"]');

-- Create views for common queries
CREATE VIEW feedback_summary AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_feedback,
    AVG(sentiment_score) as avg_sentiment,
    COUNT(CASE WHEN priority = 'critical' THEN 1 END) as critical_count,
    COUNT(CASE WHEN priority = 'high' THEN 1 END) as high_count,
    COUNT(CASE WHEN priority = 'medium' THEN 1 END) as medium_count,
    COUNT(CASE WHEN priority = 'low' THEN 1 END) as low_count,
    COUNT(CASE WHEN sentiment_label = 'POSITIVE' THEN 1 END) as positive_count,
    COUNT(CASE WHEN sentiment_label = 'NEGATIVE' THEN 1 END) as negative_count
FROM feedback
GROUP BY DATE(created_at)
ORDER BY date DESC;

CREATE VIEW urgent_feedback AS
SELECT *
FROM feedback
WHERE priority IN ('critical', 'high')
    AND created_at > datetime('now', '-7 days')
ORDER BY 
    CASE priority WHEN 'critical' THEN 1 WHEN 'high' THEN 2 END,
    sentiment_score ASC,
    created_at DESC;

CREATE VIEW high_value_feedback AS
SELECT *
FROM feedback
WHERE value_score IN ('critical', 'high')
    AND created_at > datetime('now', '-30 days')
ORDER BY 
    CASE value_score WHEN 'critical' THEN 1 WHEN 'high' THEN 2 END,
    CASE priority WHEN 'critical' THEN 1 WHEN 'high' THEN 2 WHEN 'medium' THEN 3 END,
    created_at DESC;