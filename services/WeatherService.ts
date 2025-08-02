interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export class WeatherService {
  private static readonly API_URL = 'https://brief-thousands-sunset-9fcb1c78-485f-4967-ac04-2759a8fa1462.mastra.cloud/api/agents/weatherAgent/stream';
  
  private static readonly HEADERS = {
    'Accept': '*/*',
    'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8,fr;q=0.7',
    'Connection': 'keep-alive',
    'Content-Type': 'application/json',
    'x-mastra-dev-playground': 'true',
  };

  static async sendMessage(
    userMessage: string,
    conversationHistory: any[],
    threadId: string,
    onChunk: (chunk: string) => void
  ): Promise<void> {
    try {
      const messages = conversationHistory.map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      const requestBody = {
        messages,
        runId: 'weatherAgent',
        maxRetries: 2,
        maxSteps: 5,
        temperature: 0.5,
        topP: 1,
        runtimeContext: {},
        threadId,
        resourceId: 'weatherAgent',
      };

      console.log('Sending request to weather API:', {
        url: this.API_URL,
        headers: this.HEADERS,
        body: requestBody
      });
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: this.HEADERS,
        body: JSON.stringify(requestBody),
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`Weather service unavailable (${response.status}). Please try again later.`);
      }

      if (!response.body) {
        throw new Error('No response body received');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          
          if (done) break;
          
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          
          // Keep the last incomplete line in buffer
          buffer = lines.pop() || '';
          
          for (const line of lines) {
            if (line.trim() === '') continue;
            
            if (line.startsWith('data: ')) {
              const data = line.slice(6).trim();
              
              if (data === '[DONE]') {
                return;
              }
              
              try {
                const parsed = JSON.parse(data);
                console.log('Parsed chunk:', parsed);
                
                // Handle different response formats
                if (parsed.content) {
                  onChunk(parsed.content);
                } else if (parsed.delta?.content) {
                  onChunk(parsed.delta.content);
                } else if (parsed.choices?.[0]?.delta?.content) {
                  onChunk(parsed.choices[0].delta.content);
                } else if (parsed.text) {
                  onChunk(parsed.text);
                } else if (typeof parsed === 'string') {
                  onChunk(parsed);
                }
              } catch (parseError) {
                console.log('Parse error, treating as plain text:', data);
                // If it's not JSON, treat as plain text
                if (data && data !== '[DONE]') {
                  onChunk(data);
                }
              }
            } else if (line.trim() && !line.startsWith('event:')) {
              // Handle non-SSE formatted responses
              try {
                const parsed = JSON.parse(line);
                if (parsed.content) {
                  onChunk(parsed.content);
                } else if (parsed.text) {
                  onChunk(parsed.text);
                }
              } catch {
                // Treat as plain text
                console.log('Treating line as plain text:', line);
                onChunk(line);
              }
            }
          }
        }
        
        // Process any remaining buffer content
        if (buffer.trim()) {
          try {
            const parsed = JSON.parse(buffer);
            if (parsed.content) {
              onChunk(parsed.content);
            } else if (parsed.text) {
              onChunk(parsed.text);
            }
          } catch {
            onChunk(buffer);
          }
        }
      } finally {
        reader.releaseLock();
      }
    } catch (error) {
      console.error('WeatherService error:', error);
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network connection failed. Please check your internet connection and try again.');
      }
      
      throw error instanceof Error ? error : new Error('An unexpected error occurred. Please try again.');
    }
  }
}