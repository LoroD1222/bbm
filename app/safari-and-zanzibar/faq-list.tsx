'use client'

import {ChevronDown} from 'lucide-react'
import {useId, useState} from 'react'
import styles from './campaign.module.css'

export function FaqList({questions}: Readonly<{questions: ReadonlyArray<readonly [string, string]>}>) {
  const id = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return <div className={styles.faq} data-reveal>
    {questions.map(([question, answer], index) => {
      const answerId = `${id}-answer-${index}`
      const isOpen = openIndex === index

      return <div className="faq-item" key={question}>
        <button type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex((current) => current === index ? null : index)}>
          {question}<ChevronDown aria-hidden="true" />
        </button>
        <p id={answerId} hidden={!isOpen}>{answer}</p>
      </div>
    })}
  </div>
}
