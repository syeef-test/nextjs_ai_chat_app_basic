// import OpenAI from "openai";

// const openai = new OpenAI({
//     apiKey:process.env.OPENAI_API_KEY
// })

// export async function POST(request){
//     try {
//         const {message} = await request.json();

//         const completion = await openai.chat.completions.create({
//             model: "gpt-3.5-turbo",
//             messages: [{role:'user',content:message}]
//         })

//         return Response.json({response:completion.choices[0].message.content})
//     } catch (error) {
//         return Response.json({
//             error:"Failed to process the request",

//         },{status:500})
//     }
// }


import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request) {
  try {
    const { message } = await request.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: message }],
    });

    return Response.json({
      response: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("Error:", error);
    return Response.json(
      {
        error: "Failed to process the request",
        details: error.message, // optional for debugging
      },
      { status: 500 }
    );
  }
}

