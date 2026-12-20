import { sayHello } from '@/lib/actions'

export const MessageSSR = async () => {
	const data = await sayHello()
	return (
		<div className="w-full">
			<span className="text-sm font-medium">Server Response</span>
			<pre className="mt-1 rounded-md bg-muted p-2 font-mono text-xs shadow-sm">
				{JSON.stringify(data)}
			</pre>
		</div>
	)
}
