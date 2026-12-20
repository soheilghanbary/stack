'use client'
import { useQuery } from '@tanstack/react-query'
import { sayHello } from '@/lib/actions'

export const MessageCSR = () => {
	const { data, isPending, isError } = useQuery({
		queryKey: ['hello'],
		queryFn: async () => {
			const start = performance.now()
			const response = await sayHello()
			return { response, durationMs: performance.now() - start }
		},
	})

	if (isPending) return <p>loading...</p>
	if (isError) return <p>Failed to load.</p>
	if (!data) return null

	return (
		<div className="w-full">
			<span className="text-sm font-medium">Client Response</span>
			<span className="ml-2 text-xs">{data.durationMs.toFixed(1)} ms</span>
			<pre className="mt-1 rounded-md bg-muted p-2 font-mono text-xs shadow-sm">
				{JSON.stringify(data.response)}
			</pre>
		</div>
	)
}
