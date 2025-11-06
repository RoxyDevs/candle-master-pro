"use client"

import { Area, Bar, ComposedChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { ohlcvData } from "@/lib/data"
import type { ChartConfig } from "@/components/ui/chart"
import { useState, useEffect } from "react"

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--chart-1))",
  },
  volume: {
    label: "Volume",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

export default function CandlestickChart() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Market Overview</CardTitle>
        <CardDescription>Price and Volume for selected asset.</CardDescription>
      </CardHeader>
      <CardContent>
        {isClient ? (
          <ChartContainer config={chartConfig} className="h-[350px] w-full">
            <ResponsiveContainer>
              <ComposedChart data={ohlcvData}>
                <XAxis 
                  dataKey="date" 
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(-2)}
                />
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => `$${value}`}
                  domain={['dataMin - 10', 'dataMax + 10']}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => `${value / 1e6}M`}
                />
                <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" hideLabel />}
                />
                <Legend />
                <Area
                  dataKey="close"
                  name="Price"
                  type="monotone"
                  yAxisId="left"
                  fill="var(--color-price)"
                  fillOpacity={0.1}
                  stroke="var(--color-price)"
                  stackId="a"
                />
                <Bar
                  dataKey="volume"
                  name="Volume"
                  yAxisId="right"
                  fill="var(--color-volume)"
                  radius={[4, 4, 0, 0]}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartContainer>
        ) : (
          <div className="h-[350px] w-full animate-pulse rounded-lg bg-muted" />
        )}
      </CardContent>
    </Card>
  )
}
