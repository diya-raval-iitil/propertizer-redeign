import { memo } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cardHover } from "@/animations";
import { BlogCategory } from "@/components/ui/BlogCard/BlogCategory";
import { blogPreviewContent } from "@/content";
import { cn } from "@/lib/cn";

type BlogCardProps = {
  image: string;
  imageAlt: string;
  category: string;
  title: string;
  excerpt: string;
  href: string;
  className?: string;
  readMore?: boolean;
};

function BlogCardComponent({
  image,
  imageAlt,
  category,
  title,
  excerpt,
  href,
  className,
  readMore,
}: BlogCardProps) {
  return (
    <motion.article
      className={cn(
        "flex h-full flex-col gap-3 will-change-transform rounded-3xl",
        className,
      )}
      variants={cardHover}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <a
        href={href}
        className="block overflow-hidden rounded-3xl rounded-b-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]"
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          className="h-64 w-full object-cover"
        />
      </a>

      <div className="flex flex-col gap-3 rounded-3xl p-7 pt-3">
        <BlogCategory className="text-sm font-normal text-black mobile:text-[15px] tablet:text-base laptop:text-[18px]">
          {category}
        </BlogCategory>

        <h3 className="font-[family-name:var(--font-heading)] text-base font-normal leading-5 text-black mobile:text-[17px] mobile:leading-5 tablet:text-lg laptop:text-xl laptop:leading-6">
          {title}
        </h3>

        <p className="font-[family-name:var(--font-body)] text-sm font-normal leading-5 text-black mobile:text-[15px] tablet:text-base laptop:text-[18px]">
          {excerpt}
        </p>

        {readMore && (
          <a
            href={href}
            className="mt-auto inline-flex items-center gap-2 pt-1 font-[family-name:var(--font-heading)] text-sm font-bold leading-5 text-[var(--color-primary-blue)] underline decoration-transparent underline-offset-2 transition-[color,text-decoration-color] duration-[var(--motion-fast)] hover:decoration-[var(--color-primary-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary-blue)]"
          >
            {blogPreviewContent.readMore}
            <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export const BlogCard = memo(BlogCardComponent);
