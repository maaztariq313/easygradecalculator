import { useEffect } from 'react'
// Renders nothing until AdSense is approved and VITE_ADSENSE_CLIENT + VITE_AD_SLOT_MAIN are set.
export default function AdSlot({ slot = import.meta.env.VITE_AD_SLOT_MAIN }) {
  const client = import.meta.env.VITE_ADSENSE_CLIENT
  useEffect(() => {
    if (client && slot) { try { (window.adsbygoogle = window.adsbygoogle || []).push({}) } catch {} }
  }, [client, slot])
  if (!client || !slot) return null
  return (
    <aside className="ad" aria-label="Advertisement">
      <small>Advertisement</small>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  )
}
