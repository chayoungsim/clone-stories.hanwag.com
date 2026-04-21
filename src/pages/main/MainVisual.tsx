import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
// 1. Swiper 모듈과 CSS를 임포트합니다.
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type SlideItemType = {
    id: number;
    type: "image" | "video";
    src: string;
    poster?: string;
    alt?: string; // 이미지 접근성을 위한 alt 속성 추가
};

type Props = {
    slides: SlideItemType[];
};

const MainVisual = ({ slides }: Props) => {
    const swiperRef = useRef<SwiperType | null>(null);
    const [isPlaying, setIsPlaying] = useState(true);

    const handleSlideChange = (swiper: SwiperType) => {
        const activeSlide = slides[swiper.realIndex];

        if (activeSlide.type === "video") {
            const video = document.querySelector<HTMLVideoElement>(`.video-${activeSlide.id}`);
            video?.play();
        }
    };

    return (
        <div className="main-visual">
            <Swiper
                modules={[Autoplay, Pagination]} // 2. 사용할 모듈을 등록합니다.
                loop
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={handleSlideChange}
                autoplay={{
                    // 1. autoplay 옵션을 설정합니다.
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                pagination={{ clickable: true }} // 2. 페이지네이션을 추가합니다.
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        {slide.type === "image" ? (
                            <img src={slide.src} alt={slide.alt || ""} />
                        ) : (
                            <video
                                className={`video-${slide.id}`}
                                src={slide.src}
                                poster={slide.poster}
                                muted
                                playsInline
                                onEnded={() => swiperRef.current?.slideNext()}
                            />
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* 컨트롤 버튼 */}
            <button
                onClick={() => {
                    // 3. autoplay 제어 로직을 추가합니다.
                    if (!swiperRef.current) return;

                    if (isPlaying) {
                        swiperRef.current.autoplay?.stop();
                    } else {
                        swiperRef.current.autoplay?.start();
                    }
                    setIsPlaying(!isPlaying);
                }}
            >
                {isPlaying ? "Pause" : "Play"}
            </button>
        </div>
    );
};

export default MainVisual;
