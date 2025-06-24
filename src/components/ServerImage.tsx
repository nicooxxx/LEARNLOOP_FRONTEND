import { useEffect, useState } from "react";

// Neu: ServerImage-Component mit Retry-Logik bei 404
export default function ServerImage({
    src,
    alt,
    style,
    maxRetries = 5,
    retryDelayMs = 1000,
}: {
    src: string;
    alt: string;
    style?: React.CSSProperties;
    maxRetries?: number;
    retryDelayMs?: number;
}) {
    const [imgSrc, setImgSrc] = useState(src);
    const [retries, setRetries] = useState(0);

    useEffect(() => {
        setImgSrc(src);
        setRetries(0);
    }, [src]);

    const onError = () => {
        if (retries < maxRetries) {
            setTimeout(() => {
                setImgSrc(`${src}?t=${Date.now()}`); // Cache-Buster
                setRetries((r) => r + 1);
            }, retryDelayMs);
        }
    };

    return <img src={imgSrc} alt={alt} style={style} onError={onError} />;
}