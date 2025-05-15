export const formatBytes = (bytes: number) => {
  const base = 1000;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const power = Math.floor(Math.log(bytes) / Math.log(base));

  return `${parseFloat((bytes / base ** power).toFixed(1))} ${sizes[power]}`;
};
