import Image from "next/image";
import type { CaseImage as CaseImageData } from "@/content/cases/types";
import { cn } from "@/lib/utils";

interface CaseImageProps {
  image: CaseImageData;
  /** placeholder 슬롯에 표시할 안내 문구 (예: "이미지 준비 중") */
  pendingLabel: string;
  className?: string;
  priority?: boolean;
}

/**
 * 케이스 스크린샷 한 장.
 * placeholder=true 면 점선 박스 + 안내 문구(재료 대기 슬롯),
 * 아니면 실제 이미지를 렌더한다.
 */
export function CaseImage({
  image,
  pendingLabel,
  className,
  priority,
}: CaseImageProps) {
  return (
    <figure className={cn("space-y-2", className)}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border/40 bg-muted/40">
        {image.placeholder ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-border/60 text-muted-foreground">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            <span className="text-xs font-medium tracking-wide">
              {pendingLabel}
            </span>
          </div>
        ) : (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        )}
      </div>
      {image.caption ? (
        <figcaption className="text-sm text-muted-foreground">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
