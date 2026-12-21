
import axios from "axios";

const API_URL = "https://backend-hallticket-ppsvm.onrender.com/ExamApi";

export const submitStudentForm = async (formData) => {
  try {
    const response = await axios.post(
      `${API_URL}/form`,
      formData
    );

    return response.data;

  } catch (error) {
    console.error("Form API Error:", error);

    throw error;
  }
};
