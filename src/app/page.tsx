import Link from 'next/link'
import { Suspense } from 'react'
import { MessageCSR } from '@/components/message-csr'
import { MessageSSR } from '@/components/message-ssr'
import { ModeToggle } from '@/components/mode-toggle'
import { OAuthButton } from '@/components/oauth-button'
import { buttonVariants } from '@/components/ui/button'
import { appConfig } from '@/config'
import { cn } from '@/lib/utils'

const GITHUB_REPO_URL = 'https://github.com/soheilghanbary/stack'
const COPYRIGHT_TEXT = `© ${new Date().getFullYear()} ${appConfig.name} ${appConfig.version} - Soheil Ghanbary`

export default async () => {
	return (
		<div className="flex min-h-dvh flex-col">
			<header className="flex items-center justify-between border-b px-4 py-3">
				<Link href="/" className="font-semibold">
					{appConfig.name}
				</Link>
				<ModeToggle />
			</header>
			<main className="flex flex-1 flex-col items-center justify-center px-4 py-16">
				<div className="flex animate-fade-in-up flex-col items-center gap-4 text-center animate-duration-400">
					<h1 className="text-4xl font-black">{appConfig.name}</h1>
					<p className="max-w-md text-base font-normal text-muted-foreground">
						{appConfig.description}
					</p>
					<div className="grid grid-cols-2 gap-x-2">
						<Link
							href={GITHUB_REPO_URL}
							className={cn(buttonVariants(), 'w-full')}
						>
							Get Started
						</Link>
						<OAuthButton />
					</div>
				</div>
			</main>
			<section className="grid gap-4 p-4 md:grid-cols-2">
				<MessageCSR />
				<Suspense fallback={<p>Loading Server Data...</p>}>
					<MessageSSR />
				</Suspense>
			</section>
			<footer className="border-t p-4">
				<div className="flex items-center justify-between">
					<p className="text-xs text-muted-foreground">{COPYRIGHT_TEXT}</p>
					<p className="text-xs text-muted-foreground">
						Mode:{' '}
						<span className="font-medium text-primary underline decoration-wavy underline-offset-3">
							{process.env.NODE_ENV}
						</span>
					</p>
				</div>
			</footer>
		</div>
	)
}
