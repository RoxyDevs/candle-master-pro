import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { indicators } from "@/lib/data"
import { Gauge, TrendingUp, Waves, BarChartHorizontalBig } from "lucide-react"

const indicatorItems = [
    {
      icon: Gauge,
      label: "RSI (14)",
      value: indicators.rsi.toFixed(2),
    },
    {
      icon: TrendingUp,
      label: "MA (50/200)",
      value: `${indicators.ma.short} / ${indicators.ma.long}`,
    },
    {
      icon: Waves,
      label: "ATR (14)",
      value: indicators.atr.toFixed(2),
    },
    {
      icon: BarChartHorizontalBig,
      label: "Volume",
      value: `${(indicators.volume / 1e6).toFixed(2)}M`,
    },
]

export default function IndicatorsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Key Indicators</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        {indicatorItems.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <item.icon className="h-6 w-6 text-muted-foreground" />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
            <span className="text-sm font-semibold">{item.value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
