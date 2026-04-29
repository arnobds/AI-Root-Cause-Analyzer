require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/analyze', async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GROQ_API_KEY not set in environment.' });
  }

  const { logs, metrics, service, env, time } = req.body;
  if (!logs && !metrics) {
    return res.status(400).json({ error: 'Provide at least logs or metrics.' });
  }

  const prompt = `You are an expert DevOps/SRE root cause analyzer. Analyze the following incident and respond ONLY with a valid JSON object — no markdown, no backticks, no explanation.

Incident:
- Service: ${service || 'unknown'}
- Environment: ${env || 'unknown'}
- Time: ${time || 'unknown'}
- Logs/Stack Trace:
${logs || '(none provided)'}
- Metrics/Alerts:
${metrics || '(none provided)'}

Return exactly this JSON structure:
{
  "severity": "CRITICAL|HIGH|MEDIUM|LOW",
  "confidence": 85,
  "root_cause": "One clear sentence naming the root cause",
  "root_cause_detail": "2-3 sentences with technical explanation",
  "contributing_factors": ["factor 1", "factor 2"],
  "immediate_steps": ["step 1", "step 2", "step 3", "step 4"],
  "prevention": "1-2 sentences on prevention and lessons from past incidents",
  "affected_components": ["component1", "component2"]
}`;

  try {
    // Groq API — OpenAI-compatible, free tier available at console.groq.com
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // fast, free, excellent quality
        max_tokens: 1024,
        temperature: 0.2,
        messages: [
          { role: 'system', content: 'You are an expert DevOps/SRE root cause analyzer. Always respond with valid JSON only.' },
          { role: 'user', content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(response.status).json({ error: errText });
    }

    const data = await response.json();
    const raw = data.choices?.[0]?.message?.content || '';
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) return res.status(500).json({ error: 'No JSON in model response.' });

    const result = JSON.parse(match[0]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ RCA Analyzer running at http://localhost:${PORT}`);
});
