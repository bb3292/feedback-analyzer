-- Sample feedback data for demonstration
INSERT INTO feedback (text, source, user_id, sentiment_score, sentiment_label, themes, priority, created_at) VALUES
('The dashboard is really slow, takes 30 seconds to load', 'Discord', 'user1', 0.1, 'NEGATIVE', '["performance"]', 'high', datetime('now', '-2 hours')),
('Love the new features! Great work on the UI improvements', 'Twitter', 'user2', 0.9, 'POSITIVE', '["ui-ux"]', 'low', datetime('now', '-1 hour')),
('Found a critical bug in the payment system', 'Support Ticket', 'user3', 0.05, 'NEGATIVE', '["bugs"]', 'high', datetime('now', '-3 hours')),
('Documentation is confusing, needs better examples', 'GitHub', 'user4', 0.3, 'NEGATIVE', '["documentation"]', 'medium', datetime('now', '-4 hours')),
('Can we get dark mode? It would be amazing', 'Discord', 'user5', 0.8, 'POSITIVE', '["feature-request"]', 'medium', datetime('now', '-30 minutes')),
('The API response time is excellent now', 'Email', 'user6', 0.85, 'POSITIVE', '["performance"]', 'low', datetime('now', '-1 day')),
('Getting timeout errors when uploading large files', 'Support Ticket', 'user7', 0.2, 'NEGATIVE', '["bugs", "performance"]', 'high', datetime('now', '-6 hours')),
('Really appreciate the quick customer support', 'Twitter', 'user8', 0.9, 'POSITIVE', '["general"]', 'low', datetime('now', '-2 days'));