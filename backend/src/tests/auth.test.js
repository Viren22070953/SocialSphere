const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../app");
const connectDB = require("../db/db");

describe("Auth APIs", () => {

  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("Register User", async () => {
    const unique = Date.now();

    const response = await request(app)
      .post("/api/auth/register")
      .send({
        username: `testuser${unique}`,
        email: `test${unique}@gmail.com`,
        password: "123456"
      });

    console.log(response.body);

    expect(response.statusCode).toBe(201);
  });

  test("Login User", async () => {
    const unique = Date.now();

    await request(app)
      .post("/api/auth/register")
      .send({
        username: `loginuser${unique}`,
        email: `login${unique}@gmail.com`,
        password: "123456"
      });

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: `login${unique}@gmail.com`,
        password: "123456"
      });

    console.log(response.body);

    expect(response.statusCode).toBe(201);
  });

});