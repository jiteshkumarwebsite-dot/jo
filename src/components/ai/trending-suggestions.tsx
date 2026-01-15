"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  trendingContentSuggestions,
  type TrendingContentSuggestionsOutput,
} from "@/ai/flows/trending-content-suggestions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Loader2, Wand2, Lightbulb } from "lucide-react";

const formSchema = z.object({
  userInterests: z.string().min(3, "Please enter at least one interest."),
});

export function TrendingSuggestions() {
  const [suggestions, setSuggestions] =
    useState<TrendingContentSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userInterests: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setSuggestions(null);
    try {
      const result = await trendingContentSuggestions(values);
      setSuggestions(result);
    } catch (e) {
      setError("Failed to get suggestions. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="bg-card/80 backdrop-blur-sm">
      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="userInterests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg">Your Interests</FormLabel>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <FormControl>
                      <Input
                        placeholder="e.g., technology, cooking, travel"
                        {...field}
                        className="flex-grow text-base"
                      />
                    </FormControl>
                    <Button type="submit" disabled={isLoading} size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                      {isLoading ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        <Wand2 />
                      )}
                      <span>Generate Ideas</span>
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>

        {isLoading && (
          <div className="mt-8 flex justify-center items-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-lg">AI is thinking...</p>
          </div>
        )}

        {error && <p className="mt-8 text-center text-destructive">{error}</p>}

        {suggestions && (
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wand2 className="text-primary" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {suggestions.trendingTopics.map((topic, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary font-bold mr-2">
                        &bull;
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="text-accent" />
                  Video Ideas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {suggestions.videoIdeas.map((idea, index) => (
                    <li key={index} className="flex items-start">
                       <span className="text-accent font-bold mr-2">
                        &bull;
                      </span>
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
