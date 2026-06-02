import type { AIAnalysisResult, AnalysisInput } from '@/types/analysis'
import { generateMockAIAnalysis } from '@/mocks/stockMocks'

const USE_MOCK = true

export async function generateAIReport(input: AnalysisInput): Promise<AIAnalysisResult> {
  if (USE_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 1500))
    return generateMockAIAnalysis()
  }

  const response = await fetch('/api/ai/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(input)
  })
  
  const result = await response.json()
  return result.data
}
