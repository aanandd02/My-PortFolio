import IconCloud from "./ui/icon-cloud";
import { useThemeMode } from "@/context/ThemeContext";

const slugs = [
  "python",
  "postgresql",
  "mysql",
  "mongodb",
  "redis",
  "elasticsearch",
  "amazonaws",
  "docker",
  "fastapi",
  "langchain",
  "huggingface",
  "javascript",
  "java",
  "react",
  "git",
  "github",
  "postman",
];

function IconCloudDemo() {
  const { resolvedTheme } = useThemeMode();

  return (
    <div className="relative flex h-[190px] w-[190px] sm:h-[215px] sm:w-[215px] items-center justify-center overflow-hidden rounded-full bg-blue-500/[0.04] dark:bg-cyan-500/[0.04] border border-blue-500/15 dark:border-cyan-500/20 shadow-[0_0_40px_rgba(37,99,235,0.08)] dark:shadow-[0_0_40px_rgba(34,211,238,0.08)]">
      <IconCloud iconSlugs={slugs} themeOverride={resolvedTheme} />
    </div>
  );
}

export default IconCloudDemo;
