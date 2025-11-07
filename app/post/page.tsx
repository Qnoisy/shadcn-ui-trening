'use client';
import { Button } from '@/components/ui/button';
import { Post } from '@/types/type';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Posts() {
	const [data, setData] = useState<Post[]>([]);
	const router = useRouter();
	const fetchData = async () => {
		try {
			const res = await axios.get(
				'https://jsonplaceholder.typicode.com/posts',
				{
					params: { _limit: 10 },
				}
			);
			setData(res.data);
		} catch (err) {
			console.error('error on load:', err);
		}
	};

	return (
		<div>
			<Button className='my-6 mx-2' onClick={fetchData} variant='outline'>
				click me
			</Button>
			{data.length > 0 ? (
				data.map(post => (
					<div key={post.id} className='border p-3 rounded'>
						<h2 className='font-bold'>{post.title}</h2>
						<p className='mb-2'>{post.body}</p>
						<Button onClick={() => router.push(`/post/${post.id}`)}>
							more
						</Button>
					</div>
				))
			) : (
				<p></p>
			)}
		</div>
	);
}
