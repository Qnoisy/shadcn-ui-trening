import type { Post } from '@/types/type';
import Card from '@/widgets/Card/Card';
import type { Metadata, ResolvingMetadata } from 'next';

export async function generateStaticParams(): Promise<Array<{ id: string }>> {
	const res = await fetch(
		'https://jsonplaceholder.typicode.com/posts?_limit=10',
		{
			cache: 'force-cache',
		}
	);
	const posts = (await res.json()) as Array<{ id: number }>;
	return posts.map(p => ({ id: String(p.id) }));
}

export async function generateMetadata(
	{ params }: { params: { id: string } },
	_parent: ResolvingMetadata
): Promise<Metadata> {
	const post = await fetchData(params.id);
	return {
		title: post.title,
		description: post.body,
	};
}

async function fetchData(id: string): Promise<Post> {
	const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
		cache: 'force-cache', // статический кеш на билде
	});
	return res.json();
}

export default async function PostPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const post = await fetchData(id);

	return (
		<div className='p-6'>
			<Card post={post} />
		</div>
	);
}
