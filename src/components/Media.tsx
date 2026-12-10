import type { CSSProperties } from "react";

type MediaProps = {
	src: string;
	alt: string;
	width?: number;
	height?: number;
	className?: string;
	priority?: boolean;
	style?: CSSProperties;
};

export function Media({
	src,
	alt,
	width = 1000,
	height = 1250,
	className,
	priority = false,
	style,
}: MediaProps) {
	return (
		<img
			className={className ? `media ${className}` : "media"}
			src={src}
			alt={alt}
			width={width}
			height={height}
			loading={priority ? "eager" : "lazy"}
			decoding="async"
			fetchPriority={priority ? "high" : "auto"}
			style={style}
		/>
	);
}
