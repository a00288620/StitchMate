const GITHUB_TOKEN = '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';
const API_URL = 
  'https://models.inference.ai.azure.com';

export async function getDesignSuggestions(
  fabricType, occasion, gender, style
) {
  const response = await fetch(
    `${API_URL}/chat/completions`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GITHUB_TOKEN}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{
          role: 'system',
          content: `You are an expert Indian 
          fashion designer. Always respond 
          with valid JSON only, no extra text.`
        },
        {
          role: 'user',
          content: `Suggest 6 garment designs for:
          Fabric: ${fabricType}
          Occasion: ${occasion}
          Gender: ${gender}
          Style: ${style}
          
          Return JSON array with 6 items, 
          each having:
          - name (garment name)
          - description (2 lines)
          - fabricNeeded (e.g. "2.5 meters")
          - costRange (e.g. "₹800-₹1200")
          - stitchingTime (e.g. "3-5 days")
          - occasionTag (single word)`
        }],
        temperature: 0.8,
        max_tokens: 1500
      })
    }
  );
  
  const data = await response.json();
  const content = 
    data.choices[0].message.content;
  return JSON.parse(content);
}

export async function getAITailorMatch(
  budget, garmentType, city, deadline
) {
  const response = await fetch(
    `${API_URL}/chat/completions`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GITHUB_TOKEN}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{
          role: 'system',
          content: `You are StitchMate's AI 
          tailor matching expert for India.
          Always respond with valid JSON only.`
        },
        {
          role: 'user',
          content: `Match tailors for:
          Budget: ₹${budget}
          Garment: ${garmentType}
          City: ${city}
          Deadline: ${deadline} days
          
          Return JSON array of 3 tailors,
          each having:
          - name
          - shopName
          - speciality
          - rating (4.0-5.0)
          - priceRange
          - deliveryDays
          - aiReason (why recommended)
          - matchScore (percentage)`
        }],
        temperature: 0.7,
        max_tokens: 1000
      })
    }
  );
  
  const data = await response.json();
  const content = 
    data.choices[0].message.content;
  return JSON.parse(content);
}
