import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { signals } from "@/lib/data"
import { TrendingUp, TrendingDown, GitCommitVertical } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function SignalsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <GitCommitVertical className="h-6 w-6" />
          <span>Trading Signals</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {signals.map((signal) => (
            <li key={signal.id} className="flex items-start gap-4">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full",
                  signal.type === 'BUY' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'
                )}
              >
                {signal.type === 'BUY' ? (
                  <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <Badge variant={signal.type === 'BUY' ? 'default' : 'destructive'} className={cn(signal.type === 'BUY' ? 'bg-green-600' : 'bg-red-600', 'text-white')}>{signal.type}</Badge>
                  <span className="text-sm font-semibold">${signal.price.toFixed(2)}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{signal.pattern}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
