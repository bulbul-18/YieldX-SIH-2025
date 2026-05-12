
'use client';

import { useState, useCallback, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, DollarSign, Leaf, Sprout, Circle, Volume2, Globe, Loader, Icon, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { useLanguage } from '@/context/LanguageContext';
import { textToSpeech } from '@/ai/flows/audio-flow';
import { useToast } from '@/hooks/use-toast';


export default function FarmerDashboard() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const [predictedYield, setPredictedYield] = useState<string | null>(null);

  useEffect(() => {
    setPredictedYield(searchParams.get("predictedYield") || null);
  }, [searchParams]);

  const handlePlayRecommendation = useCallback(async () => {
    if (isPlaying) return;

    const recommendationText = t.dashboard.recommendationText;
    setIsPlaying(true);
    try {
      const { audio } = await textToSpeech(recommendationText);
      const audioEl = new Audio(audio);
      audioEl.play();
      audioEl.onended = () => setIsPlaying(false);
    } catch (error) {
      console.error("Error playing audio recommendation:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not play audio recommendation.",
      });
      setIsPlaying(false);
    }
  }, [isPlaying, toast, t]);


  const yieldFertilizerData = [
    { month: 'Jan', yield: 186, fertilizer: 80 },
    { month: 'Feb', yield: 305, fertilizer: 90 },
    { month: 'Mar', yield: 237, fertilizer: 120 },
    { month: 'Apr', yield: 273, fertilizer: 150 },
    { month: 'May', yield: 209, fertilizer: 130 },
    { month: 'Jun', yield: 214, fertilizer: 140 },
  ];

  const rainfallYieldData = [
      { date: '2023-01', yield: 250, rainfall: 120 },
      { date: '2023-02', yield: 280, rainfall: 150 },
      { date: '2023-03', yield: 320, rainfall: 180 },
      { date: '2023-04', yield: 300, rainfall: 160 },
      { date: '2023-05', yield: 350, rainfall: 200 },
      { date: '2023-06', yield: 380, rainfall: 220 },
  ];

  const cropProfitData = [
    { name: 'Corn', profit: 4000, fill: 'hsl(var(--chart-1))' },
    { name: 'Soybeans', profit: 3000, fill: 'hsl(var(--chart-2))' },
    { name: 'Wheat', profit: 2000, fill: 'hsl(var(--chart-3))' },
    { name: 'Canola', profit: 2780, fill: 'hsl(var(--chart-4))' },
  ];

  const chartConfig = {
    yield: {
      label: t.dashboard.yieldLabel,
      color: 'hsl(var(--chart-1))',
    },
    fertilizer: {
      label: t.dashboard.fertilizerLabel,
      color: 'hsl(var(--chart-2))',
    },
    rainfall: {
      label: t.dashboard.rainfallLabel,
      color: 'hsl(var(--chart-2))',
    },
    profit: {
      label: t.dashboard.profitLabel,
    }
  };

  return (
    <Suspense fallback={
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
        <Globe2 className="mb-4 h-12 w-12 animate-spin text-muted-foreground" />
      <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
     }
    >
    <div className="flex min-h-screen w-full flex-col bg-background pt-16">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t.dashboard.predictedYield}</CardTitle>
              <Sprout className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{predictedYield ? `${predictedYield} tons` : '1,200 tons'}</div>
              <p className="text-xs text-muted-foreground">
                {predictedYield ? 'Based on your latest data' : '+20.1% from last month'}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t.dashboard.profitability}</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">💵45,231.89</div>
              <p className="text-xs text-muted-foreground">+180.1% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t.dashboard.sustainabilityScore}</CardTitle>
              <Leaf className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8.5/10</div>
              <p className="text-xs text-muted-foreground">Top 10% in the region</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t.dashboard.recommendations}</CardTitle>
              <BrainCircuit className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm">{t.dashboard.recommendationText}</p>
              <Button variant="ghost" size="icon" className="mt-2 -ml-2 h-8 w-8" onClick={handlePlayRecommendation} disabled={isPlaying}>
                {isPlaying ? <Loader className="h-4 w-4 animate-spin" /> : <Volume2 className="h-4 w-4" />}
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader className="flex flex-row items-center">
              <div className="grid gap-2">
                <CardTitle>{t.dashboard.yieldVsFertilizer}</CardTitle>
                <CardDescription>{t.dashboard.yieldVsFertilizerDescription}</CardDescription>
              </div>
              <Badge className="ml-auto" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                <Circle className="mr-2 h-2 w-2 fill-green-500 text-green-500" />
                {t.dashboard.lowRisk}
              </Badge>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart data={yieldFertilizerData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
                  <YAxis />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="yield" fill="hsl(var(--chart-1))" radius={4} />
                  <Bar dataKey="fertilizer" fill="hsl(var(--chart-2))" radius={4} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{t.dashboard.rainfallVsYield}</CardTitle>
              <CardDescription>{t.dashboard.rainfallVsYieldDescription}</CardDescription>
              <div className="flex items-center gap-2 pt-2">
                <Circle className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                <span className="text-sm text-muted-foreground">{t.dashboard.moderateRisk}</span>
              </div>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <LineChart data={rainfallYieldData}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                  <Tooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="yield" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={true} />
                  <Line type="monotone" dataKey="rainfall" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={true} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className="xl:col-span-3">
            <CardHeader>
              <CardTitle>{t.dashboard.profitComparison}</CardTitle>
              <CardDescription>{t.dashboard.profitComparisonDescription}</CardDescription>
              <div className="flex items-center gap-2 pt-2">
                <Circle className="h-3 w-3 fill-red-500 text-red-500" />
                <span className="text-sm text-muted-foreground">{t.dashboard.highRisk}</span>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart data={cropProfitData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} />
                  <Tooltip cursor={{fill: 'hsl(var(--muted))'}} content={<ChartTooltipContent />} />
                  <Bar dataKey="profit" layout="vertical" radius={5} />
                </BarChart>
              </ChartContainer>
              <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <PieChart>
                    <Tooltip content={<ChartTooltipContent nameKey="profit" />} />
                    <Pie data={cropProfitData} dataKey="profit" nameKey="name" />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
    </Suspense>
  );
}

export const dynamic = 'force-dynamic';
