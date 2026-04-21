import { ChevronRight } from 'lucide-react';

type FeaturedBaseProps = {
    title : string;
    excerpt? : string;
    link? : string;
    readMoreText?: string;
}

type FeatureVideoProps = FeaturedBaseProps &  {
    type : "video";
    src : string
}

type FeatureImageProps = FeaturedBaseProps &  {
    type : "image";
    src : string;
    srcSet? : string;
    alt? : string;
}

type FeatureProps = FeatureVideoProps | FeatureImageProps;

const ArticleFeatured = (props:FeatureProps) => {
    const {title, excerpt, link, readMoreText = "READ MORE" } = props;
    const Root = link ? "a" : "div";
    const rootProps = link ? {href: link} : {};
    return (
        <Root className="article-featured" {...(rootProps as object)}>
            {props.type === "video" ? (
                <div className="article-featured__video-outer">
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
                </div>
            ) : (
                <div className="article-featured__image-outer">
                    <div className="imageFrame">
                        <picture>
                            <source media="(max-width: 768px)" srcSet={props.srcSet} />
                            <img src={props.src} alt={props.alt || props.title} />
                        </picture>
                    </div>
                </div>
            )}                    
            <div className="article-featured__content">
                <div className="article-featured__content-inner">
                    <h3 className="article-featured__title">
                        {title}
                    </h3>
                    <p className="article-featured__excerpt">
                        {excerpt}
                    </p>
                    {link && (
                    <div className="article-featured__read-more">
                        {readMoreText}
                        <ChevronRight />
                    </div>
                    )}
                </div>    
            </div>
        </Root>
    )
}

export default ArticleFeatured;
export type { FeatureProps };