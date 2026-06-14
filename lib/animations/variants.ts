// lib/animations/variants.ts

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
}

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
}

export const cardHoverVariant = {
  rest: { scale: 1, boxShadow: '0 4px 20px rgba(232,165,181,0.1)' },
  hover: { scale: 1.02, boxShadow: '0 20px 60px rgba(232,165,181,0.25)', transition: { duration: 0.3 } }
}

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: 'easeInOut' }
}

export const floatVariant = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
  }
}

export const shimmerVariant = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
    transition: { duration: 2, repeat: Infinity, ease: 'linear' }
  }
}
