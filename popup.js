const inputUrl = document.getElementById("inputUrl");
const outputUrl = document.getElementById("outputUrl");
const shortenButton = document.getElementById("shortenButton");
const statusMessage = document.getElementById("statusMessage");

function shortenDotComUrl(url) {
  const dotComIndex = url.indexOf(".com");

  if (dotComIndex === -1) {
    return null;
  }

  return url.slice(0, dotComIndex + 4);
}

shortenButton.addEventListener("click", async () => {
  const rawUrl = inputUrl.value.trim();

  if (!rawUrl) {
    statusMessage.textContent = "Please enter a URL.";
    outputUrl.value = "";
    return;
  }

  const shortened = shortenDotComUrl(rawUrl);

  if (!shortened) {
    statusMessage.textContent = "URL must contain .com";
    outputUrl.value = "";
    return;
  }

  outputUrl.value = shortened;
  statusMessage.textContent = "Shortened successfully.";

  try {
    await navigator.clipboard.writeText(shortened);
    statusMessage.textContent = "Shortened and copied to clipboard.";
  } catch {
    statusMessage.textContent = "Shortened successfully.";
  }
});
