import { useEffect } from 'react'
import { codingLabel, type Track } from '../data/tracks'
import { site } from '../data/site'

export const CodeLevel = ({ level }: { level: Track['coding'] }) => (
  <span className="level">
    <span className="pips" aria-hidden="true">
      {[1, 2, 3].map((n) => <i key={n} className={n <= level ? 'on' : ''} />)}
    </span>
    {codingLabel[level]}
  </span>
)

export const WhatsAppBubble = ({ text, button }: { text: string; button: string }) => (
  <div className="bubble">
    <p>{text}</p>
    <span>{button}</span>
  </div>
)

export function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${site.name}`
  }, [title])
}
