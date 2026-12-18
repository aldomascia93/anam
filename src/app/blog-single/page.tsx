import type { Metadata } from 'next';

import { BlogComment, BlogCommentForm, BlogContent } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { ImageSection } from '@/components/sections';
import { Image } from '@/components/ui';
import { blogPosts3 } from '@/data/blogPosts';
import { blogComments, blogSingle } from '@/data/blogSingle';
import { general } from '@/data/general';
import { team } from '@/data/team';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: blogSingle.excerpt,
    alternates: { canonical: siteUrl(`${routes.blogSingle}/`) },
    openGraph: {
        title: general.name,
        description: blogSingle.excerpt,
        url: siteUrl(routes.blogSingle),
    },
};

const currentPost = blogPosts3[0];
const previousPost = blogPosts3[1];
const nextPost = blogPosts3[2];
const author = team[4];

/** Port of `plinth-html/src/pages/blog-single.astro`. */
export default function BlogSinglePage() {
    const { article } = blogSingle;

    return (
        <PageLayout
            mainClassName="bg-white dark:bg-dark-2"
            headerProps={{ hasThemeSwitcher: true }}
        >
            <section data-anim-container className="pt-25 lg:pt-60 pb-8 lg:pb-25">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <div data-anim="slide-up" className="text-12 uppercase tracking-2">
                                {currentPost.date}
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-7">
                            <div
                                data-anim="slide-up"
                                className="flex items-center gap-3 mb-6 md:mb-12"
                            >
                                {currentPost.tags?.map((tag) => (
                                    <div key={tag} className="text-12 uppercase tracking-2">
                                        {tag}
                                    </div>
                                ))}
                            </div>

                            <h1
                                data-anim="split-text delay-1"
                                className="max-w-[16ch] text-48 lg:text-60 xl:text-80 leading-100 lg:leading-90 -tracking-3 font-medium"
                            >
                                {currentPost.title}
                            </h1>

                            <p
                                data-anim="split-text delay-3"
                                className="max-w-[50ch] text-18 md:text-21 leading-160 mt-6 sm:mt-10 lg:mt-15"
                            >
                                {blogSingle.excerpt}
                            </p>
                        </div>

                        <div className="col-span-full lg:col-[span_2/-1] max-lg:row-2 lg:justify-items-end">
                            <div data-anim="slide-up" className="text-12 uppercase tracking-2">
                                {blogSingle.readTime}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-2 mt-12 md:mt-20 xl:mt-25">
                    <ImageSection
                        data-anim="slide-up delay-3"
                        className="rounded-20 md:rounded-32"
                        data={{ src: 'blogSingle/1.png', alt: currentPost.alt }}
                    />
                </div>
            </section>

            <section className="pb-30">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-[4/span_6]">
                            <div className="space-y-15 sm:space-y-20 lg:space-y-25">
                                <BlogContent>
                                    <div className="space-y-10">
                                        {article.intro.map((paragraph) => (
                                            <p key={paragraph}>{paragraph}</p>
                                        ))}
                                    </div>

                                    <div className="space-y-10 mt-18">
                                        <h2 className="text-48 leading-100 font-medium">
                                            {article.title[0]}
                                            <br /> {article.title[1]}
                                        </h2>

                                        <p>
                                            {article.paragraphs[0]}
                                            <br />
                                            <br />
                                            {article.paragraphs[1]}
                                            <br />
                                            <br />
                                            {article.paragraphs[2]}
                                        </p>
                                    </div>
                                </BlogContent>

                                <div>
                                    <div className="flex items-center gap-4">
                                        <Image
                                            src={author.img.avatar}
                                            alt={author.alt}
                                            width={64}
                                            height={64}
                                            sizes="64px"
                                            className="size-16 rounded-full object-cover"
                                        />

                                        <div>
                                            <h3 className="text-20 lg:text-24 font-medium">
                                                {author.name}
                                            </h3>

                                            <div className="text-16 leading-100 font-medium text-content-1 mt-2">
                                                {author.position}
                                            </div>
                                        </div>
                                    </div>

                                    <p className="max-w-[64ch] text-16 md:text-18 mt-6">
                                        {blogSingle.author.bio}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-6">
                                        {blogSingle.author.socials.map((social) => (
                                            <a
                                                key={social.label}
                                                href={social.href}
                                                className="border border-line-1 rounded-full font-medium py-2 px-3"
                                            >
                                                {social.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div className="w-full h-px bg-line-1" />

                                    <div className="grid sm:grid-cols-2 gap-y-6 py-6 lg:py-10">
                                        <div>
                                            <div className="text-12 leading-100 font-medium uppercase text-content-1 mb-4 lg:mb-6">
                                                {blogSingle.nav.prev}
                                            </div>

                                            <div className="max-w-[260px] text-20 leading-120 font-medium">
                                                {previousPost.title}
                                            </div>
                                        </div>

                                        <div className="sm:justify-items-end sm:text-right">
                                            <div className="text-12 leading-100 font-medium uppercase text-content-1 mb-4 lg:mb-6">
                                                {blogSingle.nav.next}
                                            </div>

                                            <div className="max-w-[260px] text-20 leading-120 font-medium">
                                                {nextPost.title}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-full h-px bg-line-1" />
                                </div>

                                <div>
                                    <h2 className="text-32 sm:text-48 leading-120 font-medium mb-8 md:mb-15">
                                        {blogSingle.comments.title}
                                    </h2>

                                    <div className="grid gap- y-10 *:first:border-t *:border-b">
                                        {blogComments.map((comment) => (
                                            <BlogComment
                                                key={comment.name}
                                                className="border-line-1 py-10"
                                                data={comment}
                                                reply={blogSingle.comments.reply}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-32 sm:text-48 leading-120 font-medium mb-8 md:mb-15">
                                        {blogSingle.form.title}
                                    </h2>

                                    <BlogCommentForm copy={blogSingle.form} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
