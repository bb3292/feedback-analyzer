# Feedback Analyzer - Cloudflare PM Intern Assignment

A tool that aggregates and analyzes customer feedback from multiple sources to help Product Managers identify trends, sentiment, and prioritize issues.

## 🏗️ Architecture

**Cloudflare Products Used:**
- **Workers**: Main application logic and API endpoints
- **Workers AI**: Sentiment analysis using DistilBERT model
- **D1 Database**: Store and query structured feedback data
- **KV Storage**: Caching for performance optimization

## 🚀 Features

- **Sentiment Analysis**: Automatically analyze feedback sentiment using AI
- **Theme Detection**: Categorize feedback by themes (performance, bugs, features, etc.)
- **Priority Scoring**: Smart prioritization based on sentiment + themes
- **Visual Dashboard**: Charts showing sentiment trends and priority distribution
- **Real-time Analysis**: Add and analyze new feedback instantly

## 📊 Dashboard Views

1. **Sentiment Overview**: Pie chart of positive/negative feedback
2. **Priority Distribution**: Bar chart of high/medium/low priority items
3. **Urgent Feedback**: List of high-priority items requiring immediate attention
4. **Add Feedback**: Interface to analyze new feedback in real-time

## 🛠️ Setup Instructions

1. **Install Dependencies**:
   ```bash
   cd feedback-analyzer
   npm install
   ```

2. **Set up D1 Database**:
   ```bash
   wrangler d1 create feedback-db
   wrangler d1 execute feedback-db --file=schema.sql
   ```

3. **Update wrangler.toml** with your database ID

4. **Deploy**:
   ```bash
   wrangler deploy
   ```

## 🎯 PM Insights

This tool addresses key PM pain points:
- **Scattered Feedback**: Aggregates from Discord, Support, GitHub, etc.
- **Manual Analysis**: AI-powered sentiment and theme detection
- **Prioritization**: Smart scoring helps focus on urgent issues
- **Stakeholder Communication**: Visual dashboard for team updates

## 🔧 Technical Implementation

- **Workers AI Integration**: Uses Hugging Face DistilBERT for sentiment analysis
- **D1 SQL Queries**: Efficient aggregation and filtering
- **Responsive UI**: Clean dashboard with Chart.js visualizations
- **RESTful API**: Clean separation between frontend and backend logic

## 📈 Sample Use Cases

1. **Daily Standup**: Show sentiment trends and urgent issues
2. **Sprint Planning**: Identify most requested features
3. **Customer Success**: Track sentiment improvements over time
4. **Engineering Prioritization**: Focus on high-impact bugs first