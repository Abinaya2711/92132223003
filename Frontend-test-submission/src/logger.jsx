
// Logging Middleware/logger.js
export async function Log(stack, level, packageName, message) {
  const logData = {
    stack,
    level,
    package: packageName,
    message,
  };

  try {
    const response = await fetch('http://20.244.56.144/evaluation-service/logs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhYmluYXlhMjcxMTA0QGdtYWlsLmNvbSIsImV4cCI6MTc1NDExOTYxMSwiaWF0IjoxNzU0MTE4NzExLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNjc1ZWM1MzctMWE5OC00ZjczLTgzMTItZmMzMmI4MjZiNWZlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYWJpbmF5YSBzIiwic3ViIjoiYTVhMmRjMGMtMWZkMC00ZjI1LTkxYWUtMzJkMjU4NDQwMDg1In0sImVtYWlsIjoiYWJpbmF5YTI3MTEwNEBnbWFpbC5jb20iLCJuYW1lIjoiYWJpbmF5YSBzIiwicm9sbE5vIjoiOTIxMzIyMjMwMDMiLCJhY2Nlc3NDb2RlIjoickJQZlNTIiwiY2xpZW50SUQiOiJhNWEyZGMwYy0xZmQwLTRmMjUtOTFhZS0zMmQyNTg0NDAwODUiLCJjbGllbnRTZWNyZXQiOiJucXZ0ZVVtanJjQ2RXc0VwIn0.LoDbSjtUeXhmjNxIiL4Et8WuW2l-2cl1IsypLRXBbx8', // Replace with actual token if needed
      },
      body: JSON.stringify(logData),
    });

    const result = await response.json();
    console.log("Log Response:", result);
  } catch (error) {
    console.error("Logging Failed:", error);
  }
}

