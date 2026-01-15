"use client";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2, PlayCircle } from "lucide-react";
import type { Video } from "@/lib/data";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Card className="overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-300 group flex flex-col h-full">
      <CardHeader className="p-0 relative">
        <div className="aspect-video relative overflow-hidden">
          <Image
            src={video.thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={video.thumbnailHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <PlayCircle className="w-16 h-16 text-white/80" />
          </div>
           <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
            {video.duration}
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-bold leading-tight mb-2 h-14">
            {video.title}
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Avatar className="h-8 w-8">
            <AvatarImage src={video.channelAvatarUrl} alt={video.channelName} data-ai-hint={video.channelAvatarHint} />
            <AvatarFallback>{video.channelName.charAt(0)}</AvatarFallback>
          </Avatar>
          <span>{video.channelName}</span>
        </div>
        <div className="text-sm text-muted-foreground mt-2">
            {video.views} views &bull; {video.uploadedAt}
        </div>
      </CardContent>
      <CardFooter className="p-2 pt-0">
        <div className="flex w-full justify-around">
            <Button variant="ghost" size="sm" className="flex-1">
                <Heart className="h-4 w-4 mr-2" />
                Like
            </Button>
            <Button variant="ghost" size="sm" className="flex-1">
                <MessageCircle className="h-4 w-4 mr-2" />
                Comment
            </Button>
            <Button variant="ghost" size="sm" className="flex-1">
                <Share2 className="h-4 w-4 mr-2" />
                Share
            </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
