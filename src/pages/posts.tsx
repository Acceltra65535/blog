import { Link } from 'waku';
import { listPosts } from '../lib/posts';

export default async function PostsPage() {
  const posts = await listPosts();

  return (
    <div>
      <title>Posts | Emondora's Blog</title>
      <h1 className="text-4xl font-bold tracking-tight text-neutral-400">fetching//</h1>
      <p className="mt-4 mb-8">Notes on computer engineering, open source, and my life.</p>

      <ul className="mt-6 space-y-5">
        {posts.map((post) => (
          <li key={post.slug} className="flex items-baseline gap-4">
            <time className="min-w-28 text-base opacity-70">{post.date}</time>
            <Link to={`/posts/${post.slug}`} className="underline underline-offset-4 text-lg">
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
