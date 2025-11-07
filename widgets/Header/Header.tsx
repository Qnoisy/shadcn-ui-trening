'use client';

import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { DropdownMenuItem } from '@radix-ui/react-dropdown-menu';
import { BellIcon } from 'lucide-react';
import { useState } from 'react';
import { CommandDemo } from '../Command/Command';

type notificationType = {
	text: string;
	date: string;
	read: boolean;
};

export default function Header({}) {
	const [notifications, setNotifications] = useState<notificationType[]>([
		{
			text: 'This is notification',
			date: '06-11-2025',
			read: true,
		},
		{
			text: 'This is another notification',
			date: '06-11-2025',
			read: false,
		},
	]);
	return (
		<header className='grid grid-cols-2 p-4 gap-4 border-b'>
			<CommandDemo />
			<div className='flex items-center justify-end'>
				<DropdownMenu>
					<DropdownMenuTrigger>
						<Button variant='outline' size='icon' className='relative'>
							<div
								className={`h-2 w-2 rounded-full my-1 absolute -top-1 right-0 ${
									notifications.find(
										(val: notificationType) => val.read === true
									)
										? 'bg-green-500'
										: 'bg-neutral-200'
								} `}
							></div>
							<BellIcon className='h-4 w-4' />{' '}
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align='end'>
						{notifications.map((item: notificationType, key: number) => (
							<DropdownMenuItem
								key={key}
								className='p-1 cursor-pointer hover:bg-neutral-50 transition flex items-center gap-2'
							>
								<span
									className={`h-2 w-2 rounded-full my-1 ${
										item.read ? 'bg-green-500' : 'bg-neutral-200'
									} `}
								>
									{}
								</span>
								<div>
									<p>{item.text}</p>
									<p>{item.date}</p>
								</div>
							</DropdownMenuItem>
						))}
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	);
}
