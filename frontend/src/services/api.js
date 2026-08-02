const API_URL = import.meta.env.VITE_API_URL || "https://growsphere-tk19.onrender.com/";

// ==========================================
// SEND CHAT MESSAGE TO BACKEND
// ==========================================

export async function sendChatMessage(
  sessionId,
  message,
  language = "English"
) {
  try {
    const response = await fetch(`${API_URL}/api/chat`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify({
        session_id: sessionId,
        message: message,
        language: language,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail || "Failed to communicate with backend"
      );
    }

    return data;
  } catch (error) {
    console.error("Chat API Error:", error);

    throw error;
  }
}


// ==========================================
// CHANGE LANGUAGE
// ==========================================

export async function changeLanguage(
  sessionId,
  language
) {
  try {
    const response = await fetch(
      `${API_URL}/api/language`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          session_id: sessionId,
          language: language,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail || "Failed to change language"
      );
    }

    return data;
  } catch (error) {
    console.error(
      "Language API Error:",
      error
    );

    throw error;
  }
}


// ==========================================
// GET AVAILABLE LANGUAGES
// ==========================================

export async function getLanguages() {
  try {
    const response = await fetch(
      `${API_URL}/api/languages`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail ||
        "Failed to get languages"
      );
    }

    return data;
  } catch (error) {
    console.error(
      "Languages API Error:",
      error
    );

    throw error;
  }
}


// ==========================================
// GET BUSINESS PROFILE
// ==========================================

export async function getBusinessProfile(
  sessionId
) {
  try {
    const response = await fetch(
      `${API_URL}/api/business/${sessionId}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail ||
        "Failed to get business profile"
      );
    }

    return data;
  } catch (error) {
    console.error(
      "Business Profile API Error:",
      error
    );

    throw error;
  }
}


// ==========================================
// GET CONVERSATION HISTORY
// ==========================================

export async function getConversationHistory(
  sessionId
) {
  try {
    const response = await fetch(
      `${API_URL}/api/history/${sessionId}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.detail ||
        "Failed to get conversation history"
      );
    }

    return data;
  } catch (error) {
    console.error(
      "History API Error:",
      error
    );

    throw error;
  }
}


// ==========================================
// HEALTH CHECK
// ==========================================

export async function checkBackendHealth() {
  try {
    const response = await fetch(
      `${API_URL}/api/health`
    );

    return await response.json();
  } catch (error) {
    console.error(
      "Backend Health Error:",
      error
    );

    throw error;
  }
}