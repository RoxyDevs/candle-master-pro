'use server';

import { identifyKeyCandlestickPatterns } from '@/ai/flows/identify-key-candlestick-patterns';
import { ohlcvData, keyLevels } from '@/lib/data';

export async function runPatternAnalysis(): Promise<{ patterns: string[]; error?: null } | { error: string; patterns?: null }> {
  try {
    // In a real application, you would fetch this data or receive it as input
    const result = await identifyKeyCandlestickPatterns({
      ohlcvData: JSON.stringify(ohlcvData),
      keyLevels: JSON.stringify(keyLevels),
    });

    // Simulate a delay to show loading state
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return { patterns: result.patterns };
  } catch (error) {
    console.error('Error during pattern analysis:', error);
    return { error: 'Failed to analyze patterns due to a server error.' };
  }
}
