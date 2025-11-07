'use client';

import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import CalendarCard from '@/widgets/Cards/Calendar';
import { DataTableCard } from '@/widgets/Cards/DataTable';
import General from '@/widgets/Cards/General';
import Lines from '@/widgets/Cards/Lines';
import { TableCard } from '@/widgets/Cards/Table';

export default function Home() {
	return (
		<div className='grid gap-4'>
			<div className='grid md:grid-cols-2 gap-4 '>
				<General />
				<div className='grid'>
					<CalendarCard />
				</div>
			</div>
			<div className='grid md:grid-cols-3 gap-4'>
				<Lines />
				<TableCard />

				<Card className='w-full h-[400px]'>
					<CardHeader>
						<CardTitle>Users</CardTitle>
						<CardDescription>
							These are the results of this week
						</CardDescription>
					</CardHeader>
					<CardContent className='overflow-y-scroll'>
						<DataTableCard />
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
