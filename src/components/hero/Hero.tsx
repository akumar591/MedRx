import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { Link } from 'react-router'
import FindCareWorldwide, { type FindCareValues, type TabKey } from './FindCearWorldWide'
import './Hero.css'

type HeroSlide = {
    id: string
    tab: TabKey
    image: string
    imageAlt: string
    headingLine1: string
    headingLine2: string
    text: string
    buttonLabel: string
    buttonIcon: string
    buttonHref: string
}

const HERO_SLIDES: HeroSlide[] = [
    {
        id: 'global-healthcare',
        tab: 'consultation',
        image: '/slides/slide-1.webp',
        imageAlt: 'MedRx global medical team standing in front of a world network map',
        headingLine1: 'Global Healthcare,',
        headingLine2: 'Connected to You',
        text: 'A unified platform to consult trusted doctors, find hospitals, order medicines, book diagnostics and plan your treatment across borders.',
        buttonLabel: 'Book Consultation',
        buttonIcon: 'bi-calendar',
        buttonHref: '/doctors',
    },
    {
        id: 'consult-doctors',
        tab: 'video',
        image: '/slides/slide-2.webp',
        imageAlt: 'Patient having a secure video consultation with a doctor on a laptop',
        headingLine1: 'Consult Doctors',
        headingLine2: 'from Anywhere',
        text: 'Connect with trusted doctors through secure video or audio consultation, from the comfort of your home.',
        buttonLabel: 'Book Video Consultation',
        buttonIcon: 'bi-camera-video',
        buttonHref: '/doctors',
    },
    {
        id: 'medicines-lab-tests',
        tab: 'pharmacy',
        image: '/slides/slide-4.webp',
        imageAlt: 'Pharmacist and laboratory specialist holding medicines and test samples',
        headingLine1: 'Medicines & Lab Tests,',
        headingLine2: 'Made Easy',
        text: 'Order medicines from pharmacy partners and book diagnostic tests on one platform.',
        buttonLabel: 'Explore Pharmacy',
        buttonIcon: 'bi-capsule-pill',
        buttonHref: '/pharmacy',
    },
    {
        id: 'treatment-journey',
        tab: 'hospital',
        image: '/slides/slide-5.webp',
        imageAlt: 'Medical travel coordinator assisting patients at an international airport terminal',
        headingLine1: 'Your Treatment Journey',
        headingLine2: 'Across Borders',
        text: 'Plan your treatment abroad with end-to-end coordination and support.',
        buttonLabel: 'Request a Treatment Plan',
        buttonIcon: 'bi-globe',
        buttonHref: '/medical-tourism',
    },
]

type TrackSlide = {
    key: string
    slide: HeroSlide
    slideIndex: number
    isClone: boolean
}

const TRACK_SLIDES: TrackSlide[] = [
    {
        key: 'clone-last',
        slide: HERO_SLIDES[HERO_SLIDES.length - 1],
        slideIndex: HERO_SLIDES.length - 1,
        isClone: true,
    },
    ...HERO_SLIDES.map((slide, index) => ({
        key: slide.id,
        slide,
        slideIndex: index,
        isClone: false,
    })),
    {
        key: 'clone-first',
        slide: HERO_SLIDES[0],
        slideIndex: 0,
        isClone: true,
    },
]

const AUTOPLAY_INTERVAL_MS = 5000
const SLIDE_TRANSITION_FALLBACK_MS = 620
const SWIPE_THRESHOLD_PX = 40

const Hero = () => {
    const [trackIndex, setTrackIndex] = useState(1)
    const [isTransitionEnabled, setIsTransitionEnabled] = useState(true)
    const [isHovered, setIsHovered] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    const [isCardHovered, setIsCardHovered] = useState(false)
    const [isCardFocused, setIsCardFocused] = useState(false)
    const [isCardMinimized, setIsCardMinimized] = useState(false)
    const [isFormUsed, setIsFormUsed] = useState(false)
    const [manualInteractionCount, setManualInteractionCount] = useState(0)
    const [isPageHidden, setIsPageHidden] = useState(() =>
        typeof document !== 'undefined' ? document.hidden : false
    )
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
        typeof window !== 'undefined'
            ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
            : false
    )

    const touchStartRef = useRef<{ x: number; y: number } | null>(null)

    const slideCount = HERO_SLIDES.length
    const activeSlideIndex =
        trackIndex === 0
            ? slideCount - 1
            : trackIndex === slideCount + 1
                ? 0
                : trackIndex - 1

    const syncedTabKey = HERO_SLIDES[activeSlideIndex].tab

    const handleSearch = (values: FindCareValues) => {
        console.log('Find care:', values)
    }

    useEffect(() => {
        if (typeof window === 'undefined') return
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
        const onChange = (event: MediaQueryListEvent) => {
            setPrefersReducedMotion(event.matches)
        }
        mediaQuery.addEventListener('change', onChange)
        return () => mediaQuery.removeEventListener('change', onChange)
    }, [])

    useEffect(() => {
        if (typeof document === 'undefined') return
        const onVisibilityChange = () => {
            setIsPageHidden(document.hidden)
        }
        document.addEventListener('visibilitychange', onVisibilityChange)
        return () => document.removeEventListener('visibilitychange', onVisibilityChange)
    }, [])

    useEffect(() => {
        if (typeof window === 'undefined') return
        const timerId = window.setTimeout(() => {
            HERO_SLIDES.slice(1).forEach((slide) => {
                const img = new Image()
                img.src = slide.image
            })
        }, 1200)
        return () => window.clearTimeout(timerId)
    }, [])

    const snapCloneIfNeeded = useCallback(
        (currentTrackIndex: number) => {
            if (currentTrackIndex === slideCount + 1) {
                setIsTransitionEnabled(false)
                setTrackIndex(1)
            } else if (currentTrackIndex === 0) {
                setIsTransitionEnabled(false)
                setTrackIndex(slideCount)
            }
        },
        [slideCount]
    )

    useEffect(() => {
        if (trackIndex !== 0 && trackIndex !== slideCount + 1) return
        const timeoutId = window.setTimeout(() => {
            snapCloneIfNeeded(trackIndex)
        }, SLIDE_TRANSITION_FALLBACK_MS)
        return () => window.clearTimeout(timeoutId)
    }, [trackIndex, slideCount, snapCloneIfNeeded])

    const goNext = useCallback(() => {
        if (prefersReducedMotion) {
            setIsTransitionEnabled(false)
            setTrackIndex((prev) => (prev % slideCount) + 1)
            return
        }
        setIsTransitionEnabled(true)
        setTrackIndex((prev) => {
            if (prev >= slideCount + 1) return 1
            return prev + 1
        })
    }, [prefersReducedMotion, slideCount])

    const goPrev = useCallback(() => {
        if (prefersReducedMotion) {
            setIsTransitionEnabled(false)
            setTrackIndex((prev) => ((prev - 2 + slideCount) % slideCount) + 1)
            return
        }
        setIsTransitionEnabled(true)
        setTrackIndex((prev) => {
            if (prev <= 0) return slideCount
            return prev - 1
        })
    }, [prefersReducedMotion, slideCount])

    const goToSlide = (index: number) => {
        setIsTransitionEnabled(!prefersReducedMotion)
        setTrackIndex(index + 1)
        setManualInteractionCount((count) => count + 1)
    }

    const handleTabSelect = (tab: TabKey) => {
        const index = HERO_SLIDES.findIndex((slide) => slide.tab === tab)
        if (index !== -1) goToSlide(index)
    }

    const isAutoplayPaused =
        prefersReducedMotion ||
        isHovered ||
        isFocused ||
        isCardHovered ||
        isCardFocused ||
        isFormUsed ||
        isPageHidden

    useEffect(() => {
        if (isAutoplayPaused) return
        const intervalId = window.setInterval(goNext, AUTOPLAY_INTERVAL_MS)
        return () => window.clearInterval(intervalId)
    }, [isAutoplayPaused, goNext, manualInteractionCount])

    const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
        const target = event.target as HTMLElement | null
        if (target?.closest('.hero__card')) {
            touchStartRef.current = null
            return
        }
        const touch = event.touches[0]
        touchStartRef.current = { x: touch.clientX, y: touch.clientY }
    }

    const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
        if (!touchStartRef.current) return
        const touch = event.changedTouches[0]
        const dx = touch.clientX - touchStartRef.current.x
        const dy = touch.clientY - touchStartRef.current.y
        touchStartRef.current = null

        if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) {
            return
        }

        if (dx < 0) {
            goNext()
        } else {
            goPrev()
        }
        setManualInteractionCount((count) => count + 1)
    }

    const trackStyle = {
        transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
        transition:
            isTransitionEnabled && !prefersReducedMotion
                ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                : 'none',
    }

    return (
        <section
            className="hero"
            aria-roledescription="carousel"
            aria-label="Featured healthcare services"
            aria-labelledby="hero-title"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={(event) => {
                const target = event.target as HTMLElement | null
                if (target?.matches(':focus-visible')) {
                    setIsFocused(true)
                }
            }}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setIsFocused(false)
                }
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className={`hero__inner${isCardMinimized ? ' is-card-minimized' : ''}`}>
                {/* Sliding Background / Banner Media */}
                <div className="hero__media" aria-hidden="true">
                    <div
                        className="hero__track hero__media-track"
                        style={trackStyle}
                        onTransitionEnd={(event) => {
                            if (
                                event.target === event.currentTarget &&
                                event.propertyName === 'transform'
                            ) {
                                snapCloneIfNeeded(trackIndex)
                            }
                        }}
                    >
                        {TRACK_SLIDES.map((item) => (
                            <div className="hero__media-slide" key={item.key}>
                                <img
                                    src={item.slide.image}
                                    alt={item.isClone ? '' : item.slide.imageAlt}
                                    width={2767}
                                    height={668}
                                    className="hero__media-img"
                                    loading={
                                        !item.isClone && item.slideIndex === 0
                                            ? 'eager'
                                            : 'lazy'
                                    }
                                    decoding={
                                        !item.isClone && item.slideIndex === 0
                                            ? 'sync'
                                            : 'async'
                                    }
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Decorative pulse heart badge */}
                <span className="hero__pulse" aria-hidden="true">
                    <svg viewBox="0 0 64 60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M32 53C32 53 7 37.5 7 19.5C7 11.5 13.2 5.5 20.8 5.5C25.5 5.5 29.7 7.9 32 11.6C34.3 7.9 38.5 5.5 43.2 5.5C50.8 5.5 57 11.5 57 19.5C57 37.5 32 53 32 53Z" />
                        <path d="M13 27h9l4-8 6 16 4-8h15" />
                    </svg>
                </span>

                {/* Left content */}
                <div className="hero__content">
                    <div className="hero__copy-viewport">
                        <div className="hero__track hero__copy-track" style={trackStyle}>
                            {TRACK_SLIDES.map((item) => {
                                const isActiveReal =
                                    !item.isClone && item.slideIndex === activeSlideIndex
                                return (
                                    <div
                                        className="hero__copy-slide"
                                        key={item.key}
                                        aria-hidden={!isActiveReal}
                                    >
                                        {isActiveReal ? (
                                            <h1 className="hero__title" id="hero-title">
                                                {item.slide.headingLine1}
                                                <span>{item.slide.headingLine2}</span>
                                            </h1>
                                        ) : (
                                            <h2 className="hero__title">
                                                {item.slide.headingLine1}
                                                <span>{item.slide.headingLine2}</span>
                                            </h2>
                                        )}

                                        <p className="hero__text">{item.slide.text}</p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="hero__actions">
                        <div className="hero__cta-viewport">
                            <div className="hero__track hero__cta-track" style={trackStyle}>
                                {TRACK_SLIDES.map((item) => {
                                    const isActiveReal =
                                        !item.isClone &&
                                        item.slideIndex === activeSlideIndex
                                    return (
                                        <div
                                            className="hero__cta-slide"
                                            key={item.key}
                                            aria-hidden={!isActiveReal}
                                        >
                                            <Link
                                                to={item.slide.buttonHref}
                                                className="btn btn-primary hero__primary-btn"
                                                tabIndex={isActiveReal ? undefined : -1}
                                            >
                                                <i
                                                    className={`bi ${item.slide.buttonIcon}`}
                                                    aria-hidden="true"
                                                />
                                                {item.slide.buttonLabel}
                                                <i
                                                    className="bi bi-arrow-right"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        <a href="#how-it-works" className="btn btn-outline hero__how-btn">
                            <svg
                                className="hero__how-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="9.5" />
                                <polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none" />
                            </svg>
                            <span>How It Works</span>
                        </a>
                    </div>
                </div>

                {/* Pagination Dots */}
                <div className="hero__dots" role="group" aria-label="Slide controls">
                    {HERO_SLIDES.map((slide, index) => {
                        const isActive = index === activeSlideIndex
                        return (
                            <button
                                key={slide.id}
                                type="button"
                                className={`hero__dot${isActive ? ' is-active' : ''}`}
                                aria-label={`Go to slide ${index + 1}: ${slide.headingLine1} ${slide.headingLine2}`}
                                aria-pressed={isActive}
                                onClick={() => goToSlide(index)}
                                onKeyDown={(event) => {
                                    if (event.key === 'ArrowRight') {
                                        event.preventDefault()
                                        goNext()
                                        setManualInteractionCount((count) => count + 1)
                                    } else if (event.key === 'ArrowLeft') {
                                        event.preventDefault()
                                        goPrev()
                                        setManualInteractionCount((count) => count + 1)
                                    }
                                }}
                            />
                        )
                    })}
                </div>

                {/* Right fixed card (or minimized top-right circular trigger) */}
                {isCardMinimized && (
                    <button
                        type="button"
                        className="btn btn-primary hero__card-restore"
                        aria-label="Open Find Care Worldwide"
                        title="Find Care Worldwide"
                        aria-expanded={false}
                        onClick={() => setIsCardMinimized(false)}
                    >
                        <i className="bi bi-search" aria-hidden="true" />
                    </button>
                )}

                <div
                    className={`hero__card${isCardMinimized ? ' is-minimized' : ''}`}
                    onMouseEnter={() => setIsCardHovered(true)}
                    onMouseLeave={() => setIsCardHovered(false)}
                    onFocusCapture={() => setIsCardFocused(true)}
                    onBlurCapture={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                            setIsCardFocused(false)
                        }
                    }}
                >
                    <FindCareWorldwide
                        onSearch={handleSearch}
                        activeTabKey={syncedTabKey}
                        onTabSelect={handleTabSelect}
                        onFormUse={() => setIsFormUsed(true)}
                        onMinimize={() => {
                            setIsCardMinimized(true)
                            setIsCardHovered(false)
                            setIsCardFocused(false)
                        }}
                    />
                </div>
            </div>
        </section>
    )
}

export default Hero