import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages, loading }) {
  const bottomRef = useRef(null);

  const [showPlan, setShowPlan] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);


  const businessPlan = `
🚀 Business Action Plan

1. Validate Your Idea
• Understand the customer problem
• Talk to potential customers
• Study competitors

2. Prepare Your Product / Service
• Finalize what you want to offer
• Decide pricing
• Maintain quality standards

3. Arrange Requirements
• Estimate investment needed
• Find suppliers/resources
• Arrange tools, materials, or technology

4. Build Your Brand
• Choose a business name
• Create a simple brand identity
• Create online presence

5. Marketing Strategy
• Identify target customers
• Promote through social media and local channels
• Collect customer feedback

6. Launch and Grow
• Start small with a trial
• Improve based on feedback
• Expand your customer base

✅ Key Requirements:
• Business idea
• Customer research
• Budget plan
• Product/service details
• Marketing plan
• Growth strategy
`;


  return (
    <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900 p-6 h-[550px] overflow-y-auto">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 border-b border-zinc-800 pb-4">

        <div className="h-12 w-12 rounded-full bg-violet-600 flex items-center justify-center text-xl">
          🤖
        </div>

        <div>
          <h2 className="text-xl font-bold">
            GrowSphere AI
          </h2>

          <p className="text-zinc-400 text-sm">
            Your AI Business Co-Founder
          </p>
        </div>

      </div>


      {/* Action Plan Button */}
      <button
        onClick={() => setShowPlan(!showPlan)}
        className="mb-5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold"
      >
        {showPlan ? "Hide Business Plan" : "Generate Business Action Plan"}
      </button>


      {/* Business Plan */}
      {showPlan && (
        <div className="mb-5 p-4 rounded-xl bg-zinc-800 border border-zinc-700 whitespace-pre-line text-sm">
          {businessPlan}
        </div>
      )}



      {/* Welcome Message */}

      {messages.length === 0 && (
        <MessageBubble
          role="assistant"
          content={`👋 Hello! I'm GrowSphere AI.

Tell me what business you'd like to start, and I'll guide you step by step.`}
        />
      )}


      {/* Messages */}

      {messages.map((msg, index) => (
        <MessageBubble
          key={index}
          role={msg.role}
          content={msg.content}
        />
      ))}


      {/* Thinking */}

      {loading && (
        <MessageBubble
          role="assistant"
          content="🤔 Thinking..."
        />
      )}


      <div ref={bottomRef}></div>

    </div>
  );
}