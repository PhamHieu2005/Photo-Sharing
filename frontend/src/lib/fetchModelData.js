/**
 * fetchModel - Fetch a model from the web server.
 * @param {string} url - The URL to issue the GET request.
 */
async function fetchModel(url) {
  try {
    const response = await fetch(url, { credentials: "include" });

    if (response.status === 401) {
      // Session trên server đã hết: xóa user ở client rồi về trang login
      sessionStorage.removeItem("user");
      window.location.href = "/login";
      return null;
    }

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    return await response.json();
  } catch (err) {
    console.error("Failed to fetch model data:", err);
    return null;
  }
}

export default fetchModel;
