export const SIGNAL_LENGTH = 64; 

const OFFSET = 50;
const ENCODED_SEQUENCE = [52, 64, 63, 45, 70, 5, 58, 0, 62, 54, 1, 57];


const KEY_BYTES = ENCODED_SEQUENCE.map(b => b + OFFSET);


export const generateSignalFrame = (time: number, injectKey: boolean): number[] => {
  const data = new Array(SIGNAL_LENGTH).fill(0);
  
  
  const keyStart = Math.floor((SIGNAL_LENGTH - KEY_BYTES.length) / 2);
  
  for (let i = 0; i < SIGNAL_LENGTH; i++) {
    if (injectKey && i >= keyStart && i < keyStart + KEY_BYTES.length) {
      const baseValue = KEY_BYTES[i - keyStart];
      const wobble = Math.sin(time * 0.1 + i) * 2; 
      data[i] = Math.max(0, Math.min(255, baseValue + wobble));
    } else {
  
      const noise = 
        Math.sin(i * 0.2 + time * 0.05) * 50 + 
        Math.cos(i * 0.5 - time * 0.1) * 30 +
        (Math.random() * 20 - 10);
      
      data[i] = Math.max(0, Math.min(255, 128 + noise));
    }
  }
  
  return data;
};

export const decodeSignal = (data: number[]): string => {
 
  const keyStart = Math.floor((SIGNAL_LENGTH - KEY_BYTES.length) / 2);
  const potentialBytes = data.slice(keyStart, keyStart + KEY_BYTES.length);
  
  return potentialBytes
    .map(val => String.fromCharCode(Math.round(val)))
    .join('');
};

export const getHexRepresentation = (data: number[]): string[] => {
  return data.map(n => Math.floor(n).toString(16).toUpperCase().padStart(2, '0'));
};