'use client';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandItem,
	CommandList,
	CommandSeparator,
} from '@/components/ui/command';
import {
	Bell,
	Building,
	GlobeLock,
	Inbox,
	Logs,
	Settings,
	User,
} from 'lucide-react';
import { ReactNode } from 'react';
import UserItem from '../UserItem/UserItem';

type itemsType = {
	link: string;
	icon: ReactNode;
	text: string;
};

type menuListType = {
	group: string;

	items: itemsType[];
};

const Sidebar = () => {
	const menuList: menuListType[] = [
		{
			group: 'General',
			items: [
				{
					link: '/',
					icon: <User />,
					text: 'Profile',
				},
				{
					link: '/',
					icon: <Building />,
					text: 'Biling',
				},
				{
					link: '/',
					icon: <Inbox />,
					text: 'InBox',
				},
				{
					link: '/',
					icon: <Bell />,
					text: 'Notifications',
				},
			],
		},
		{
			group: 'Settings',
			items: [
				{
					link: '/',
					icon: <Settings />,
					text: 'General Settings',
				},
				{
					link: '/',
					icon: <GlobeLock />,
					text: 'Privacy',
				},
				{
					link: '/',
					icon: <Logs />,
					text: 'Logs',
				},
			],
		},
	];
	return (
		<div className='fixed flex flex-col w-[300px] border-r  min-w-[300px]  gap-4 p-4 min-h-screen'>
			<UserItem />
			<div className='grow'>
				<Command>
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						{menuList.map((menu: menuListType, key: number) => (
							<CommandGroup key={key} heading={menu.group}>
								{menu.items.map((option: itemsType, optionKey: number) => (
									<CommandItem
										key={optionKey}
										className='flex gap-2 cursor-pointer'
									>
										{option.icon}
										{option.text}
									</CommandItem>
								))}
							</CommandGroup>
						))}
						<CommandSeparator />
					</CommandList>
				</Command>
			</div>
			<div>Setting / Notification</div>
		</div>
	);
};
export default Sidebar;
