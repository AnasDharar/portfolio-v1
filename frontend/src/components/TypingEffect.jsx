import { useState, useEffect } from 'react';

const DEFAULT_WORDS = ["Competitive Programmer", "Freelancer", "Web Developer", "Tech Enthusiast"];

export const TypingEffect = ({ text: words = DEFAULT_WORDS }) => {
    const [text, setText] = useState("");
    const [wordIndex, setWordIndex] = useState(0);
    const [phase, setPhase] = useState("typing");

    useEffect(() => {
        const currentWord = words[wordIndex % words.length];
        let timeout;
        if (phase === "typing") {
            timeout = setTimeout(() => {
                const nextText = currentWord.slice(0, text.length + 1);
                setText(nextText);
                if (nextText === currentWord) {
                    setPhase("pausing");
                }
            }, 60);
        } else if (phase === "pausing") {
            timeout = setTimeout(() => {
                setPhase("deleting");
            }, 1000);
        } else if (phase === "deleting") {
            timeout = setTimeout(() => {
                const nextText = currentWord.slice(0, text.length - 1);
                setText(nextText);
                if (nextText === "") {
                    setWordIndex((prev) => (prev + 1) % words.length);
                    setPhase("typing");
                }
            }, 30);
        }
        return () => clearTimeout(timeout);
    }, [text, phase, wordIndex, words]);

    return (
        <><span>{text}</span><span className='cursor animate-pulse [animation-duration:1s]'>|</span></>
    )
}
