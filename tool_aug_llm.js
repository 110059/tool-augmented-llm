import dotenv from "dotenv";
dotenv.config();

import { GoogleGenerativeAI } from "@google/generative-ai";
import axios from "axios";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Weather Tool (fetch from OpenWeather API)
async function getWeather(city) {
  try {
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    const response = await axios.get(url);
    return `The weather in ${city} is ${response.data.weather[0].description} with temperature ${response.data.main.temp}°C.`;
  } catch (error) {
    return `Failed to fetch weather for ${city}. Error: ${error.response?.status} - ${error.response?.data?.message}`;
  }
}


// Ask Gemini and augment with tool
async function askGemini(question) {
    console.log("question: ", question);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

  // simple rule-based tool call
  if (question.toLowerCase().includes("weather")) {
    const city = question.split("in ")[1].replace(/[?.!,]/g, "").trim() || "Delhi";
    console.log("city: ", city);
    const weatherInfo = await getWeather(city);
    console.log("weatherInfo: ", weatherInfo);

    return `According to live data: ${weatherInfo}`;
  }

  // fallback: normal LLM response
  const result = await model.generateContent(question);
  console.log("llm response: ", result);
  return result.response.text();
}

// Run
(async () => {
  const answer = await askGemini("What is the weather in Delhi?");
  console.log(answer);
})();
