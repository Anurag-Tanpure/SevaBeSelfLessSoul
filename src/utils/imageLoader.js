const assets = import.meta.glob('../public/images/**/*', {
  eager: true,
  import: 'default',
});

const imageMap = Object.entries(assets).reduce((acc, [path, module]) => {
  const normalized = path.split('/images/')[1];
  if (normalized) {
    acc[normalized.toLowerCase()] = module;
  }
  return acc;
}, {});

const resolvePublicPath = (fileName) => `/images/${fileName}`;

export const getImage = (fileName = '') => {
  const key = fileName.toLowerCase();
  if (imageMap[key]) return imageMap[key];

  const fallbackKey = Object.keys(imageMap).find((storedKey) => {
    if (storedKey === key) return true;
    if (!key.includes('.')) {
      return storedKey.startsWith(`${key}.`);
    }
    return false;
  });

  if (fallbackKey && imageMap[fallbackKey]) {
    return imageMap[fallbackKey];
  }

  return resolvePublicPath(fileName);
};

export const getImages = (fileNames = []) =>
  fileNames.map((name) => getImage(name)).filter(Boolean);

