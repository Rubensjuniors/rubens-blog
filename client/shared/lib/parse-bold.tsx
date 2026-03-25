import React from 'react'

export function parseBold(text: string): React.ReactNode[] {
  const regex = /\*\*(.*?)\*\*/g
  const result: React.ReactNode[] = []
  let lastIndex = 0
  let match

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push(text.slice(lastIndex, match.index))
    }
    result.push(
      <span key={match.index} className="text-foreground font-medium">
        {match[1]}
      </span>
    )
    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    result.push(text.slice(lastIndex))
  }

  return result
}
