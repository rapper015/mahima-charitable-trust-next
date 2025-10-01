'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import H1 from './Typo/H1'
import Button from './Button/Button'
import Link from 'next/link'

export default function LatestSermons() {
  const [videoIds, setVideoIds] = useState([])

  useEffect(() => {
    const cid = "UC9D5uRmOfw9NFSMolIa6n-g" // Replace with your actual channel ID
    const channelURL = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${cid}`)
    const reqURL = `https://api.rss2json.com/v1/api.json?rss_url=${channelURL}`

    fetch(reqURL)
      .then(response => response.json())
      .then(result => {
        if (result.items && result.items.length > 0) {
          const ids = result.items.slice(0, 3).map(item => {
            const link = item.link
            return link.substring(link.indexOf('=') + 1)
          })
          setVideoIds(ids)
        }
      })
      .catch(error => console.log('Failed to fetch videos:', error))
  }, [])

  return (
    <section id="videos" className="py-20 px-4 text-center">
      <div className="max-w-8xl mx-auto bg-white gap-4">
        <H1 title={'Latest Sermons'} className={'pb-16'}/>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {videoIds.map((id, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`w-full aspect-video rounded-xl overflow-hidden shadow-lg ${
                index === 1 ? 'lg:scale-105 lg:-translate-y-8' : ''
              }`}
            >
              <iframe
                src={`https://www.youtube.com/embed/${id}?controls=1`}
                className="w-full h-full"
                title={`Sermon ${index + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Link
            href="https://www.youtube.com/@kingsgloryministry"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button title={' View All Sermons'}/>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
