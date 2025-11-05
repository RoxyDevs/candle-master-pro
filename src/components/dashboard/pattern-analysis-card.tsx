'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { runPatternAnalysis } from '@/app/actions'
import { Loader2, BrainCircuit, Wand2 } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'

export default function PatternAnalysisCard() {
  const [isLoading, setIsLoading] = useState(false)
  const [patterns, setPatterns] = useState<string[] | null>(null)
  const { toast } = useToast()

  const handleAnalysis = async () => {
    setIsLoading(true)
    setPatterns(null)
    try {
      const result = await runPatternAnalysis()
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Analysis Failed',
          description: result.error,
        })
      } else {
        setPatterns(result.patterns)
      }
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'An unexpected error occurred.',
      })
    }
    setIsLoading(false)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <BrainCircuit className="h-6 w-6" />
          <span>AI Pattern Analysis</span>
        </CardTitle>
        <CardDescription>
          Use GenAI to identify significant candlestick patterns at key levels.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Button onClick={handleAnalysis} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Wand2 className="mr-2 h-4 w-4" />
              Analyze Patterns
            </>
          )}
        </Button>
        {patterns && (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Identified Patterns:</h3>
            {patterns.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {patterns.map((pattern, index) => (
                        <Badge key={index} variant="secondary">{pattern}</Badge>
                    ))}
                </div>
            ) : (
              <p className="text-sm text-muted-foreground">No significant patterns were found at key levels.</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
