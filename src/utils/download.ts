export const downloadSameOrigin = (uri: string, fileName: string) => {
  const tempLink = document.createElement("a");
  tempLink.download = fileName;
  tempLink.href = uri;
  document.body.appendChild(tempLink);
  tempLink.click();
  document.body.removeChild(tempLink);
};

export const downloadCrossOrigin = async (uri: string, fileName: string) => {
  const image = await fetch(uri);
  const imageBlob = await image.blob();
  const imageUrl = URL.createObjectURL(imageBlob);

  downloadSameOrigin(imageUrl, fileName);
};
