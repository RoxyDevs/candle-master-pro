import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { alerts } from "@/lib/data"
import { Bell, TrendingUp, TrendingDown, Gauge, CandlestickChart as CandlestickChartIcon } from "lucide-react"

const iconMap: { [key: string]: React.ElementType } = {
    TrendingUp,
    TrendingDown,
    Gauge,
    CandlestickChart: CandlestickChartIcon,
};

export default function AlertsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Bell className="h-6 w-6" />
          <span>Alerts Feed</span>
        </CardTitle>
        <CardDescription>Recent notifications and market events.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {alerts.map((alert) => {
            const Icon = iconMap[alert.icon] || Bell;
            return (
              <li key={alert.id} className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
