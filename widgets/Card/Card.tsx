'use client';
import { Button } from '@/components/ui/button';
import type { Post } from '@/types/type';
import { useRouter } from 'next/navigation';

interface CardProps {
	post: Post;
}

const Card = ({ post }: CardProps) => {
	const router = useRouter();
	return (
		<div>
			<h3 className='text-xl font-bold'>Post: {post.id}</h3>
			<strong>{post.title}</strong>
			<p>{post.body}</p>
			<Button className='mt-2' onClick={() => router.push('/')}>
				Go back
			</Button>
		</div>
	);
};
export default Card;
