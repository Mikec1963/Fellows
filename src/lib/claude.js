// Claude API helper - calls our serverless function
// Never exposes the API key to the frontend

const CLAUDE_FUNCTION_URL = '/.netlify/functions/claude';

export const askClaude = async (messages, options = {}) => {
  const { system, maxTokens = 1024 } = options;

  try {
    const response = await fetch(CLAUDE_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages,
        system,
        max_tokens: maxTokens
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to get response from Claude');
    }

    const data = await response.json();
    
    // Extract text content from Claude's response
    const textContent = data.content
      .filter(block => block.type === 'text')
      .map(block => block.text)
      .join('\n');

    return {
      text: textContent,
      raw: data
    };

  } catch (error) {
    console.error('Claude API error:', error);
    throw error;
  }
};

// Convenience function for single message
export const chat = async (message, context = '') => {
  const system = context 
    ? `You are a helpful assistant for the AV Fellows Program. Context: ${context}`
    : 'You are a helpful assistant for the AV Fellows Program, helping with venture capital research, project management, and learning.';

  return askClaude(
    [{ role: 'user', content: message }],
    { system }
  );
};

// Function to help with project research
export const researchAssistant = async (topic, projectType) => {
  const system = `You are a venture capital research assistant for the AV Fellows Program. 
You help Fellows with ${projectType} projects. Be concise, data-driven, and actionable.
Focus on providing insights relevant to early-stage venture capital investing.`;

  return askClaude(
    [{ role: 'user', content: topic }],
    { system, maxTokens: 2048 }
  );
};

// Function to help write project deliverables
export const writingAssistant = async (prompt, deliverableType) => {
  const system = `You are a writing assistant for the AV Fellows Program.
Help write professional ${deliverableType} for venture capital contexts.
Use clear, concise language appropriate for investor communications.`;

  return askClaude(
    [{ role: 'user', content: prompt }],
    { system, maxTokens: 2048 }
  );
};

// Function for learning assistance
export const learningAssistant = async (question, module = '') => {
  const system = `You are a learning assistant for the AV Fellows Program.
Help Fellows understand venture capital concepts and the Alumni Ventures model.
${module ? `Current learning module: ${module}` : ''}
Be educational, clear, and use examples when helpful.`;

  return askClaude(
    [{ role: 'user', content: question }],
    { system }
  );
};
