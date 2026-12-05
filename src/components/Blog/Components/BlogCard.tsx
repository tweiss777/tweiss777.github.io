import type { BlogPost } from '../../../data/blogs';
import Icon from '../../ui/Icon';
import type { JSX } from 'react';

type BlogCardProps = {
  blog: BlogPost;
};

export default function BlogCard({ blog }: BlogCardProps): JSX.Element {
  return (
    <a
      href={blog.link}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-6 border-b border-white/[0.08] px-1 py-6 text-mist"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 className="font-display text-[21px] font-medium text-white transition-colors group-hover:text-cyan">
          {blog.title}
        </h3>
        <p className="text-[15px] leading-6 text-mist/75">{blog.description}</p>
      </div>
      <Icon
        name="arrow-up-right"
        className="h-[22px] w-[22px] shrink-0 text-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}
