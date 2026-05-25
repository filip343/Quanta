"use client";

import { motion } from "framer-motion";
import { ChatBubble, TypingBubble } from "./ChatBubble";
import { transcript } from "@/lib/content";

export function ChatTranscript() {
  return (
    <motion.div
      className="flex flex-col gap-6"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
      }}
    >
      {transcript.map((m, i) => (
        <motion.div
          key={i}
          variants={{
            hidden: { opacity: 0, y: 12 },
            show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          <ChatBubble role={m.role} kind={"kind" in m ? (m.kind as "equation") : "text"}>
            {m.text}
          </ChatBubble>
        </motion.div>
      ))}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        }}
      >
        <TypingBubble />
      </motion.div>
    </motion.div>
  );
}
