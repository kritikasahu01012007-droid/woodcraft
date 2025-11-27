import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Loader2, Sparkles, Truck } from 'lucide-react';
import { GoogleGenAI, Tool } from "@google/genai";
import { products, calculateShipping, COMPANY_INFO } from '../data';

// Define the tool for the model
const shippingTool: Tool = {
  functionDeclarations: [
    {
      name: "getShippingQuote",
      description: "Calculates the shipping cost and distance from Bhilai for a given pincode and order value.",
      parameters: {
        type: "OBJECT",
        properties: {
          pincode: {
            type: "STRING",
            description: "The 6-digit delivery pincode of the customer."
          },
          orderValue: {
            type: "NUMBER",
            description: "The approximate total value of the furniture order in INR."
          }
        },
        required: ["pincode"]
      }
    }
  ]
};

// Types for Chat
interface Message {
  role: 'user' | 'model';
  text: string;
}

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hello! Welcome to Woodcraft. I can help you find furniture, check shipping prices from Bhilai, or track an order. How can I assist you today?" }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = inputText;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInputText('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Construct System Prompt with Data context
      const productContext = products.map(p => `- ${p.name} (${p.category}): ₹${p.price.toLocaleString()}`).join('\n');
      
      const systemInstruction = `
        You are "Woodie", the intelligent sales assistant for Woodcraft, a bespoke furniture brand based in ${COMPANY_INFO.location}.
        
        YOUR KNOWLEDGE BASE:
        1. COMPANY INFO:
           - Phone: ${COMPANY_INFO.phone}
           - Email: ${COMPANY_INFO.email}
           - Instagram: ${COMPANY_INFO.instagram}
           - Mission: ${COMPANY_INFO.mission}
           
        2. SHIPPING RULES:
           - We ship from Bhilai, Chhattisgarh.
           - Rate: ₹10 per km.
           - Orders > ₹50,000 get FREE shipping.
           - Distance > 200km requires a custom quote.
        
        3. PRODUCTS AVAILABLE (Use this list to recommend items):
        ${productContext}

        BEHAVIOR:
        - Be polite, professional, and helpful.
        - If a user asks about shipping price, ALWAYS ask for their Pincode first if they haven't provided it.
        - Once you have the pincode, use the 'getShippingQuote' tool to calculate the cost. Do not guess.
        - If a user wants to buy something, guide them to use the "Order on WhatsApp" button on the product card, OR offer to generate the WhatsApp link for them if they give you their details.
        - Keep answers concise. Use emojis sparingly.
      `;

      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: systemInstruction,
          tools: [shippingTool]
        }
      });

      // Send history + new message
      // Note: In a real app, you'd manage history properly. Here we just send the latest turn for simplicity, 
      // or reconstruct the history. For this demo, we'll send the user message to the new chat session.
      // To keep context, we really should maintain the chat session object, but for this stateless component demo:
      let response = await chat.sendMessage({ message: userMessage });
      
      // Handle Tool Calls
      if (response.functionCalls && response.functionCalls.length > 0) {
        const call = response.functionCalls[0];
        if (call.name === 'getShippingQuote') {
           const args = call.args as { pincode: string, orderValue?: number };
           const quote = calculateShipping(args.pincode, args.orderValue || 10000); // Default order value if not specified
           
           const toolResponse = {
             functionResponses: [{
               id: call.id,
               name: call.name,
               response: { result: quote }
             }]
           };
           
           // Send tool result back to model
           response = await chat.sendMessage(toolResponse);
        }
      }

      setMessages(prev => [...prev, { role: 'model', text: response.text || "I'm having trouble connecting right now." }]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I'm having trouble processing your request at the moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-50 bg-wood-dark text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform group"
        >
          <Sparkles className="absolute -top-1 -right-1 text-yellow-400 w-5 h-5 animate-pulse" />
          <MessageCircle size={32} />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-wood-dark text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Sparkles size={20} className="text-wood-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-none">Woodie AI</h3>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
                  </span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 custom-scrollbar">
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-wood-dark text-white rounded-tr-sm' 
                      : 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-2xl rounded-tl-sm border border-gray-100 flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
                className="relative flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask about chairs, shipping..."
                  className="w-full bg-gray-100 border-none rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-wood-dark/10 transition-all text-gray-800 placeholder-gray-500"
                />
                <button 
                  type="submit"
                  disabled={!inputText.trim() || isLoading}
                  className="bg-wood-dark text-white p-3 rounded-xl disabled:opacity-50 hover:bg-black transition-colors"
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
