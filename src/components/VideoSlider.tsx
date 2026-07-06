import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Play } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

type VideoItem = {
  id: number;
  title: string;
  src: string; // Path to video file (e.g., '/videos/tour-1.mp4' or imported video)
};

const VideoSlider = () => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  /**
   * Videos live in Vite's /public folder:
   * - Put files here: public/videos/
   * - Name them like: video-1.mp4, video-2.mp4, ... (or adjust list below)
   */
  // Only include videos that exist in /public/videos.
  const VIDEO_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const videos: VideoItem[] = VIDEO_NUMBERS.map((num) => {
    return {
      id: num,
      title: `Tour Video ${num}`,
      src: `/videos/video-${num}.mp4`,
    };
  });

  const openVideoModal = (video: VideoItem) => {
    setSelectedVideo(video);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
  };

  // Auto-play video when modal opens
  useEffect(() => {
    if (selectedVideo && videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.error("Error playing video:", error);
      });
    }
  }, [selectedVideo]);

  return (
    <>
      <section id="videos" className="py-20 lg:py-32 bg-gradient-warm">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">Watch & Experience</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Video Highlights
            </h2>
            <p className="text-muted-foreground text-lg">
              Get a glimpse of the amazing experiences and adventures that await you on our tours.
            </p>
          </div>

          {/* Video Carousel */}
          <div className="relative">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {videos.map((video) => (
                  <CarouselItem key={video.id} className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                    <div
                      className="group relative aspect-video overflow-hidden rounded-lg cursor-pointer bg-black"
                      onClick={() => openVideoModal(video)}
                    >
                      {/* Preview uses the actual video so it matches the clip */}
                      <video
                        src={video.src}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        preload="metadata"
                        muted
                        playsInline
                        loop
                        onMouseEnter={(e) => {
                          const el = e.currentTarget;
                          el.currentTime = 0;
                          el.play().catch(() => {});
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget;
                          el.pause();
                          el.currentTime = 0;
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                          <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
                        </div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                        <p className="text-white font-semibold text-sm">{video.title}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>

          {/* Video Counter */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground text-sm">
              {videos.length} videos available
            </p>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={closeVideoModal}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/20 z-10"
            onClick={closeVideoModal}
          >
            <X className="h-6 w-6" />
          </Button>
          <div
            className="w-full max-w-5xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={videoRef}
              src={selectedVideo.src}
              controls
              autoPlay
              className="w-full h-full rounded-lg"
              onEnded={closeVideoModal}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}
    </>
  );
};

export default VideoSlider;

