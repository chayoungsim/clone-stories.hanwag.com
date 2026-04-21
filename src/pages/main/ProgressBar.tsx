import { useState, useEffect } from 'react';

type SlideItem = {
    id: number;
    type: "image" | "video";
    src: string;
    srcset?: string;
    poster?: string;
    alt?: string;
    duration?: number; // 이미지 슬라이드 지속 시간(ms), 기본값 5000
};

type ProgressProps = {
    slide: SlideItem;
    isPlaying: boolean;
    video?: HTMLVideoElement | null;
};

function ProgressBar({ slide, isPlaying, video }: ProgressProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        setProgress(0); // 슬라이드 변경 시 초기화
        let raf: number;

        const update = () => {
            if (!isPlaying) return;

            if (slide.type === "video" && video) {
                const value = (video.currentTime / video.duration) * 100;
                setProgress(value || 0);
            }

            raf = requestAnimationFrame(update);
        };

        if (slide.type === "video") {
            raf = requestAnimationFrame(update);
        } else {
            // 이미지 → duration 기반
            const duration = slide.duration ?? 5000;
            const start = Date.now();

            const tick = () => {
                if (!isPlaying) return;

                const elapsed = Date.now() - start;
                setProgress((elapsed / duration) * 100);

                if (elapsed < duration) {
                    raf = requestAnimationFrame(tick);
                }
            };

            raf = requestAnimationFrame(tick);
        }

        return () => cancelAnimationFrame(raf);
    }, [slide, isPlaying, video]);

    return (
        <div className="progress">
            <div
                className="bar"
                style={{ width: `${Math.min(progress, 100)}%` }}
            />
        </div>
    );
}

export default ProgressBar;
