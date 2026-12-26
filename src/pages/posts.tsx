import { Link } from 'waku';
import { unstable_createRouteHref as createRouteHref } from 'waku/router';
import { listPosts } from '../lib/posts';

const postHref = createRouteHref({ path: '/posts/[slug]' });

export default async function PostsPage() {
  const posts = await listPosts();

  return (
    <div>
      <title>Posts | Emondora's Blog</title>
      <meta name="description" content="Notes on computer engineering, open source, and my life." />
      <h1 className="text-4xl font-bold tracking-tight text-neutral-400">fetching//</h1>
      <p className="mt-4 mb-8">Notes on computer engineering, open source, and my life.</p>

      <ul className="mt-6 space-y-5">
        {posts.map((post) => (
          <li key={post.slug} className="flex items-baseline gap-4">
            <time className="min-w-28 text-base opacity-70">{post.date}</time>
            <Link to={postHref({ params: { slug: post.slug } })} className="underline underline-offset-4 text-lg">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
