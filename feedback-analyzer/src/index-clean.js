// SignalFlow - Feedback Intelligence for PMs
// Enhanced Cloudflare PM Intern Assignment with Workers AI Integration

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // Route handling
    if (url.pathname === '/') {
      return new Response(getDashboardHTML(), {
        headers: { 'Content-Type': 'text/html' }
      });
    }
    
    // Core API endpoints
    if (url.pathname === '/api/themes' && request.method === 'GET') {
      return handleGetThemes(env);
    }
    
    if (url.pathname === '/api/theme-details' && request.method === 'GET') {
      return handleGetThemeDetails(env, url.searchParams);
    }
    
    if (url.pathname === '/api/trends' && request.method === 'GET') {
      return handleGetTrends(env);
    }
    
    if (url.pathname === '/api/feedback' && request.method === 'GET') {
      return handleGetFilteredFeedback(env, url.searchParams);
    }
    
    if (url.pathname === '/api/analyze' && request.method === 'POST') {
      return handleAnalyzeFeedback(request, env);
    }
    
    if (url.pathname === '/api/insights' && request.method === 'GET') {
      return handleGetInsights(env);
    }
    
    // Enhanced analytics endpoints
    if (url.pathname === '/api/theme-sentiment-trends' && request.method === 'GET') {
      return handleGetThemeSentimentTrends(env, url.searchParams);
    }
    
    if (url.pathname === '/api/theme-priority-analysis' && request.method === 'GET') {
      return handleGetThemePriorityAnalysis(env, url.searchParams);
    }
    
    // New enhanced endpoints
    if (url.pathname === '/api/daily-aggregates' && request.method === 'GET') {
      return handleGetDailyAggregates(env, url.searchParams);
    }
    
    if (url.pathname === '/api/priority-dashboard' && request.method === 'GET') {
      return handleGetPriorityDashboard(env);
    }
    
    if (url.pathname === '/api/value-analysis' && request.method === 'GET') {
      return handleGetValueAnalysis(env);
    }
    
    if (url.pathname === '/api/urgency-analysis' && request.method === 'GET') {
      return handleGetUrgencyAnalysis(env);
    }
    
    if (url.pathname === '/api/morning-report' && request.method === 'GET') {
      return handleGetMorningReport(env);
    }
    
    // Batch processing endpoint
    if (url.pathname === '/api/process-daily-batch' && request.method === 'POST') {
      return handleProcessDailyBatch(request, env);
    }
    
    return new Response('Not Found', { status: 404 });
  }
};

// Get filtered feedback
async function handleGetFilteredFeedback(env, params) {
  try {
    let query = 'SELECT * FROM feedback WHERE 1=1';
    const bindings = [];
    
    const theme = params.get('theme');
    const source = params.get('source');
    const priority = params.get('priority');
    const sentiment = params.get('sentiment');
    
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
    
    query += ' ORDER BY created_at DESC LIMIT 50';
    
    const { results } = await env.DB.prepare(query).bind(...bindings).all();
    return Response.json({ feedback: results });
  } catch (error) {
    return Response.json({ error: 'Failed to fetch filtered feedback' }, { status: 500 });
  }
}

// Get theme analysis
async function handleGetThemes(env) {
  try {
    const queryResult = await env.DB.prepare(`
      SELECT themes, COUNT(*) as count, AVG(sentiment_score) as avg_sentiment
      FROM feedback 
      GROUP BY themes
      ORDER BY count DESC
    `).all();
    
    const results = queryResult.results || [];
    const themeMap = new Map();
    const totalResult = await env.DB.prepare(`SELECT COUNT(*) as count FROM feedback`).first();
    const totalFeedback = totalResult?.count || 0;
    
    if (totalFeedback === 0) {
      return Response.json({ themes: [] });
    }
    
    results.forEach(row => {
      try {
        const themesStr = row.themes || '[]';
        const themes = JSON.parse(themesStr);
        if (Array.isArray(themes)) {
          themes.forEach(theme => {
            if (themeMap.has(theme)) {
              const existing = themeMap.get(theme);
              const avgSentiment = row.avg_sentiment || 0.5;
              themeMap.set(theme, {
                count: existing.count + (row.count || 0),
                totalSentiment: existing.totalSentiment + (avgSentiment * (row.count || 0)),
                feedbackCount: existing.feedbackCount + (row.count || 0)
              });
            } else {
              const avgSentiment = row.avg_sentiment || 0.5;
              themeMap.set(theme, {
                count: row.count || 0,
                totalSentiment: avgSentiment * (row.count || 0),
                feedbackCount: row.count || 0
              });
            }
          });
        }
      } catch (e) {
        console.error('Error parsing themes:', e, row);
      }
    });
    
    const themeStats = Array.from(themeMap.entries()).map(([theme, data]) => ({
      theme,
      count: data.count,
      percentage: totalFeedback > 0 ? ((data.count / totalFeedback) * 100).toFixed(1) : '0.0',
      avgSentiment: data.feedbackCount > 0 ? (data.totalSentiment / data.feedbackCount).toFixed(3) : '0.500'
    })).sort((a, b) => b.count - a.count);
    
    return Response.json({ themes: themeStats });
  } catch (error) {
    console.error('Error in handleGetThemes:', error);
    return Response.json({ error: 'Failed to get themes: ' + error.message, themes: [] }, { status: 500 });
  }
}