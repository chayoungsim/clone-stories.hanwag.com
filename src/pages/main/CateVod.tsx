
// 공통 Props
type CateVodBaseProps = {
    title: string;
    excerpt: string;
    link: string;
    readMoreText?: string;
};

// 비디오 타입 Props
type CateVodVideoProps = CateVodBaseProps & {
    type: "video";
    src: string;
};

// 이미지 타입 Props
type CateVodImageProps = CateVodBaseProps & {
    type: "image";
    src: string;
    alt?: string;
};

type CateVodProps = CateVodVideoProps | CateVodImageProps;

const CateVod = (props: CateVodProps) => {
    const { title, excerpt, link, readMoreText = "Mehr erfahren" } = props;

    return (
        <div className="category-video-wrap">
            <a href={link} className="category-video-link">
                {props.type === "video" ? (
                    // 비디오인 경우
                    <div className="videoFrame">
                        <video
                            className="category-video"
                            autoPlay
                            loop
                            muted
                            playsInline
                            data-desktop-vid={props.src}
                            data-cmp-info="10"
                        >
                            <source src={props.src} type="video/mp4" />
                        </video>
                    </div>
                ) : (
                    // 이미지인 경우
                    <div className="category-video-image">
                        <img src={props.src} alt={props.alt || props.title} />
                    </div>
                )}

                <div className="category-video-grd"></div>
                <div className="category-video-text">
                    <div className="inner">
                        <h3 className="title">{title}</h3>
                        <p className="excerpt">{excerpt}</p>
                        <div className="read-more">
                            {readMoreText}
                            <span className="read-more__arrow"></span>
                        </div>
                    </div>
                </div>
            </a>
        </div>
    );
};

export default CateVod;
export type { CateVodProps };
