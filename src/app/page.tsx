import Header from '@/components/dashboard/header';
import CandlestickChart from '@/components/dashboard/candlestick-chart';
import IndicatorsCard from '@/components/dashboard/indicators-card';
import PatternAnalysisCard from '@/components/dashboard/pattern-analysis-card';
import SignalsCard from '@/components/dashboard/signals-card';
import BacktestingCard from '@/components/dashboard/backtesting-card';
import AlertsCard from '@/components/dashboard/alerts-card';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <div className="lg:col-span-3">
             <CandlestickChart />
          </div>
          <div className="lg:col-span-1">
             <IndicatorsCard />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
            <PatternAnalysisCard />
            <SignalsCard />
            <BacktestingCard />
        </div>
        <div className="grid gap-4 md:gap-8">
          <AlertsCard />
        </div>
      </main>
    </div>
  );
}
