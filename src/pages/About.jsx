import useMeta from '../components/seo'; import Wa from '../components/Wa'; import Placeholder from '../components/Placeholder'; import { images } from '../data/site';
const approach = [['Astrology', 'Using your birth chart to understand patterns and possibilities in life.'], ['Tarot', 'Using cards to bring clarity to the questions on your mind.'], ['Numerology', 'Looking at your birth date and name numbers for timing and direction.'], ['Energy healing', 'Creating a calm space to release heaviness and feel more balanced.']];
export default function About() {
    useMeta(
        'About Prianka – AstroPrianka',
        "Meet Prianka and learn about her approach to astrology and spiritual consultations."
    );
    return <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid items-start gap-10 md:grid-cols-[1fr_1.3fr]">
            <Placeholder src={images.profile} alt="Portrait of Prianka" label="Prianka's profile photo (add in src/data/site.js)" className="aspect-[3/4] w-full max-w-[280px] mx-auto md:mx-0 rounded-2xl" />
            <div><h1 className="text-4xl md:text-5xl">About Prianka</h1>
                <p className="mt-6 text-base md:text-lg leading-relaxed text-night/80">Hi, I am Prianka. I work as a Vedic astrologer, tarot card reader, numerologist, and energy healer. I have always been sensitive to people and the energy around them, and over time this interest grew into a way of helping others find clarity during difficult or confusing phases of life.</p>
                <p className="mt-4 text-base md:text-lg leading-relaxed text-night/80">My aim is simple: to help you feel lighter, clearer, and more confident about your next step. Whether it is a relationship, career, family issue, or something you cannot quite put into words, we can talk about it calmly and work through it together.</p>
                <h2 className="mt-8 md:mt-10 text-2xl md:text-3xl">My journey</h2>
                <p className="mt-3 leading-relaxed text-night/70">I have spent many years studying and practising Vedic astrology, tarot, numerology, and energy healing. I am also a certified Jyotish Shastri. My approach combines traditional knowledge with practical guidance, so the conversation stays grounded and useful for your everyday life.</p>
                <h2 className="mt-8 md:mt-10 text-2xl md:text-3xl">Consultation Philosophy</h2>
                <p className="mt-3 leading-relaxed text-night/70">I believe there is more than one way to deal with a problem. My role is to listen without judgment, understand what you are going through, and help you look at the situation clearly. We can make things feel simpler, one step at a time.</p>
                <p className="mt-4 leading-relaxed text-night/70">Every session is a private, respectful conversation. I am happy to explain how any consultation works and answer your questions before you decide to proceed:</p>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-night/70">
                    <li><strong>Vedic Astrology (1 to 1.5 hours):</strong> A detailed reading of your chart and the questions that matter most in your life.</li>
                    <li><strong>Tarot Card Reading (30 to 45 minutes):</strong> An energy-focused reading to explore blockages, changes, and possible directions.</li>
                    <li><strong>Numerology:</strong> Reading your date of birth, driver number, and conductor number to understand patterns and find favourable timings.</li>
                    <li><strong>Energy Healing:</strong> A calm conversation combined with guided energy work to help you feel lighter and more balanced.</li>
                </ul>
                <p className="mt-4 leading-relaxed text-night/70">I keep the process simple and honest, with the aim of helping you move forward with clarity.</p>
            </div></div>
        <h2 className="mt-16 md:mt-20 text-2xl md:text-3xl">What I work with</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">{approach.map(([t, d]) => <div key={t} className="rounded-2xl border border-gold/20 p-6"><h3 className="text-xl md:text-2xl">{t}</h3><p className="mt-2 text-sm text-night/70">{d}</p></div>)}</div>
        <div className="mt-12 md:mt-16 text-center"><Wa>Talk to Prianka on WhatsApp</Wa></div></div>
}
