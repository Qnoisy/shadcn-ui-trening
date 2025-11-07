import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { ResponsiveTimeRange } from '@nivo/calendar';
import { schemeGreens } from 'd3-scale-chromatic';
import { JSX } from 'react';
const data: Array<{ day: string; value: number }> = [
	{ value: 400, day: '2018-04-27' },
	{ value: 180, day: '2018-06-19' },
	{ value: 131, day: '2018-05-23' },
	{ value: 91, day: '2018-07-24' },
	{ value: 154, day: '2018-04-30' },
	{ value: 169, day: '2018-04-08' },
	{ value: 329, day: '2018-04-29' },
	{ value: 366, day: '2018-04-13' },
	{ value: 395, day: '2018-04-11' },
	{ value: 82, day: '2018-05-28' },
	{ value: 72, day: '2018-05-16' },
	{ value: 111, day: '2018-06-08' },
	{ value: 238, day: '2018-04-01' },
	{ value: 99, day: '2018-05-13' },
	{ value: 3, day: '2018-06-24' },
	{ value: 32, day: '2018-05-08' },
	{ value: 65, day: '2018-07-22' },
	{ value: 397, day: '2018-05-30' },
	{ value: 322, day: '2018-06-25' },
	{ value: 193, day: '2018-06-01' },
	{ value: 9, day: '2018-07-09' },
	{ value: 315, day: '2018-06-29' },
	{ value: 236, day: '2018-07-07' },
	{ value: 228, day: '2018-07-21' },
	{ value: 218, day: '2018-06-28' },
	{ value: 210, day: '2018-07-29' },
	{ value: 321, day: '2018-07-20' },
	{ value: 373, day: '2018-07-04' },
	{ value: 25, day: '2018-05-02' },
	{ value: 57, day: '2018-06-06' },
	{ value: 327, day: '2018-06-10' },
	{ value: 350, day: '2018-05-15' },
	{ value: 193, day: '2018-04-02' },
	{ value: 154, day: '2018-04-06' },
	{ value: 94, day: '2018-04-07' },
	{ value: 348, day: '2018-06-22' },
	{ value: 382, day: '2018-04-16' },
	{ value: 309, day: '2018-04-17' },
	{ value: 221, day: '2018-07-17' },
	{ value: 296, day: '2018-08-07' },
	{ value: 320, day: '2018-06-14' },
	{ value: 384, day: '2018-07-30' },
	{ value: 97, day: '2018-07-02' },
	{ value: 111, day: '2018-05-26' },
	{ value: 101, day: '2018-08-05' },
	{ value: 313, day: '2018-06-16' },
	{ value: 303, day: '2018-08-04' },
	{ value: 241, day: '2018-04-24' },
	{ value: 236, day: '2018-04-21' },
	{ value: 132, day: '2018-06-26' },
	{ value: 345, day: '2018-05-09' },
	{ value: 302, day: '2018-05-11' },
	{ value: 27, day: '2018-05-06' },
	{ value: 264, day: '2018-08-01' },
	{ value: 32, day: '2018-04-18' },
	{ value: 70, day: '2018-06-12' },
	{ value: 125, day: '2018-07-25' },
	{ value: 194, day: '2018-04-23' },
	{ value: 368, day: '2018-06-07' },
	{ value: 354, day: '2018-04-19' },
	{ value: 342, day: '2018-04-26' },
	{ value: 285, day: '2018-06-30' },
	{ value: 356, day: '2018-05-10' },
	{ value: 239, day: '2018-07-28' },
	{ value: 81, day: '2018-07-15' },
	{ value: 142, day: '2018-06-13' },
	{ value: 301, day: '2018-06-09' },
	{ value: 159, day: '2018-07-14' },
	{ value: 212, day: '2018-07-23' },
	{ value: 137, day: '2018-04-09' },
	{ value: 311, day: '2018-07-18' },
	{ value: 322, day: '2018-06-27' },
	{ value: 395, day: '2018-07-06' },
	{ value: 351, day: '2018-05-25' },
	{ value: 63, day: '2018-06-15' },
	{ value: 295, day: '2018-05-04' },
	{ value: 37, day: '2018-07-19' },
	{ value: 333, day: '2018-06-05' },
	{ value: 344, day: '2018-04-14' },
	{ value: 87, day: '2018-04-25' },
	{ value: 102, day: '2018-05-29' },
	{ value: 271, day: '2018-07-31' },
	{ value: 171, day: '2018-07-16' },
	{ value: 303, day: '2018-05-21' },
	{ value: 141, day: '2018-06-11' },
	{ value: 50, day: '2018-07-03' },
	{ value: 122, day: '2018-07-08' },
	{ value: 276, day: '2018-05-31' },
	{ value: 302, day: '2018-05-20' },
	{ value: 120, day: '2018-06-18' },
	{ value: 41, day: '2018-05-27' },
	{ value: 375, day: '2018-04-15' },
	{ value: 19, day: '2018-07-11' },
	{ value: 78, day: '2018-05-17' },
	{ value: 232, day: '2018-07-12' },
	{ value: 339, day: '2018-06-20' },
	{ value: 197, day: '2018-08-06' },
	{ value: 123, day: '2018-04-28' },
	{ value: 32, day: '2018-06-17' },
	{ value: 242, day: '2018-05-07' },
	{ value: 77, day: '2018-07-05' },
	{ value: 131, day: '2018-08-08' },
	{ value: 188, day: '2018-04-12' },
	{ value: 239, day: '2018-06-23' },
	{ value: 294, day: '2018-06-21' },
	{ value: 260, day: '2018-06-04' },
	{ value: 257, day: '2018-05-05' },
	{ value: 231, day: '2018-08-03' },
	{ value: 183, day: '2018-07-10' },
	{ value: 214, day: '2018-06-02' },
	{ value: 324, day: '2018-05-19' },
	{ value: 170, day: '2018-04-05' },
	{ value: 356, day: '2018-08-02' },
];

const legends = [
	{
		anchor: 'bottom-right' as const,
		direction: 'row' as const,
		itemCount: 4,
		itemWidth: 42,
		itemHeight: 36,
		itemsSpacing: 14,
		itemDirection: 'right-to-left' as const,
		translateX: -60,
		translateY: -60,
		symbolSize: 20,
	},
];

export default function CalendarCard(): JSX.Element {
	return (
		<Card className='w-full h-[400px]'>
			<CardHeader>
				<CardTitle>Calendar</CardTitle>
				<CardDescription>These are the results of this week</CardDescription>
			</CardHeader>
			<CardContent className='grid gap-4 h-[400px]'>
				<ResponsiveTimeRange
					data={data}
					from='2018-04-01'
					to='2018-08-12'
					emptyColor='#eeeeee'
					margin={{ top: 20, right: 20, bottom: 85, left: 20 }}
					dayBorderWidth={2}
					dayBorderColor='#ffffff'
					colors={[...schemeGreens[9]]} // ✅ копируем, чтобы убрать readonly
					legends={legends}
				/>
			</CardContent>
		</Card>
	);
}
