import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import { ResponsiveLine } from '@nivo/line';
const data = [
	{
		id: 'japan',
		data: [
			{
				x: 'plane',
				y: 144,
			},
			{
				x: 'helicopter',
				y: 271,
			},
			{
				x: 'boat',
				y: 79,
			},
			{
				x: 'train',
				y: 265,
			},
			{
				x: 'subway',
				y: 164,
			},
			{
				x: 'bus',
				y: 106,
			},
			{
				x: 'car',
				y: 181,
			},
			{
				x: 'moto',
				y: 130,
			},
			{
				x: 'bicycle',
				y: 263,
			},
			{
				x: 'horse',
				y: 167,
			},
			{
				x: 'skateboard',
				y: 37,
			},
			{
				x: 'others',
				y: 171,
			},
		],
	},
	{
		id: 'france',
		data: [
			{
				x: 'plane',
				y: 193,
			},
			{
				x: 'helicopter',
				y: 228,
			},
			{
				x: 'boat',
				y: 290,
			},
			{
				x: 'train',
				y: 203,
			},
			{
				x: 'subway',
				y: 153,
			},
			{
				x: 'bus',
				y: 89,
			},
			{
				x: 'car',
				y: 128,
			},
			{
				x: 'moto',
				y: 191,
			},
			{
				x: 'bicycle',
				y: 154,
			},
			{
				x: 'horse',
				y: 135,
			},
			{
				x: 'skateboard',
				y: 228,
			},
			{
				x: 'others',
				y: 274,
			},
		],
	},
	{
		id: 'us',
		data: [
			{
				x: 'plane',
				y: 9,
			},
			{
				x: 'helicopter',
				y: 268,
			},
			{
				x: 'boat',
				y: 78,
			},
			{
				x: 'train',
				y: 205,
			},
			{
				x: 'subway',
				y: 164,
			},
			{
				x: 'bus',
				y: 35,
			},
			{
				x: 'car',
				y: 248,
			},
			{
				x: 'moto',
				y: 256,
			},
			{
				x: 'bicycle',
				y: 293,
			},
			{
				x: 'horse',
				y: 22,
			},
			{
				x: 'skateboard',
				y: 107,
			},
			{
				x: 'others',
				y: 234,
			},
		],
	},
	{
		id: 'germany',
		data: [
			{
				x: 'plane',
				y: 245,
			},
			{
				x: 'helicopter',
				y: 233,
			},
			{
				x: 'boat',
				y: 282,
			},
			{
				x: 'train',
				y: 11,
			},
			{
				x: 'subway',
				y: 40,
			},
			{
				x: 'bus',
				y: 29,
			},
			{
				x: 'car',
				y: 123,
			},
			{
				x: 'moto',
				y: 163,
			},
			{
				x: 'bicycle',
				y: 85,
			},
			{
				x: 'horse',
				y: 259,
			},
			{
				x: 'skateboard',
				y: 220,
			},
			{
				x: 'others',
				y: 293,
			},
		],
	},
	{
		id: 'norway',
		data: [
			{
				x: 'plane',
				y: 32,
			},
			{
				x: 'helicopter',
				y: 123,
			},
			{
				x: 'boat',
				y: 33,
			},
			{
				x: 'train',
				y: 168,
			},
			{
				x: 'subway',
				y: 284,
			},
			{
				x: 'bus',
				y: 71,
			},
			{
				x: 'car',
				y: 123,
			},
			{
				x: 'moto',
				y: 173,
			},
			{
				x: 'bicycle',
				y: 30,
			},
			{
				x: 'horse',
				y: 83,
			},
			{
				x: 'skateboard',
				y: 65,
			},
			{
				x: 'others',
				y: 208,
			},
		],
	},
];

export default function Lines() {
	return (
		<Card className='w-full h-[400px]'>
			<CardHeader>
				<CardTitle>This Lines</CardTitle>
				<CardDescription>These are the results of this week</CardDescription>
			</CardHeader>
			<CardContent className='grid gap-4 h-[300px]'>
				<ResponsiveLine /* or Line for fixed dimensions */
					data={data}
					margin={{ top: 10, right: 10, bottom: 5, left: 10 }}
					yScale={{
						type: 'linear',
						min: 'auto',
						max: 'auto',
						stacked: true,
						reverse: false,
					}}
					curve='cardinal'
					axisBottom={{ legend: 'transportation', legendOffset: 36 }}
					axisLeft={{ legend: 'count', legendOffset: -40 }}
					lineWidth={7}
					pointSize={10}
					pointColor={{ theme: 'background' }}
					pointBorderWidth={2}
					pointBorderColor={{ from: 'seriesColor' }}
					pointLabelYOffset={-12}
					areaBlendMode='screen'
					areaBaselineValue={70}
					areaOpacity={0.1}
					enableTouchCrosshair={true}
					useMesh={true}
				/>
			</CardContent>
		</Card>
	);
}
