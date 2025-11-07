'use client';

export default function UserItem() {
	return (
		<div className='flex items-center justify-between gap-2 border rounded-[12px] p-2'>
			<div className='avatar rounded-full min-h-10 min-w-10 bg-emerald-500 text-white font-bold flex justify-center items-center'>
				MA
			</div>
			<div className='grow'>
				<p className='text-[16px] font-bold'>Maksym Aveskulov</p>
				<p className='text-[12px] text-neutral-500'>my@gmail.com</p>
			</div>
		</div>
	);
}
