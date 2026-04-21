import { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import ProgressBar from './ProgressBar';

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

type SlideItemType = {
    id: number;
    type: "image" | "video";
    src: string;
    srcset? : string;
    poster?: string;
    title?: string;
    alt?: string; // 이미지 접근성을 위한 alt 속성 추가
};

type Props = {
    slides: SlideItemType[];
};


const VisualSlide = ({ slides }: Props) => {
    const swiperRef = useRef<SwiperType | null>(null);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    // 🔥 슬라이드 변경 시 핵심 제어
    const handleSlideChange = (swiper: SwiperType) => {
        const index = swiper.realIndex;
        setActiveIndex(index);
    };

     // 🔥 activeIndex 기준으로 모든 제어 통합
    useEffect(() => {
        const currentSlide = slides[activeIndex];

        // 모든 비디오 정지 + 초기화
        videoRefs.current.forEach((video) => {
        if (!video) return;
            video.pause();
            video.currentTime = 0;
        });

        if (!swiperRef.current) return;

        if (currentSlide.type === "video") {
            // 비디오 슬라이드: autoplay 중지 후 영상 재생
            swiperRef.current.autoplay?.stop();
            const video = videoRefs.current[activeIndex];
            if (video && isPlaying) {
                video.play().catch(() => {});
            }
        }
        // 이미지 슬라이드: autoplay가 이미 동작 중이므로 별도 start() 불필요
        // (슬라이드 변경마다 start()를 호출하면 내부 타이머가 리셋되어 2→3 전환 불가)
    }, [activeIndex, isPlaying, slides]);

    return (
        <div className="visualSlide">
            <Swiper
                modules={[Pagination, Autoplay, EffectFade]}
                effect="fade"
                loop
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                fadeEffect={{ crossFade: true }}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={handleSlideChange}
                pagination={{ clickable: true }}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={slide.id}>
                        {slide.type === "image" ? (
                            <div className="swiperItem">
                                <div className="pictureFrame">
                                    <picture>
                                        <source media="(max-width: 768px)" srcSet={slide.srcset} />
                                        <img src={slide.src} alt={slide.alt || ""} className="w-full h-full object-cover" />
                                    </picture>                                                               
                                </div>
                                <div className="text">
                                    <h3>{slide.title}</h3>
                                </div>  
                            </div>
                        ) : (
                            <div className="videoFrame">
                                <video
                                    className={`video-${slide.id} w-full h-full object-cover`}
                                    ref={(el) => { videoRefs.current[index] = el; }}
                                    src={slide.src}
                                    poster={slide.poster}
                                    muted
                                    playsInline
                                    onEnded={() => swiperRef.current?.slideNext()}
                                />
                            </div>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>
            <button
                className="swiper-ctrl"
                onClick={() => {
                    const next = !isPlaying;
                    setIsPlaying(next);
          
                    if (!swiperRef.current) return;
          
                    if (!next) {
                      swiperRef.current.autoplay?.stop();
                      videoRefs.current.forEach((v) => v?.pause());
                    } else {
                      swiperRef.current.autoplay?.start();
                    }
                }}
            >
                {isPlaying ? "Pause" : "Play"}
            </button>
            <ProgressBar
                slide={slides[activeIndex]}
                isPlaying={isPlaying}
                video={videoRefs.current[activeIndex]}
            />
        </div>
    )
}

export default VisualSlide