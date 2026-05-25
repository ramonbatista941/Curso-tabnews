test("GET TO /api/v1/status  should be 200", async () => {
  const response = await fetch("http://localhost:3000/api/v1/status");
  expect(response.status).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.update_At).toBeDefined();

  
  expect(responseBody.depemdencies.database.version).toBeDefined();
  expect(responseBody.depemdencies.database.version).not.toBeNull();
  expect(responseBody.depemdencies.database.version).toBe("16.0");

  expect(responseBody.depemdencies.database.max_connection).toEqual(100);
  expect(responseBody.depemdencies.database.opened_connection).toEqual(1);

  const parseUpdateAt = new Date(responseBody.update_At).toISOString()
  expect(responseBody.update_At).toEqual(parseUpdateAt)



});