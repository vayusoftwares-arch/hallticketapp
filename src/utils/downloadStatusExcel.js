import axios from "axios";

function getFilenameFromHeader(disposition, fallback) {
  if (!disposition) return fallback;
  const match = disposition.match(/filename="?([^"]+)"?/i);
  return match?.[1] || fallback;
}

export async function downloadStatusExcel({ apiUrl, params, fallbackFilename }) {
  const res = await axios.get(`${apiUrl}/export`, {
    params,
    responseType: "blob",
  });

  const filename = getFilenameFromHeader(
    res.headers["content-disposition"],
    fallbackFilename
  );

  const blob = new Blob([res.data], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
}