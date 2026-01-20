const plugin = require('tailwindcss/plugin')

module.exports = plugin(function ({ addUtilities }) {
    const textRevealEase = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

    addUtilities({
        '.animate-enter-powerful': {
            animation: `enterPowerful 1.4s ${textRevealEase} both`,
        },

        '.hover-glow': {
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        '.hover-glow:hover': {
            boxShadow: '0 0 40px -10px rgba(255, 255, 255, 0.3)',
            transform: 'translateY(-2px)',
        },

        '.active-press:active': {
            transform: 'scale(0.98)',
            transition: 'transform 0.05s linear',
        },

        '.animate-text-aurora': {
            backgroundSize: '200% auto',
            animation: 'aurora 4s linear infinite',
        },

        '.animate-glass-sheen': {
            position: 'relative',
            overflow: 'hidden',
        },
        '.animate-glass-sheen::after': {
            content: '""',
            position: 'absolute',
            top: '0',
            left: '-100%',
            width: '50%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
            transform: 'skewX(-20deg)',
            animation: 'sheen 5s ease-in-out infinite',
            pointerEvents: 'none',
        }
    })

    addUtilities({
        '@keyframes enterPowerful': {
            '0%': {
                opacity: '0',
                transform: 'translateY(15px) scale(0.98)',
                filter: 'blur(10px)'
            },
            '100%': {
                opacity: '1',
                transform: 'translateY(0) scale(1)',
                filter: 'blur(0)'
            },
        },

        '@keyframes aurora': {
            '0%': { backgroundPosition: '0% center' },
            '100%': { backgroundPosition: '200% center' },
        },

        '@keyframes sheen': {
            '0%': { left: '-100%' },
            '20%': { left: '200%' },
            '100%': { left: '200%' },
        }
    })
})
