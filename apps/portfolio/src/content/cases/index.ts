import type { CaseStudy } from "./types";
import { cmate } from "./cmate";

// 등록된 케이스 스터디. SI 회사 프로젝트 등은 준비되는 대로 여기에 추가.
const registry: CaseStudy[] = [cmate];

/** order 오름차순 전체 케이스. */
export function getAllCases(): CaseStudy[] {
  return [...registry].sort((a, b) => a.order - b.order);
}

/** slug 로 케이스 하나. 없으면 undefined. */
export function getCase(slug: string): CaseStudy | undefined {
  return registry.find((c) => c.slug === slug);
}

/** 대표 케이스(featured). 없으면 첫 케이스. */
export function getFeaturedCase(): CaseStudy | undefined {
  return getAllCases().find((c) => c.featured) ?? getAllCases()[0];
}

/** generateStaticParams 용 slug 목록. */
export function getAllCaseSlugs(): { slug: string }[] {
  return registry.map((c) => ({ slug: c.slug }));
}

export type { CaseStudy } from "./types";
