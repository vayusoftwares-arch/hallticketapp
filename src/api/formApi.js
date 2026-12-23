
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const submitStudentForm = async (formData) => {
  try {
    const response = await axios.post(
      `${API_URL}/form`,
      formData
    );

    return response.data;

  } catch (error) {
    throw error;
  }
};


export const candidatePhone = async (phone) => {
    const response = await axios.post(
        `${API_URL}/download`,
        {
            Phone: phone
        },
        {
            responseType: "blob"
        }
    );
    console.log(response.data)
    return response.data;
};

export const SyllabusByMobile = async (phone) => {
    const response = await axios.post(
        `${API_URL}/syllabus`,
        {
            Phone: phone
        },
    );
    console.log(response.data)
    return response.data;
};

// export const getExamStats = async () => {
//   const response = await axios.get(`${API_URL}/status`);
//   return response.data;
// };