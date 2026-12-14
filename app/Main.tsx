import '@/css/home.css';
import { allAuthors, allBlogs } from 'contentlayer/generated';
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer';
import { formatDate } from 'pliny/utils/formatDate';
import { seasonInitScript } from '@/components/home/season';
import { slug } from 'github-slugger';
import Link from '@/components/Link';
import MoroccanHouse from '@/components/home/MoroccanHouse';
import SeasonControl from '@/components/home/SeasonControl';
import siteMetadata from '@/data/siteMetadata';
import tagData from './tag-data.json';

function HomeArrow() {
  return (
    <svg
      className="home-arrow"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 12 12 4M4 4h8v8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function Home() {
  const author = allAuthors.find((author) => author.slug === 'default');
  const posts = allCoreContent(sortPosts(allBlogs))
    .filter((post) => !post.draft)
    .slice(0, 5);
  const topics = Object.entries(tagData)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7);

  return (
    <div
      id="seasonal-home"
      className="seasonal-home"
      data-season="spring"
      data-motion="paused"
      suppressHydrationWarning
    >
      <script dangerouslySetInnerHTML={{ __html: seasonInitScript }} />
      <section className="home-intro" aria-labelledby="home-title">
        <div className="home-intro-copy">
          <h1 id="home-title">I'm {author?.name || siteMetadata.author}</h1>
          <p className="home-lead">
            a Software Developer, working with Web technologies. I'm living in Paris at the moment.
          </p>
          <p className="home-bio">
            I help companies to provide value to their customers by using <code>JavaScript</code>{' '}
            and <code>Python</code> tools. I also love writing about what I am learning at the
            moment and working on exciting open source projects.
          </p>
          <p className="home-contact">
            Don't hesitate to reach out to me on any of my social media accounts that you'll find
            down below or on my email <code>{author?.email || siteMetadata.email}</code>
          </p>
        </div>
        <div className="home-scene-column">
          <MoroccanHouse />
          <div className="home-scene-caption" aria-hidden="true">
            <span className="season-caption season-caption-spring">01 / A little room to grow</span>
            <span className="season-caption season-caption-summer">
              02 / A little more daylight
            </span>
            <span className="season-caption season-caption-autumn">
              03 / A change of perspective
            </span>
            <span className="season-caption season-caption-winter">
              04 / A quiet moment to think
            </span>
          </div>
          <SeasonControl />
        </div>
      </section>

      <section className="home-writing" aria-labelledby="recent-writing">
        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">Notes from the workbench</p>
            <h2 id="recent-writing">
              Recent writing<span aria-hidden="true">.</span>
            </h2>
          </div>
          <Link href="/blog">
            All articles <HomeArrow />
          </Link>
        </div>
        <ol className="home-posts">
          {posts.map((post, index) => (
            <li key={post.path}>
              <article className={`home-post${index === 0 ? ' home-post-featured' : ''}`}>
                <div className="home-post-date">
                  {index === 0 && <span className="home-latest">Latest entry</span>}
                  <time dateTime={post.date}>{formatDate(post.date, siteMetadata.locale)}</time>
                  {post.readingTime?.text && <span>{post.readingTime.text}</span>}
                </div>
                <div className="home-post-copy">
                  <h3>
                    <Link href={`/${post.path}`}>{post.title}</Link>
                  </h3>
                  <p>{post.summary}</p>
                  <ul className="home-post-tags" aria-label="Article tags">
                    {post.tags?.map((tag) => (
                      <li key={tag}>
                        <Link href={`/tags/${slug(tag)}`}>{tag}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  className="home-post-arrow"
                  href={`/${post.path}`}
                  aria-label={`Read ${post.title}`}
                >
                  <HomeArrow />
                </Link>
              </article>
            </li>
          ))}
        </ol>
        {posts.length === 0 && (
          <p>
            New writing is on its way. Browse the <Link href="/blog">archive</Link>.
          </p>
        )}
      </section>

      <nav className="home-topics" aria-label="Explore topics">
        <p className="home-eyebrow">Follow a thread</p>
        <ul>
          {topics.map(([tag, count]) => (
            <li key={tag}>
              <Link href={`/tags/${slug(tag)}`}>
                {tag} <span>{count}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/tags">
              All topics <HomeArrow />
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
