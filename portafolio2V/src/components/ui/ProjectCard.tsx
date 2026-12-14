import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import GithubIcon from '@/components/ui/GithubIcon'
import type { Project } from '@/types/project'

interface ProjectCardProps {
  project: Project
  title: string
  stack: string
  description: string
  imageAlt: string
  viewProjectLabel: string
  viewRepoLabel: string
}

export default function ProjectCard({
  project,
  title,
  stack,
  description,
  imageAlt,
  viewProjectLabel,
  viewRepoLabel,
}: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-outline-variant bg-surface-container">
        <Image
          src={project.image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-200 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-xl font-bold text-on-surface">{title}</h3>
        <p className="font-mono text-xs font-medium text-secondary">{stack}</p>
        <p className="text-sm leading-relaxed text-on-surface-variant">{description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-outline-variant pt-4">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${viewProjectLabel}: ${title}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors duration-100 hover:text-primary-container"
          >
            {viewProjectLabel}
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${viewRepoLabel}: ${title}`}
            className="rounded p-2 text-on-surface-variant transition-colors duration-100 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <GithubIcon className="size-5" />
          </a>
        </div>
      </div>
    </article>
  )
}
