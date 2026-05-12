"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, Feather, Loader, Sparkles, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { generateChatResponse } from "@/ai/flows/chat-flow";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  prompt: z.string().min(1, { message: "Please enter a question." }),
});

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function KisanAiPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });

  const handlePromptClick = (prompt: string) => {
    form.setValue("prompt", prompt);
    handleSubmitPrompt(prompt);
  };

  const handleSubmitPrompt = async (prompt: string) => {
    if (!navigator.onLine) {
      // Show network error
      toast({
        variant: "destructive",
        title: "Network Error",
        description:
          "No internet connection. Please check your network and try again.",
      });
      return;
    }

    //guard clause for empty prompt
    if (!prompt || prompt.trim() === "") {
    toast({
      variant: "destructive",
      title: "Nothing to Submit",
      description: "Ask a question first.",
    });
    return;
  }

    if (isLoading) return;

    setIsLoading(true);
    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: prompt },
    ];
    setMessages(newMessages);
    form.reset();

    try {
      const response = await generateChatResponse(prompt);
      setMessages([...newMessages, { role: "assistant", content: response }]);
    } catch (error) {
      console.error("AI chat error:", error);
      toast({
        variant: "destructive",
        title: "AI Chat Error",
        description: "Could not get a response from the AI. Please try again.",
      });
      // Remove the user's message if the AI fails
      setMessages(messages);
    } finally {
      setIsLoading(false);
    }
  };

  const examplePrompts = [
    t.kisanAI.example1,
    t.kisanAI.example2,
    t.kisanAI.example3,
    t.kisanAI.example4,
  ];

  return (
    <div className="flex min-h-screen w-full flex-col bg-background pt-16">
      <main className="flex flex-1 flex-col items-center p-4">
        <div className="w-full max-w-4xl">
          <Card className="border-0 shadow-none bg-transparent">
            <CardContent className="p-0">
              <div className="flex flex-col h-[85vh]">
                {/* Chat Messages */}
                <div className="flex-1 space-y-6 overflow-y-auto  pr-4 hide-scrollbar">
                  {messages.length === 0 && !isLoading && (
                    <div className="text-center flex flex-col items-center justify-center h-full">
                      <div className="p-4 bg-primary/10 rounded-full mb-4 border-2 border-primary/20">
                        <Bot className="w-16 h-16 text-primary" />
                      </div>
                      <h2 className="text-3xl font-bold">{t.kisanAI.title}</h2>
                      <p className="text-muted-foreground mb-8">
                        {t.kisanAI.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
                        {examplePrompts.map((prompt, i) => (
                          <Button
                            key={i}
                            variant="outline"
                            className="text-left h-auto py-3"
                            onClick={() => handlePromptClick(prompt)}
                          >
                            {prompt}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex items-start gap-4",
                        message.role === "user"
                          ? "justify-end"
                          : "justify-start"
                      )}
                    >
                      {message.role === "assistant" && (
                        <Avatar>
                          <AvatarFallback>
                            <Bot />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          "max-w-prose rounded-lg p-3",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary"
                        )}
                      >
                        <p className="text-sm whitespace-pre-wrap">
                          {message.content}
                        </p>
                      </div>
                      {message.role === "user" && (
                        <Avatar>
                          <AvatarFallback>
                            <User />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarFallback>
                          <Bot />
                        </AvatarFallback>
                      </Avatar>
                      <div className="max-w-prose rounded-lg p-3 bg-secondary flex items-center">
                        <Loader className="mr-2 h-4 w-4 animate-spin" />
                        <p className="text-sm text-muted-foreground">
                          {t.kisanAI.thinking}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat Input */}
                <div className="mt-4">
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit((data) =>
                        handleSubmitPrompt(data.prompt)
                      )}
                      className="flex items-start gap-4"
                    >
                      <FormField
                        control={form.control}
                        name="prompt"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Input
                                placeholder={t.kisanAI.placeholder}
                                {...field}
                                disabled={isLoading}
                                className="text-base"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" disabled={isLoading} size="icon">
                        <Sparkles className="h-4 w-4" />
                      </Button>
                    </form>
                  </Form>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
