import { Link } from 'waku';

export default function NotFoundPage() {
  return (
    <div>
      <title>404 | Emondora's Blog</title>
      <meta name="description" content="Page not found." />
      <h1 className="text-4xl font-bold tracking-tight text-accent">404</h1>
      <p className="my-4 text-neutral-600">The page you are looking for does not exist.</p>
      <Link to="/" className="text-accent underline underline-offset-4">
        Back to Home
      </Link>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const;
};
