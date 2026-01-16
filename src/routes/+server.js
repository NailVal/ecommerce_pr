import { VITE_PRIVATE_GEMINI_API_KEY } from '$env/static/private';

import { GoogleGenAI } from '@google/genai';
 
const ai = new GoogleGenAI({ apiKey: VITE_PRIVATE_GEMINI_API_KEY });

export const POST = async ({ request }) => {

	const body = await request.json();
	const { question } = body;

	const res = await ai.models.generateContent({
		model: "gemini-2.5-flash",
		contents: question
	});
	
	return new Response(JSON.stringify({ aiText: res.text }), {
        status: 200,
        headers: { 'content-type': 'application/json' }
   	});
}