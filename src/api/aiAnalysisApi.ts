import apiClient from './client'
import type { AIAnalysisResult, AnalysisInput } from '@/types/analysis'

interface GenerateReportResponse {
  data: AIAnalysisResult
}

export async function generateAIReport(input: AnalysisInput): Promise<AIAnalysisResult> {
  const response = await apiClient.post<GenerateReportResponse>('/ai/analyze', input)
  return response.data.data
}
