import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedFiles } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDeploymentPackage = async (userScript: string): Promise<GeneratedFiles> => {
  const prompt = `
    You are a Senior DevOps Engineer. The user has a raw Python Machine Learning script (likely using pandas/sklearn).
    Your goal is to refactor this script into a production-ready **FastAPI** application that can be deployed to **Render.com**.

    Rules for refactoring:
    1. **Data Loading**: The user script likely loads data from a local absolute path (e.g., C:/Users/...). Change this to load from a file named 'data.csv' in the same directory.
    2. **Model Persistence**: Since this is a simple example, train the model when the application starts (in a global variable or startup event) to keep it simple. Do NOT ask for a .pkl file upload, just train on 'data.csv' at startup.
    3. **API Endpoint**: Create a POST endpoint '/predict' that accepts the input features (infer these from the 'X = ...' or 'drop' columns in the user script).
    4. **CORS**: Add CORS middleware.
    5. **Input Validation**: Use Pydantic models for the request body. Infer the necessary fields from the user's script.

    Return a JSON object containing the content for these four files:
    - main_py: The complete FastAPI code.
    - requirements_txt: All necessary libraries (fastapi, uvicorn, pandas, scikit-learn, etc.).
    - procfile: The command to run the app on Render (e.g., "web: uvicorn main:app --host 0.0.0.0 --port $PORT").
    - readme_md: A short guide on how to use the API.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        { text: prompt },
        { text: `Here is the user's script:\n\n${userScript}` }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            main_py: { type: Type.STRING, description: "Content for main.py" },
            requirements_txt: { type: Type.STRING, description: "Content for requirements.txt" },
            procfile: { type: Type.STRING, description: "Content for Procfile" },
            readme_md: { type: Type.STRING, description: "Content for README.md" },
          },
          required: ["main_py", "requirements_txt", "procfile", "readme_md"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    
    if (!result.main_py || !result.requirements_txt) {
      throw new Error("Incomplete response from AI");
    }

    return result as GeneratedFiles;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate deployment files. Please check your API key and try again.");
  }
};