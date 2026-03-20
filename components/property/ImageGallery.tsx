import Image from "next/image";
import { Grid, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface ImageGalleryProps {
  images: string[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  return (
    <div className="space-y-4">
      {/* Main Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group">
        <Image 
          src={images[0]} 
          alt="Modern luxury home exterior" 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-mosque text-white hover:bg-mosque/90 border-none px-3 py-1.5 rounded-full uppercase tracking-wider text-[10px] font-bold">Premium</Badge>
          <Badge className="bg-white/90 backdrop-blur text-nordic-dark hover:bg-white border-none px-3 py-1.5 rounded-full uppercase tracking-wider text-[10px] font-bold">New</Badge>
        </div>
        <Button className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-nordic-dark px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2 border-none">
          <Grid className="size-4" />
          View All Photos
        </Button>
      </div>

      {/* Thumbnail Carousel */}
      <Carousel className="w-full">
        <CarouselContent className="-ml-4">
          {images.map((src, index) => (
            <CarouselItem key={index} className="pl-4 basis-auto">
              <div className={`w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-all ${index === 0 ? 'ring-2 ring-mosque ring-offset-2 ring-offset-[#EEF6F6]' : 'opacity-70 hover:opacity-100'}`}>
                <Image 
                  src={src} 
                  alt={`Property view ${index + 1}`}
                  width={192}
                  height={144}
                  className="w-full h-full object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
