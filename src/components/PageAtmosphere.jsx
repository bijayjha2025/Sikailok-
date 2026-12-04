import { useEffect, useRef } from 'react'
import gsap from 'gsap'

function PageAtmosphere() {
  const atmosphereRef = useRef(null)

  useEffect(() => {
    const atmosphere = atmosphereRef.current
    if (!atmosphere || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo(atmosphere, { opacity: 0.72 }, {
        opacity: 1,
        duration: 1.1,
        ease: 'power2.out',
      })

      gsap.utils.toArray('.page-atmosphere-orb', atmosphere).forEach((orb, index) => {
        gsap.to(orb, {
          x: index % 2 === 0 ? 42 : -36,
          y: index === 1 ? 34 : -28,
          scale: 1.12,
          duration: 8 + index * 2,
          delay: index * 0.35,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      })
    }, atmosphere)

    return () => context.revert()
  }, [])

  return (
    <div ref={atmosphereRef} className="page-atmosphere" aria-hidden="true">
      <span className="page-atmosphere-orb page-atmosphere-orb-blue" />
      <span className="page-atmosphere-orb page-atmosphere-orb-gold" />
      <span className="page-atmosphere-orb page-atmosphere-orb-violet" />
      <span className="page-atmosphere-grid" />
    </div>
  )
}

export default PageAtmosphere
