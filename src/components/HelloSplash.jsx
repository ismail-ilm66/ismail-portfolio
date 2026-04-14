/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";

const greetings = [
  "Hello",
  "Hola",
  "Bonjour",
  "Ciao",
  "Hallo",
  "Olá",
  "Привет",
  "こんにちは",
  "안녕하세요",
  "你好",
  "Merhaba",
  "سلام",
];

export default function HelloSplash({ onFinish }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        setIndex((prev) => {
          const nextIndex = prev + 1;
          if (nextIndex >= greetings.length) {
            setTimeout(() => onFinish(), 100);
            return prev;
          }
          return nextIndex;
        });
      },
      index === 0 ? 500 : 100
    );

    return () => clearTimeout(timer);
  }, [index, onFinish]);

  return (
    <div className="fixed inset-0 bg-[#111111] flex items-center justify-center z-50">
      {index < greetings.length && (
        <h1
          key={index}
          className="text-3xl lg:text-4xl font-bold flex items-center gap-3"
          style={{ color: " #919485" }} // match text color
        >
          <span
            className="rounded-full"
            style={{ width: 10, height: 10, backgroundColor: " #919485" }}
          />
          {greetings[index]}
        </h1>
      )}
    </div>
  );
}
