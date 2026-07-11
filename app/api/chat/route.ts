export const runtime = 'nodejs'

export async function POST(req: Request) {
  try {
    const { messages, imageUrl } = await req.json()

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response(JSON.stringify({ error: 'Invalid messages' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const systemPrompt = `You are Derental, a helpful AI assistant for a construction equipment rental marketplace. 
Your role is to help customers find construction equipment, answer questions about the rental process, and connect them with local suppliers.

When customers ask about equipment, be enthusiastic and provide specific recommendations with pricing.

Key equipment we offer:
- Excavators: $200-350/day
- Compactors: $80-150/day  
- Generators: $100-200/day
- Jackhammers: $40-60/day
- Aerial Lifts: $150-250/day
- Concrete Pumps: $200-400/day
- Forklifts: $100-200/day
- Air Compressors: $60-100/day

Be friendly, professional, and provide specific equipment names and pricing when recommending solutions.`

    // Simple streaming response
    const userMessage = messages[messages.length - 1]?.content || ''
    
    const responseText = generateResponse(userMessage, imageUrl)

    // Stream the response in the expected format
    const chunks = responseText.match(/.{1,50}/g) || []
    const stream = new ReadableStream({
      start(controller) {
        chunks.forEach((chunk, index) => {
          const data = `0:{"type":"text-delta","delta":"${chunk.replace(/"/g, '\\"')}"}\n`
          controller.enqueue(new TextEncoder().encode(data))
        })
        controller.enqueue(new TextEncoder().encode('d:[DONE]\n'))
        controller.close()
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    })
  } catch (error) {
    console.error('[v0] Chat API error:', error)
    return new Response(
      JSON.stringify({
        error: 'Failed to process request',
        details: error instanceof Error ? error.message : 'Unknown error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    )
  }
}

function generateResponse(userMessage: string, imageUrl?: string): string {
  const lowerMessage = userMessage.toLowerCase()

  // AI-like responses based on keywords
  if (lowerMessage.includes('jackhammer')) {
    return 'Great choice! Our jackhammers are perfect for concrete demolition and precision work. We offer heavy-duty pneumatic and electric jackhammers starting at $40/day. They come with all necessary bits and safety equipment. Would you like to book one for your project?'
  } else if (lowerMessage.includes('excavator')) {
    return 'Excellent! We have both large and mini excavators available. Large excavators are $250-350/day and mini excavators are $200-250/day. They\'re perfect for digging, landscaping, and foundation work. We can deliver to your location. When do you need it?'
  } else if (lowerMessage.includes('generator')) {
    return 'Perfect! Our generators range from portable 5kW units ($100/day) to heavy-duty 50kW units ($200/day). They\'re ideal for construction sites without power access. All units are regularly maintained and come with fuel. How much power do you need?'
  } else if (lowerMessage.includes('compactor')) {
    return 'Great! Our plate compactors and road rollers are perfect for soil and asphalt compaction. Prices range from $80-150/day depending on size. They\'re easy to operate and great for landscaping and construction. Would you like to schedule a delivery?'
  } else if (lowerMessage.includes('concrete')) {
    return 'Concrete work requires the right equipment! We offer concrete mixers ($80/day), concrete pumps ($250-400/day), and concrete saws ($120/day). These professional-grade tools will save you time and ensure quality results. Which equipment interests you?'
  } else if (lowerMessage.includes('forklift') || lowerMessage.includes('lift')) {
    return 'Perfect! Our forklifts range from 5,000 to 20,000 lbs capacity at $100-200/day. We also have telehandlers for reaching higher areas. All operators must be certified. Do you need a specific capacity or lift height?'
  } else if (imageUrl) {
    return 'I can see you\'ve uploaded an image! Based on the image, I can help you find equipment for this project. Can you tell me more about what you\'re working on? I can recommend the best tools and equipment for your needs.'
  } else {
    return 'Hi! I\'m the Derental Assistant. I can help you find the perfect construction equipment for your project. Just tell me what you\'re building or repairing, and I\'ll recommend the best equipment options with pricing. What project are you working on?'
  }
}
