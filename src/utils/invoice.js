/**
 * Generates a unique invoice ID in the format: 2 uppercase letters + 4 digits (e.g., RT3080)
 */
export const generateId = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const char1 = letters[Math.floor(Math.random() * letters.length)];
  const char2 = letters[Math.floor(Math.random() * letters.length)];
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `${char1}${char2}${digits}`;
};

/**
 * Calculates the payment due date based on the creation date and the terms (days)
 * @param {string} createdAt - Date string (YYYY-MM-DD)
 * @param {number} terms - Number of days (1, 7, 14, 30)
 * @returns {string} - Formatted date string (e.g., 20 Sep 2021)
 */
export const calculateDueDate = (createdAt, terms) => {
  if (!createdAt) return "";
  const date = new Date(createdAt);
  date.setDate(date.getDate() + Number(terms));
  
  return formatDate(date);
};

/**
 * Formats a date object into "DD MMM YYYY" (e.g., 18 Aug 2021)
 */
export const formatDate = (date) => {
  if (!date) return "";
  const d = new Date(date);
  const day = d.getDate();
  const month = d.toLocaleString("en-GB", { month: "short" });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
};

/**
 * Calculates the total of an invoice based on its items
 */
export const calculateTotal = (items = []) => {
  return items.reduce((sum, item) => sum + (item.total || 0), 0);
};
