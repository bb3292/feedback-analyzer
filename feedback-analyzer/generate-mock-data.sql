-- Enhanced Mock Data Generator - 100+ realistic feedback entries with AI-derived fields
-- Clear existing data first
DELETE FROM feedback;
DELETE FROM daily_aggregates;

-- Performance & Speed Issues (25 entries) with enhanced AI fields
INSERT INTO feedback (
    text, source, user_id, sentiment_score, sentiment_label, themes, 
    priority, urgency_level, value_score, primary_theme, created_at
) VALUES
('Dashboard takes 45 seconds to load, this is unacceptable for production', 'Support Ticket', 'enterprise_user_001', 0.05, 'NEGATIVE', '["performance", "dashboard"]', 'critical', 'critical', 'critical', 'performance', datetime('now', '-1 hour')),
('API response times have improved significantly after the latest update', 'Email', 'dev_user_042', 0.85, 'POSITIVE', '["performance", "api"]', 'low', 'low', 'medium', 'performance', datetime('now', '-2 hours')),
('Workers deployment is lightning fast now, great job team!', 'Discord', 'power_user_123', 0.92, 'POSITIVE', '["performance", "deployment"]', 'low', 'low', 'high', 'performance', datetime('now', '-3 hours')),
('Getting timeout errors on large file uploads, need urgent fix', 'GitHub', 'enterprise_user_002', 0.1, 'NEGATIVE', '["performance", "uploads"]', 'high', 'high', 'critical', 'performance', datetime('now', '-4 hours')),
('CDN performance in Asia is terrible, 10+ second load times', 'Support Ticket', 'global_user_001', 0.08, 'NEGATIVE', '["performance", "cdn"]', 'high', 'high', 'high', 'performance', datetime('now', '-5 hours')),
('Love how fast the new search feature is', 'Twitter', 'casual_user_001', 0.88, 'POSITIVE', '["performance", "search"]', 'low', 'low', 'low', 'performance', datetime('now', '-6 hours')),
('Database queries are slow during peak hours', 'Email', 'enterprise_user_003', 0.25, 'NEGATIVE', '["performance", "database"]', 'medium', 'medium', 'critical', 'performance', datetime('now', '-7 hours')),
('Page load speed has doubled since last month, excellent work', 'Discord', 'power_user_124', 0.9, 'POSITIVE', '["performance"]', 'low', 'low', 'high', 'performance', datetime('now', '-8 hours')),
('Mobile app crashes when loading large datasets', 'Support Ticket', 'mobile_user_001', 0.15, 'NEGATIVE', '["performance", "mobile", "bugs"]', 'high', 'high', 'medium', 'performance', datetime('now', '-9 hours')),
('Workers AI inference time is impressive, under 100ms', 'GitHub', 'ai_developer_001', 0.87, 'POSITIVE', '["performance", "ai"]', 'low', 'low', 'high', 'performance', datetime('now', '-10 hours')),
('Slow response times affecting our production deployment', 'Email', 'enterprise_user_004', 0.12, 'NEGATIVE', '["performance", "deployment"]', 'critical', 'critical', 'critical', 'performance', datetime('now', '-11 hours')),
('Cache performance improvements are noticeable', 'Discord', 'dev_user_043', 0.82, 'POSITIVE', '["performance", "cache"]', 'low', 'low', 'medium', 'performance', datetime('now', '-12 hours')),
('Analytics dashboard freezes with large date ranges', 'Support Ticket', 'analytics_user_001', 0.2, 'NEGATIVE', '["performance", "analytics"]', 'medium', 'medium', 'high', 'performance', datetime('now', '-13 hours')),
('Real-time updates are now instant, great improvement', 'Twitter', 'power_user_125', 0.89, 'POSITIVE', '["performance", "realtime"]', 'low', 'low', 'high', 'performance', datetime('now', '-14 hours')),
('Image optimization reduced load times by 60%', 'Email', 'frontend_dev_001', 0.91, 'POSITIVE', '["performance", "images"]', 'low', 'low', 'medium', 'performance', datetime('now', '-15 hours')),
('Experiencing lag in the admin panel during bulk operations', 'GitHub', 'admin_user_001', 0.3, 'NEGATIVE', '["performance", "admin"]', 'medium', 'medium', 'high', 'performance', datetime('now', '-16 hours')),
('WebSocket connections are much more stable now', 'Discord', 'realtime_dev_001', 0.85, 'POSITIVE', '["performance", "websockets"]', 'low', 'low', 'medium', 'performance', datetime('now', '-17 hours')),
('Video streaming quality drops during peak hours', 'Support Ticket', 'streaming_user_001', 0.25, 'NEGATIVE', '["performance", "streaming"]', 'medium', 'medium', 'medium', 'performance', datetime('now', '-18 hours')),
('Background job processing is now 3x faster', 'Email', 'backend_dev_001', 0.88, 'POSITIVE', '["performance", "jobs"]', 'low', 'low', 'medium', 'performance', datetime('now', '-19 hours')),
('Search indexing takes too long for large repositories', 'GitHub', 'enterprise_user_005', 0.28, 'NEGATIVE', '["performance", "search"]', 'medium', 'medium', 'critical', 'performance', datetime('now', '-20 hours')),
('Edge computing latency is excellent worldwide', 'Twitter', 'global_dev_001', 0.9, 'POSITIVE', '["performance", "edge"]', 'low', 'low', 'medium', 'performance', datetime('now', '-21 hours')),
('Memory usage spikes during data processing', 'Discord', 'data_engineer_001', 0.22, 'NEGATIVE', '["performance", "memory"]', 'medium', 'medium', 'high', 'performance', datetime('now', '-22 hours')),
('Compression algorithms improved download speeds significantly', 'Email', 'optimization_dev_001', 0.86, 'POSITIVE', '["performance", "compression"]', 'low', 'low', 'medium', 'performance', datetime('now', '-23 hours')),
('Load balancer not distributing traffic evenly', 'Support Ticket', 'devops_user_001', 0.18, 'NEGATIVE', '["performance", "infrastructure"]', 'high', 'high', 'high', 'performance', datetime('now', '-1 day')),
('Auto-scaling works perfectly during traffic spikes', 'GitHub', 'cloud_architect_001', 0.92, 'POSITIVE', '["performance", "scaling"]', 'low', 'low', 'high', 'performance', datetime('now', '-1 day', '-1 hour'));

-- Bug Reports & Issues (20 entries) with enhanced AI fields
INSERT INTO feedback (
    text, source, user_id, sentiment_score, sentiment_label, themes, 
    priority, urgency_level, value_score, primary_theme, created_at
) VALUES
('Critical security vulnerability in authentication system URGENT', 'Email', 'security_researcher_001', 0.02, 'NEGATIVE', '["bugs", "security"]', 'critical', 'critical', 'critical', 'bugs', datetime('now', '-30 minutes')),
('Payment processing fails for international cards', 'Support Ticket', 'payment_user_001', 0.08, 'NEGATIVE', '["bugs", "payments"]', 'critical', 'critical', 'critical', 'bugs', datetime('now', '-1 hour')),
('Fixed the CSS rendering issue, thanks for the quick patch', 'GitHub', 'frontend_dev_002', 0.8, 'POSITIVE', '["bugs", "frontend"]', 'low', 'low', 'medium', 'bugs', datetime('now', '-2 hours')),
('Data export feature corrupts CSV files with special characters', 'Discord', 'data_analyst_001', 0.15, 'NEGATIVE', '["bugs", "export"]', 'medium', 'medium', 'medium', 'bugs', datetime('now', '-3 hours')),
('Login redirects to 404 page after password reset', 'Support Ticket', 'user_support_001', 0.12, 'NEGATIVE', '["bugs", "authentication"]', 'high', 'high', 'high', 'bugs', datetime('now', '-4 hours')),
('Mobile notifications not working on iOS 17', 'Twitter', 'mobile_user_002', 0.2, 'NEGATIVE', '["bugs", "mobile", "notifications"]', 'medium', 'medium', 'medium', 'bugs', datetime('now', '-5 hours')),
('API returns 500 error for valid requests randomly', 'GitHub', 'api_user_001', 0.1, 'NEGATIVE', '["bugs", "api"]', 'high', 'high', 'high', 'bugs', datetime('now', '-6 hours')),
('Dark mode toggle breaks dashboard layout', 'Discord', 'ui_user_001', 0.25, 'NEGATIVE', '["bugs", "ui", "darkmode"]', 'medium', 'medium', 'low', 'bugs', datetime('now', '-7 hours')),
('Webhook delivery fails silently, no error logs', 'Email', 'integration_dev_001', 0.18, 'NEGATIVE', '["bugs", "webhooks"]', 'medium', 'medium', 'high', 'bugs', datetime('now', '-8 hours')),
('Form validation allows invalid email formats', 'Support Ticket', 'qa_tester_001', 0.22, 'NEGATIVE', '["bugs", "validation"]', 'medium', 'medium', 'medium', 'bugs', datetime('now', '-9 hours')),
('Memory leak in real-time chat component', 'GitHub', 'frontend_dev_003', 0.16, 'NEGATIVE', '["bugs", "memory", "chat"]', 'high', 'high', 'medium', 'bugs', datetime('now', '-10 hours')),
('Timezone conversion incorrect for daylight saving', 'Discord', 'datetime_user_001', 0.28, 'NEGATIVE', '["bugs", "timezone"]', 'medium', 'medium', 'low', 'bugs', datetime('now', '-11 hours')),
('File upload progress bar shows incorrect percentage', 'Twitter', 'ux_user_001', 0.35, 'NEGATIVE', '["bugs", "uploads", "ui"]', 'low', 'low', 'low', 'bugs', datetime('now', '-12 hours')),
('Database connection pool exhaustion during load tests', 'Email', 'performance_tester_001', 0.14, 'NEGATIVE', '["bugs", "database", "performance"]', 'high', 'high', 'high', 'bugs', datetime('now', '-13 hours')),
('Search results pagination broken on mobile', 'Support Ticket', 'mobile_user_003', 0.24, 'NEGATIVE', '["bugs", "search", "mobile"]', 'medium', 'medium', 'medium', 'bugs', datetime('now', '-14 hours')),
('CORS headers missing for subdomain requests', 'GitHub', 'cors_dev_001', 0.19, 'NEGATIVE', '["bugs", "cors", "api"]', 'medium', 'medium', 'high', 'bugs', datetime('now', '-15 hours')),
('Analytics tracking double-counts page views', 'Discord', 'analytics_user_002', 0.21, 'NEGATIVE', '["bugs", "analytics"]', 'medium', 'medium', 'medium', 'bugs', datetime('now', '-16 hours')),
('Email templates render incorrectly in Outlook', 'Email', 'email_dev_001', 0.26, 'NEGATIVE', '["bugs", "email", "templates"]', 'medium', 'medium', 'low', 'bugs', datetime('now', '-17 hours')),
('Rate limiting blocks legitimate API usage', 'Twitter', 'api_user_002', 0.17, 'NEGATIVE', '["bugs", "ratelimiting", "api"]', 'medium', 'medium', 'high', 'bugs', datetime('now', '-18 hours')),
('SSL certificate renewal failed automatically', 'Support Ticket', 'devops_user_002', 0.13, 'NEGATIVE', '["bugs", "ssl", "infrastructure"]', 'high', 'high', 'critical', 'bugs', datetime('now', '-19 hours'));

-- Feature Requests (25 entries) with enhanced AI fields
INSERT INTO feedback (
    text, source, user_id, sentiment_score, sentiment_label, themes, 
    priority, urgency_level, value_score, primary_theme, created_at
) VALUES
('Please add dark mode support, my eyes are burning', 'Discord', 'night_owl_001', 0.4, 'NEGATIVE', '["feature-request", "ui", "darkmode"]', 'medium', 'medium', 'low', 'feature-request', datetime('now', '-2 hours')),
('Would love to see GraphQL API support', 'GitHub', 'graphql_dev_001', 0.75, 'POSITIVE', '["feature-request", "api", "graphql"]', 'medium', 'low', 'high', 'feature-request', datetime('now', '-3 hours')),
('Bulk operations for user management would save hours', 'Email', 'admin_user_002', 0.7, 'POSITIVE', '["feature-request", "admin", "bulk"]', 'medium', 'medium', 'high', 'feature-request', datetime('now', '-4 hours')),
('Real-time collaboration like Google Docs please!', 'Twitter', 'collab_user_001', 0.8, 'POSITIVE', '["feature-request", "collaboration", "realtime"]', 'medium', 'low', 'medium', 'feature-request', datetime('now', '-5 hours')),
('Export data to multiple formats (JSON, XML, YAML)', 'Support Ticket', 'data_user_001', 0.65, 'POSITIVE', '["feature-request", "export", "formats"]', 'low', 'low', 'medium', 'feature-request', datetime('now', '-6 hours')),
('Two-factor authentication is essential for security', 'Email', 'security_user_001', 0.72, 'POSITIVE', '["feature-request", "security", "2fa"]', 'high', 'medium', 'critical', 'feature-request', datetime('now', '-7 hours')),
('Mobile app needs offline mode for field work', 'Discord', 'field_worker_001', 0.68, 'POSITIVE', '["feature-request", "mobile", "offline"]', 'medium', 'medium', 'medium', 'feature-request', datetime('now', '-8 hours')),
('Advanced search filters would be incredibly useful', 'GitHub', 'search_power_user_001', 0.78, 'POSITIVE', '["feature-request", "search", "filters"]', 'medium', 'low', 'high', 'feature-request', datetime('now', '-9 hours')),
('Webhook retry mechanism for failed deliveries', 'Twitter', 'webhook_dev_001', 0.73, 'POSITIVE', '["feature-request", "webhooks", "reliability"]', 'medium', 'medium', 'high', 'feature-request', datetime('now', '-10 hours')),
('Custom dashboard widgets for different user roles', 'Support Ticket', 'dashboard_user_001', 0.76, 'POSITIVE', '["feature-request", "dashboard", "customization"]', 'low', 'low', 'medium', 'feature-request', datetime('now', '-11 hours')),
('API versioning to maintain backward compatibility', 'Email', 'api_architect_001', 0.74, 'POSITIVE', '["feature-request", "api", "versioning"]', 'medium', 'low', 'critical', 'feature-request', datetime('now', '-12 hours')),
('Automated testing integration with CI/CD pipelines', 'GitHub', 'devops_user_003', 0.79, 'POSITIVE', '["feature-request", "testing", "cicd"]', 'medium', 'low', 'high', 'feature-request', datetime('now', '-13 hours')),
('Multi-language support for international users', 'Discord', 'i18n_user_001', 0.71, 'POSITIVE', '["feature-request", "i18n", "localization"]', 'medium', 'low', 'high', 'feature-request', datetime('now', '-14 hours')),
('Scheduled reports via email would be amazing', 'Twitter', 'reporting_user_001', 0.82, 'POSITIVE', '["feature-request", "reports", "scheduling"]', 'low', 'low', 'medium', 'feature-request', datetime('now', '-15 hours')),
('Single sign-on integration with enterprise systems', 'Email', 'enterprise_user_006', 0.77, 'POSITIVE', '["feature-request", "sso", "enterprise"]', 'high', 'medium', 'critical', 'feature-request', datetime('now', '-16 hours')),
('Drag and drop file upload interface', 'Support Ticket', 'ux_user_002', 0.69, 'POSITIVE', '["feature-request", "uploads", "ui"]', 'low', 'low', 'low', 'feature-request', datetime('now', '-17 hours')),
('Advanced analytics with custom metrics', 'GitHub', 'analytics_user_003', 0.81, 'POSITIVE', '["feature-request", "analytics", "metrics"]', 'medium', 'low', 'high', 'feature-request', datetime('now', '-18 hours')),
('Team collaboration features like Slack integration', 'Discord', 'team_lead_001', 0.75, 'POSITIVE', '["feature-request", "collaboration", "integrations"]', 'medium', 'low', 'high', 'feature-request', datetime('now', '-19 hours')),
('Automated backup and disaster recovery', 'Twitter', 'backup_admin_001', 0.73, 'POSITIVE', '["feature-request", "backup", "disaster-recovery"]', 'high', 'medium', 'critical', 'feature-request', datetime('now', '-20 hours')),
('Custom branding options for white-label solutions', 'Email', 'partner_user_001', 0.76, 'POSITIVE', '["feature-request", "branding", "whitelabel"]', 'medium', 'low', 'critical', 'feature-request', datetime('now', '-21 hours')),
('Machine learning insights for usage patterns', 'Support Ticket', 'ml_user_001', 0.84, 'POSITIVE', '["feature-request", "ml", "insights"]', 'low', 'low', 'medium', 'feature-request', datetime('now', '-22 hours')),
('Progressive web app support for better mobile experience', 'GitHub', 'pwa_dev_001', 0.78, 'POSITIVE', '["feature-request", "pwa", "mobile"]', 'medium', 'low', 'medium', 'feature-request', datetime('now', '-23 hours')),
('Audit logs for compliance and security tracking', 'Discord', 'compliance_user_001', 0.72, 'POSITIVE', '["feature-request", "audit", "compliance"]', 'high', 'medium', 'critical', 'feature-request', datetime('now', '-1 day')),
('Keyboard shortcuts for power users', 'Twitter', 'power_user_126', 0.8, 'POSITIVE', '["feature-request", "shortcuts", "productivity"]', 'low', 'low', 'high', 'feature-request', datetime('now', '-1 day', '-1 hour')),
('Integration with popular project management tools', 'Email', 'pm_user_001', 0.77, 'POSITIVE', '["feature-request", "integrations", "project-management"]', 'medium', 'low', 'high', 'feature-request', datetime('now', '-1 day', '-2 hours'));

-- Documentation & UX (15 entries)
INSERT INTO feedback (text, source, user_id, sentiment_score, sentiment_label, themes, priority, created_at) VALUES
('Documentation is outdated and missing key examples', 'GitHub', 'doc_reader_001', 0.25, 'NEGATIVE', '["documentation", "examples"]', 'medium', datetime('now', '-1 hour')),
('New developer onboarding guide is excellent!', 'Discord', 'new_dev_001', 0.88, 'POSITIVE', '["documentation", "onboarding"]', 'low', datetime('now', '-2 hours')),
('API reference needs more code samples in different languages', 'Twitter', 'polyglot_dev_001', 0.35, 'NEGATIVE', '["documentation", "api", "examples"]', 'medium', datetime('now', '-3 hours')),
('Tutorial videos are super helpful for beginners', 'Email', 'video_learner_001', 0.89, 'POSITIVE', '["documentation", "tutorials", "videos"]', 'low', datetime('now', '-4 hours')),
('Search functionality in docs is broken', 'Support Ticket', 'doc_searcher_001', 0.2, 'NEGATIVE', '["documentation", "search", "bugs"]', 'medium', datetime('now', '-5 hours')),
('Interactive examples in documentation are brilliant', 'GitHub', 'interactive_learner_001', 0.91, 'POSITIVE', '["documentation", "interactive", "examples"]', 'low', datetime('now', '-6 hours')),
('UI is confusing for first-time users', 'Discord', 'newbie_user_001', 0.3, 'NEGATIVE', '["ui-ux", "onboarding"]', 'medium', datetime('now', '-7 hours')),
('Love the new clean interface design', 'Twitter', 'design_lover_001', 0.87, 'POSITIVE', '["ui-ux", "design"]', 'low', datetime('now', '-8 hours')),
('Mobile responsiveness needs improvement', 'Email', 'mobile_user_004', 0.28, 'NEGATIVE', '["ui-ux", "mobile", "responsive"]', 'medium', datetime('now', '-9 hours')),
('Accessibility features are well implemented', 'Support Ticket', 'a11y_user_001', 0.85, 'POSITIVE', '["ui-ux", "accessibility"]', 'low', datetime('now', '-10 hours')),
('Error messages are cryptic and unhelpful', 'GitHub', 'error_handler_001', 0.22, 'NEGATIVE', '["ui-ux", "errors", "messaging"]', 'medium', datetime('now', '-11 hours')),
('Tooltips and help text are very informative', 'Discord', 'help_seeker_001', 0.83, 'POSITIVE', '["ui-ux", "help", "tooltips"]', 'low', datetime('now', '-12 hours')),
('Navigation menu is cluttered and hard to use', 'Twitter', 'nav_critic_001', 0.26, 'NEGATIVE', '["ui-ux", "navigation"]', 'medium', datetime('now', '-13 hours')),
('Color scheme is easy on the eyes', 'Email', 'color_appreciator_001', 0.81, 'POSITIVE', '["ui-ux", "colors", "design"]', 'low', datetime('now', '-14 hours')),
('Loading states and animations are smooth', 'Support Ticket', 'animation_fan_001', 0.86, 'POSITIVE', '["ui-ux", "animations", "loading"]', 'low', datetime('now', '-15 hours'));

-- Positive Feedback & Praise (15 entries)
INSERT INTO feedback (text, source, user_id, sentiment_score, sentiment_label, themes, priority, created_at) VALUES
('Absolutely love the new AI features, game changer!', 'Twitter', 'ai_enthusiast_001', 0.95, 'POSITIVE', '["ai", "features"]', 'low', datetime('now', '-1 hour')),
('Customer support response time is incredible', 'Email', 'support_happy_001', 0.92, 'POSITIVE', '["support", "response-time"]', 'low', datetime('now', '-2 hours')),
('Platform reliability has been 99.9% uptime', 'Discord', 'reliability_tracker_001', 0.94, 'POSITIVE', '["reliability", "uptime"]', 'low', datetime('now', '-3 hours')),
('Developer experience is top-notch', 'GitHub', 'dx_advocate_001', 0.93, 'POSITIVE', '["developer-experience"]', 'low', datetime('now', '-4 hours')),
('Pricing is very competitive compared to alternatives', 'Support Ticket', 'budget_conscious_001', 0.88, 'POSITIVE', '["pricing", "value"]', 'low', datetime('now', '-5 hours')),
('Security measures give us confidence', 'Email', 'security_officer_001', 0.89, 'POSITIVE', '["security", "confidence"]', 'low', datetime('now', '-6 hours')),
('Scalability handles our growth perfectly', 'Twitter', 'scaling_success_001', 0.91, 'POSITIVE', '["scalability", "growth"]', 'low', datetime('now', '-7 hours')),
('Integration ecosystem is comprehensive', 'Discord', 'integration_master_001', 0.87, 'POSITIVE', '["integrations", "ecosystem"]', 'low', datetime('now', '-8 hours')),
('Performance improvements are noticeable every release', 'GitHub', 'performance_watcher_001', 0.9, 'POSITIVE', '["performance", "improvements"]', 'low', datetime('now', '-9 hours')),
('Community support is amazing and helpful', 'Twitter', 'community_member_001', 0.93, 'POSITIVE', '["community", "support"]', 'low', datetime('now', '-10 hours')),
('Innovation pace keeps us ahead of competition', 'Email', 'innovation_tracker_001', 0.92, 'POSITIVE', '["innovation", "competition"]', 'low', datetime('now', '-11 hours')),
('Global infrastructure provides excellent coverage', 'Support Ticket', 'global_user_002', 0.88, 'POSITIVE', '["infrastructure", "global"]', 'low', datetime('now', '-12 hours')),
('Monitoring and observability tools are excellent', 'Discord', 'observability_user_001', 0.89, 'POSITIVE', '["monitoring", "observability"]', 'low', datetime('now', '-13 hours')),
('Cost optimization features save us thousands monthly', 'GitHub', 'cost_optimizer_001', 0.94, 'POSITIVE', '["cost-optimization", "savings"]', 'low', datetime('now', '-14 hours')),
('Compliance certifications meet all our requirements', 'Twitter', 'compliance_manager_001', 0.87, 'POSITIVE', '["compliance", "certifications"]', 'low', datetime('now', '-15 hours'));--
 Documentation & UX (15 entries) with enhanced AI fields
INSERT INTO feedback (
    text, source, user_id, sentiment_score, sentiment_label, themes, 
    priority, urgency_level, value_score, primary_theme, created_at
) VALUES
('Documentation is outdated and missing key examples', 'GitHub', 'doc_reader_001', 0.25, 'NEGATIVE', '["documentation", "examples"]', 'medium', 'medium', 'medium', 'documentation', datetime('now', '-1 hour')),
('New developer onboarding guide is excellent!', 'Discord', 'new_dev_001', 0.88, 'POSITIVE', '["documentation", "onboarding"]', 'low', 'low', 'medium', 'documentation', datetime('now', '-2 hours')),
('API reference needs more code samples in different languages', 'Twitter', 'polyglot_dev_001', 0.35, 'NEGATIVE', '["documentation", "api", "examples"]', 'medium', 'medium', 'high', 'documentation', datetime('now', '-3 hours')),
('Tutorial videos are super helpful for beginners', 'Email', 'video_learner_001', 0.89, 'POSITIVE', '["documentation", "tutorials", "videos"]', 'low', 'low', 'low', 'documentation', datetime('now', '-4 hours')),
('Search functionality in docs is broken', 'Support Ticket', 'doc_searcher_001', 0.2, 'NEGATIVE', '["documentation", "search", "bugs"]', 'medium', 'medium', 'medium', 'documentation', datetime('now', '-5 hours')),
('Interactive examples in documentation are brilliant', 'GitHub', 'interactive_learner_001', 0.91, 'POSITIVE', '["documentation", "interactive", "examples"]', 'low', 'low', 'medium', 'documentation', datetime('now', '-6 hours')),
('UI is confusing for first-time users', 'Discord', 'newbie_user_001', 0.3, 'NEGATIVE', '["ui-ux", "onboarding"]', 'medium', 'medium', 'low', 'ui-ux', datetime('now', '-7 hours')),
('Love the new clean interface design', 'Twitter', 'design_lover_001', 0.87, 'POSITIVE', '["ui-ux", "design"]', 'low', 'low', 'low', 'ui-ux', datetime('now', '-8 hours')),
('Mobile responsiveness needs improvement', 'Email', 'mobile_user_004', 0.28, 'NEGATIVE', '["ui-ux", "mobile", "responsive"]', 'medium', 'medium', 'medium', 'ui-ux', datetime('now', '-9 hours')),
('Accessibility features are well implemented', 'Support Ticket', 'a11y_user_001', 0.85, 'POSITIVE', '["ui-ux", "accessibility"]', 'low', 'low', 'high', 'ui-ux', datetime('now', '-10 hours')),
('Error messages are cryptic and unhelpful', 'GitHub', 'error_handler_001', 0.22, 'NEGATIVE', '["ui-ux", "errors", "messaging"]', 'medium', 'medium', 'medium', 'ui-ux', datetime('now', '-11 hours')),
('Tooltips and help text are very informative', 'Discord', 'help_seeker_001', 0.83, 'POSITIVE', '["ui-ux", "help", "tooltips"]', 'low', 'low', 'low', 'ui-ux', datetime('now', '-12 hours')),
('Navigation menu is cluttered and hard to use', 'Twitter', 'nav_critic_001', 0.26, 'NEGATIVE', '["ui-ux", "navigation"]', 'medium', 'medium', 'low', 'ui-ux', datetime('now', '-13 hours')),
('Color scheme is easy on the eyes', 'Email', 'color_appreciator_001', 0.81, 'POSITIVE', '["ui-ux", "colors", "design"]', 'low', 'low', 'low', 'ui-ux', datetime('now', '-14 hours')),
('Loading states and animations are smooth', 'Support Ticket', 'animation_fan_001', 0.86, 'POSITIVE', '["ui-ux", "animations", "loading"]', 'low', 'low', 'low', 'ui-ux', datetime('now', '-15 hours'));

-- Positive Feedback & Praise (15 entries) with enhanced AI fields
INSERT INTO feedback (
    text, source, user_id, sentiment_score, sentiment_label, themes, 
    priority, urgency_level, value_score, primary_theme, created_at
) VALUES
('Absolutely love the new AI features, game changer!', 'Twitter', 'ai_enthusiast_001', 0.95, 'POSITIVE', '["ai", "features"]', 'low', 'low', 'medium', 'ai', datetime('now', '-1 hour')),
('Customer support response time is incredible', 'Email', 'support_happy_001', 0.92, 'POSITIVE', '["support", "response-time"]', 'low', 'low', 'high', 'support', datetime('now', '-2 hours')),
('Platform reliability has been 99.9% uptime', 'Discord', 'reliability_tracker_001', 0.94, 'POSITIVE', '["reliability", "uptime"]', 'low', 'low', 'critical', 'reliability', datetime('now', '-3 hours')),
('Developer experience is top-notch', 'GitHub', 'dx_advocate_001', 0.93, 'POSITIVE', '["developer-experience"]', 'low', 'low', 'high', 'developer-experience', datetime('now', '-4 hours')),
('Pricing is very competitive compared to alternatives', 'Support Ticket', 'budget_conscious_001', 0.88, 'POSITIVE', '["pricing", "value"]', 'low', 'low', 'medium', 'pricing', datetime('now', '-5 hours')),
('Security measures give us confidence', 'Email', 'security_officer_001', 0.89, 'POSITIVE', '["security", "confidence"]', 'low', 'low', 'critical', 'security', datetime('now', '-6 hours')),
('Scalability handles our growth perfectly', 'Twitter', 'scaling_success_001', 0.91, 'POSITIVE', '["scalability", "growth"]', 'low', 'low', 'critical', 'scalability', datetime('now', '-7 hours')),
('Integration ecosystem is comprehensive', 'Discord', 'integration_master_001', 0.87, 'POSITIVE', '["integrations", "ecosystem"]', 'low', 'low', 'high', 'integration', datetime('now', '-8 hours')),
('Performance improvements are noticeable every release', 'GitHub', 'performance_watcher_001', 0.9, 'POSITIVE', '["performance", "improvements"]', 'low', 'low', 'medium', 'performance', datetime('now', '-9 hours')),
('Community support is amazing and helpful', 'Twitter', 'community_member_001', 0.93, 'POSITIVE', '["support", "community"]', 'low', 'low', 'medium', 'support', datetime('now', '-10 hours')),
('Innovation pace keeps us ahead of competition', 'Email', 'innovation_tracker_001', 0.92, 'POSITIVE', '["innovation", "competition"]', 'low', 'low', 'high', 'feature-request', datetime('now', '-11 hours')),
('Global infrastructure provides excellent coverage', 'Support Ticket', 'global_user_002', 0.88, 'POSITIVE', '["infrastructure", "global"]', 'low', 'low', 'critical', 'infrastructure', datetime('now', '-12 hours')),
('Monitoring and observability tools are excellent', 'Discord', 'observability_user_001', 0.89, 'POSITIVE', '["monitoring", "observability"]', 'low', 'low', 'high', 'analytics', datetime('now', '-13 hours')),
('Cost optimization features save us thousands monthly', 'GitHub', 'cost_optimizer_001', 0.94, 'POSITIVE', '["cost-optimization", "savings"]', 'low', 'low', 'critical', 'pricing', datetime('now', '-14 hours')),
('Compliance certifications meet all our requirements', 'Twitter', 'compliance_manager_001', 0.87, 'POSITIVE', '["compliance", "certifications"]', 'low', 'low', 'critical', 'compliance', datetime('now', '-15 hours'));

-- Generate daily aggregates for the past 7 days
INSERT INTO daily_aggregates (
    aggregate_date, theme_id, total_feedback, positive_count, negative_count, 
    avg_sentiment, critical_count, high_count, medium_count, low_count,
    high_value_count, computed_at
) 
SELECT 
    DATE(created_at) as aggregate_date,
    primary_theme as theme_id,
    COUNT(*) as total_feedback,
    COUNT(CASE WHEN sentiment_label = 'POSITIVE' THEN 1 END) as positive_count,
    COUNT(CASE WHEN sentiment_label = 'NEGATIVE' THEN 1 END) as negative_count,
    AVG(sentiment_score) as avg_sentiment,
    COUNT(CASE WHEN priority = 'critical' THEN 1 END) as critical_count,
    COUNT(CASE WHEN priority = 'high' THEN 1 END) as high_count,
    COUNT(CASE WHEN priority = 'medium' THEN 1 END) as medium_count,
    COUNT(CASE WHEN priority = 'low' THEN 1 END) as low_count,
    COUNT(CASE WHEN value_score IN ('critical', 'high') THEN 1 END) as high_value_count,
    datetime('now') as computed_at
FROM feedback 
WHERE created_at > datetime('now', '-7 days')
GROUP BY DATE(created_at), primary_theme;

-- Generate overall daily aggregates (theme_id = NULL for overall stats)
INSERT INTO daily_aggregates (
    aggregate_date, theme_id, total_feedback, positive_count, negative_count, 
    avg_sentiment, critical_count, high_count, medium_count, low_count,
    high_value_count, computed_at
) 
SELECT 
    DATE(created_at) as aggregate_date,
    NULL as theme_id,
    COUNT(*) as total_feedback,
    COUNT(CASE WHEN sentiment_label = 'POSITIVE' THEN 1 END) as positive_count,
    COUNT(CASE WHEN sentiment_label = 'NEGATIVE' THEN 1 END) as negative_count,
    AVG(sentiment_score) as avg_sentiment,
    COUNT(CASE WHEN priority = 'critical' THEN 1 END) as critical_count,
    COUNT(CASE WHEN priority = 'high' THEN 1 END) as high_count,
    COUNT(CASE WHEN priority = 'medium' THEN 1 END) as medium_count,
    COUNT(CASE WHEN priority = 'low' THEN 1 END) as low_count,
    COUNT(CASE WHEN value_score IN ('critical', 'high') THEN 1 END) as high_value_count,
    datetime('now') as computed_at
FROM feedback 
WHERE created_at > datetime('now', '-7 days')
GROUP BY DATE(created_at);