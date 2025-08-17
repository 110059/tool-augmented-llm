# tool-augmented-llm
A Tool-Augmented LLM is a large language model that is enhanced with external tools, APIs, or functions to overcome its natural limitations (like outdated knowledge, lack of computation, or inability to interact with the real world).

# Tool-Augmented LLM with Gemini & Weather API 🌦️🤖

This project demonstrates a **Tool-Augmented LLM** workflow using **Google Gemini 2.5 Pro** and the **OpenWeather API**.  
The LLM is augmented with an external tool (weather API) to fetch **real-time weather data** and generate natural language responses.  

---

## 📌 Features
- 🔗 **Gemini API Integration** (`@google/generative-ai`)  
- 🌍 **Weather Tool** (OpenWeather API for real-time data)  
- ⚡ **Rule-based tool calling** (detects when user asks about weather)  
- 📝 **Fallback to Gemini-only responses** when no tool is needed  
- 🖥️ Simple **Node.js CLI app**  

---

## 📂 Project Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/tool-augmented-llm.git
cd tool-augmented-llm

### create env file and add
GEMINI_API_KEY=your_gemini_api_key_here
WEATHER_API_KEY=your_openweather_api_key_here

### install
npm install

### run 
node tool_aug_llm.js

####output

question:  What is the weather in Delhi?
city:  Delhi
weatherInfo: The weather in Delhi is clear sky with temperature 30°C.
According to live data: The weather in Delhi is clear sky with temperature 30°C.