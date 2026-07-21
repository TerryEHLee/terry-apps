import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

interface CaseCtaProps {
  title: string;
  body: string;
  button: string;
  href?: string;
}

/**
 * 케이스마다 반복되는 영업 리마인드.
 * 모든 상세 하단 + 목록 하단에서 "이 정도 하는 사람이니, 당신 것도 맡기세요"로 닫는다.
 */
export function CaseCta({ title, body, button, href = "/contact" }: CaseCtaProps) {
  return (
    <section className="px-6 py-16 md:py-24 border-t border-border/40 bg-muted/30">
      <div className="mx-auto max-w-3xl text-center space-y-6">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-balance">
          {title}
        </h2>
        <p className="text-lg text-muted-foreground text-balance">{body}</p>
        <div className="pt-2">
          <Button asChild size="lg">
            <Link href={href}>{button}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
