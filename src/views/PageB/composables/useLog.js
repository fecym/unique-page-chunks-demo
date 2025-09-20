export const useLog = () => {
  const log = (...args) => {
    console.log(...args);
  };
  console.log('useLog 使用中')
  return { log };
};