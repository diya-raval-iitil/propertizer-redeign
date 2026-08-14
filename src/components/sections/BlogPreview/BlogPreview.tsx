import { memo } from "react";
import { motion } from "framer-motion";
import { fadeUp, scrollRevealProps, staggerContainer, staggerItem } from "@/animations";
import { BlogCard, SectionLink } from "@/components/ui/BlogCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPreviewContent } from "@/content";
import blog1 from "@/assets/images/strategy.svg";
import blog2 from "@/assets/images/technology.svg";
import blog3 from "@/assets/images/compliance.svg";

const blogImages = {
  roi: blog1,
  laws: blog2,
  ai: blog3,
} as const;

function BlogPreviewComponent() {
  return (
    <section
      className="bg-[var(--color-white)] py-10"
      aria-labelledby="blog-preview-heading"
    >
      <Container className="flex flex-col gap-12">
        <motion.div
          className="flex flex-col items-start justify-between gap-6 tablet:flex-row tablet:items-end"
          variants={fadeUp}
          {...scrollRevealProps}
        >
          <SectionHeading
            titleId="blog-preview-heading"
            eyebrow={blogPreviewContent.eyebrow}
            title={blogPreviewContent.title}
          />
          {/* <SectionLink href={blogPreviewContent.viewAll.href}>
            {blogPreviewContent.viewAll.label}
          </SectionLink> */}
        </motion.div>

        <motion.ul
          className="grid list-none grid-cols-1 gap-8 tablet:grid-cols-2 desktop:grid-cols-3"
          variants={staggerContainer}
          {...scrollRevealProps}
        >
          {blogPreviewContent.articles.map((article) => (
            <motion.li key={article.id} className="min-h-0 h-full" variants={staggerItem}>
              <BlogCard
                image={blogImages[article.id]}
                imageAlt={article.imageAlt}
                category={article.category}
                title={article.title}
                excerpt={article.excerpt}
                href={article.href}
                className="bg-[#F3F4F6]"
              />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}

export const BlogPreview = memo(BlogPreviewComponent);
