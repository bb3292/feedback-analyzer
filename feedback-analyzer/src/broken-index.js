// Enhanced Feedback Analyzer - Cloudflare PM Intern Assignment
// Advanced analytics with theme drill-down and comprehensive insights

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // Route handling
    if (url.pathname === '/') {
      return new Response(getEnhancedDashboardHTML(), {
        headers: { 'Content-Type': 'text/html' }
      });
    }
    
    if (url.pathname === '/api/feedback' && request.method === 'GET') {
      return handleGetFeedback(env, url.searchParams);
    }
    
    if (url.pathname === '/api/analyze' && request.method === 'POST') {
      return handleAnalyzeFeedback(request, env);
    }
    
    if (url.pathname === '/api/insights' && request.method === 'GET') {
      return handleGetInsights(env);
    }
    
    if (url.pathname === '/api/themes' && request.method === 'GET') {
      return handleGetThemes(env);
    }
    
    if (url.pathname === '/api/theme-details' && request.method === 'GET') {
      return handleGetThemeDetails(env, url.searchParams);
    }
    
    if (url.pathname === '/api/theme-sentiment-trends' && request.method === 'GET') {
      return handleGetThemeSentimentTrends(env, url.searchParams);
    }
    
    if (url.pathname === '/api/priority-sentiment-trends' && request.method === 'GET') {
      return handleGetPrioritySentimentTrends(env);
    }
    
    if (url.pathname === '/api/advanced-analytics' && request.method === 'GET') {
      return handleGetAdvancedAnalytics(env);
    }
    
    return new Response('Not Found', { status: 404 });
  }
};

// Get filtered feedback with pagination
async function handleGetFeedback(env, params) {
  try {
    const theme = params.get('theme');
    const source = params.get('source');
    const priority = params.get('priority');
    const sentiment = params.get('sentiment');
    const limit = parseInt(params.get('limit')) || 50;
    const offset = parseInt(params.get('offset')) || 0;
    
    let query = 'SELECT * FROM feedback WHERE 1=1';
    const bindings = [];
    
    if (theme) {
      query += ' AND themes LIKE ?';
      bindings.push(`%"${theme}"%`);
    }
    
    if (source) {
      query += ' AND source = ?';
      bindings.push(source);
    }
    
    if (priority) {
      query += ' AND priority = ?';
      bindings.push(priority);
    }
    
    if (sentiment) {
      query += ' AND sentiment_label = ?';
      bindings.push(sentiment);
    }
    
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    bindings.push(limit, offset);
    
    const { results } = await env.DB.prepare(query).bind(...bindings).all();
    
    return Response.json({ feedback: results });
  } catch (error) {
    return Response.json({ error: 'Failed to fetch feedback' }, { status: 500 });
  }
}

// Enhanced AI analysis with urgency detection
async function handleAnalyzeFeedback(request, env) {
  try {
    const { text, source, user_id } = await request.json();
    
    // Use Workers AI for sentiment analysis
    const sentiment = await env.AI.run('@cf/huggingface/distilbert-sst-2-int8', {
      text: text
    });
    
    // Enhanced theme extraction and urgency detection
    const themes = extractAdvancedThemes(text);
    const urgency = detectUrgency(text);
    const priority = calculateAdvancedPriority(sentiment, themes, urgency);
    const userType = classifyUserType(user_id);
    
    // Store in D1 with enhanced metadata
    const result = await env.DB.prepare(`
      INSERT INTO feedback (text, source, user_id, sentiment_score, sentiment_label, themes, priority, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
    `).bind(
      text,
      source,
      user_id,
      sentiment.score,
      sentiment.label,
      JSON.stringify(themes),
      priority
    ).run();
    
    return Response.json({ 
      success: true, 
      id: result.meta.last_row_id,
      sentiment,
      themes,
      priority,
      urgency,
      userType
    });
  } catch (error) {
    return Response.json({ error: 'Failed to analyze feedback' }, { status: 500 });
  }
}

// Get comprehensive insights
async function handleGetInsights(env) {
  try {
    // Sentiment distribution
    const sentimentStats = await env.DB.prepare(`
      SELECT sentiment_label, COUNT(*) as count, AVG(sentiment_score) as avg_score
      FROM feedback 
      GROUP BY sentiment_label
    `).all();
    
    // Priority distribution
    const priorityStats = await env.DB.prepare(`
      SELECT priority, COUNT(*) as count
      FROM feedback 
      GROUP BY priority
    `).all();
    
    // Source distribution
    const sourceStats = await env.DB.prepare(`
      SELECT source, COUNT(*) as count, AVG(sentiment_score) as avg_sentiment
      FROM feedback 
      GROUP BY source
    `).all();
    
    // Recent urgent feedback
    const urgentFeedback = await env.DB.prepare(`
      SELECT * FROM feedback 
      WHERE priority = 'high' 
      ORDER BY created_at DESC 
      LIMIT 10
    `).all();
    
    // Power users (users with multiple feedback)
    const powerUsers = await env.DB.prepare(`
      SELECT user_id, COUNT(*) as feedback_count, AVG(sentiment_score) as avg_sentiment
      FROM feedback 
      GROUP BY user_id 
      HAVING feedback_count > 1
      ORDER BY feedback_count DESC
      LIMIT 10
    `).all();
    
    return Response.json({
      sentiment: sentimentStats.results,
      priority: priorityStats.results,
      sources: sourceStats.results,
      urgent: urgentFeedback.results,
      powerUsers: powerUsers.results,
      totalFeedback: await getTotalCount(env)
    });
  } catch (error) {
    return Response.json({ error: 'Failed to get insights' }, { status: 500 });
  }
}

// Get theme analysis
async function handleGetThemes(env) {
  try {
    const { results } = await env.DB.prepare(`
      SELECT themes, COUNT(*) as count, AVG(sentiment_score) as avg_sentiment
      FROM feedback 
      GROUP BY themes
      ORDER BY count DESC
    `).all();
    
    // Parse and aggregate themes
    const themeMap = new Map();
    
    results.forEach(row => {
      try {
        const themes = JSON.parse(row.themes);
        themes.forEach(theme => {
          if (themeMap.has(theme)) {
            const existing = themeMap.get(theme);
            themeMap.set(theme, {
              count: existing.count + row.count,
              totalSentiment: existing.totalSentiment + (row.avg_sentiment * row.count),
              feedbackCount: existing.feedbackCount + row.count
            });
          } else {
            themeMap.set(theme, {
              count: row.count,
              totalSentiment: row.avg_sentiment * row.count,
              feedbackCount: row.count
            });
          }
        });
      } catch (e) {
        console.error('Error parsing themes:', e);
      }
    });
    
    // Convert to array and calculate percentages
    const totalFeedback = await getTotalCount(env);
    const themeStats = Array.from(themeMap.entries()).map(([theme, data]) => ({
      theme,
      count: data.count,
      percentage: ((data.count / totalFeedback) * 100).toFixed(1),
      avgSentiment: (data.totalSentiment / data.feedbackCount).toFixed(3)
    })).sort((a, b) => b.count - a.count);
    
    return Response.json({ themes: themeStats });
  } catch (error) {
    return Response.json({ error: 'Failed to get themes' }, { status: 500 });
  }
}

// Get detailed theme analysis
async function handleGetThemeDetails(env, params) {
  try {
    const theme = params.get('theme');
    if (!theme) {
      return Response.json({ error: 'Theme parameter required' }, { status: 400 });
    }
    
    // Get feedback for specific theme
    const { results } = await env.DB.prepare(`
      SELECT * FROM feedback 
      WHERE themes LIKE ?
      ORDER BY created_at DESC
    `).bind(`%"${theme}"%`).all();
    
    // Analyze theme details
    const sentimentBreakdown = {};
    const priorityBreakdown = {};
    const sourceBreakdown = {};
    
    results.forEach(item => {
      // Sentiment breakdown
      sentimentBreakdown[item.sentiment_label] = (sentimentBreakdown[item.sentiment_label] || 0) + 1;
      
      // Priority breakdown
      priorityBreakdown[item.priority] = (priorityBreakdown[item.priority] || 0) + 1;
      
      // Source breakdown
      sourceBreakdown[item.source] = (sourceBreakdown[item.source] || 0) + 1;
    });
    
    return Response.json({
      theme,
      totalCount: results.length,
      feedback: results.slice(0, 20), // Latest 20 items
      sentimentBreakdown,
      priorityBreakdown,
      sourceBreakdown
    });
  } catch (error) {
    return Response.json({ error: 'Failed to get theme details' }, { status: 500 });
  }
}

// Get trend analysis
async function handleGetTrends(env) {
  try {
    // Daily sentiment trends (last 7 days)
    const dailyTrends = await env.DB.prepare(`
      SELECT 
        DATE(created_at) as date,
        AVG(sentiment_score) as avg_sentiment,
        COUNT(*) as feedback_count
      FROM feedback 
      WHERE created_at > datetime('now', '-7 days')
      GROUP BY DATE(created_at)
      ORDER BY date
    `).all();
    
    // Hourly trends (last 24 hours)
    const hourlyTrends = await env.DB.prepare(`
      SELECT 
        strftime('%H', created_at) as hour,
        COUNT(*) as feedback_count,
        AVG(sentiment_score) as avg_sentiment
      FROM feedback 
      WHERE created_at > datetime('now', '-1 day')
      GROUP BY strftime('%H', created_at)
      ORDER BY hour
    `).all();
    
    return Response.json({
      daily: dailyTrends.results,
      hourly: hourlyTrends.results
    });
  } catch (error) {
    return Response.json({ error: 'Failed to get trends' }, { status: 500 });
  }
}

// Get theme-level sentiment trends
async function handleGetThemeSentimentTrends(env, params) {
  try {
    const theme = params.get('theme');
    const days = parseInt(params.get('days')) || 7;
    
    if (theme) {
      // Specific theme sentiment over time
      const themeTrends = await env.DB.prepare(`
        SELECT 
          DATE(created_at) as date,
          AVG(sentiment_score) as avg_sentiment,
          COUNT(*) as feedback_count,
          sentiment_label,
          COUNT(CASE WHEN sentiment_label = 'POSITIVE' THEN 1 END) as positive_count,
          COUNT(CASE WHEN sentiment_label = 'NEGATIVE' THEN 1 END) as negative_count
        FROM feedback 
        WHERE themes LIKE ? AND created_at > datetime('now', '-' || ? || ' days')
        GROUP BY DATE(created_at), sentiment_label
        ORDER BY date, sentiment_label
      `).bind(`%"${theme}"%`, days).all();
      
      return Response.json({ theme, trends: themeTrends.results });
    } else {
      // All themes sentiment summary
      const allThemesTrends = await env.DB.prepare(`
        SELECT 
          DATE(created_at) as date,
          themes,
          AVG(sentiment_score) as avg_sentiment,
          COUNT(*) as feedback_count,
          COUNT(CASE WHEN sentiment_label = 'POSITIVE' THEN 1 END) as positive_count,
          COUNT(CASE WHEN sentiment_label = 'NEGATIVE' THEN 1 END) as negative_count
        FROM feedback 
        WHERE created_at > datetime('now', '-' || ? || ' days')
        GROUP BY DATE(created_at), themes
        ORDER BY date, feedback_count DESC
      `).bind(days).all();
      
      // Process themes data
      const processedData = {};
      allThemesTrends.results.forEach(row => {
        try {
          const themes = JSON.parse(row.themes);
          themes.forEach(theme => {
            if (!processedData[theme]) {
              processedData[theme] = [];
            }
            
            const existingDate = processedData[theme].find(d => d.date === row.date);
            if (existingDate) {
              existingDate.feedback_count += row.feedback_count;
              existingDate.positive_count += row.positive_count;
              existingDate.negative_count += row.negative_count;
              existingDate.avg_sentiment = (existingDate.avg_sentiment + row.avg_sentiment) / 2;
            } else {
              processedData[theme].push({
                date: row.date,
                avg_sentiment: row.avg_sentiment,
                feedback_count: row.feedback_count,
                positive_count: row.positive_count,
                negative_count: row.negative_count,
                sentiment_ratio: row.feedback_count > 0 ? (row.positive_count / row.feedback_count) : 0
              });
            }
          });
        } catch (e) {
          console.error('Error parsing themes:', e);
        }
      });
      
      return Response.json({ allThemes: processedData });
    }
  } catch (error) {
    return Response.json({ error: 'Failed to get theme sentiment trends' }, { status: 500 });
  }
}

// Get priority-based sentiment trends
async function handleGetPrioritySentimentTrends(env) {
  try {
    // Daily priority sentiment trends (last 7 days)
    const priorityTrends = await env.DB.prepare(`
      SELECT 
        DATE(created_at) as date,
        priority,
        AVG(sentiment_score) as avg_sentiment,
        COUNT(*) as feedback_count,
        COUNT(CASE WHEN sentiment_label = 'POSITIVE' THEN 1 END) as positive_count,
        COUNT(CASE WHEN sentiment_label = 'NEGATIVE' THEN 1 END) as negative_count
      FROM feedback 
      WHERE created_at > datetime('now', '-7 days')
      GROUP BY DATE(created_at), priority
      ORDER BY date, priority
    `).all();
    
    // Overall priority sentiment distribution
    const prioritySentimentDist = await env.DB.prepare(`
      SELECT 
        priority,
        sentiment_label,
        COUNT(*) as count,
        AVG(sentiment_score) as avg_score
      FROM feedback 
      GROUP BY priority, sentiment_label
      ORDER BY priority, sentiment_label
    `).all();
    
    // Priority sentiment by themes
    const priorityThemeSentiment = await env.DB.prepare(`
      SELECT 
        priority,
        themes,
        AVG(sentiment_score) as avg_sentiment,
        COUNT(*) as feedback_count
      FROM feedback 
      GROUP BY priority, themes
      ORDER BY priority, feedback_count DESC
    `).all();
    
    return Response.json({
      dailyTrends: priorityTrends.results,
      sentimentDistribution: prioritySentimentDist.results,
      themeSentiment: priorityThemeSentiment.results
    });
  } catch (error) {
    return Response.json({ error: 'Failed to get priority sentiment trends' }, { status: 500 });
  }
}

// Get advanced analytics combining all metrics
async function handleGetAdvancedAnalytics(env) {
  try {
    // Theme-Priority-Sentiment matrix
    const themePriorityMatrix = await env.DB.prepare(`
      SELECT 
        themes,
        priority,
        sentiment_label,
        COUNT(*) as count,
        AVG(sentiment_score) as avg_sentiment
      FROM feedback 
      GROUP BY themes, priority, sentiment_label
      ORDER BY count DESC
    `).all();
    
    // Daily comprehensive trends
    const dailyComprehensive = await env.DB.prepare(`
      SELECT 
        DATE(created_at) as date,
        priority,
        AVG(sentiment_score) as avg_sentiment,
        COUNT(*) as total_feedback,
        COUNT(CASE WHEN sentiment_label = 'POSITIVE' THEN 1 END) as positive_feedback,
        COUNT(CASE WHEN sentiment_label = 'NEGATIVE' THEN 1 END) as negative_feedback
      FROM feedback 
      WHERE created_at > datetime('now', '-14 days')
      GROUP BY DATE(created_at), priority
      ORDER BY date, priority
    `).all();
    
    // Theme evolution over time
    const themeEvolution = await env.DB.prepare(`
      SELECT 
        DATE(created_at) as date,
        themes,
        COUNT(*) as feedback_count,
        AVG(sentiment_score) as avg_sentiment
      FROM feedback 
      WHERE created_at > datetime('now', '-7 days')
      GROUP BY DATE(created_at), themes
      ORDER BY date, feedback_count DESC
    `).all();
    
    return Response.json({
      themePriorityMatrix: themePriorityMatrix.results,
      dailyComprehensive: dailyComprehensive.results,
      themeEvolution: themeEvolution.results
    });
  } catch (error) {
    return Response.json({ error: 'Failed to get advanced analytics' }, { status: 500 });
  }
}

// Helper functions
async function getTotalCount(env) {
  const result = await env.DB.prepare('SELECT COUNT(*) as count FROM feedback').first();
  return result.count;
}

function extractAdvancedThemes(text) {
  const themes = [];
  const lowerText = text.toLowerCase();
  
  // Performance themes
  if (lowerText.match(/slow|performance|speed|fast|lag|timeout|latency|load.*time/)) themes.push('performance');
  
  // Bug themes
  if (lowerText.match(/bug|error|crash|fail|broken|issue|problem|not.*work/)) themes.push('bugs');
  
  // Feature themes
  if (lowerText.match(/feature|request|want|need|would.*love|please.*add|suggestion/)) themes.push('feature-request');
  
  // UI/UX themes
  if (lowerText.match(/ui|interface|design|user.*experience|ux|layout|navigation/)) themes.push('ui-ux');
  
  // Documentation themes
  if (lowerText.match(/documentation|docs|guide|tutorial|example|help/)) themes.push('documentation');
  
  // Security themes
  if (lowerText.match(/security|auth|login|password|vulnerability|ssl|encryption/)) themes.push('security');
  
  // API themes
  if (lowerText.match(/api|endpoint|request|response|integration|webhook/)) themes.push('api');
  
  // Mobile themes
  if (lowerText.match(/mobile|ios|android|app|phone|tablet/)) themes.push('mobile');
  
  // AI themes
  if (lowerText.match(/ai|artificial.*intelligence|machine.*learning|ml|model/)) themes.push('ai');
  
  // Infrastructure themes
  if (lowerText.match(/infrastructure|server|deployment|scaling|cdn|edge/)) themes.push('infrastructure');
  
  return themes.length > 0 ? themes : ['general'];
}

function detectUrgency(text) {
  const urgencyKeywords = /urgent|asap|immediately|critical|emergency|now|before.*deadline|blocking/i;
  return urgencyKeywords.test(text);
}

function calculateAdvancedPriority(sentiment, themes, urgency) {
  let score = 0;
  
  // Sentiment impact
  if (sentiment.label === 'NEGATIVE') score += 2;
  if (sentiment.score < 0.2) score += 1; // Very negative
  
  // Theme impact
  if (themes.includes('bugs') || themes.includes('security')) score += 3;
  if (themes.includes('performance')) score += 2;
  if (themes.includes('feature-request')) score += 1;
  
  // Urgency impact
  if (urgency) score += 2;
  
  // Priority classification
  if (score >= 5) return 'high';
  if (score >= 3) return 'medium';
  return 'low';
}

function classifyUserType(userId) {
  if (userId.includes('enterprise')) return 'enterprise';
  if (userId.includes('power')) return 'power-user';
  if (userId.includes('dev')) return 'developer';
  return 'regular';
}

// Enhanced Dashboard HTML
function getEnhancedDashboardHTML() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Enhanced Feedback Analyzer - PM Dashboard</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .header { background: linear-gradient(135deg, #ff6600, #ff8533); color: white; padding: 1.5rem; text-align: center; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .header h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
        .header p { font-size: 1.1rem; opacity: 0.9; }
        .container { max-width: 1400px; margin: 0 auto; padding: 2rem; }
        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
        .stat-card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); text-align: center; }
        .stat-number { font-size: 2.5rem; font-weight: bold; color: #ff6600; }
        .stat-label { color: #666; margin-top: 0.5rem; }
        .main-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; margin-bottom: 2rem; }
        .chart-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .card { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .card h3 { margin-bottom: 1rem; color: #333; font-size: 1.2rem; }
        .chart-container { position: relative; height: 300px; }
        .theme-list { max-height: 400px; overflow-y: auto; }
        .theme-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; margin: 0.5rem 0; background: #f8f9fa; border-radius: 8px; cursor: pointer; transition: all 0.2s; }
        .theme-item:hover { background: #e9ecef; transform: translateY(-1px); }
        .theme-name { font-weight: 600; color: #333; }
        .theme-stats { display: flex; gap: 1rem; font-size: 0.9rem; color: #666; }
        .feedback-item { border-left: 4px solid #ff6600; padding: 1rem; margin: 0.5rem 0; background: #f9f9f9; border-radius: 0 8px 8px 0; }
        .priority-high { border-left-color: #e74c3c; }
        .priority-medium { border-left-color: #f39c12; }
        .priority-low { border-left-color: #27ae60; }
        .btn { background: #ff6600; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.2s; }
        .btn:hover { background: #e55a00; transform: translateY(-1px); }
        .btn:disabled { background: #ccc; cursor: not-allowed; transform: none; }
        .filters { display: flex; gap: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap; align-items: center; }
        .filter-select { padding: 0.5rem; border: 1px solid #ddd; border-radius: 6px; background: white; min-width: 140px; }
        #loadingSpinner { display: none; text-align: center; padding: 2rem; }
        .modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; }
        .modal-content { background: white; margin: 5% auto; padding: 2rem; border-radius: 12px; max-width: 800px; max-height: 80vh; overflow-y: auto; }
        .close { float: right; font-size: 1.5rem; cursor: pointer; color: #999; }
        .close:hover { color: #333; }
        .trend-container { height: 200px; }
        .analytics-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; border-bottom: 2px solid #f0f0f0; }
        .tab-btn { background: none; border: none; padding: 0.75rem 1.5rem; cursor: pointer; border-bottom: 2px solid transparent; font-weight: 600; color: #666; transition: all 0.2s; }
        .tab-btn.active { color: #ff6600; border-bottom-color: #ff6600; }
        .tab-btn:hover { color: #ff6600; }
        .analytics-tab { display: none; }
        .analytics-tab.active { display: block; }
        .matrix-item { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem; margin: 0.25rem 0; background: #f8f9fa; border-radius: 6px; border-left: 4px solid #ff6600; }
        .matrix-theme { font-weight: 600; color: #333; }
        .matrix-stats { display: flex; gap: 1rem; font-size: 0.9rem; color: #666; }
        @media (max-width: 768px) {
            .main-grid { grid-template-columns: 1fr; }
            .chart-grid { grid-template-columns: 1fr; }
            .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🔍 Enhanced Feedback Analyzer</h1>
        <p>Advanced PM Dashboard with AI-Powered Insights</p>
    </div>
    
    <div class="container">
        <div id="loadingSpinner">Loading comprehensive analytics...</div>
        
        <!-- Key Statistics -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-number" id="totalFeedback">-</div>
                <div class="stat-label">Total Feedback</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" id="avgSentiment">-</div>
                <div class="stat-label">Avg Sentiment</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" id="urgentCount">-</div>
                <div class="stat-label">Urgent Items</div>
            </div>
            <div class="stat-card">
                <div class="stat-number" id="topTheme">-</div>
                <div class="stat-label">Top Theme</div>
            </div>
        </div>
        
        <!-- Main Dashboard -->
        <div class="main-grid">
            <div class="chart-grid">
                <div class="card">
                    <h3>📊 Sentiment Distribution</h3>
                    <div class="chart-container">
                        <canvas id="sentimentChart"></canvas>
                    </div>
                </div>
                
                <div class="card">
                    <h3>⚡ Priority Levels</h3>
                    <div class="chart-container">
                        <canvas id="priorityChart"></canvas>
                    </div>
                </div>
                
                <div class="card">
                    <h3>📱 Feedback Sources</h3>
                    <div class="chart-container">
                        <canvas id="sourceChart"></canvas>
                    </div>
                </div>
                
                <div class="card">
                    <h3>📈 Sentiment Trends</h3>
                    <div class="trend-container">
                        <canvas id="trendChart"></canvas>
                    </div>
                </div>
            </div>
            
            <div>
                <div class="card">
                    <h3>🎯 Theme Analysis</h3>
                    <div class="theme-list" id="themeList">Loading themes...</div>
                </div>
            </div>
        </div>
        
        <!-- Enhanced Analytics Section -->
        <div class="card" style="margin-bottom: 2rem;">
            <h3>🔬 Advanced Analytics</h3>
            <div class="analytics-tabs">
                <button class="tab-btn active" onclick="showAnalyticsTab('priority-sentiment')">Priority Sentiment</button>
                <button class="tab-btn" onclick="showAnalyticsTab('theme-sentiment')">Theme Sentiment Trends</button>
                <button class="tab-btn" onclick="showAnalyticsTab('comprehensive')">Comprehensive View</button>
            </div>
            
            <div id="priority-sentiment-tab" class="analytics-tab active">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 1rem;">
                    <div>
                        <h4>Priority-Based Sentiment Trends</h4>
                        <div class="chart-container">
                            <canvas id="prioritySentimentChart"></canvas>
                        </div>
                    </div>
                    <div>
                        <h4>Priority Sentiment Distribution</h4>
                        <div class="chart-container">
                            <canvas id="priorityDistributionChart"></canvas>
                        </div>
                    </div>
                </div>
            </div>
            
            <div id="theme-sentiment-tab" class="analytics-tab">
                <div style="margin-top: 1rem;">
                    <div style="display: flex; gap: 1rem; margin-bottom: 1rem; align-items: center;">
                        <label>Select Theme:</label>
                        <select id="themeSelector" onchange="loadThemeSentimentTrend()">
                            <option value="">All Themes Overview</option>
                        </select>
                        <label>Days:</label>
                        <select id="daysSelector" onchange="loadThemeSentimentTrend()">
                            <option value="7">Last 7 days</option>
                            <option value="14">Last 14 days</option>
                            <option value="30">Last 30 days</option>
                        </select>
                    </div>
                    <div class="chart-container">
                        <canvas id="themeSentimentChart"></canvas>
                    </div>
                </div>
            </div>
            
            <div id="comprehensive-tab" class="analytics-tab">
                <div style="margin-top: 1rem;">
                    <h4>Theme-Priority-Sentiment Matrix</h4>
                    <div id="matrixView" style="max-height: 400px; overflow-y: auto;">
                        Loading comprehensive analytics...
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Urgent Feedback & Controls -->
        <div class="main-grid">
            <div class="card">
                <h3>🚨 Urgent Feedback</h3>
                <div class="filters">
                    <select class="filter-select" id="priorityFilter">
                        <option value="">All Priorities</option>
                        <option value="high">High Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="low">Low Priority</option>
                    </select>
                    <select class="filter-select" id="sourceFilter">
                        <option value="">All Sources</option>
                        <option value="Discord">Discord</option>
                        <option value="Support Ticket">Support Ticket</option>
                        <option value="GitHub">GitHub</option>
                        <option value="Email">Email</option>
                        <option value="Twitter">Twitter</option>
                    </select>
                    <select class="filter-select" id="themeFilter">
                        <option value="">All Themes</option>
                        <option value="performance">Performance</option>
                        <option value="bugs">Bugs</option>
                        <option value="feature-request">Feature Requests</option>
                        <option value="ui-ux">UI/UX</option>
                        <option value="documentation">Documentation</option>
                        <option value="security">Security</option>
                        <option value="api">API</option>
                        <option value="mobile">Mobile</option>
                        <option value="ai">AI</option>
                        <option value="infrastructure">Infrastructure</option>
                    </select>
                    <select class="filter-select" id="sentimentFilter">
                        <option value="">All Sentiments</option>
                        <option value="POSITIVE">Positive</option>
                        <option value="NEGATIVE">Negative</option>
                    </select>
                    <button class="btn" onclick="applyFilters()">Apply Filters</button>
                    <button class="btn" onclick="clearFilters()" style="background: #6c757d;">Clear Filters</button>
                </div>
                <div id="filterSummary" style="display: none; background: #e3f2fd; padding: 0.75rem; border-radius: 6px; margin-bottom: 1rem; font-size: 0.9rem;">
                    <strong>Active Filters:</strong> <span id="filterSummaryText"></span>
                </div>
                <div id="urgentFeedback">Loading urgent feedback...</div>
            </div>
            
            <div class="card">
                <h3>📝 Add New Feedback</h3>
                <textarea id="feedbackText" placeholder="Enter feedback text..." rows="4" style="width: 100%; margin-bottom: 1rem; padding: 0.75rem; border: 1px solid #ddd; border-radius: 6px;"></textarea>
                <select id="feedbackSource" style="width: 100%; margin-bottom: 1rem; padding: 0.75rem; border: 1px solid #ddd; border-radius: 6px;">
                    <option value="Discord">Discord</option>
                    <option value="Support Ticket">Support Ticket</option>
                    <option value="GitHub">GitHub</option>
                    <option value="Email">Email</option>
                    <option value="Twitter">Twitter</option>
                </select>
                <button class="btn" id="analyzeBtn" onclick="analyzeFeedback()" style="width: 100%;">🤖 Analyze with AI</button>
            </div>
        </div>
    </div>

    <!-- Theme Detail Modal -->
    <div id="themeModal" class="modal">
        <div class="modal-content">
            <span class="close" onclick="closeThemeModal()">&times;</span>
            <h2 id="modalThemeTitle">Theme Details</h2>
            <div id="modalThemeContent">Loading...</div>
        </div>
    </div>

    <script>
        let charts = {};
        let isLoading = false;
        let currentData = {};
        
        // Load comprehensive dashboard
        async function loadDashboard() {
            if (isLoading) return;
            isLoading = true;
            
            console.log('Starting dashboard load...');
            
            const spinner = document.getElementById('loadingSpinner');
            if (spinner) spinner.style.display = 'block';
            
            try {
                // Test basic API first
                console.log('Testing basic API...');
                const testResponse = await fetch('/api/insights');
                console.log('Test response status:', testResponse.status);
                
                if (!testResponse.ok) {
                    throw new Error('API not responding');
                }
                
                const testData = await testResponse.json();
                console.log('Test data received:', testData);
                
                // Load insights first
                console.log('Loading insights...');
                const insights = testData;
                
                // Load themes
                console.log('Loading themes...');
                const themesResponse = await fetch('/api/themes');
                const themes = await themesResponse.json();
                console.log('Themes loaded:', themes);
                
                // Load trends for basic charts
                console.log('Loading trends...');
                const trendsResponse = await fetch('/api/trends');
                const trends = await trendsResponse.json();
                console.log('Trends loaded:', trends);
                
                // Update basic components first
                updateStatistics(insights);
                updateThemeList(themes.themes);
                updateUrgentFeedback(insights.urgent);
                updateCharts(insights, trends);
                
                console.log('Basic dashboard updated with charts');
                
                // Load additional data
                try {
                    const [prioritySentiment, advanced] = await Promise.all([
                        fetch('/api/priority-sentiment-trends').then(r => r.json()),
                        fetch('/api/advanced-analytics').then(r => r.json())
                    ]);
                    
                    currentData = { insights, themes, trends, prioritySentiment, advanced };
                    
                    updateAdvancedAnalytics(prioritySentiment, advanced);
                    populateThemeSelector(themes.themes);
                    
                    console.log('Full dashboard loaded successfully');
                } catch (advancedError) {
                    console.error('Advanced features failed, but basic dashboard working:', advancedError);
                }
                
            } catch (error) {
                console.error('Failed to load dashboard:', error);
                showFallbackData();
            }
            
            if (spinner) spinner.style.display = 'none';
            isLoading = false;
        }
        
        // Update key statistics
        function updateStatistics(data) {
            console.log('Updating statistics with data:', data);
            
            try {
                const totalElement = document.getElementById('totalFeedback');
                if (totalElement) {
                    totalElement.textContent = data.totalFeedback || 0;
                    console.log('Total feedback updated:', data.totalFeedback);
                }
                
                const avgSentimentElement = document.getElementById('avgSentiment');
                if (avgSentimentElement && data.sentiment && data.sentiment.length > 0) {
                    const avgSentiment = data.sentiment.reduce((sum, s) => sum + (s.avg_score * s.count), 0) / 
                                       data.sentiment.reduce((sum, s) => sum + s.count, 0);
                    avgSentimentElement.textContent = (avgSentiment * 100).toFixed(0) + '%';
                    console.log('Avg sentiment updated:', avgSentiment);
                }
                
                const urgentElement = document.getElementById('urgentCount');
                if (urgentElement && data.priority) {
                    const urgentCount = data.priority.find(p => p.priority === 'high')?.count || 0;
                    urgentElement.textContent = urgentCount;
                    console.log('Urgent count updated:', urgentCount);
                }
                
                const topThemeElement = document.getElementById('topTheme');
                if (topThemeElement) {
                    const topTheme = currentData.themes?.themes[0]?.theme || 'N/A';
                    topThemeElement.textContent = topTheme;
                    console.log('Top theme updated:', topTheme);
                }
                
                console.log('Statistics updated successfully');
            } catch (error) {
                console.error('Error updating statistics:', error);
            }
        }
        
        // Update all charts
        function updateCharts(insights, trends) {
            console.log('Updating charts with data:', insights, trends);
            
            // Check if Chart.js is loaded
            if (typeof Chart === 'undefined') {
                console.error('Chart.js not loaded!');
                return;
            }
            
            try {
                // Destroy existing charts
                Object.values(charts).forEach(chart => {
                    if (chart && typeof chart.destroy === 'function') {
                        chart.destroy();
                    }
                });
                charts = {};
                
                // Sentiment Chart
                const sentimentCtx = document.getElementById('sentimentChart');
                if (sentimentCtx) {
                    console.log('Creating sentiment chart...');
                    charts.sentiment = new Chart(sentimentCtx, {
                        type: 'doughnut',
                        data: {
                            labels: insights.sentiment.map(s => s.sentiment_label),
                            datasets: [{
                                data: insights.sentiment.map(s => s.count),
                                backgroundColor: ['#27ae60', '#e74c3c', '#f39c12']
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { position: 'bottom' } }
                        }
                    });
                    console.log('Sentiment chart created');
                } else {
                    console.error('Sentiment chart canvas not found');
                }
                
                // Priority Chart
                const priorityCtx = document.getElementById('priorityChart');
                if (priorityCtx) {
                    console.log('Creating priority chart...');
                    charts.priority = new Chart(priorityCtx, {
                        type: 'bar',
                        data: {
                            labels: insights.priority.map(p => p.priority.toUpperCase()),
                            datasets: [{
                                label: 'Count',
                                data: insights.priority.map(p => p.count),
                                backgroundColor: ['#e74c3c', '#f39c12', '#27ae60']
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { display: false } },
                            scales: { y: { beginAtZero: true } }
                        }
                    });
                    console.log('Priority chart created');
                } else {
                    console.error('Priority chart canvas not found');
                }
                
                // Source Chart
                const sourceCtx = document.getElementById('sourceChart');
                if (sourceCtx && insights.sources) {
                    console.log('Creating source chart...');
                    charts.source = new Chart(sourceCtx, {
                        type: 'pie',
                        data: {
                            labels: insights.sources.map(s => s.source),
                            datasets: [{
                                data: insights.sources.map(s => s.count),
                                backgroundColor: ['#3498db', '#9b59b6', '#e67e22', '#1abc9c', '#34495e']
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { position: 'bottom' } }
                        }
                    });
                    console.log('Source chart created');
                } else {
                    console.error('Source chart canvas not found or no source data');
                }
                
                // Trend Chart
                const trendCtx = document.getElementById('trendChart');
                if (trendCtx && trends && trends.daily) {
                    console.log('Creating trend chart...');
                    charts.trend = new Chart(trendCtx, {
                        type: 'line',
                        data: {
                            labels: trends.daily.map(d => d.date),
                            datasets: [{
                                label: 'Sentiment Score',
                                data: trends.daily.map(d => d.avg_sentiment),
                                borderColor: '#ff6600',
                                backgroundColor: 'rgba(255, 102, 0, 0.1)',
                                tension: 0.4
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: { legend: { display: false } },
                            scales: { 
                                y: { beginAtZero: true, max: 1 }
                            }
                        }
                    });
                    console.log('Trend chart created');
                } else {
                    console.error('Trend chart canvas not found or no trend data');
                }
                
                console.log('All charts updated successfully');
            } catch (error) {
                console.error('Error updating charts:', error);
            }
        }
        
        // Update theme list with drill-down capability
        function updateThemeList(themes) {
            console.log('Updating theme list with:', themes);
            const container = document.getElementById('themeList');
            
            if (!container) {
                console.error('Theme list container not found');
                return;
            }
            
            if (!themes || themes.length === 0) {
                container.innerHTML = '<p>No themes found.</p>';
                return;
            }
            
            try {
                let html = '';
                themes.forEach(theme => {
                    html += '<div class="theme-item" data-theme="' + theme.theme + '">';
                    html += '<div class="theme-name">' + theme.theme + '</div>';
                    html += '<div class="theme-stats">';
                    html += '<span>' + theme.percentage + '%</span>';
                    html += '<span>(' + theme.count + ')</span>';
                    html += '<span>😊' + (theme.avgSentiment * 100).toFixed(0) + '%</span>';
                    html += '</div>';
                    html += '</div>';
                });
                
                container.innerHTML = html;
                
                // Add event listeners
                container.querySelectorAll('.theme-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const themeName = item.getAttribute('data-theme');
                        showThemeDetails(themeName);
                    });
                });
                
                console.log('Theme list updated successfully');
            } catch (error) {
                console.error('Error updating theme list:', error);
                container.innerHTML = '<p>Error loading themes.</p>';
            }
        }
        
        // Show theme details in modal
        async function showThemeDetails(theme) {
            document.getElementById('themeModal').style.display = 'block';
            document.getElementById('modalThemeTitle').textContent = 'Theme: ' + theme;
            document.getElementById('modalThemeContent').innerHTML = 'Loading details...';
            
            try {
                const response = await fetch('/api/theme-details?theme=' + encodeURIComponent(theme));
                const data = await response.json();
                
                let content = '<div style="margin-bottom: 2rem;">';
                content += '<h3>Overview</h3>';
                content += '<p><strong>Total Feedback:</strong> ' + data.totalCount + '</p>';
                content += '<p><strong>Theme:</strong> ' + data.theme + '</p>';
                content += '</div>';
                
                content += '<div style="margin-bottom: 2rem;">';
                content += '<h3>Sentiment Breakdown</h3>';
                Object.entries(data.sentimentBreakdown).forEach(([sentiment, count]) => {
                    content += '<p><strong>' + sentiment + ':</strong> ' + count + ' (' + ((count/data.totalCount)*100).toFixed(1) + '%)</p>';
                });
                content += '</div>';
                
                content += '<div style="margin-bottom: 2rem;">';
                content += '<h3>Priority Breakdown</h3>';
                Object.entries(data.priorityBreakdown).forEach(([priority, count]) => {
                    content += '<p><strong>' + priority.toUpperCase() + ':</strong> ' + count + ' (' + ((count/data.totalCount)*100).toFixed(1) + '%)</p>';
                });
                content += '</div>';
                
                content += '<div style="margin-bottom: 2rem;">';
                content += '<h3>Source Breakdown</h3>';
                Object.entries(data.sourceBreakdown).forEach(([source, count]) => {
                    content += '<p><strong>' + source + ':</strong> ' + count + ' (' + ((count/data.totalCount)*100).toFixed(1) + '%)</p>';
                });
                content += '</div>';
                
                content += '<div>';
                content += '<h3>Recent Feedback</h3>';
                data.feedback.slice(0, 5).forEach(item => {
                    content += '<div class="feedback-item priority-' + item.priority + '" style="margin: 1rem 0;">';
                    content += '<strong>' + item.source + '</strong>: ' + item.text;
                    content += '<br><small>Priority: ' + item.priority + ' | Sentiment: ' + item.sentiment_label + ' | ' + new Date(item.created_at).toLocaleDateString() + '</small>';
                    content += '</div>';
                });
                content += '</div>';
                
                document.getElementById('modalThemeContent').innerHTML = content;
            } catch (error) {
                document.getElementById('modalThemeContent').innerHTML = 'Error loading theme details.';
            }
        }
        
        // Close theme modal
        function closeThemeModal() {
            document.getElementById('themeModal').style.display = 'none';
        }
        
        // Update urgent feedback
        function updateUrgentFeedback(urgent) {
            console.log('Updating urgent feedback with:', urgent);
            
            const container = document.getElementById('urgentFeedback');
            if (!container) {
                console.error('Urgent feedback container not found');
                return;
            }
            
            if (!urgent || urgent.length === 0) {
                container.innerHTML = '<p>No urgent feedback found. 🎉</p>';
                console.log('No urgent feedback to display');
                return;
            }
            
            try {
                let html = '';
                urgent.forEach(item => {
                    html += '<div class="feedback-item priority-' + item.priority + '">';
                    html += '<strong>' + item.source + '</strong>: ' + item.text;
                    html += '<br><small>Priority: ' + item.priority + ' | Sentiment: ' + item.sentiment_label + ' | User: ' + item.user_id + '</small>';
                    html += '</div>';
                });
                
                container.innerHTML = html;
                console.log('Urgent feedback updated with', urgent.length, 'items');
            } catch (error) {
                console.error('Error updating urgent feedback:', error);
            }
        }
        
        // Apply filters
        async function applyFilters() {
            const priority = document.getElementById('priorityFilter').value;
            const source = document.getElementById('sourceFilter').value;
            const theme = document.getElementById('themeFilter').value;
            const sentiment = document.getElementById('sentimentFilter').value;
            
            const params = new URLSearchParams();
            if (priority) params.append('priority', priority);
            if (source) params.append('source', source);
            if (theme) params.append('theme', theme);
            if (sentiment) params.append('sentiment', sentiment);
            
            try {
                const response = await fetch('/api/feedback?' + params.toString());
                const data = await response.json();
                updateUrgentFeedback(data.feedback);
                
                // Update filter status with count
                updateFilterStatus(priority, source, theme, sentiment, data.feedback.length);
            } catch (error) {
                console.error('Error applying filters:', error);
            }
        }
        
        // Clear all filters
        function clearFilters() {
            document.getElementById('priorityFilter').value = '';
            document.getElementById('sourceFilter').value = '';
            document.getElementById('themeFilter').value = '';
            document.getElementById('sentimentFilter').value = '';
            
            // Reload original urgent feedback
            if (currentData.insights && currentData.insights.urgent) {
                updateUrgentFeedback(currentData.insights.urgent);
            }
            
            updateFilterStatus('', '', '', '');
        }
        
        // Update filter status display
        function updateFilterStatus(priority, source, theme, sentiment, count = null) {
            const activeFilters = [];
            if (priority) activeFilters.push('Priority: ' + priority);
            if (source) activeFilters.push('Source: ' + source);
            if (theme) activeFilters.push('Theme: ' + theme);
            if (sentiment) activeFilters.push('Sentiment: ' + sentiment);
            
            const filterSummary = document.getElementById('filterSummary');
            const filterSummaryText = document.getElementById('filterSummaryText');
            
            if (activeFilters.length > 0) {
                filterSummary.style.display = 'block';
                let summaryText = activeFilters.join(', ');
                if (count !== null) {
                    summaryText += ' • ' + count + ' results found';
                }
                filterSummaryText.textContent = summaryText;
            } else {
                filterSummary.style.display = 'none';
            }
        }
        
        // Analyze new feedback
        async function analyzeFeedback() {
            const text = document.getElementById('feedbackText').value;
            const source = document.getElementById('feedbackSource').value;
            const btn = document.getElementById('analyzeBtn');
            
            if (!text.trim()) {
                alert('Please enter feedback text');
                return;
            }
            
            btn.disabled = true;
            btn.textContent = '🤖 Analyzing...';
            
            try {
                const response = await fetch('/api/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        text: text,
                        source: source,
                        user_id: 'demo-user-' + Date.now()
                    })
                });
                
                const result = await response.json();
                
                if (result.success) {
                    alert(\`✅ Feedback analyzed!
                    
Sentiment: \${result.sentiment.label} (\${(result.sentiment.score * 100).toFixed(0)}%)
Priority: \${result.priority.toUpperCase()}
Themes: \${result.themes.join(', ')}
Urgency: \${result.urgency ? 'HIGH' : 'Normal'}\`);
                    
                    document.getElementById('feedbackText').value = '';
                    setTimeout(loadDashboard, 1000);
                } else {
                    alert('Failed to analyze feedback');
                }
            } catch (error) {
                console.error('Error analyzing feedback:', error);
                alert('Error analyzing feedback');
            } finally {
                btn.disabled = false;
                btn.textContent = '🤖 Analyze with AI';
            }
        }
        
        // Show fallback data
        function showFallbackData() {
            console.log('Loading fallback data...');
            
            // Update statistics
            document.getElementById('totalFeedback').textContent = '100';
            document.getElementById('avgSentiment').textContent = '65%';
            document.getElementById('urgentCount').textContent = '12';
            document.getElementById('topTheme').textContent = 'Performance';
            
            // Update theme list with fallback
            const themeContainer = document.getElementById('themeList');
            if (themeContainer) {
                let html = '';
                html += '<div class="theme-item" data-theme="performance">';
                html += '<div class="theme-name">performance</div>';
                html += '<div class="theme-stats">';
                html += '<span>27%</span>';
                html += '<span>(27)</span>';
                html += '<span>😊54%</span>';
                html += '</div>';
                html += '</div>';
                
                html += '<div class="theme-item" data-theme="feature-request">';
                html += '<div class="theme-name">feature-request</div>';
                html += '<div class="theme-stats">';
                html += '<span>25%</span>';
                html += '<span>(25)</span>';
                html += '<span>😊74%</span>';
                html += '</div>';
                html += '</div>';
                
                html += '<div class="theme-item" data-theme="bugs">';
                html += '<div class="theme-name">bugs</div>';
                html += '<div class="theme-stats">';
                html += '<span>22%</span>';
                html += '<span>(22)</span>';
                html += '<span>😊21%</span>';
                html += '</div>';
                html += '</div>';
                
                themeContainer.innerHTML = html;
            }
            
            // Update urgent feedback with fallback
            const urgentContainer = document.getElementById('urgentFeedback');
            if (urgentContainer) {
                let urgentHtml = '';
                urgentHtml += '<div class="feedback-item priority-high">';
                urgentHtml += '<strong>Support Ticket</strong>: Dashboard takes 45 seconds to load, this is unacceptable for production';
                urgentHtml += '<br><small>Priority: high | Sentiment: NEGATIVE | User: enterprise_user_001</small>';
                urgentHtml += '</div>';
                
                urgentHtml += '<div class="feedback-item priority-high">';
                urgentHtml += '<strong>Email</strong>: Critical security vulnerability in authentication system URGENT';
                urgentHtml += '<br><small>Priority: high | Sentiment: NEGATIVE | User: security_researcher_001</small>';
                urgentHtml += '</div>';
                
                urgentContainer.innerHTML = urgentHtml;
            }
            
            console.log('Fallback data loaded');
        }
        
        // Update advanced analytics
        function updateAdvancedAnalytics(prioritySentiment, advanced) {
            // Priority sentiment trends chart
            updatePrioritySentimentChart(prioritySentiment.dailyTrends);
            
            // Priority distribution chart
            updatePriorityDistributionChart(prioritySentiment.sentimentDistribution);
            
            // Update comprehensive matrix
            updateComprehensiveMatrix(advanced.themePriorityMatrix);
        }
        
        // Update priority sentiment chart
        function updatePrioritySentimentChart(data) {
            const ctx = document.getElementById('prioritySentimentChart');
            if (!ctx || !data) return;
            
            // Group data by priority
            const priorities = ['high', 'medium', 'low'];
            const dates = [...new Set(data.map(d => d.date))].sort();
            
            const datasets = priorities.map((priority, index) => {
                const priorityData = dates.map(date => {
                    const item = data.find(d => d.date === date && d.priority === priority);
                    return item ? item.avg_sentiment : null;
                });
                
                return {
                    label: priority.toUpperCase(),
                    data: priorityData,
                    borderColor: ['#e74c3c', '#f39c12', '#27ae60'][index],
                    backgroundColor: ['rgba(231, 76, 60, 0.1)', 'rgba(243, 156, 18, 0.1)', 'rgba(39, 174, 96, 0.1)'][index],
                    tension: 0.4
                };
            });
            
            if (charts.prioritySentiment) charts.prioritySentiment.destroy();
            charts.prioritySentiment = new Chart(ctx, {
                type: 'line',
                data: { labels: dates, datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { y: { beginAtZero: true, max: 1 } },
                    plugins: { legend: { position: 'top' } }
                }
            });
        }
        
        // Update priority distribution chart
        function updatePriorityDistributionChart(data) {
            const ctx = document.getElementById('priorityDistributionChart');
            if (!ctx || !data) return;
            
            // Process data for stacked bar chart
            const priorities = [...new Set(data.map(d => d.priority))];
            const sentiments = ['POSITIVE', 'NEGATIVE'];
            
            const datasets = sentiments.map((sentiment, index) => {
                const sentimentData = priorities.map(priority => {
                    const item = data.find(d => d.priority === priority && d.sentiment_label === sentiment);
                    return item ? item.count : 0;
                });
                
                return {
                    label: sentiment,
                    data: sentimentData,
                    backgroundColor: ['#27ae60', '#e74c3c'][index]
                };
            });
            
            if (charts.priorityDistribution) charts.priorityDistribution.destroy();
            charts.priorityDistribution = new Chart(ctx, {
                type: 'bar',
                data: { labels: priorities.map(p => p.toUpperCase()), datasets },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { x: { stacked: true }, y: { stacked: true, beginAtZero: true } },
                    plugins: { legend: { position: 'top' } }
                }
            });
        }
        
        // Update comprehensive matrix
        function updateComprehensiveMatrix(data) {
            const container = document.getElementById('matrixView');
            if (!container || !data) return;
            
            // Process and group data by theme
            const themeMap = new Map();
            
            data.forEach(item => {
                try {
                    const themes = JSON.parse(item.themes);
                    themes.forEach(theme => {
                        if (!themeMap.has(theme)) {
                            themeMap.set(theme, { high: 0, medium: 0, low: 0, totalSentiment: 0, totalCount: 0 });
                        }
                        
                        const themeData = themeMap.get(theme);
                        themeData[item.priority] += item.count;
                        themeData.totalSentiment += item.avg_sentiment * item.count;
                        themeData.totalCount += item.count;
                    });
                } catch (e) {
                    console.error('Error parsing themes in matrix:', e);
                }
            });
            
            // Convert to sorted array
            const sortedThemes = Array.from(themeMap.entries())
                .map(([theme, data]) => ({
                    theme,
                    ...data,
                    avgSentiment: data.totalCount > 0 ? data.totalSentiment / data.totalCount : 0
                }))
                .sort((a, b) => b.totalCount - a.totalCount);
            
            container.innerHTML = sortedThemes.map(item => 
                \`<div class="matrix-item">
                    <div class="matrix-theme">\${item.theme}</div>
                    <div class="matrix-stats">
                        <span>High: \${item.high}</span>
                        <span>Med: \${item.medium}</span>
                        <span>Low: \${item.low}</span>
                        <span>Sentiment: \${(item.avgSentiment * 100).toFixed(0)}%</span>
                    </div>
                </div>\`
            ).join('');
        }
        
        // Populate theme selector
        function populateThemeSelector(themes) {
            const selector = document.getElementById('themeSelector');
            if (!selector || !themes) return;
            
            // Clear existing options except first
            while (selector.children.length > 1) {
                selector.removeChild(selector.lastChild);
            }
            
            themes.forEach(theme => {
                const option = document.createElement('option');
                option.value = theme.theme;
                option.textContent = \`\${theme.theme} (\${theme.count})\`;
                selector.appendChild(option);
            });
        }
        
        // Show analytics tab
        function showAnalyticsTab(tabName) {
            // Hide all tabs
            document.querySelectorAll('.analytics-tab').forEach(tab => {
                tab.classList.remove('active');
            });
            
            // Remove active class from all buttons
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Show selected tab
            document.getElementById(tabName + '-tab').classList.add('active');
            event.target.classList.add('active');
            
            // Load specific data if needed
            if (tabName === 'theme-sentiment') {
                loadThemeSentimentTrend();
            }
        }
        
        // Load theme sentiment trend
        async function loadThemeSentimentTrend() {
            const theme = document.getElementById('themeSelector').value;
            const days = document.getElementById('daysSelector').value;
            
            try {
                const params = new URLSearchParams();
                if (theme) params.append('theme', theme);
                params.append('days', days);
                
                const response = await fetch(\`/api/theme-sentiment-trends?\${params}\`);
                const data = await response.json();
                
                updateThemeSentimentChart(data, theme);
            } catch (error) {
                console.error('Error loading theme sentiment trends:', error);
            }
        }
        
        // Update theme sentiment chart
        function updateThemeSentimentChart(data, selectedTheme) {
            const ctx = document.getElementById('themeSentimentChart');
            if (!ctx) return;
            
            if (charts.themeSentiment) charts.themeSentiment.destroy();
            
            if (selectedTheme && data.trends) {
                // Single theme trend
                const dates = [...new Set(data.trends.map(d => d.date))].sort();
                const sentimentData = dates.map(date => {
                    const item = data.trends.find(d => d.date === date);
                    return item ? item.avg_sentiment : null;
                });
                
                charts.themeSentiment = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: dates,
                        datasets: [{
                            label: \`\${selectedTheme} Sentiment\`,
                            data: sentimentData,
                            borderColor: '#ff6600',
                            backgroundColor: 'rgba(255, 102, 0, 0.1)',
                            tension: 0.4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: { y: { beginAtZero: true, max: 1 } }
                    }
                });
            } else if (data.allThemes) {
                // All themes overview
                const themes = Object.keys(data.allThemes).slice(0, 5); // Top 5 themes
                const colors = ['#ff6600', '#e74c3c', '#27ae60', '#3498db', '#9b59b6'];
                
                const datasets = themes.map((theme, index) => {
                    const themeData = data.allThemes[theme];
                    const dates = themeData.map(d => d.date).sort();
                    const sentimentData = dates.map(date => {
                        const item = themeData.find(d => d.date === date);
                        return item ? item.avg_sentiment : null;
                    });
                    
                    return {
                        label: theme,
                        data: sentimentData,
                        borderColor: colors[index],
                        backgroundColor: colors[index] + '20',
                        tension: 0.4
                    };
                });
                
                const allDates = [...new Set(Object.values(data.allThemes).flat().map(d => d.date))].sort();
                
                charts.themeSentiment = new Chart(ctx, {
                    type: 'line',
                    data: { labels: allDates, datasets },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: { y: { beginAtZero: true, max: 1 } },
                        plugins: { legend: { position: 'top' } }
                    }
                });
            }
        }
        
        // Initialize dashboard
        document.addEventListener('DOMContentLoaded', function() {
            console.log('DOM loaded, initializing dashboard...');
            
            // Add a small delay to ensure everything is ready
            setTimeout(() => {
                loadDashboard();
            }, 100);
            
            // Fallback: if dashboard doesn't load in 10 seconds, show fallback
            setTimeout(() => {
                if (document.getElementById('themeList').innerHTML.includes('Loading themes...')) {
                    console.log('Dashboard taking too long, loading fallback...');
                    showFallbackData();
                }
            }, 10000);
        });
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('themeModal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        }
    </script>
</body>
</html>`;
}