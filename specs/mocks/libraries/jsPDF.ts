export const addImage = jest.fn();
export const setFont = jest.fn();
export const setFontSize = jest.fn();
export const setTextColor = jest.fn();
export const text = jest.fn();
export const setDrawColor = jest.fn();
export const setFillColor = jest.fn();
export const roundedRect = jest.fn();
export const autoTable = jest.fn();
export const setProperties = jest.fn();
export const autoPrint = jest.fn();
export const output = jest.fn();

jest.mock("jspdf", () => ({
  jsPDF: jest.fn().mockImplementation(() => ({
    addImage: addImage,
    setFont: setFont,
    setFontSize: setFontSize,
    setTextColor: setTextColor,
    text: text,
    setDrawColor: setDrawColor,
    setFillColor: setFillColor,
    roundedRect: roundedRect,
    autoTable: autoTable,
    setProperties: setProperties,
    autoPrint: autoPrint,
    output: output
  })),
  reset: jest.fn(),
  default: jest.fn()
}));
