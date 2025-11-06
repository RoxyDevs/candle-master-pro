"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { backtestingResults } from "@/lib/data"
import { History, Percent, DollarSign, Ratio } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"
import { useState, useEffect } from "react"

const chartConfig = {
  profit: {
    label: "Profit",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export default function BacktestingCard() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <History className="h-6 w-6" />
            <span>Backtesting Summary</span>
        </CardTitle>
        <CardDescription>Historical performance of the current strategy.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-3 gap-4 text-center">
            <div>
                <Percent className="h-5 w-5 mx-auto text-muted-foreground mb-1" />
                <p className="text-xs text-muted-foreground">Win Rate</p>
                <p className="text-lg font-semibold">{isClient ? `${backtestingResults.winRate}%` : '...'}</p>
            </div>
            <div>
                <DollarSign className="h-5 w-5 mx-auto text-muted-foreground mb-1" />
                <p className="text-xs text-muted-foreground">P/L</p>
                <p className="text-lg font-semibold text-green-600">{isClient ? `$${backtestingResults.profitLoss.toLocaleString('en-US')}`: '...'}</p>
            </div>
            <div>
                <Ratio className="h-5 w-5 mx-auto text-muted-foreground mb-1" />
                <p className="text-xs text-muted-foreground">Profit Factor</p>
                <p className="text-lg font-semibold">{isClient ? backtestingResults.profitFactor : '...'}</p>
            </div>
        </div>
        <div className="h-[150px] w-full">
            {isClient ? (
              <ChartContainer config={chartConfig}>
                  <ResponsiveContainer>
                      <BarChart data={backtestingResults.performance} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                          <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                          <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                          <Bar dataKey="profit" fill="var(--color-profit)" radius={4} />
                      </BarChart>
                  </ResponsiveContainer>
              </ChartContainer>
            ) : (
              <div className="h-[150px] w-full animate-pulse rounded-lg bg-muted" />
            )}
        </div>
      </CardContent>
    </Card>
  )
}
