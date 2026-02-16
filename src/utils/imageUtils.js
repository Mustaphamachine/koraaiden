// Utility function to get image path
export const getImagePath = (imageName) => {
  // Ensure the path starts with / for public folder access
  if (imageName.startsWith('/')) {
    return imageName
  }
  return `/${imageName}`
}

// Utility function to get video path
export const getVideoPath = (videoName) => {
  if (videoName.startsWith('/')) {
    return videoName
  }
  return `/${videoName}`
}

