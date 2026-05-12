
'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/LanguageContext';
import { Loader, MapPin, Cloudy, Camera, Sparkles, CheckCircle, AlertTriangle, Image as ImageIcon } from 'lucide-react';
import { diagnoseCrop, DiagnoseCropOutput } from '@/ai/flows/diagnose-crop-flow';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import Image from 'next/image';

const formSchema = z.object({
  crop: z.string().min(2, { message: 'Crop name must be at least 2 characters.' }),
  season: z.string().min(2, { message: 'Season must be at least 2 characters.' }),
  state: z.string().min(2, { message: 'State is required.' }),
  area: z.coerce.number().positive(),
  annual_rainfall: z.coerce.number().positive(),
  fertilizer: z.coerce.number().positive(),
  pesticide: z.coerce.number().positive(),
});

type FormData = z.infer<typeof formSchema>;

export default function InputFormPage() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const router = useRouter();
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [isFetchingRainfall, setIsFetchingRainfall] = useState(false);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  
  // Camera and Diagnosis State
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnoseCropOutput | null>(null);
  const [isDiagnosing, setIsDiagnosing] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      crop: '',
      season: '',
      state: '',
      area: 0,
      annual_rainfall: 0,
      fertilizer: 0,
      pesticide: 0,
    },
  });

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);
  
  const handleCaptureAndDiagnose = async () => {
if(!navigator.onLine) {
  // Show network error to user
  toast({ variant: 'destructive', title: "Network Error", description: "No internet connection. Please check your network and try again." });
  return;
}

    if (!videoRef.current) return;

    setIsDiagnosing(true);
    setCapturedImage(null);
    setDiagnosisResult(null);

    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const context = canvas.getContext('2d');
    context?.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const imageDataUri = canvas.toDataURL('image/jpeg');
    setCapturedImage(imageDataUri);

    try {
      const result = await diagnoseCrop({ imageDataUri });
      setDiagnosisResult(result);
      form.setValue('crop', result.cropName);
      toast({
        title: "Analysis Complete",
        description: `Crop identified as ${result.cropName}.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Diagnosis Failed",
        description: "Could not analyze the crop image. Please try again.",
      });
    } finally {
      setIsDiagnosing(false);
    }
  };

  const handleAutoFetchLocation = () => {
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocation not supported',
        description: 'Your browser does not support geolocation.',
      });
      return;
    }

    setIsFetchingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ latitude, longitude });
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          if (!response.ok) {
            throw new Error('Failed to fetch location data.');
          }
          const data = await response.json();
          const state = data.address?.state;
          if (state) {
            form.setValue('state', state);
            toast({
              title: 'Location Fetched',
              description: `State set to ${state}. You can now auto-fetch rainfall.`,
            });
          } else {
            throw new Error('Could not determine state from your location.');
          }
        } catch (error) {
          toast({
            variant: 'destructive',
            title: 'Error fetching location',
            description: (error as Error).message,
          });
        } finally {
          setIsFetchingLocation(false);
        }
      },
      (error) => {
        toast({
          variant: 'destructive',
          title: 'Geolocation Error',
          description: error.message,
        });
        setIsFetchingLocation(false);
      }
    );
  };

  const handleAutoFetchRainfall = async () => {
    if (!coords) {
      toast({
        variant: 'destructive',
        title: 'Location not set',
        description: 'Please auto-fetch your location first to get rainfall data.',
      });
      return;
    }

    setIsFetchingRainfall(true);
    try {
      // Using Open-Meteo for historical weather data (no API key required)
      const response = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=${coords.latitude}&longitude=${coords.longitude}&start_date=2022-01-01&end_date=2022-12-31&daily=precipitation_sum`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch rainfall data.');
      }
      const data = await response.json();
      const totalRainfall = data.daily.precipitation_sum.reduce((acc: number, daily: number) => acc + daily, 0);
      
      if (totalRainfall) {
        form.setValue('annual_rainfall', parseFloat(totalRainfall.toFixed(2)));
        toast({
          title: 'Annual Rainfall Fetched',
          description: `Set to approximately ${totalRainfall.toFixed(2)} mm based on last year's data.`,
        });
      } else {
        throw new Error('Could not calculate annual rainfall.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error fetching rainfall',
        description: (error as Error).message,
      });
    } finally {
      setIsFetchingRainfall(false);
    }
  };

  const onSubmit = (data: FormData) => {
    const mockPredictedYield = (data.area * 12.34).toFixed(2);

    toast({
      title: 'Form Submitted',
      description: 'Redirecting to dashboard with your prediction.',
    });
    
    router.push(`/dashboard?predictedYield=${mockPredictedYield}`);
  };


  return (
    <div className="flex min-h-screen w-full flex-col bg-background pt-16">
      <main className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-4xl space-y-8">
            {/* Camera Diagnosis Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Camera /> Crop Diagnosis</CardTitle>
                    <CardDescription>Use your camera to identify your crop and check for diseases.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    <div className="space-y-4">
                        <div className="relative aspect-video w-full overflow-hidden rounded-md border bg-muted">
                            <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
                            {!hasCameraPermission && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                                    <p className="text-white">Waiting for camera permission...</p>
                                </div>
                            )}
                        </div>
                         {!hasCameraPermission && (
                            <Alert variant="destructive">
                                <AlertTitle>Camera Access Required</AlertTitle>
                                <AlertDescription>Please allow camera access to use this feature.</AlertDescription>
                            </Alert>
                        )}
                        <Button onClick={handleCaptureAndDiagnose} disabled={!hasCameraPermission || isDiagnosing} className="w-full">
                            {isDiagnosing ? <Loader className="mr-2 animate-spin" /> : <Sparkles className="mr-2" />}
                            Capture & Analyze
                        </Button>
                    </div>

                    <div className="space-y-4">
                      {isDiagnosing && (
                        <div className="flex flex-col items-center justify-center space-y-2 rounded-md border border-dashed p-8 text-center h-full">
                           <Loader className="animate-spin text-primary" />
                           <p className="text-muted-foreground">AI is analyzing your crop...</p>
                        </div>
                      )}
                      {!isDiagnosing && capturedImage && diagnosisResult && (
                         <Card>
                            <CardHeader>
                               <CardTitle>Diagnosis Result</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="aspect-video w-full overflow-hidden rounded-md border">
                                    <Image src={capturedImage} alt="Captured crop" width={1600} height={900} className="h-full w-full object-cover" />
                                </div>
                               <Alert variant={diagnosisResult.isHealthy ? "default" : "destructive"}>
                                  {diagnosisResult.isHealthy ? <CheckCircle className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
                                  <AlertTitle>
                                    {diagnosisResult.isHealthy ? "Crop appears Healthy" : `Disease Detected: ${diagnosisResult.disease}`}
                                  </AlertTitle>
                                  <AlertDescription>
                                    Identified Crop: <strong>{diagnosisResult.cropName}</strong> (Confidence: {(diagnosisResult.confidence * 100).toFixed(0)}%)
                                  </AlertDescription>
                                </Alert>
                            </CardContent>
                         </Card>
                      )}
                      {!isDiagnosing && !capturedImage && (
                          <div className="flex flex-col items-center justify-center space-y-2 rounded-md border border-dashed p-8 text-center h-full">
                             <ImageIcon className="text-muted-foreground" />
                             <p className="text-muted-foreground">Your analysis will appear here.</p>
                          </div>
                      )}
                    </div>
                </CardContent>
            </Card>
            
            {/* Data Input Form Card */}
            <Card className="w-full">
              <CardHeader>
                <CardTitle>{t.input.cardTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="crop"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.input.crop}</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Wheat (or auto-detected)" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="season"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.input.season}</FormLabel>
                            <FormControl>
                               <Input placeholder="e.g., Kharif" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center justify-between">
                                <FormLabel>{t.input.state}</FormLabel>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={handleAutoFetchLocation}
                                    disabled={isFetchingLocation}
                                    className="text-xs"
                                >
                                    {isFetchingLocation ? (
                                        <Loader className="mr-2 h-3 w-3 animate-spin" />
                                    ) : (
                                        <MapPin className="mr-2 h-3 w-3" />
                                    )}
                                    Auto-fetch
                                </Button>
                            </div>
                            <FormControl>
                              <Input placeholder="e.g., Punjab" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="area"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.input.area}</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="e.g., 100" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="annual_rainfall"
                        render={({ field }) => (
                           <FormItem>
                            <div className="flex items-center justify-between">
                              <FormLabel>{t.input.annual_rainfall}</FormLabel>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={handleAutoFetchRainfall}
                                disabled={isFetchingRainfall || !coords}
                                className="text-xs"
                              >
                                {isFetchingRainfall ? (
                                  <Loader className="mr-2 h-3 w-3 animate-spin" />
                                ) : (
                                  <Cloudy className="mr-2 h-3 w-3" />
                                )}
                                Auto-fetch
                              </Button>
                            </div>
                            <FormControl>
                              <Input type="number" placeholder="e.g., 500" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="fertilizer"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.input.fertilizer}</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="e.g., 120" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="pesticide"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t.input.pesticide}</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="e.g., 2.5" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? t.input.submitting : t.input.submit}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
