import { blogPosts } from '../../data/blogs';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import BlogCard from './Components/BlogCard';

export default function Blog() {
  return (
    <section id="writing" className="section-shell" aria-labelledby="writing-title">
      <Reveal>
        <SectionHeading sectionNum="05 / writing" title="From the dev blog" titleId="writing-title" />
      </Reveal>
      <Reveal className="mt-6 flex flex-col">
        {blogPosts.map((blog) => (
          <BlogCard key={blog.title} blog={blog} />
        ))}
      </Reveal>
    </section>
  );
}
