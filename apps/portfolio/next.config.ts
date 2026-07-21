import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  turbopack: {
    // pnpm 모노레포: 의존성이 repo-root node_modules 로 hoist 되므로
    // turbopack root 를 앱 디렉토리가 아니라 repo 루트로 잡아야 next 를 해석함.
    root: path.join(import.meta.dirname, "..", ".."),
  },
};

export default withNextIntl(nextConfig);
